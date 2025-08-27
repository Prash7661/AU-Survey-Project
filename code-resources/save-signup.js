// CODE RESOURCE: SaveSignup
// Purpose: Handles user registration and saves user data to signupLoginSurvey Data Extension
// URL: https://online.syngenta.com/SaveSignup

<script runat="server">
Platform.Load("Core", "1");

try {
    // Get POST data
    var postedData = Platform.Request.GetPostData();
    var parsedData = Platform.Function.ParseJSON(postedData);
    
    // Extract signup data
    var username = parsedData.username;
    var password = parsedData.password;
    var country = parsedData.country;
    var bu = parsedData.bu;
    var status = parsedData.status || "active";
    
    var result = {
        success: false,
        message: "Unknown error occurred"
    };
    
    // Check if username already exists
    var existingRows = Platform.Function.LookupRows("signupLoginSurvey", "Username", username);
    
    if (existingRows && existingRows.length > 0) {
        result.success = false;
        result.message = "Username already exists. Please choose a different username.";
    } else {
        // Insert new user
        var signupDE = DataExtension.Init("signupLoginSurvey");
        var insertResult = signupDE.Rows.Add({
            Username: username,
            Password: password,
            Country: country,
            BU: bu,
            Status: status
        });
        
        // Log the insertion for debugging
        Platform.Function.Write("New user signup - Username: " + username + ", Country: " + country + ", BU: " + bu + ", Status: " + status);
        
        result.success = true;
        result.message = "User registered successfully";
        result.username = username;
        result.country = country;
        result.bu = bu;
    }
    
    Write(Stringify(result));
    
} catch (ex) {
    // Log the error details for troubleshooting
    var errorDetails = "Error Type: " + ex.name + ", Message: " + ex.message + ", Line: " + ex.lineNumber + ", Stack: " + ex.stack;
    Platform.Function.Write("Signup error: " + errorDetails);
    Platform.Function.Write("Posted data was: " + postedData);
    
    var errorResult = {
        success: false,
        message: "Server error during signup: " + ex.message,
        details: errorDetails
    };
    
    Write(Stringify(errorResult));
}
</script>