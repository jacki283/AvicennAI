# AvicennAI Healthcare Assistant - Beginner's Guide

**For developers new to full-stack applications and authentication systems**

---

## 📚 Table of Contents

1. [Core Concepts](#core-concepts)
2. [Authentication Explained](#authentication-explained)
3. [Database Basics](#database-basics)
4. [API Communication](#api-communication)
5. [Onboarding Flow](#onboarding-flow)
6. [Common Questions](#common-questions)
7. [Debugging Tips](#debugging-tips)

---

## Core Concepts

### What is a Full-Stack Application?

A full-stack app has two main parts:

```
┌─────────────────────────────────────────────────────────┐
│                  FRONTEND (React)                       │
│  - What users see and interact with                     │
│  - Runs in web browser                                  │
│  - Components: Login, Signup, Chatbot UI               │
└──────────────────┬──────────────────────────────────────┘
                   │ HTTP/API calls
                   ↓
┌─────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js)                      │
│  - Handles business logic                               │
│  - Validates data                                       │
│  - Communicates with database                           │
│  - Provides API endpoints                               │
└──────────────────┬──────────────────────────────────────┘
                   │ database queries
                   ↓
┌─────────────────────────────────────────────────────────┐
│                 DATABASE (MongoDB)                      │
│  - Stores all user data                                 │
│  - Permanent storage                                    │
│  - Collections: Users, Profiles                         │
└─────────────────────────────────────────────────────────┘
```

**Example:** When you sign up, the frontend sends your data to the backend, which validates it, hashes your password, saves to MongoDB, and returns a token.

---

## Authentication Explained

### What is Authentication?

Authentication = **Proving who you are**

```
WITHOUT Authentication:
- Anyone could access anyone's medical data
- No control over who uses the app
- Security nightmare!

WITH Authentication:
- Only YOU can access YOUR data
- Password proves your identity
- System tracks who is logged in
```

### JWT (JSON Web Token) - The ID Card

Think of JWT as a digital ID card:

```
┌────────────────────────────────────────────┐
│ JWT TOKEN (Digital ID Card)                │
├────────────────────────────────────────────┤
│ Header: { "alg": "HS256", "typ": "JWT" }   │
│ Payload: { "id": "user123", "exp": 1234 }  │
│ Signature: (encrypted using secret key)    │
└────────────────────────────────────────────┘

eyJhbGc... (encoded header)
.eyJpZC... (encoded payload)
.TJVA9... (encoded signature/proof)
```

**When you login:**
1. Backend verifies password ✓
2. Backend creates JWT token
3. Frontend stores token
4. Frontend includes token in future requests
5. Backend verifies token = proves you're still you

### Password Hashing - Securing Passwords

```
WRONG WAY (Never do this!):
User Password: "MyPassword123"
Stored in DB: "MyPassword123"  ❌ If hacked, password is exposed!

RIGHT WAY (bcryptjs):
User Password: "MyPassword123"
After hashing: "$2b$10$N9qo8uLO...abc123"  ✓ Even we can't read it!

Verification process:
├─ User enters: "MyPassword123"
├─ System hashes it: "$2b$10$N9qo8uLO..."
└─ Compares with stored: "$2b$10$N9qo8uLO..." → MATCH ✓
```

---

## Database Basics

### MongoDB vs SQL

```
MONGODB (What we use):
┌──────────────────┐
│ Collection: Users│
├──────────────────┤
│ Document 1:      │
│ {                │
│   name: "John",  │
│   age: 35,       │
│   email: "..." │
│ }                │
│                  │
│ Document 2:      │
│ {                │
│   name: "Jane",  │
│   age: 28,       │
│   email: "..."   │
│ }                │
└──────────────────┘

SQL (Different approach):
┌──────────────────┐
│ Table: users     │
├─────┬──────┬─────┤
│ id  │ name │ age │
├─────┼──────┼─────┤
│  1  │ John │ 35  │
│  2  │ Jane │ 28  │
└─────┴──────┴─────┘
```

### Our Database Structure

```
COLLECTION: users
├─ _id (auto-generated ID)
├─ firstName: "John"
├─ lastName: "Doe"
├─ email: "john@example.com"
├─ password: "$2b$10$hashed..." (encrypted)
├─ lastLogin: 2024-01-27
├─ createdAt: 2024-01-20
└─ updatedAt: 2024-01-27

COLLECTION: userprofiles
├─ _id (auto-generated ID)
├─ userId: "507f1f77bcf86cd799439011" (link to user)
├─ age: 35
├─ hasDisease: true
├─ diseases: [
│    { name: "Diabetes", diagnosedYear: 2018 },
│    { name: "Hypertension", diagnosedYear: 2020 }
│  ]
├─ medications: [
│    { name: "Metformin", dosage: "500mg", frequency: "Twice daily" }
│  ]
├─ country: "United States"
├─ bloodType: "O+"
├─ createdAt: 2024-01-21
└─ updatedAt: 2024-01-21
```

---

## API Communication

### What is an API?

API = **Application Programming Interface** (a way for apps to talk)

```
Think of a restaurant:
- FRONTEND = Customer at table
- API = Waiter
- BACKEND = Kitchen
- DATABASE = Food storage

Customer wants dinner:
1. Customer tells waiter (API request)
2. Waiter tells kitchen (backend processes)
3. Kitchen gets ingredients (database query)
4. Kitchen prepares food (logic)
5. Waiter brings food back (API response)
6. Customer receives dinner
```

### HTTP Methods

```
GET  = Retrieve data
       Example: Get my profile
       API: GET /api/user/profile

POST = Create new data
       Example: Create account
       API: POST /api/auth/signup

PUT  = Update existing data
       Example: Update profile
       API: PUT /api/user/profile

DELETE = Remove data
        Example: Delete account
        API: DELETE /api/auth/account
```

### Request & Response Structure

```
REQUEST (Frontend → Backend):
┌──────────────────────────────────────────┐
│ Method: POST                              │
│ URL: http://localhost:5000/api/auth/signup
│ Headers:                                 │
│   Content-Type: application/json         │
│   Authorization: Bearer eyJhbGc...       │
│ Body:                                    │
│ {                                        │
│   "firstName": "John",                   │
│   "lastName": "Doe",                     │
│   "email": "john@example.com",           │
│   "password": "SecurePass123"            │
│ }                                        │
└──────────────────────────────────────────┘

RESPONSE (Backend → Frontend):
┌──────────────────────────────────────────┐
│ Status: 201 Created                      │
│ Body:                                    │
│ {                                        │
│   "success": true,                       │
│   "message": "User created successfully",│
│   "token": "eyJhbGc...",                 │
│   "user": {                              │
│     "id": "507f...",                     │
│     "firstName": "John",                 │
│     "lastName": "Doe",                   │
│     "email": "john@example.com"          │
│   }                                      │
│ }                                        │
└──────────────────────────────────────────┘
```

### Status Codes Explained

```
200 OK           → Everything is fine, data included
201 Created      → New resource successfully created
400 Bad Request  → Frontend sent wrong data (validation error)
401 Unauthorized → Not logged in or invalid token
409 Conflict     → Email already exists
500 Server Error → Backend problem (rare)
```

---

## Onboarding Flow

### Step-by-Step Process

```
STEP 1: SIGNUP
┌───────────────────────────────────────────┐
│ User fills form:                          │
│ - First Name                              │
│ - Last Name                               │
│ - Email                                   │
│ - Password                                │
│ - Confirm Password                        │
│                                           │
│ Frontend validates:                       │
│ ✓ No empty fields                        │
│ ✓ Email format correct                   │
│ ✓ Password at least 8 characters         │
│ ✓ Passwords match                        │
│                                           │
│ Backend validates again:                  │
│ ✓ All validations above                  │
│ ✓ Email not already in database          │
│                                           │
│ Result: Token generated, stored locally   │
└───────────────────────────────────────────┘
         │
         ▼ (Redirect)
STEP 2: ONBOARDING (4 steps)
┌───────────────────────────────────────────┐
│ Step 1: Age                               │
│ ├─ Input: Number (1-150)                 │
│ └─ Why: Doctors consider age             │
│                                           │
│ Step 2: Medical History                   │
│ ├─ Question: Do you have diseases?       │
│ ├─ If yes: Add disease names + year      │
│ ├─ Add medications (with dosage)         │
│ └─ Why: AI needs context about you       │
│                                           │
│ Step 3: Location & Blood Type            │
│ ├─ Country: Required for regional info   │
│ └─ Blood Type: Optional but helpful      │
│                                           │
│ Step 4: Review                           │
│ ├─ Show all entered data                 │
│ ├─ Confirm is correct                    │
│ └─ Final submit to database              │
│                                           │
│ Backend: Create UserProfile with userId  │
│ Result: Profile saved successfully       │
└───────────────────────────────────────────┘
         │
         ▼ (Redirect)
STEP 3: CHATBOT
┌───────────────────────────────────────────┐
│ User can now:                             │
│ ✓ Ask health questions                   │
│ ✓ Upload medical reports                 │
│ ✓ Get personalized advice                │
│                                           │
│ AI has context:                          │
│ "John, 35, Diabetes since 2018,          │
│  takes Metformin, in United States"       │
│                                           │
│ Result: Better, safer health advice      │
└───────────────────────────────────────────┘
```

---

## Common Questions

### Q1: Where does my password go?

```
YOUR DEVICE (Frontend):
user types password: "MyPassword123"
↓
Password sent to backend via HTTPS (encrypted in transit)
↓

BACKEND (Node.js):
receives: "MyPassword123"
↓
bcryptjs hashes it: "$2b$10$N9qo8uLO..."
↓
stores HASH in database (NOT plain password)
↓

DATABASE (MongoDB):
saved: "$2b$10$N9qo8uLO..." ✓ (even if hacked, password is protected)
```

### Q2: What is localStorage?

```
localStorage = Small storage in your browser for each website

ANALOGY:
- Your browser = House
- Each website = Room
- localStorage = Notebook in that room

WHAT WE STORE:
localStorage.setItem('authToken', 'eyJhbGc...')
└─ An encrypted token that proves you're logged in

SECURITY:
- Only accessible from same website
- If you log out: item is deleted
- If browser closed: token still there (for auto-login)
- If computer stolen: token is still protected by HTTPS
```

### Q3: Why password hashin is important?

```
SCENARIO: Hacker gets into database

SCENARIO A: Password NOT hashed
├─ Hacker sees: john@example.com : "MyPassword123"
├─ John probably uses same password elsewhere
├─ Hacker tries password on Gmail: SUCCESS!
├─ Hacker accesses all John's email
└─ DISASTER! 😱

SCENARIO B: Password IS hashed
├─ Hacker sees: john@example.com : "$2b$10$N9qo8uLO..."
├─ Can't reverse the hash (one-way encryption)
├─ Can't guess password (would need to test billions)
├─ Can't use password for other sites
└─ John is safe! ✓
```

### Q4: How does token expiration work?

```
TOKEN LIFECYCLE:

User login:
├─ Token generated with exp: 2024-02-03
├─ Frontend stores token
└─ Token is VALID

Token usage (within 7 days):
├─ User makes request with token
├─ Backend checks: exp date > today?
├─ YES → Request allowed
└─ Token is VALID

After 7 days:
├─ User makes request with token
├─ Backend checks: exp date > today?
├─ NO → "Token expired"
├─ Request rejected
└─ User must login again
```

### Q5: Why send medical profile to chatbot?

```
WITHOUT context:
User: "I have chest pain"
AI: "Chest pain can be caused by..."
└─ Generic response ❌

WITH context:
System: "User is 35, has hypertension, takes Lisinopril"
User: "I have chest pain"
AI: "Given your hypertension history, you should see a
     cardiologist immediately. Your blood pressure
     medication (Lisinopril) can cause some side effects.
     Call 911 if experiencing other symptoms."
└─ Personalized, safer response ✓
```

---

## Debugging Tips

### Issue: "Cannot read property 'token' of undefined"

**What it means:** API response doesn't have 'token' field

**Check:**
```javascript
// In browser console, after API call:
console.log(response);  // See what was actually returned

// Also check:
- Is backend running? (http://localhost:5000)
- Is /auth/signup endpoint working?
- Did validation fail? (check response.message)
```

### Issue: "Cannot set property 'authToken' of undefined"

**What it means:** localStorage is not available

**Check:**
```javascript
// Verify localStorage exists:
if (typeof(Storage) !== "undefined") {
  console.log("localStorage available");
} else {
  console.log("localStorage NOT available");  // Private browsing?
}
```

### Issue: "Network error"

**What it means:** Frontend can't reach backend

**Check:**
1. Is backend running? `npm start` in `/backend`
2. Correct port? (default 5000)
3. Correct URL in frontend? `.env` file
4. Correct API_URL? Should be `http://localhost:5000/api`

### Issue: "JWT malformed" or "Invalid token"

**What it means:** Token format is wrong

**Check:**
```javascript
// Token should be in Authorization header as:
Authorization: Bearer eyJhbGc...

// NOT:
Authorization: eyJhbGc...  // Missing "Bearer"
Authorization: "eyJhbGc..."  // Extra quotes
```

### Issue: "Email already registered"

**What it means:** User with that email already exists

**Solution:**
- Use different email for testing
- Or delete user from MongoDB and retry

```javascript
// In MongoDB:
db.users.deleteOne({ email: "test@example.com" })
```

### Issue: CORS error in browser console

**What it means:** Frontend and backend are not configured to communicate

**Check:**
```javascript
// In backend server.js:
app.use(cors());  // Must be added

// Or more specific:
app.use(cors({
  origin: 'http://localhost:5173'  // Frontend URL
}));
```

### Debugging Checklist

```
Before contacting support, check:

□ Backend running? npm run dev (or npm start)
□ Frontend running? npm run dev
□ MongoDB running? (if offline, check mongod)
□ .env files configured correctly?
□ Port numbers correct? (Frontend 5173, Backend 5000)
□ API_URL correct in frontend?
□ JWT_SECRET in .env?
□ Google Gemini API key valid?
□ Network errors in console?
□ Typos in code?
□ File saved? (auto-save might be off)

If still stuck:
- Check backend logs: terminal running npm start
- Check browser console: F12 → Console tab
- Check network tab: F12 → Network tab → see failed requests
```

---

## Key Files to Understand

### Frontend Entry Points

**[App.tsx](App.tsx)** - Main app, handles page routing
```
Main component that shows different pages based on state:
- Landing page
- Login page
- Signup page
- Onboarding page
- Chatbot page
```

**[types.ts](types.ts)** - TypeScript definitions
```
Defines data types for entire app:
- User data structure
- Message structure
- Profile structure
```

**[components/SignUp.tsx](components/SignUp.tsx)** - Registration form
```
User fills and submits registration form
```

**[components/Onboarding.tsx](components/Onboarding.tsx)** - Health profile setup
```
4-step form collecting medical information
```

**[components/ChatInterface.tsx](components/ChatInterface.tsx)** - Chatbot UI
```
Shows messages, sends to AI, displays responses
```

### Backend Entry Points

**[backend/server.js](backend/server.js)** - Server setup
```
Starts Express server, connects to MongoDB,
sets up middleware and routes
```

**[backend/models/User.js](backend/models/User.js)** - User database schema
```
Defines what user data looks like:
firstName, lastName, email, password, etc.
```

**[backend/models/UserProfile.js](backend/models/UserProfile.js)** - Profile schema
```
Defines medical profile structure:
age, diseases, medications, country, etc.
```

**[backend/routes/auth.js](backend/routes/auth.js)** - Login/signup endpoints
```
/api/auth/signup - Register new user
/api/auth/login - Login existing user
/api/auth/me - Get current user
```

**[backend/routes/user.js](backend/routes/user.js)** - Profile management
```
/api/user/profile - Save/get user profile
```

**[backend/middleware/auth.js](backend/middleware/auth.js)** - JWT verification
```
Checks if user is logged in by verifying token
Protects routes from unauthorized access
```

---

## Next Steps

1. **Setup:** Follow FULL_SETUP_GUIDE.md
2. **Test:** Try signup → onboarding → chatbot flow
3. **Code:** Read INTEGRATION_GUIDE.md to understand connections
4. **Improve:** Add features from "Future Enhancements"

---

## Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Tutorial](https://jwt.io/introduction)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Good luck! You now understand the healthcare assistant app! 🚀**
