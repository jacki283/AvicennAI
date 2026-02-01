# Full Stack Healthcare Assistant - Complete Setup Guide

## 📋 Overview

Complete full-stack authentication and onboarding system for AvicennAI healthcare assistant with:
- ✅ User registration and login (JWT-based)
- ✅ Medical profile onboarding (4-step form)
- ✅ AI-aware chatbot using user's medical context
- ✅ Secure password hashing with bcryptjs
- ✅ Protected API routes with middleware
- ✅ MongoDB database integration

---

## 🏗 Project Structure

```
avicennai-healthcare-assistant/
├── frontend/
│   ├── components/
│   │   ├── Login.tsx              # Login form component
│   │   ├── SignUp.tsx             # Registration form component
│   │   ├── Onboarding.tsx         # 4-step health profile setup
│   │   ├── ChatInterface.tsx       # AI chatbot interface
│   │   ├── Dashboard.tsx           # Lab results display
│   │   └── Icons.tsx              # SVG icons
│   ├── services/
│   │   ├── AuthService.ts         # Auth API calls & token management
│   │   ├── UserProfileService.ts  # Profile management
│   │   └── Service.ts             # Gemini AI integration
│   ├── App.tsx                    # Main app with routing
│   ├── types.ts                   # TypeScript interfaces
│   └── package.json
│
└── backend/
    ├── models/
    │   ├── User.js                # User schema
    │   └── UserProfile.js         # Medical profile schema
    ├── routes/
    │   ├── auth.js                # Auth endpoints
    │   └── user.js                # Profile endpoints
    ├── middleware/
    │   └── auth.js                # JWT verification
    ├── utils/
    │   └── validators.js          # Input validation
    ├── server.js                  # Express setup
    ├── .env.example               # Environment template
    └── package.json
```

---

## 🔐 Authentication Flow

