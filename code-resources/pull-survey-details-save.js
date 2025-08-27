// CODE RESOURCE: pullsureveydetails (Save Survey)
// Purpose: Saves survey data to ENT.SurveyDetailsNew Data Extension
// URL: https://online.syngenta.com/pullsureveydetails

<script runat="server">
Platform.Load("Core", "1");

// Get the posted survey data
var postedData = Platform.Request.GetPostData();
var surveyData = Platform.Function.ParseJSON(postedData);

try {
    // Store the survey in the SurveyDetails Data Extension
    var surveyDE = DataExtension.Init("ENT.SurveyDetailsNew");
    
    // var surveyDataraw = Platform.Function.stringify(surveyData.surveyData);
    
    // Generate a unique survey ID if not provided
    var surveyId = surveyData.id || Platform.Function.GUID();
    
    // Extract user details from the posted data
    var surveyName = surveyData.surveyName || surveyData.title || "Untitled Survey";
    var createdBy = surveyData.createdBy || "Unknown";
    var country = surveyData.country || "Unknown";
    var bu = surveyData.bu || "Unknown";
    var timestamp = surveyData.timestamp || new Date().toISOString();
    
    // Insert the survey definition into the Data Extension with enhanced fields
    var result = surveyDE.Rows.Add({
        surveyid: surveyId,
        surveyjsonraw: Platform.Function.Stringify(surveyData.surveyData),
        surveyjson: postedData,  // Store the entire posted JSON
        surveyname: surveyName,  // Add survey name
        createdby: createdBy,    // Add created by user
        country: country,        // Add country
        bu: bu                   // Add business unit
        // createddate will be auto-populated by SFMC if configured
    });
    
    // Log the insertion for debugging
    Platform.Function.Write("Survey saved with ID: " + surveyId + ", Name: " + surveyName + ", Created By: " + createdBy + ", Country: " + country + ", BU: " + bu);
    
    // Return success response with the survey ID and a URL to view the survey
    var response = {
        success: true,
        surveyId: surveyId,
        message: "Survey saved successfully with user details",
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
    // Log the error details for troubleshooting
    var errorDetails = "Error Type: " + e.name + ", Message: " + e.message + ", Line: " + e.lineNumber + ", Stack: " + e.stack;
    
    // Also log the posted data for debugging
    Platform.Function.Write("Error occurred. Posted data was: " + postedData);
    Platform.Function.Write("Error details: " + errorDetails);
    
    // Return error response
    var errorResponse = {
        success: false,
        message: "Error saving survey: " + e.message,
        details: errorDetails,
        postedData: postedData // Include posted data in error response for debugging
    };
    
    Write(Platform.Function.Stringify(errorResponse));
}
</script>