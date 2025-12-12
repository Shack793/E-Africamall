# Testing Guide - E-AfricaMall Customer Authentication

## Prerequisites
- Backend API running on `http://localhost:3000`
- Frontend running on `http://localhost:3000` (or configured port)
- Node modules installed: `npm install`

## Test Scenarios

### Scenario 1: New Customer Registration

**Steps:**
1. Navigate to `http://localhost:3000/signup`
2. Fill in the form:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `john.doe@example.com`
   - Phone: `+1234567890`
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Create Account"

**Expected Results:**
- Success toast notification appears
- Page redirects to `/my-account`
- User data is stored in localStorage
- JWT token is stored in localStorage

**Verify in Browser DevTools:**
```javascript
// Open Console (F12) and run:
localStorage.getItem('access_token') // Should return JWT
localStorage.getItem('user') // Should return user object
JSON.parse(localStorage.getItem('user')) // Pretty print user
```

---

### Scenario 2: Customer Login

**Steps:**
1. Clear localStorage (optional): `localStorage.clear()`
2. Navigate to `http://localhost:3000/signin`
3. Fill in the form:
   - Email: `john.doe@example.com`
   - Password: `password123`
4. Click "Sign in to account"

**Expected Results:**
- Success toast notification appears
- Page redirects to `/my-account`
- User data is stored in localStorage
- JWT token is stored in localStorage

**Verify in Browser DevTools:**
```javascript
localStorage.getItem('access_token')
JSON.parse(localStorage.getItem('user'))
```

---

### Scenario 3: Failed Login (Invalid Credentials)

**Steps:**
1. Navigate to `http://localhost:3000/signin`
2. Fill in the form:
   - Email: `invalid@example.com`
   - Password: `wrongpassword`
3. Click "Sign in to account"

**Expected Results:**
- Error message appears in red box above form
- Error toast notification appears
- Page does NOT redirect
- localStorage remains unchanged

**Check Console:**
- Error message should be visible in browser console

---

### Scenario 4: Validation Errors

#### Registration - Empty Fields
**Steps:**
1. Navigate to `/signup`
2. Leave some fields empty
3. Click "Create Account"

**Expected Results:**
- Error message: "All fields are required"
- No API call is made
- Form remains on same page

#### Registration - Password Mismatch
**Steps:**
1. Navigate to `/signup`
2. Fill all fields but:
   - Password: `password123`
   - Confirm Password: `different123`
3. Click "Create Account"

**Expected Results:**
- Error message: "Passwords do not match"
- No API call is made

#### Registration - Short Password
**Steps:**
1. Navigate to `/signup`
2. Fill all fields but password: `123`
3. Click "Create Account"

**Expected Results:**
- Error message: "Password must be at least 6 characters"
- No API call is made

#### Login - Empty Fields
**Steps:**
1. Navigate to `/signin`
2. Leave fields empty
3. Click "Sign in to account"

**Expected Results:**
- Error message: "Please enter both email and password"
- No API call is made

---

### Scenario 5: Logout

**Steps:**
1. Make sure you're logged in (on `/my-account`)
2. Scroll down to the left sidebar
3. Click "Logout" button

**Expected Results:**
- localStorage is cleared
- Page redirects to home page (`/`)
- User is no longer authenticated

**Verify in Browser DevTools:**
```javascript
localStorage.getItem('access_token') // Should be null
localStorage.getItem('user') // Should be null
```

---

### Scenario 6: Session Persistence

**Steps:**
1. Log in at `/signin`
2. Verify redirected to `/my-account`
3. Refresh the page (F5)
4. Stay on `/my-account`

**Expected Results:**
- Page doesn't redirect
- User data is still loaded
- User remains logged in

**Why:** localStorage persists across page refreshes

---

### Scenario 7: Auto-Redirect Already Logged In Users

**Steps:**
1. Log in at `/signin`
2. Navigate to `/signin` again

**Current Behavior:** 
- You can view the login form (future enhancement: auto-redirect)

**Future Enhancement:**
```typescript
// Could add this to Signin/Signup components:
useEffect(() => {
  if (isAuthenticated()) {
    router.push('/my-account');
  }
}, []);
```

---

### Scenario 8: API Request with Token

**Steps:**
1. Log in successfully
2. Open DevTools Network tab
3. Navigate to any protected page or make an API call
4. Check the request headers

**Expected Results:**
- Authorization header present: `Authorization: Bearer {token}`
- Token matches what's in localStorage

**In DevTools Network tab:**
```
Headers > Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

### Scenario 9: 401 Response Handling

**Steps (Requires API Modification):**
1. Log in successfully
2. Manually expire the token in localStorage:
   ```javascript
   localStorage.setItem('access_token', 'invalid-token')
   ```
3. Make an API call that requires authentication

**Expected Results:**
- 401 Unauthorized response
- localStorage is cleared
- User is logged out
- Could redirect to login (future enhancement)

---

## Network Testing

### Monitor API Calls

1. Open DevTools (F12)
2. Go to Network tab
3. Perform login/registration
4. Check the requests:

#### Registration Request
```
POST /auth/customer/register HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login Request
```
POST /auth/customer/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

#### Expected Response (Success)
```json
{
  "statusCode": 200,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "9385847e-8eb2-497f-845e-6e51d951e10d",
      "email": "john.doe@example.com",
      "role": "customer",
      "customerId": 1,
      "vendorId": null
    }
  }
}
```

---

## Browser Console Testing

```javascript
// Check if authenticated
import { isAuthenticated } from '@/lib/services/authService';
isAuthenticated() // true/false

// Get current user
import { getStoredUser } from '@/lib/services/authService';
getStoredUser() // Returns user object or null

// Get auth token
import { getAuthToken } from '@/lib/services/authService';
getAuthToken() // Returns token string or null

// Manual logout
import { clearAuthData } from '@/lib/services/authService';
clearAuthData()

// Check localStorage
localStorage // Shows all stored data
```

---

## Debugging Tips

### Issue: "Cannot POST /auth/customer/register"
- Backend not running
- Wrong API URL in `.env.local`
- Check Network tab for actual endpoint being called

### Issue: "Unexpected token < in JSON"
- API returning HTML error page instead of JSON
- Check backend logs
- Verify API is running

### Issue: Token not sent with requests
- Check Network tab > Request Headers
- Verify `Authorization` header is present
- Token might be invalid/expired

### Issue: "No 'Access-Control-Allow-Origin' header"
- Backend CORS not configured
- Check backend CORS settings
- Verify API URL matches browser origin

### Issue: Form inputs disabled after submission
- Check if API is still pending
- Network tab should show request in progress
- Check for console errors

---

## Performance Testing

### Measure API Response Time

```javascript
// In console:
const start = performance.now();
// Make API call
const end = performance.now();
console.log(`Response time: ${end - start}ms`);
```

### Check localStorage Size

```javascript
let size = 0;
for (let key in localStorage) {
  size += localStorage[key].length;
}
console.log(`localStorage size: ${size} bytes`);
```

---

## Cleanup

To reset testing state:

```javascript
// Clear all stored data
localStorage.clear()

// Or just clear auth data
localStorage.removeItem('access_token')
localStorage.removeItem('user')
```

---

## Checklist for Production

- [ ] API URL configured correctly
- [ ] CORS enabled on backend
- [ ] JWT token expiration set appropriately
- [ ] Error messages don't leak sensitive info
- [ ] Password fields use proper input type
- [ ] HTTPS enabled (if deployed)
- [ ] Token refresh mechanism implemented
- [ ] Rate limiting enabled on backend
- [ ] Input validation on both client and server
- [ ] Security headers configured
