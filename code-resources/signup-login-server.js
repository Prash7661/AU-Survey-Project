// CODE RESOURCE: SignupLoginServer
// Purpose: Handles user authentication and login validation
// URL: https://online.syngenta.com/SignupLoginServer

<script runat="server">
Platform.Load("Core", "1");

try {
    // Get POST data
    var postedData = Platform.Request.GetPostData();
    var parsedData = Platform.Function.ParseJSON(postedData);
    
    // Extract username and password
    var username = parsedData.username;
    var password = parsedData.password;
    
    var result = {
        success: false,
        message: "Invalid username or password"
    };
    
    // Lookup user
    var rows = Platform.Function.LookupRows("signupLoginSurvey", "Username", username);
    
    if (rows && rows.length > 0) {
        for (var i = 0; i < rows.length; i++) {
            var dbUsername = rows[i]["Username"];
            var dbPassword = rows[i]["Password"];
            var dbStatus   = rows[i]["Status"];
            var dbBU       = rows[i]["BU"];
            var dbCountry  = rows[i]["Country"];
            
            if (dbUsername == username && dbPassword == password && dbStatus == "active") {
                result.success = true;
                result.message = "Login successful";
                result.bu = dbBU;
                result.country = dbCountry;
                break;
            }
        }
    }
    
    Write(Stringify(result));
    
} catch (ex) {
    var errorResult = {
        success: false,
        message: "Server error: " + ex.message
    };
    
    Write(Stringify(errorResult));
}
</script>