# Authentication Flow Diagrams

## 1. Registration Flow

```
User visits /signup
        ↓
┌─────────────────────────────┐
│ SIGNUP FORM                 │
│ - First Name                │
│ - Last Name                 │
│ - Email                     │
│ - Phone                     │
│ - Password                  │
│ - Confirm Password          │
└──────────┬──────────────────┘
           ↓
    Validate Form
    - All fields required?
    - Passwords match?
    - Password >= 6 chars?
           ↓
    ┌──────────────┐
    │ Validation   │
    │ Failed?      │
    └──────┬───────┘
           │ YES
           ↓
    Show Error in Form
    Show Toast Error
           ↓
    (User fixes and retries)
           │
           │ NO (Success)
           ↓
┌─────────────────────────────────┐
│ registerCustomer({              │
│   email, password, phone,       │
│   firstName, lastName           │
│ })                              │
└──────────┬──────────────────────┘
           ↓
┌──────────────────────────────────┐
│ axios POST to                    │
│ /auth/customer/register          │
└──────────┬───────────────────────┘
           ↓
┌──────────────────────────────────┐
│ BACKEND API                      │
│ - Validate email unique          │
│ - Hash password                  │
│ - Create user                    │
│ - Generate JWT token            │
└──────────┬───────────────────────┘
           ↓
    ┌──────────────┐
    │ Success?     │
    └──────┬───────┘
           │
      ┌────┴─────┐
      │           │
    YES          NO
      │           │
      ↓           ↓
    Success    Error
      ↓           ↓
┌─────────┐  Show Error
│ Store   │  in Form
│ Token & │  Show Toast
│ User    │  Error
└────┬────┘
     ↓
┌─────────────────────────┐
│ localStorage:           │
│ - access_token = JWT    │
│ - user = { JSON data }  │
└────┬────────────────────┘
     ↓
┌────────────────┐
│ Toast Success  │
│ "Registration" │
│ "successful!"  │
└────┬───────────┘
     ↓
┌──────────────┐
│ REDIRECT to  │
│ /my-account  │
└──────────────┘
```

## 2. Login Flow

```
User visits /signin
        ↓
┌─────────────────────────────┐
│ SIGNIN FORM                 │
│ - Email                     │
│ - Password                  │
└──────────┬──────────────────┘
           ↓
    Validate Form
    - Email entered?
    - Password entered?
           ↓
    ┌──────────────┐
    │ Validation   │
    │ Failed?      │
    └──────┬───────┘
           │ YES
           ↓
    Show Error in Form
    Show Toast Error
           │
           │ NO (Success)
           ↓
┌──────────────────────────┐
│ loginCustomer({          │
│   email, password        │
│ })                       │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ axios POST to            │
│ /auth/customer/login     │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ BACKEND API              │
│ - Find user by email     │
│ - Verify password        │
│ - Generate JWT token     │
└──────────┬───────────────┘
           ↓
    ┌──────────────┐
    │ Success?     │
    └──────┬───────┘
           │
      ┌────┴─────┐
      │           │
    YES          NO
      │           │
      ↓           ↓
    Success    Error
      ↓           ↓
┌─────────┐  Show Error
│ Store   │  in Form
│ Token & │  Show Toast
│ User    │  Error
└────┬────┘
     ↓
┌─────────────────────────┐
│ localStorage:           │
│ - access_token = JWT    │
│ - user = { JSON data }  │
└────┬────────────────────┘
     ↓
┌────────────────┐
│ Toast Success  │
│ "Login         │
│ successful!"   │
└────┬───────────┘
     ↓
┌──────────────┐
│ REDIRECT to  │
│ /my-account  │
└──────────────┘
```

## 3. Logout Flow

```
User on /my-account
        ↓
    Click Logout
    Button
        ↓
┌─────────────────┐
│ setActiveTab    │
│ ("logout")      │
└────┬────────────┘
     ↓
┌──────────────────────┐
│ useEffect detects    │
│ activeTab === logout │
└────┬─────────────────┘
     ↓
┌──────────────────┐
│ clearAuthData()  │
└────┬─────────────┘
     ↓
┌──────────────────────────┐
│ localStorage:            │
│ - Remove access_token    │
│ - Remove user            │
└────┬─────────────────────┘
     ↓
┌──────────────┐
│ REDIRECT to  │
│ / (home)     │
└──────────────┘
```

## 4. API Request Flow (with Interceptors)

```
Component calls API
        ↓
┌──────────────────────────────┐
│ Request Interceptor          │
│ (axiosConfig.ts)             │
└────┬─────────────────────────┘
     ↓
Check localStorage
for access_token
     ↓
┌──────────────┐
│ Token exists?│
└────┬─────────┘
     │
  ┌──┴──┐
  │     │
 YES    NO
  │     │
  ↓     ↓
Add    Don't add
Auth   Auth
Header Header
  │     │
  └──┬──┘
     ↓
┌──────────────────────────────┐
│ Send HTTP Request            │
│ POST /auth/customer/login    │
│ Content-Type: application/json
│ Authorization: Bearer {token}
└────┬─────────────────────────┘
     ↓
┌──────────────────────────────┐
│ BACKEND API RESPONSE         │
└────┬─────────────────────────┘
     ↓
┌──────────────────────────────┐
│ Response Interceptor         │
│ (axiosConfig.ts)             │
└────┬─────────────────────────┘
     ↓
Check Status Code
     ↓
┌──────────────┐
│ Status 401?  │
└────┬─────────┘
     │
  ┌──┴──┐
  │     │
 YES    NO
  │     │
  ↓     ↓
Clear Return
Auth Response
Data to
   │    Component
   ↓
Remove
access_token
from localStorage
   │
   ↓
Remove user
from localStorage
   │
   ↓
(Optional:
 Redirect to
 /signin)
```

