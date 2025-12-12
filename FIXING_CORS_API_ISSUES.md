# Fixing CORS & API Issues

## Issue 1: CORS Error

**Error Message:**
```
Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource at http://localhost:3000/auth/customer/register. 
(Reason: CORS header 'Access-Control-Allow-Origin' missing). Status code: 404.
```

### Root Cause
Your backend API at `http://localhost:3000` is not configured to accept requests from your frontend.

### Solutions

#### Option 1: Enable CORS in Your Backend (Recommended)

If using Express.js (common Node.js backend):

```javascript
const cors = require('cors');
const app = express();

// Enable CORS for all requests
app.use(cors());

// Or enable CORS with specific options
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true,
  optionsSuccessStatus: 200
}));

// Make sure to add this BEFORE your routes
app.post('/auth/customer/register', (req, res) => {
  // Your registration logic
});
```

#### Option 2: Use Environment Variable for API URL

If frontend and backend are on the same port, update `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Verify in `src/lib/services/axiosConfig.ts` that it uses this variable.

#### Option 3: Run Backend with CORS Enabled

If using a different framework:

**NestJS:**
```typescript
const app = await NestFactory.create(AppModule);
app.enableCors();
await app.listen(3000);
```

**Django:**
```python
INSTALLED_APPS = [
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

---

## Issue 2: 404 Error on API Endpoint

**Error:** Status code: 404

This suggests the backend endpoint doesn't exist or the backend isn't running.

### Verify:
1. Backend is running on `http://localhost:3000`
2. Endpoint exists: `POST /auth/customer/register`
3. Endpoint exists: `POST /auth/customer/login`

### Test with curl:
```bash
curl -X POST http://localhost:3000/auth/customer/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","phone":"+1234567890","firstName":"John","lastName":"Doe"}'
```

---

## Issue 3: HTTP Security Warning

**Warning:** Password fields present on an insecure (http://) page

### Solution for Development:
This is normal for local development. For production, use HTTPS.

### For Testing:
- Ignore this warning in development
- Use HTTPS when deploying to production
- Update API URL to HTTPS in `.env.local` when deployed

```
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

---

## Checklist to Fix Issues

- [ ] **Backend is running?**
  ```bash
  # Check if backend is accessible
  curl http://localhost:3000/auth/customer/register
  ```

- [ ] **CORS is enabled?**
  - Add CORS middleware to backend
  - Allow origin: `http://localhost:3000`

- [ ] **API endpoints exist?**
  - `/auth/customer/register`
  - `/auth/customer/login`

- [ ] **Request payload is correct?**
  - Email, password, phone, firstName, lastName for register
  - Email, password for login

- [ ] **Content-Type header is set?**
  - Should be `application/json` (axios does this automatically)

---

## Quick Backend Setup Examples

### Express.js with CORS

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Register endpoint
app.post('/auth/customer/register', (req, res) => {
  const { email, password, phone, firstName, lastName } = req.body;
  
  // TODO: Validate and save to database
  
  res.json({
    statusCode: 201,
    data: {
      access_token: 'eyJhbGci...',
      user: {
        id: '123',
        email: email,
        role: 'customer'
      }
    }
  });
});

// Login endpoint
app.post('/auth/customer/login', (req, res) => {
  const { email, password } = req.body;
  
  // TODO: Validate credentials
  
  res.json({
    statusCode: 200,
    data: {
      access_token: 'eyJhbGci...',
      user: {
        id: '123',
        email: email,
        role: 'customer',
        customerId: 1,
        vendorId: null
      }
    }
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

### NestJS with CORS

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });
  
  await app.listen(3000);
}
bootstrap();
```

---

## Testing the Fix

1. **Start backend first:**
   ```bash
   npm run start  # or appropriate command for your backend
   ```

2. **Start frontend:**
   ```bash
   npm run dev
   ```

3. **Test registration:**
   - Go to http://localhost:3000/signup
   - Fill in form and submit
   - Check browser console (F12) for errors
   - Check Network tab to see API response

4. **If still seeing CORS error:**
   - Verify backend CORS config
   - Check backend is running on port 3000
   - Try accessing `http://localhost:3000` directly in browser

---

## Debug Steps

### 1. Check Backend is Running
```bash
# In a terminal, check if port 3000 is in use
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux
```

### 2. Test API Directly
```bash
curl http://localhost:3000/auth/customer/register
```

Should return response (not 404 if endpoint exists)

### 3. Check Console Errors
- Open DevTools (F12)
- Go to Console tab
- Look for error messages
- Check Network tab for failed requests

### 4. Verify Request Payload
```javascript
// In browser console
const payload = {
  email: "test@example.com",
  password: "password123",
  phone: "+1234567890",
  firstName: "John",
  lastName: "Doe"
};
console.log(JSON.stringify(payload));
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| 404 on register endpoint | Backend endpoint doesn't exist |
| CORS error | Enable CORS in backend |
| Timeout | Backend not running |
| 500 error | Backend error - check server logs |
| Request not sending | Check axiosConfig.ts has correct base URL |

---

## Next Steps

1. Configure CORS in your backend
2. Ensure API endpoints are available
3. Test with curl or Postman first
4. Then test from frontend

Once CORS is fixed, authentication should work properly!
