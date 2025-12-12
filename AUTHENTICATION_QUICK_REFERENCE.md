# Quick Reference Guide - Authentication

## File Locations

### API Services
- `src/lib/services/axiosConfig.ts` - Axios configuration and interceptors
- `src/lib/services/authService.ts` - Authentication functions

### Updated Components
- `src/components/Auth/Signin/index.tsx` - Login form
- `src/components/Auth/Signup/index.tsx` - Registration form
- `src/components/MyAccount/index.tsx` - User dashboard and logout

### Configuration
- `.env.local` - API base URL configuration
- `package.json` - Dependencies (includes axios)

## Key Functions

### From `authService.ts`

```typescript
// Login
import { loginCustomer, storeAuthData } from '@/lib/services/authService';

const response = await loginCustomer({ email, password });
storeAuthData(response); // Store token and user

// Register
import { registerCustomer } from '@/lib/services/authService';

const response = await registerCustomer({ 
  email, password, phone, firstName, lastName 
});
storeAuthData(response);

// Get user data
import { getStoredUser } from '@/lib/services/authService';
const user = getStoredUser(); // Returns user object

// Get auth token
import { getAuthToken } from '@/lib/services/authService';
const token = getAuthToken();

// Check if authenticated
import { isAuthenticated } from '@/lib/services/authService';
if (isAuthenticated()) {
  // User is logged in
}

// Logout
import { clearAuthData } from '@/lib/services/authService';
clearAuthData(); // Clears token and user data
```

## LocalStorage Structure

### access_token
```
localStorage.getItem('access_token')
// Returns: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### user
```
localStorage.getItem('user')
// Returns: JSON string with structure:
{
  "id": "9385847e-8eb2-497f-845e-6e51d951e10d",
  "email": "john.customer@example.com",
  "role": "customer",
  "customerId": 1,
  "vendorId": null
}
```

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## API Interceptors

### Request Interceptor
- Automatically adds `Authorization: Bearer {token}` header to all requests
- Only if token exists in localStorage

### Response Interceptor
- Clears auth data (token + user) on 401 responses
- Allows retry of authentication

## Form Features

### Signin Form
- Email validation
- Password field
- Loading state during submission
- Error display
- Toast notifications
- Disabled inputs during loading

### Signup Form
- First Name & Last Name (separate fields)
- Email validation
- Phone number field
- Password field
- Password confirmation field
- Password strength validation (min 6 chars)
- Password match validation
- Loading state during submission
- Error display
- Toast notifications
- Disabled inputs during loading

## Error Handling

Errors are caught and displayed in two ways:

1. **In-form error message** (red box above form)
2. **Toast notification** (popup notification)

## Testing

To test the authentication:

1. **Register**: Go to `/signup` and create a new account
2. **Login**: Go to `/signin` and login with your credentials
3. **Dashboard**: You'll be redirected to `/my-account`
4. **Logout**: Click the Logout button in the sidebar

## Common Issues & Solutions

### "Network Error" or "Cannot POST /auth/customer/register"
- Check if backend is running on `http://localhost:3000`
- Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`

### Token not persisting after page refresh
- Check browser localStorage: `Application > Local Storage > http://localhost:3000`
- Look for `access_token` and `user` keys

### Inputs appear disabled
- Wait for API response (check network tab in DevTools)
- Look for console errors

### Redirect not working
- Check browser console for errors
- Verify `/my-account` page exists
- Check router configuration

## Development Notes

- Uses `react-hot-toast` for notifications (already installed)
- Uses `next/navigation` for client-side routing
- Client component: Uses `"use client"` directive
- TypeScript types defined in `authService.ts`
- Supports both web and SSR environments (checks `typeof window`)
