# Syngenta Survey Portal - Developer-Friendly Diagrams

## 🚀 Quick System Overview (30-Second Read)

```mermaid
graph LR
    A[User] --> B[Landing Pages<br/>HTML/CSS/JS]
    B --> C[Code Resources<br/>APIs]
    C --> D[Data Extensions<br/>Database]
    
    B -.-> E[SurveyJS<br/>External Library]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fce4ec
    style E fill:#fff3e0
```

## 🏗️ System Architecture (2-Minute Read)

```mermaid
graph TB
    subgraph "🌐 Frontend (Landing Pages)"
        LP1[test-login-page.html<br/>Auth + Dashboard]
        LP2[survey-creator.html<br/>Survey Builder]
        LP3[global-survey.html<br/>Survey Viewer]
    end
    
    subgraph "⚡ Backend (Code Resources)"
        API1[SaveSignup<br/>Register Users]
        API2[SignupLoginServer<br/>Login Users]
        API3[pullsurveydetails<br/>Manage Surveys]
        API4[getSurveyJSData<br/>Get Survey Data]
        API5[saveSurveyResults<br/>Save Responses]
    end
    
    subgraph "💾 Database (Data Extensions)"
        DB1[(signupLoginSurvey<br/>Users)]
        DB2[(ENT.SurveyDetailsNew<br/>Surveys)]
        DB3[(ENT.surveyResponsesSurveyJS<br/>Responses)]
    end
    
    %% Simple connections
    LP1 --> API1
    LP1 --> API2
    LP2 --> API3
    LP3 --> API4
    LP3 --> API5
    
    API1 --> DB1
    API2 --> DB1
    API3 --> DB2
    API4 --> DB2
    API5 --> DB3
```

## 🔄 Main User Flows (3-Minute Read)

### Flow 1: User Registration & Login
```mermaid
sequenceDiagram
    User->>Login Page: 1. Visit portal
    User->>Login Page: 2. Fill registration form
    Login Page->>SaveSignup API: 3. POST user data
    SaveSignup API->>Database: 4. Store user
    Database-->>Login Page: 5. Success
    Login Page-->>Dashboard: 6. Redirect to dashboard
```

### Flow 2: Create Survey
```mermaid
sequenceDiagram
    User->>Dashboard: 1. Click "Create Survey"
    Dashboard->>Survey Creator: 2. Open creator
    User->>SurveyJS: 3. Design survey
    SurveyJS->>Survey Creator: 4. Generate JSON
    Survey Creator->>pullsurveydetails API: 5. Save survey
    pullsurveydetails API->>Database: 6. Store survey
    Database-->>User: 7. Return survey URL
```

### Flow 3: Edit Survey
```mermaid
sequenceDiagram
    User->>Dashboard: 1. Click "Edit Survey"
    Dashboard->>Survey Creator: 2. Open with surveyId
    Survey Creator->>GetSurveyJson API: 3. Load existing data
    GetSurveyJson API->>Database: 4. Fetch survey JSON
    Database-->>Survey Creator: 5. Return survey data
    User->>SurveyJS: 6. Modify survey
    Survey Creator->>pullsurveydetails API: 7. Update survey
    pullsurveydetails API->>Database: 8. Update existing record
```

### Flow 4: Take Survey
```mermaid
sequenceDiagram
    Respondent->>Survey Viewer: 1. Access survey URL
    Survey Viewer->>getSurveyJSData API: 2. Get survey data
    getSurveyJSData API->>Database: 3. Fetch survey JSON
    Database-->>Survey Viewer: 4. Return survey
    Respondent->>Survey Viewer: 5. Complete survey
    Survey Viewer->>saveSurveyResults API: 6. Submit responses
    saveSurveyResults API->>Database: 7. Store responses
```

## 📊 Database Structure (1-Minute Read)

```mermaid
erDiagram
    USERS {
        string Username PK
        string Password
        string Country
        string BU
        string Status
    }
    
    SURVEYS {
        string SurveyID PK
        string SurveyName
        text SurveyJSON
        string CreatedBy FK
        datetime CreatedDate
    }
    
    RESPONSES {
        string ResponseID PK
        string SurveyID FK
        text ResponseData
        datetime CompletedAt
    }
    
    USERS ||--o{ SURVEYS : creates
    SURVEYS ||--o{ RESPONSES : receives
```

