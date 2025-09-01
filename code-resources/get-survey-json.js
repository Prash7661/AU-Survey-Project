// CODE RESOURCE: GetSurveyJson
// Purpose: Retrieves survey JSON data for editing functionality
// URL: https://online.syngenta.com/GetSurveyJson

<script runat="server">
Platform.Load("Core", "1");

try {
    // Get POST data
    var postedData = Platform.Request.GetPostData();
    var requestData = Platform.Function.ParseJSON(postedData);
    
    // Extract survey ID and username
    var surveyId = requestData.surveyId;
    var username = requestData.username;
    
    if (!surveyId) {
        throw new Error("Survey ID is required");
    }
    
    // Initialize Data Extension
    var surveyDE = DataExtension.Init("ENT.SurveyDetailsNew");
    
    // Create filter to find the survey
    var filter = {
        Property: "surveyid",
        SimpleOperator: "equals",
        Value: surveyId
    };
    
    // Retrieve survey data
    var rows = surveyDE.Rows.Retrieve(filter);
    
    if (rows.length === 0) {
        throw new Error("Survey not found");
    }
    
    var survey = rows[0];
    
    // Security check - verify user owns this survey (optional, can be removed if not needed)
    if (username && survey.createdby !== username) {
        Platform.Function.Write("Warning: User " + username + " accessing survey owned by " + survey.createdby);
        // Uncomment the line below to enforce ownership
        // throw new Error("Access denied: You do not own this survey");
    }
    
    // Parse the survey JSON from the surveyjsonraw field
    var surveyJson;
    try {
        surveyJson = Platform.Function.ParseJSON(survey.surveyjsonraw);
    } catch (parseError) {
        Platform.Function.Write("Error parsing survey JSON: " + parseError.message);
        throw new Error("Invalid survey data format");
    }
    
    // Return success response
    var response = {
        success: true,
        surveyId: surveyId,
        surveyJson: surveyJson,
        surveyName: survey.surveyname || "Untitled Survey",
        createdBy: survey.createdby,
        createdDate: survey.createddate,
        country: survey.country,
        bu: survey.bu
    };
    
    Write(Platform.Function.Stringify(response));
    
} catch (e) {
    // Log error details
    var errorDetails = "Error Type: " + e.name + ", Message: " + e.message + ", Line: " + e.lineNumber;
    Platform.Function.Write("GetSurveyJson Error: " + errorDetails);
    Platform.Function.Write("Posted data was: " + postedData);
    
    // Return error response
    var errorResponse = {
        success: false,
        message: e.message || "Error retrieving survey data",
        details: errorDetails
    };
    
    Write(Platform.Function.Stringify(errorResponse));
}
</script>