## 5. Component State Machine

```
┌──────────────────────────────────────────────────────┐
│              SIGNIN/SIGNUP COMPONENT                 │
└──────────────────────────────────────────────────────┘

        ┌─────────────────────┐
        │ INITIAL STATE       │
        │ loading: false      │
        │ error: ""           │
        └──────────┬──────────┘
                   │
                   ↓
            User submits
            form
                   │
                   ↓
        ┌─────────────────────┐
        │ VALIDATING          │
        │ Check inputs        │
        └──┬──────────────┬───┘
           │              │
        ┌──┴──┐        ┌──┴──┐
        │     │        │     │
      FAIL  PASS      NO   YES
        │     │        │     │
        ↓     ↓        ↓     ↓
      ERROR LOADING   VALID  INVALID
        │     │        │     │
        │     ↓        │     │
        │   ┌────────────┐   │
        │   │ SUBMITTING │   │
        │   │ loading: T │   │
        │   │ error: "" │   │
        │   │ inputs: D │   │
        │   └─────┬──────┘   │
        │         │          │
        │  ┌──────┴──────┐   │
        │  │             │   │
        │ API         API    │
        │ Response    Fails  │
        │  │             │   │
        │  ↓             ↓   │
        │ ┌────────────────────┐
        │ │ SUCCESS            │
        │ │ - Store token      │
        │ │ - Show toast       │
        │ │ - Redirect         │
        │ │ - Clear form       │
        │ └────────────────────┘
        │
        ↓
        ┌────────────────────┐
        │ ERROR              │
        │ - Show error msg   │
        │ - Show toast       │
        │ - loading: false   │
        │ - inputs: enabled  │
        └────────────────────┘
```

## 6. Data Storage Architecture

```
┌──────────────────────────────────────────────────────┐
│              BROWSER LOCAL STORAGE                   │
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │ Key: "access_token"                            │ │
│  │ Value: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9" │ │
│  │ Used by: Request interceptor                   │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │ Key: "user"                                    │ │
│  │ Value: JSON string {                           │ │
│  │   "id": "uuid",                                │ │
│  │   "email": "user@example.com",                 │ │
│  │   "role": "customer",                          │ │
│  │   "customerId": 1,                             │ │
│  │   "vendorId": null                             │ │
│  │ }                                              │ │
│  │ Used by: MyAccount component                   │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
└──────────────────────────────────────────────────────┘
         ↑                              ↑
         │                              │
      Stored by                      Read by
      storeAuthData()                getStoredUser()
                                     getAuthToken()
         │                              │
         └──────────────┬───────────────┘
                        │
                   Auth Service
                  (authService.ts)
```

## 7. Component Hierarchy

```
App
├── Signin Component
│   ├── Form
│   │   ├── Email Input
│   │   ├── Password Input
│   │   └── Submit Button
│   ├── Error Alert
│   └── Toast Notification
│
├── Signup Component
│   ├── Form
│   │   ├── First Name Input
│   │   ├── Last Name Input
│   │   ├── Email Input
│   │   ├── Phone Input
│   │   ├── Password Input
│   │   ├── Confirm Password Input
│   │   └── Submit Button
│   ├── Error Alert
│   └── Toast Notification
│
└── MyAccount Component
    ├── Sidebar
    │   ├── Dashboard Button
    │   ├── Orders Button
    │   ├── Downloads Button
    │   ├── Addresses Button
    │   ├── Account Details Button
    │   └── Logout Button
    │       └── (triggers logout flow)
    └── Content Area
        └── (Tab content displays)
```

## 8. Error Handling Flow

```
API Call
   ↓
Try Block
   ↓
┌──────────────┐
│ API Response │
└────┬─────────┘
     │
     ↓
Success? (2xx)
     │
  ┌──┴──┐
  │     │
 YES    NO
  │     │
  ↓     ↓
Return Error
Response Caught
  │     │
  │     ↓
  │   Catch Block
  │     │
  │     ↓
  │   Extract Error Message
  │     │
  │     ↓
  │   Display Error:
  │   1. In form (setError)
  │   2. Toast (toast.error)
  │     │
  │     ↓
  │   Component catches
  │     │
  │     ↓
  │   User sees message
  │
  ↓
Success Handler
   │
   ↓
Store Data
(storeAuthData)
   │
   ↓
Show Success
Toast
   │
   ↓
Redirect
(router.push)
```

## 9. Environment Configuration Flow

```
.env.local
   │
   ├─ NEXT_PUBLIC_API_URL=http://localhost:3000
   │
   ↓
process.env.NEXT_PUBLIC_API_URL
   │
   ↓
axiosConfig.ts
   │
   ├─ baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
   │
   ↓
axios.create({ baseURL })
   │
   ↓
apiClient instance
   │
   ↓
Used by authService functions
   │
   ├─ loginCustomer()
   ├─ registerCustomer()
   │
   ↓
HTTP Requests to Backend
```

---

These diagrams help visualize:
- Authentication flows (signup, login, logout)
- API request/response cycle with interceptors
- Component state transitions
- Data storage and retrieval
- Error handling processes
- Component hierarchy
- Configuration flow

Use these as reference when debugging or onboarding new developers.
