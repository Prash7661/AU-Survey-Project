// CODE RESOURCE: pullsureveydetails (Save/Update Survey)
// Purpose: Saves or updates survey data to ENT.SurveyDetailsNew Data Extension with edit functionality
// URL: https://online.syngenta.com/pullsureveydetails

<script runat="server">
Platform.Load("Core", "1");

var postedData = Platform.Request.GetPostData();
var surveyData = Platform.Function.ParseJSON(postedData);

try {
    var surveyDE = DataExtension.Init("ENT.SurveyDetailsNew");
    var surveyId = surveyData.id || Platform.Function.GUID();
    var surveyName = surveyData.surveyName || surveyData.title || "Untitled Survey";
    var createdBy = surveyData.createdBy || "Unknown";
    var country = surveyData.country || "Unknown";
    var bu = surveyData.bu || "Unknown";
    var timestamp = surveyData.timestamp || new Date().toISOString();
    var surveyJsonRaw = Platform.Function.Stringify(surveyData.surveyData);
    var surveyJson = postedData;
    
    // Check if survey exists
    var filter = {
        Property: "surveyid",
        SimpleOperator: "equals",
        Value: surveyId
    };
    var existing = surveyDE.Rows.Retrieve(filter);
    
    if (existing.length > 0) {
        // Update existing survey - check if user owns this survey for security
        if (existing[0].createdby !== createdBy) {
            throw new Error("Access denied: User does not own this survey");
        }
        
        var updateData = {
            surveyjsonraw: surveyJsonRaw,
            surveyjson: surveyJson,
            surveyname: surveyName,
            country: country,
            bu: bu
            // timestamp not updated, or add if needed
        };
        
        var result = surveyDE.Rows.Update(updateData, ["surveyid"], [surveyId]);
        var message = "Survey updated successfully";
    } else {
        // Add new survey
        var addData = {
            surveyid: surveyId,
            surveyjsonraw: surveyJsonRaw,
            surveyjson: surveyJson,
            surveyname: surveyName,
            createdby: createdBy,
            country: country,
            bu: bu
        };
        
        var result = surveyDE.Rows.Add(addData);
        var message = "Survey created successfully";
    }
    
    var response = {
        success: true,
        surveyId: surveyId,
        message: message + " with user details",
        url: "https://online.syngenta.com/globalsurvey?id=" + surveyId,
        details: { 
            surveyName: surveyName, 
            createdBy: createdBy, 
            country: country, 
            bu: bu, 
            timestamp: timestamp 
        }
    };
    
    Write(Platform.Function.Stringify(response));
    
} catch(e) {
    var errorDetails = "Error Type: " + e.name + ", Message: " + e.message + ", Line: " + e.lineNumber + ", Stack: " + e.stack;
    Platform.Function.Write("Error occurred. Posted data was: " + postedData);
    Platform.Function.Write("Error details: " + errorDetails);
    
    var errorResponse = {
        success: false,
        message: "Error saving survey: " + e.message,
        details: errorDetails,
        postedData: postedData
    };
    
    Write(Platform.Function.Stringify(errorResponse));
}
</script>