```
1. USER REGISTRATION (SignUp.tsx)
   ├─ Fill: First Name, Last Name, Email, Password, Confirm Password
   ├─ Validation: Client-side form validation
   ├─ API Call: POST /api/auth/signup
   ├─ Backend: Hash password (bcryptjs), create user in MongoDB
   └─ Result: Return JWT token → Redirect to Onboarding

2. ONBOARDING (Onboarding.tsx) - 4 Steps
   ├─ Step 1: Age (required)
   ├─ Step 2: Medical history (diseases, medications)
   ├─ Step 3: Location & Blood Type
   ├─ Step 4: Review & Submit
   ├─ API Call: POST /api/user/profile
   ├─ Backend: Create UserProfile linked to user ID
   └─ Result: Redirect to Chatbot

3. CHATBOT (ChatInterface.tsx)
   ├─ Load: User's medical profile from database
   ├─ Context: Format profile data for AI context
   ├─ API Call: Send message + medical context to Gemini
   ├─ Response: AI returns personalized health advice
   └─ Display: Show response with extracted lab data
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ & npm
- MongoDB (local or Atlas)
- Google Gemini API key
- TypeScript

### Installation

#### 1. **Backend Setup**

```bash
cd backend
npm install
```

**Install dependencies:**
```json
{
  "express": "^5.2.1",
  "mongoose": "^9.1.5",
  "bcryptjs": "^3.0.3",
  "jsonwebtoken": "^9.0.3",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

#### 2. **Frontend Setup**

```bash
npm install
```

**Install dependencies:**
```json
{
  "react": "^19.2.3",
  "typescript": "^5.8.2",
  "@google/generative-ai": "^latest",
  "tailwindcss": "^3.x"
}
```

---

## ⚙️ Configuration

### Backend (.env)

```bash
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/avicennai
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/avicennai

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars

# Server Port
PORT=5000

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env or vite.config.ts)

```bash
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

**POST /api/auth/signup**
```javascript
// Request
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  password: "SecurePass123",
  confirmPassword: "SecurePass123"
}

// Response
{
  success: true,
  message: "User created successfully",
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: "507f1f77bcf86cd799439011",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com"
  }
}
```

**POST /api/auth/login**
```javascript
// Request
{
  email: "john@example.com",
  password: "SecurePass123"
}

// Response
{
  success: true,
  message: "Login successful",
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: { id, firstName, lastName, email }
}
```

**GET /api/auth/me** (Protected)
```javascript
// Request
Headers: { Authorization: "Bearer {token}" }

// Response
{
  success: true,
  user: { id, firstName, lastName, email, createdAt, lastLogin }
}
```

---

### User Profile Routes (`/api/user`)

**POST /api/user/profile** (Protected)
```javascript
// Request
{
  age: 35,
  hasDisease: true,
  diseases: [
    { name: "Type 2 Diabetes", diagnosedYear: 2018 },
    { name: "Hypertension", diagnosedYear: 2020 }
  ],
  medications: [
    { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
    { name: "Lisinopril", dosage: "10mg", frequency: "Once daily" }
  ],
  country: "United States",
  bloodType: "O+",
  allergies: ["Penicillin", "Shellfish"]
}

// Response
{
  success: true,
  message: "Profile saved successfully",
  profile: {
    userId: "507f1f77bcf86cd799439011",
    age: 35,
    hasDisease: true,
    diseases: [...],
    medications: [...],
    country: "United States",
    bloodType: "O+",
    allergies: [...],
    profileCompleted: true,
    createdAt: "2024-01-27T10:00:00Z",
    updatedAt: "2024-01-27T10:00:00Z"
  }
}
```

**GET /api/user/profile** (Protected)
```javascript
// Response
{
  success: true,
  profile: { ...profile object }
}
```

**GET /api/user/profile-full** (Protected)
```javascript
// Response
{
  success: true,
  user: { id, firstName, lastName, email, ... },
  profile: { age, diseases, medications, country, ... }
}
```

---

## 🔑 JWT Token Management

Tokens are stored in **localStorage** with key `authToken`:

```typescript
// AuthService.ts - Storing token
localStorage.setItem('authToken', response.token);
localStorage.setItem('user', JSON.stringify(response.user));

// Retrieving token for protected requests
const token = localStorage.getItem('authToken');
headers['Authorization'] = `Bearer ${token}`;

// Logging out
localStorage.removeItem('authToken');
localStorage.removeItem('user');
```

**Token Expiration:** 7 days

---

## 📝 Step-by-Step Usage

### 1. Start the Backend

```bash
cd backend
npm start
# Server should run on http://localhost:5000
# Ensure MongoDB is running
```

### 2. Start the Frontend

```bash
npm run dev
# Frontend should run on http://localhost:5173
```

### 3. User Journey

#### **Step 1: Sign Up**
- Click "Sign Up" on landing page
- Fill form with personal details
- Click "Create Account"
- Backend creates user, returns JWT
- Frontend stores token in localStorage
- Automatically redirects to Onboarding

#### **Step 2: Onboarding**
- **Step 1:** Enter age (example: 35)
- **Step 2:** Check if has disease, add conditions and medications
- **Step 3:** Select country and blood type
- **Step 4:** Review information
- Click "Complete Onboarding"
- Frontend sends POST to `/api/user/profile`
- Backend creates UserProfile linked to user ID
- Redirects to Chatbot

#### **Step 3: Chatbot**
- ChatInterface loads user's profile
- Formats medical context (age, diseases, medications, etc.)
- User types health questions
- AI receives context and provides personalized responses
- Example: "I have chest pain" → AI considers user's hypertension history
- Can upload medical reports for analysis

---

## 🧪 Testing the API

### Using cURL

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "SecurePass123"
  }'

# Get current user (use token from login)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Save profile (protected route)
curl -X POST http://localhost:5000/api/user/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "age": 32,
    "hasDisease": true,
    "diseases": [{"name": "Asthma", "diagnosedYear": 2015}],
    "medications": [{"name": "Albuterol", "dosage": "90mcg", "frequency": "As needed"}],
    "country": "Canada",
    "bloodType": "A+"
  }'
```

### Using Postman

1. Create collection "AvicennAI API"
2. Create requests for each endpoint
3. Use environment variables for `{{api_url}}` and `{{token}}`
4. Test signup → login → save profile → chat

---

## 🔒 Security Features

✅ **Password Hashing:** bcryptjs with 10 salt rounds
✅ **JWT Authentication:** 7-day expiration
✅ **Protected Routes:** Middleware validates tokens
✅ **Input Validation:** Email format, password strength
✅ **CORS:** Configured for frontend origin
✅ **Database Validation:** Mongoose schema validation

---

## 🤖 AI Context Integration

User's medical profile is automatically sent to Gemini:

```
System Instruction includes:
- User's age
- Medical conditions (diseases)
- Current medications
- Location/Country
- Blood type
- Allergies