## 🔧 Developer Quick Reference

### File Structure
```
📁 landing-pages/
  ├── surveyjs-login.html      → Authentication page (login/signup)
  ├── survey-summary.html      → Dashboard with survey management
  ├── survey-creator.html      → Survey builder interface
  ├── global-survey.html       → Survey taking interface
  └── test-login-page.html     → Legacy combined page

📁 code-resources/
  ├── save-signup.js           → POST /register
  ├── signup-login-server.js   → POST /login
  ├── pull-survey-details.*    → GET/POST /surveys
  ├── get-survey-js-data.*     → GET /survey/{id}
  ├── get-survey-json.js       → GET /survey/edit/{id}
  └── save-survey-results.js   → POST /responses
```

### API Endpoints Quick Guide
| Endpoint | Method | Purpose | Input | Output |
|----------|--------|---------|-------|--------|
| SaveSignup | POST | Register user | User details | Success/Error |
| SignupLoginServer | POST | Login user | Credentials | User info + token |
| pullsurveydetails | GET | List surveys | User ID | Survey list |
| pullsurveydetails | POST | Save/Update survey | Survey JSON | Survey ID + URL |
| getSurveyJSData | GET | Get survey for viewing | Survey ID | Survey JSON |
| GetSurveyJson | POST | Get survey for editing | Survey ID + User | Survey JSON |
| saveSurveyResults | POST | Save response | Response data | Response ID |

### Data Flow Summary
1. **User Registration**: Login Page → API → Database → Dashboard Redirect
2. **Survey Creation**: Dashboard → Builder → JSON → API → Database → URL
3. **Survey Editing**: Dashboard → Builder → Load API → Modify → Update API → Database
4. **Survey Taking**: URL → API → Database → Render → Submit → Store
5. **Survey Management**: Dashboard → API → Database → Display

---

**💡 Developer Tips:**
- All APIs are SFMC Code Resources (SSJS/AMPscript)
- Frontend uses vanilla JavaScript + SurveyJS library
- Data stored in SFMC Data Extensions
- Session management via browser memory
- Error handling built into each API endpoint

