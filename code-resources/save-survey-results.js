// CODE RESOURCE: saveSurveyResults
// Purpose: Saves survey response data to ENT.surveyResponsesSurveyJS Data Extension
// URL: https://online.syngenta.com/saveSurveyResults

<script runat="server">
Platform.Load("Core", "1");

try {
    // Get the posted survey data
    var postedData = Platform.Request.GetPostData();
    Platform.Function.Write("SaveSurveyResults - Received POST data: " + postedData);
    
    var surveyData = Platform.Function.ParseJSON(postedData);
    
    // Store the survey response in the survey responses Data Extension
    var surveyDE = DataExtension.Init("ENT.surveyResponsesSurveyJS");
    
    // Extract data with better error handling
    var surveyId = surveyData.surveyId || "Unknown";
    var results = surveyData.results || {};
    var responseId = Platform.Function.GUID();
    var completedAt = surveyData.completedAt || new Date().toISOString();
    
    Platform.Function.Write("SaveSurveyResults - SurveyId: " + surveyId + ", ResponseId: " + responseId);
    
    // Insert the survey response into the Data Extension
    var result = surveyDE.Rows.Add({
        surveyid: surveyId,
        surveyjson: postedData,  // Store the entire posted JSON
        responseId: responseId
    });
    
    Platform.Function.Write("SaveSurveyResults - Insert result: " + (result ? "Success" : "Failed"));
    
    // Return success response
    var response = {
        success: true,
        surveyId: surveyId,
        responseId: responseId,
        message: "Survey Response saved successfully",
        timestamp: completedAt
    };
    
    Write(Platform.Function.Stringify(response));
    
} catch(e) {
    // Log the error details for troubleshooting
    var errorDetails = "Error Type: " + e.name + ", Message: " + e.message + ", Line: " + (e.lineNumber || "Unknown");
    Platform.Function.Write("SaveSurveyResults ERROR: " + errorDetails);
    Platform.Function.Write("SaveSurveyResults - Posted data was: " + postedData);
    
    // Return error response
    var errorResponse = {
        success: false,
        message: "Error saving survey response: " + e.message,
        details: errorDetails,
        timestamp: new Date().toISOString()
    };
    
    Write(Platform.Function.Stringify(errorResponse));
}
</script>