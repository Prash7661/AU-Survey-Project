# Syngenta Survey Portal

A comprehensive survey management system built on Salesforce Marketing Cloud, enabling users to create, manage, and analyze surveys with user authentication and role-based access.

## Project Overview

The Syngenta Survey Portal is a web-based application that allows Syngenta employees to:
- Register and authenticate with their credentials
- Create interactive surveys using SurveyJS
- Edit existing surveys with full functionality
- Manage existing surveys (view, edit, delete)
- Collect and store survey responses
- Track survey analytics and user engagement

## Architecture

The system is built using:
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **Survey Engine**: SurveyJS library for survey creation and rendering
- **Backend**: Salesforce Marketing Cloud (SFMC)
  - Landing Pages for UI
  - Code Resources for API endpoints
  - Data Extensions for data storage
- **Authentication**: Custom user management system
- **Data Storage**: SFMC Data Extensions

## Project Structure

```
syngenta-survey-portal/
├── landing-pages/
│   ├── surveyjs-login.html           # Authentication page (login/signup)
│   ├── survey-summary.html           # Dashboard with survey management
│   ├── survey-creator.html           # Survey creation/editing interface
│   ├── global-survey.html            # Survey rendering and response collection
│   └── test-login-page.html          # Legacy combined auth/dashboard page
├── code-resources/
│   ├── save-signup.js                # User registration endpoint
│   ├── signup-login-server.js        # User authentication endpoint
│   ├── get-surveys.ampscript         # Retrieve user surveys
│   ├── pull-survey-details.ampscript # Retrieve all survey details
│   ├── pull-survey-details-save.js   # Save/update survey definitions
│   ├── get-survey-js-data.ampscript  # Retrieve survey JSON data
│   ├── get-survey-json.js            # Get survey JSON for editing
│   └── save-survey-results.js        # Save survey responses
├── README.md                         # Project documentation
├── workflow-diagram.md               # Developer-friendly system diagrams
└── technical-diagrams.md             # Technical implementation guide
```

## Detailed Project Flow

### 1. User Authentication Flow

#### Registration Process
1. **User Access**: User visits the main landing page (`test-login-page.html`)
2. **Registration Form**: User fills out signup form with:
   - Username
   - Password
   - Country
   - Business Unit (BU)
3. **Data Validation**: Client-side validation ensures all fields are completed
4. **API Call**: Form data sent to `SaveSignup` code resource
5. **Database Storage**: User data stored in `signupLoginSurvey` Data Extension
6. **Response Handling**: Success/error response returned to client
7. **Auto-Login**: Successful registration automatically logs user in

#### Login Process
1. **Login Form**: User enters username and password
2. **Authentication**: Credentials sent to `SignupLoginServer` code resource
3. **Validation**: Server validates against `signupLoginSurvey` Data Extension
4. **Session Creation**: User details stored in browser memory
5. **Dashboard Redirect**: Successful login redirects to survey dashboard

### 2. Survey Management Flow

#### Dashboard Overview
1. **User Info Display**: Shows logged-in user's details (username, country, BU)
2. **Survey Table**: Displays all surveys created by the user
3. **Action Buttons**: Provides Edit, View, and Delete options for each survey
4. **Create Survey**: Button to initiate new survey creation

#### Survey Creation Process
1. **Survey Creator Launch**: User clicks "Create New Survey" button
2. **Page Redirect**: Opens `survey-creator.html` in new tab
3. **SurveyJS Interface**: User designs survey using drag-and-drop interface
4. **Survey Definition**: SurveyJS generates JSON definition of the survey
5. **Save Process**: User clicks save button to store survey
6. **Data Processing**: Survey data sent to `pullsureveydetails` (save) endpoint
7. **Database Storage**: Survey stored in `ENT.SurveyDetailsNew` Data Extension with:
   - Survey ID (auto-generated GUID)
   - Survey JSON (raw and processed)
   - Survey metadata (name, creator, country, BU, timestamp)
8. **Confirmation**: User receives confirmation and survey URL

#### Survey Editing
1. **Edit Button**: User clicks edit button for existing survey
2. **Survey Creator**: Opens survey creator with pre-loaded survey data
3. **Modification**: User makes changes to survey design
4. **Update Process**: Modified survey saved back to Data Extension