```mermaid
graph TB
    %% User Entry Points
    A[User Accesses Portal] --> B{New User?}
    B -->|Yes| C[Registration Form]
    B -->|No| D[Login Form]
    
    %% Registration Flow
    C --> E[Fill Registration Details]
    E --> F[Client Validation]
    F --> G[POST to SaveSignup API]
    G --> H[Store in signupLoginSurvey DE]
    H --> I{Registration Success?}
    I -->|Yes| J[Auto-Login User]
    I -->|No| K[Show Error Message]
    K --> C
    
    %% Login Flow
    D --> L[Enter Credentials]
    L --> M[POST to SignupLoginServer API]
    M --> N[Validate Against signupLoginSurvey DE]
    N --> O{Login Success?}
    O -->|Yes| J
    O -->|No| P[Show Login Error]
    P --> D
    
    %% Dashboard Flow
    J --> Q[Load Survey Dashboard]
    Q --> R[GET pullsurveydetails API]
    R --> S[Retrieve from ENT.SurveyDetailsNew DE]
    S --> T[Display Survey Table]
    
    %% Survey Management Actions
    T --> U{User Action}
    U -->|Create New| V[Open Survey Creator]
    U -->|Edit Survey| W[Open Survey Editor]
    U -->|View Survey| X[Open Survey Viewer]
    U -->|Delete Survey| Y[Confirm & Delete]
    
    %% Survey Creation Flow
    V --> Z[SurveyJS Creator Interface]
    Z --> AA[Design Survey]
    AA --> BB[Save Survey]
    BB --> CC[POST to pullsureveydetails API]
    CC --> DD[Store in ENT.SurveyDetailsNew DE]
    DD --> EE[Generate Survey URL]
    EE --> FF[Redirect to Survey View]
    
    %% Survey Taking Flow
    X --> GG[Load Survey Viewer]
    GG --> HH[GET getSurveyJSData API]
    HH --> II[Retrieve Survey JSON from DE]
    II --> JJ[Render Survey with SurveyJS]
    JJ --> KK[User Completes Survey]
    KK --> LL[POST to saveSurveyResults API]
    LL --> MM[Store in ENT.surveyResponsesSurveyJS DE]
    MM --> NN[Show Completion Message]
    
    %% Data Extensions
    subgraph "Data Extensions"
        DE1[signupLoginSurvey<br/>User Authentication]
        DE2[ENT.SurveyDetailsNew<br/>Survey Definitions]
        DE3[ENT.surveyResponsesSurveyJS<br/>Survey Responses]
    end
    
    %% API Endpoints
    subgraph "Code Resources (APIs)"
        API1[SaveSignup]
        API2[SignupLoginServer]
        API3[pullsurveydetails GET]
        API4[pullsureveydetails POST]
        API5[getSurveyJSData]
        API6[saveSurveyResults]
    end
    
    %% Landing Pages
    subgraph "Landing Pages"
        LP1[test-login-page.html<br/>Main Portal]
        LP2[survey-creator.html<br/>Survey Builder]
        LP3[global-survey.html<br/>Survey Viewer]
    end
    
    %% Connections to Data Extensions
    H -.-> DE1
    N -.-> DE1
    S -.-> DE2
    DD -.-> DE2
    II -.-> DE2
    MM -.-> DE3
    
    %% Connections to APIs
    G -.-> API1
    M -.-> API2
    R -.-> API3
    CC -.-> API4
    HH -.-> API5
    LL -.-> API6
    
    %% Connections to Landing Pages
    A -.-> LP1
    V -.-> LP2
    X -.-> LP3
    
    %% Styling
    classDef userAction fill:#e1f5fe
    classDef apiCall fill:#f3e5f5
    classDef dataStore fill:#e8f5e8
    classDef landingPage fill:#fff3e0
    
    class A,B,C,D,E,L,AA,KK userAction
    class G,M,R,CC,HH,LL apiCall
    class H,N,S,DD,II,MM dataStore
    class V,X,GG landingPage
```

## Detailed Component Interaction Flow

```mermaid
sequenceDiagram
    participant U as User
    participant LP as Landing Page
    participant API as Code Resource
    participant DE as Data Extension
    participant SJS as SurveyJS
    
    %% Registration Flow
    Note over U,DE: User Registration Process
    U->>LP: Access Portal
    U->>LP: Fill Registration Form
    LP->>API: POST /SaveSignup
    API->>DE: Store User Data
    DE-->>API: Confirmation
    API-->>LP: Success Response
    LP-->>U: Auto-Login to Dashboard
    
    %% Survey Creation Flow
    Note over U,DE: Survey Creation Process
    U->>LP: Click "Create Survey"
    LP->>LP: Open Survey Creator
    U->>SJS: Design Survey
    SJS->>LP: Generate Survey JSON
    U->>LP: Save Survey
    LP->>API: POST /pullsureveydetails
    API->>DE: Store Survey Definition
    DE-->>API: Survey ID Generated
    API-->>LP: Success + Survey URL
    LP-->>U: Redirect to Survey View
    
    %% Survey Taking Flow
    Note over U,DE: Survey Response Process
    U->>LP: Access Survey URL
    LP->>API: GET /getSurveyJSData
    API->>DE: Retrieve Survey JSON
    DE-->>API: Survey Definition
    API-->>LP: Survey Data
    LP->>SJS: Render Survey
    SJS-->>U: Display Interactive Survey
    U->>SJS: Complete Survey
    SJS->>LP: Collect Responses
    LP->>API: POST /saveSurveyResults
    API->>DE: Store Response Data
    DE-->>API: Confirmation
    API-->>LP: Success Response
    LP-->>U: Show Completion Message
```

## Data Flow Architecture