Example Context:
"User: John Doe
Age: 35 years old
Location: United States
Blood Type: O+
Medical Conditions: Type 2 Diabetes (since 2018), Hypertension (since 2020)
Current Medications: Metformin (500mg, Twice daily), Lisinopril (10mg, Once daily)
Allergies: Penicillin, Shellfish"
```

AI uses this to provide context-aware responses:
- ✅ Considers medication interactions
- ✅ Provides age-appropriate recommendations
- ✅ Suggests relevant healthcare resources
- ✅ Avoids contraindicated treatments

---

## 📚 Database Schemas

### User Schema
```javascript
{
  firstName: String (required, min: 2)
  lastName: String (required, min: 2)
  email: String (unique, required, email format)
  password: String (required, min: 8, hashed)
  lastLogin: Date (default: null)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

### UserProfile Schema
```javascript
{
  userId: ObjectId (unique, ref: User)
  age: Number (required, 1-150)
  hasDisease: Boolean (default: false)
  diseases: [{
    name: String,
    diagnosedYear: Number
  }]
  medications: [{
    name: String,
    dosage: String,
    frequency: String
  }]
  country: String (required)
  bloodType: Enum ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown')
  allergies: [String]
  profileCompleted: Boolean (default: true)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection error"
**Solution:** 
- Check MongoDB is running: `mongod`
- Verify MONGODB_URI in .env
- For MongoDB Atlas: whitelist IP in network settings

### Issue: "JWT token expired"
**Solution:**
- Token lasts 7 days
- User needs to login again
- Implement refresh token for better UX (future feature)

### Issue: "CORS error"
**Solution:**
- Verify CORS_ORIGIN in backend .env
- Frontend URL must match exactly
- Check `app.use(cors())` in server.js

### Issue: "Gemini API key invalid"
**Solution:**
- Get key from https://aistudio.google.com/
- Verify key in .env with correct name: `VITE_GEMINI_API_KEY`
- Check API has generative AI enabled

### Issue: "Profile not found on chat"
**Solution:**
- Ensure onboarding was completed
- Check UserProfile document in MongoDB
- Verify userId matches logged-in user

---

## 📊 Data Flow Diagram

```
┌─────────────────┐
│   User Signs Up │
└────────┬────────┘
         │
         ▼
┌──────────────────────────┐
│ POST /auth/signup        │
│ - Validate inputs        │
│ - Hash password          │
│ - Create User in MongoDB │
│ - Generate JWT token     │
└────────┬─────────────────┘
         │
         ▼
┌───────────────────────────────┐
│ Store token in localStorage   │
│ Redirect to Onboarding        │
└───────────┬───────────────────┘
            │
            ▼
┌────────────────────────────────┐
│ User Fills Onboarding Form     │
│ - Age                          │
│ - Medical history              │
│ - Medications                  │
│ - Location                     │
└────────────┬───────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ POST /user/profile (with token)     │
│ - Validate profile data           │
│ - Create UserProfile in MongoDB   │
│ - Link to User by userId          │
└────────────┬──────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│ Redirect to Chatbot              │
│ Load user profile from API       │
│ Format medical context           │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│ ChatInterface                    │
│ User asks: "I have chest pain"   │
└────────────┬─────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│ Send to Gemini:                        │
│ - User message                         │
│ - System prompt with medical context   │
│ - Medical profile (age, diseases, etc) │
└────────────┬───────────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│ AI Response:                           │
│ - Personalized for user's health      │
│ - Considers medications               │
│ - Recommends consulting doctor        │
└────────────┬───────────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│ Display in ChatInterface               │
│ - Extract lab data if present         │
│ - Show in Dashboard                   │
└────────────────────────────────────────┘
```

---

## 🎯 Next Steps & Future Enhancements

- [ ] **Email Verification:** Confirm email before account activation
- [ ] **Password Reset:** Forgot password functionality with email link
- [ ] **Refresh Tokens:** 15-min access token + 7-day refresh token
- [ ] **Two-Factor Authentication:** OTP or authenticator app
- [ ] **Profile Editing:** Allow users to update medical info
- [ ] **Appointment Booking:** Integration with healthcare providers
- [ ] **Lab Report History:** Archive and timeline of reports
- [ ] **Health Trends:** Graph vital values over time
- [ ] **Medication Reminders:** Push notifications
- [ ] **Export Reports:** PDF/CSV download of analysis

---

## 📞 Support

For issues:
1. Check console for errors
2. Review backend logs
3. Verify .env configuration
4. See Troubleshooting section above

---

**Version:** 1.0.0  
**Last Updated:** January 2025