#### Survey Viewing/Taking
1. **View Button**: User clicks view button or accesses survey URL
2. **Survey Renderer**: `global-survey.html` loads and renders survey
3. **Data Retrieval**: Survey JSON fetched from `getSurveyJSData` endpoint
4. **Survey Display**: SurveyJS renders interactive survey for respondents
5. **Response Collection**: User responses captured and validated
6. **Data Storage**: Completed responses saved via `saveSurveyResults` endpoint
7. **Response Storage**: Data stored in `ENT.surveyResponsesSurveyJS` Data Extension

### 3. Data Flow Architecture

#### Data Extensions Used
1. **signupLoginSurvey**: User authentication data
   - Username, Password, Country, BU, Status
2. **ENT.SurveyDetailsNew**: Survey definitions and metadata
   - SurveyID, SurveyJSON, SurveyJSONRaw, SurveyName, CreatedBy, Country, BU, CreatedDate
3. **ENT.surveyResponsesSurveyJS**: Survey responses
   - SurveyID, ResponseID, SurveyJSON (response data)

#### API Endpoints (Code Resources)
1. **SaveSignup**: User registration
2. **SignupLoginServer**: User authentication
3. **pullsurveydetails** (GET): Retrieve survey list
4. **pullsureveydetails** (POST): Save survey definitions
5. **getSurveyJSData**: Retrieve specific survey JSON
6. **saveSurveyResults**: Store survey responses

### 4. Security and Session Management

#### Authentication Security
- Password validation on both client and server
- Username uniqueness enforcement
- Active status checking for user accounts
- Session data stored in browser memory (not localStorage for security)

#### Data Protection
- User session validation before survey operations
- Survey access control based on creator ownership
- Error handling and logging for debugging
- Input validation and sanitization

### 5. User Experience Features

#### Responsive Design
- Mobile-friendly interface
- Adaptive layouts for different screen sizes
- Touch-friendly controls and buttons

#### User Interface
- Clean, modern design with Syngenta branding
- Intuitive navigation and workflow
- Loading indicators and progress feedback
- Error messages and validation feedback

#### Survey Features
- Drag-and-drop survey builder
- Multiple question types support
- Real-time preview capabilities
- Survey versioning and editing
- Response analytics and reporting

## Technical Implementation Details

### Frontend Technologies
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Flexbox/Grid layouts, animations, responsive design
- **JavaScript**: ES6+ features, async/await, fetch API
- **SurveyJS**: Survey creation and rendering library

### Backend Integration
- **SFMC Landing Pages**: Host frontend applications
- **SFMC Code Resources**: Server-side logic and API endpoints
- **AMPscript**: Server-side scripting for data operations
- **SSJS**: Server-side JavaScript for complex logic

### Data Management
- **Data Extensions**: Structured data storage
- **JSON Storage**: Survey definitions and responses
- **Relational Data**: User-survey relationships
- **Audit Trail**: Creation timestamps and user tracking

## Deployment and Configuration

### SFMC Setup Requirements
1. Create required Data Extensions with proper field definitions
2. Deploy Landing Pages with correct URLs
3. Configure Code Resources with appropriate permissions
4. Set up proper folder structure and organization

### URL Configuration
- Main Portal: `https://online.syngenta.com/TestLoginPage`
- Survey Creator: `https://online.syngenta.com/SurveyCreator`
- Survey Viewer: `https://online.syngenta.com/globalsurvey`
- API Endpoints: Various code resource URLs

## Future Enhancements

### Planned Features
- Advanced user role management
- Survey templates and themes
- Enhanced analytics and reporting
- Email integration for survey distribution
- Multi-language support
- Survey collaboration features

### Technical Improvements
- API rate limiting and caching
- Enhanced security measures
- Performance optimization
- Mobile app development
- Integration with other Syngenta systems

## Support and Maintenance

### Monitoring
- Error logging and tracking
- Performance monitoring
- User activity analytics
- System health checks

### Maintenance Tasks
- Regular data backups
- Security updates
- Performance optimization
- User feedback incorporation

## Contact Information

For technical support or questions about the Syngenta Survey Portal, please contact the development team or system administrators.

---

*This documentation provides a comprehensive overview of the Syngenta Survey Portal system architecture, implementation, and operational procedures.*