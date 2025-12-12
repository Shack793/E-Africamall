# Developer Documentation - Authentication System

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    React Components                          │
│  ┌──────────────┐        ┌──────────────┐                  │
│  │   Signin     │        │   Signup     │  User Interface  │
│  │ Component    │        │ Component    │                  │
│  └──────┬───────┘        └──────┬───────┘                  │
│         │                       │                           │
└─────────┼───────────────────────┼───────────────────────────┘
          │                       │
          └───────────┬───────────┘
                      │
          ┌───────────▼──────────────┐
          │  authService.ts          │
          │  - loginCustomer()       │
          │  - registerCustomer()    │
          │  - storeAuthData()       │
          │  - getStoredUser()       │
          │  - clearAuthData()       │
          └───────────┬──────────────┘
                      │
          ┌───────────▼──────────────┐
          │  axiosConfig.ts          │
          │  - apiClient instance    │
          │  - Request interceptor   │
          │  - Response interceptor  │
          └───────────┬──────────────┘
                      │
          ┌───────────▼──────────────┐
          │  HTTP Requests           │
          │  - Bearer Token Included │
          │  - JSON Content Type     │
          └───────────┬──────────────┘
                      │
          ┌───────────▼──────────────────────┐
          │  Backend API (localhost:3000)    │
          │  ┌────────────────────────────┐  │
          │  │ /auth/customer/register    │  │
          │  │ /auth/customer/login       │  │
          │  └────────────────────────────┘  │
          └────────────────────────────────────┘
                      │
          ┌───────────▼──────────────┐
          │   localStorage            │
          │  - access_token          │
          │  - user (JSON)           │
          └──────────────────────────┘
```

## File Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Signin/
│   │   │   └── index.tsx          [MODIFIED]
│   │   └── Signup/
│   │       └── index.tsx          [MODIFIED]
│   └── MyAccount/
│       └── index.tsx              [MODIFIED]
├── lib/
│   └── services/
│       ├── axiosConfig.ts         [NEW]
│       └── authService.ts         [NEW]
└── types/
    └── auth.ts                    [NEW]

Root files:
├── .env.local                     [NEW]
├── AUTHENTICATION_IMPLEMENTATION.md [NEW]
├── AUTHENTICATION_QUICK_REFERENCE.md [NEW]
└── TESTING_GUIDE.md               [NEW]
```

## Module Dependencies

```typescript
// Components depend on:
import { loginCustomer, registerCustomer, storeAuthData, clearAuthData, getStoredUser } 
  from '@/lib/services/authService'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

// authService depends on:
import apiClient from './axiosConfig'

// axiosConfig depends on:
import axios from 'axios'
```

## State Management Flow

### Login Flow (Signin Component)

```typescript
Initial State:
- email: ""
- password: ""
- loading: false
- error: ""

On Form Submit:
1. e.preventDefault()
2. Validate inputs
3. setLoading(true)
4. Call loginCustomer(email, password)
   │
   └─ axiosConfig sends POST to /auth/customer/login
      │
      └─ Backend validates credentials
         │
         ├─ Success → Returns { access_token, user }
         │
         └─ Error → Throws error message

5a. On Success:
    - storeAuthData(response)
      - localStorage['access_token'] = response.data.access_token
      - localStorage['user'] = JSON.stringify(response.data.user)
    - toast.success("Login successful!")
    - router.push('/my-account')

5b. On Error:
    - setError(errorMsg)
    - toast.error(errorMsg)
    - setLoading(false) → Inputs enabled again

Finally:
- setLoading(false)
```

### Registration Flow (Signup Component)

```typescript
Initial State:
- firstName: ""
- lastName: ""
- email: ""
- phone: ""
- password: ""
- confirmPassword: ""
- loading: false
- error: ""

Validation (before API call):
1. All fields required
2. Passwords must match
3. Password min 6 characters

On Form Submit:
1. e.preventDefault()
2. Validate all conditions above
3. setLoading(true)
4. Call registerCustomer({ email, password, phone, firstName, lastName })
   │
   └─ axiosConfig sends POST to /auth/customer/register
      │
      └─ Backend validates and creates user
         │
         ├─ Success → Returns { access_token, user }
         │
         └─ Error → Throws error message

5a. On Success:
    - storeAuthData(response)
    - toast.success("Registration successful!")
    - router.push('/my-account')

5b. On Error:
    - setError(errorMsg)
    - toast.error(errorMsg)
    - setLoading(false)

Finally:
- setLoading(false)
```

### Logout Flow (MyAccount Component)