```mermaid
graph LR
    %% User Data Flow
    subgraph "User Management"
        A1[User Registration] --> B1[signupLoginSurvey DE]
        B1 --> C1[User Authentication]
        C1 --> D1[Session Management]
    end
    
    %% Survey Data Flow
    subgraph "Survey Management"
        A2[Survey Creation] --> B2[ENT.SurveyDetailsNew DE]
        B2 --> C2[Survey Retrieval]
        C2 --> D2[Survey Rendering]
    end
    
    %% Response Data Flow
    subgraph "Response Management"
        A3[Survey Completion] --> B3[ENT.surveyResponsesSurveyJS DE]
        B3 --> C3[Response Analytics]
        C3 --> D3[Reporting Dashboard]
    end
    
    %% Cross-connections
    D1 --> A2
    D2 --> A3
    B2 --> C3
```

## Security and Access Control Flow

```mermaid
graph TD
    A[User Request] --> B{Authenticated?}
    B -->|No| C[Redirect to Login]
    B -->|Yes| D{Valid Session?}
    D -->|No| E[Clear Session & Redirect]
    D -->|Yes| F{Authorized Action?}
    F -->|No| G[Access Denied]
    F -->|Yes| H[Process Request]
    
    H --> I{Survey Operation?}
    I -->|Yes| J{Owner Check}
    I -->|No| K[General Operation]
    
    J -->|Not Owner| L[Limited Access]
    J -->|Owner| M[Full Access]
    
    K --> N[Execute Operation]
    L --> N
    M --> N
    
    N --> O[Return Response]
    
    C --> P[Login Process]
    P --> Q{Login Success?}
    Q -->|Yes| D
    Q -->|No| R[Show Error]
    R --> C
```

## Error Handling and Recovery Flow

```mermaid
graph TB
    A[System Operation] --> B{Error Occurred?}
    B -->|No| C[Success Response]
    B -->|Yes| D[Log Error Details]
    
    D --> E{Error Type}
    E -->|Authentication| F[Redirect to Login]
    E -->|Validation| G[Show Validation Error]
    E -->|Server Error| H[Show Generic Error]
    E -->|Network Error| I[Show Network Error]
    
    F --> J[User Re-authentication]
    G --> K[User Correction]
    H --> L[Retry Option]
    I --> M[Retry Option]
    
    J --> N{Retry Operation?}
    K --> N
    L --> N
    M --> N
    
    N -->|Yes| A
    N -->|No| O[Operation Cancelled]
```

## Performance and Optimization Flow

```mermaid
graph LR
    A[User Request] --> B[Client-side Caching Check]
    B --> C{Cache Hit?}
    C -->|Yes| D[Return Cached Data]
    C -->|No| E[API Request]
    
    E --> F[Server Processing]
    F --> G[Database Query]
    G --> H[Data Processing]
    H --> I[Response Generation]
    I --> J[Cache Update]
    J --> K[Return Response]
    
    D --> L[Update UI]
    K --> L
    
    L --> M[User Interaction]
    M --> N{New Request?}
    N -->|Yes| A
    N -->|No| O[Session Idle]
```

## System Integration Points

```mermaid
graph TB
    subgraph "External Systems"
        EXT1[Syngenta Identity Provider]
        EXT2[Email Service]
        EXT3[Analytics Platform]
        EXT4[File Storage]
    end
    
    subgraph "Survey Portal Core"
        CORE1[Authentication Service]
        CORE2[Survey Engine]
        CORE3[Response Collector]
        CORE4[User Management]
    end
    
    subgraph "SFMC Platform"
        SFMC1[Landing Pages]
        SFMC2[Code Resources]
        SFMC3[Data Extensions]
        SFMC4[Journey Builder]
    end
    
    %% External Integrations
    EXT1 -.-> CORE1
    EXT2 -.-> CORE4
    EXT3 -.-> CORE3
    EXT4 -.-> CORE2
    
    %% Core Interactions
    CORE1 --> CORE4
    CORE2 --> CORE3
    CORE4 --> CORE2
    
    %% SFMC Interactions
    CORE1 --> SFMC2
    CORE2 --> SFMC1
    CORE3 --> SFMC3
    CORE4 --> SFMC4
```

---

*These diagrams provide a comprehensive visual representation of the Syngenta Survey Portal's system architecture, data flow, and operational procedures.*