```typescript
Initial State:
- activeTab: "dashboard"

On Logout Button Click:
1. setActiveTab("logout")

useEffect watches activeTab:
- If activeTab === "logout":
  1. clearAuthData()
     - localStorage.removeItem('access_token')
     - localStorage.removeItem('user')
  2. router.push('/')
```

## Interceptor Logic

### Request Interceptor (Before API Call)

```typescript
if (localStorage.access_token exists) {
  Add header: Authorization: Bearer {token}
}

Send request
```

### Response Interceptor (After API Call)

```typescript
if (response.status === 401) {
  Unauthorized - Token expired or invalid
  
  clearAuthData()
  - localStorage.clear()
}

Return response
```

## Error Handling Strategy

```
Try-Catch Block:

try {
  apiCall()
} catch (error) {
  Extract message:
    - error.response?.data?.message (from API)
    - "Default error message" (fallback)
  
  Display in two places:
    1. setError(message)        → Shows in form
    2. toast.error(message)     → Shows notification
}
```

## localStorage Data Structure

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
  "user": "{\"id\":\"9385847e-8eb2-497f-845e-6e51d951e10d\",\"email\":\"john.doe@example.com\",\"role\":\"customer\",\"customerId\":1,\"vendorId\":null}"
}
```

## API Response Parsing

### Successful Response

```json
{
  "statusCode": 200,
  "data": {
    "access_token": "eyJ...",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "role": "customer",
      "customerId": 1,
      "vendorId": null
    }
  }
}
```

### Error Response

```json
{
  "statusCode": 400,
  "message": "Invalid credentials",
  "error": "BAD_REQUEST"
}
```

## Type Safety

All types defined in `src/types/auth.ts`:

```typescript
interface RegisterPayload
interface LoginPayload
interface User
interface AuthResponse
interface AuthError
interface StoredAuthData
interface FormState
interface LoginFormState
interface SignupFormState
```

## Performance Considerations

### Optimizations
- Lazy load auth service (only used in Auth components)
- localStorage is synchronous but small (< 10KB)
- Interceptors are singleton (created once)
- No circular dependencies

### Future Improvements
- Implement token refresh tokens
- Add loading skeletons
- Debounce API calls
- Implement offline support

## Security Considerations

### Current Implementation
- ✅ JWT stored in localStorage (standard for SPAs)
- ✅ Bearer token in Authorization header
- ✅ HTTPS ready (configurable API URL)
- ✅ Input validation on client
- ✅ Error messages don't expose sensitive data

### Recommendations
- [ ] Implement CSRF protection
- [ ] Add rate limiting on client-side
- [ ] Use httpOnly cookies for tokens (requires backend change)
- [ ] Implement token rotation
- [ ] Add input sanitization
- [ ] Implement brute-force protection

## Testing Strategy

See `TESTING_GUIDE.md` for:
- Manual testing scenarios
- Network testing
- Console testing
- Performance testing
- Debugging tips

## Future Enhancements

1. **Protected Routes**
   ```typescript
   // Create ProtectedRoute component
   if (!isAuthenticated()) redirect('/signin')
   ```

2. **Refresh Token**
   ```typescript
   // Implement token refresh mechanism
   if (token expired) refresh_token()
   ```

3. **Remember Me**
   ```typescript
   // Store email in localStorage
   // Auto-fill login form
   ```

4. **Social Login**
   ```typescript
   // Google OAuth
   // GitHub OAuth
   ```

5. **Password Reset**
   ```typescript
   // Forgot password form
   // Email verification
   // Reset token
   ```

6. **Two-Factor Authentication**
   ```typescript
   // SMS verification
   // TOTP (Google Authenticator)
   ```

7. **User Profile Management**
   ```typescript
   // Update profile
   // Change password
   // Manage addresses
   ```

## Maintenance

### Regular Tasks
- [ ] Monitor token expiration times
- [ ] Review error logs
- [ ] Update dependencies
- [ ] Verify CORS configuration
- [ ] Test API endpoints

### Migration Guide (if needed)
- Export user data from localStorage
- Create migration script
- Test with staging environment
- Deploy without breaking existing sessions

## Troubleshooting Reference

| Issue | Cause | Solution |
|-------|-------|----------|
| 401 errors | Token expired | Clear localStorage and re-login |
| CORS errors | Backend not configured | Enable CORS in backend |
| 404 endpoints | Wrong API URL | Check `.env.local` |
| Validation errors | Empty/invalid fields | Check form validation |
| State not updating | Component not re-rendering | Use console.log to debug |

## Related Files

- `AUTHENTICATION_IMPLEMENTATION.md` - Implementation details
- `AUTHENTICATION_QUICK_REFERENCE.md` - Quick API reference
- `TESTING_GUIDE.md` - Testing procedures
- `src/types/auth.ts` - TypeScript type definitions
