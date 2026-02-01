# AvicennAI - Quick Reference

**Quick commands and common operations for developers**

---

## 🚀 Getting Started

### Terminal 1: Backend
```bash
cd backend
npm install
npm start
# ✓ Backend running on http://localhost:5000
# ✓ Health check: http://localhost:5000/health
```

### Terminal 2: Frontend
```bash
npm install
npm run dev
# ✓ Frontend running on http://localhost:5173
```

### Terminal 3: MongoDB (if using local)
```bash
mongod
# Keep running in background
```

---

## 📝 Environment Variables

### Backend `.env`
```bash
MONGODB_URI=mongodb://localhost:27017/avicennai
JWT_SECRET=your_super_secret_key_here_min_32_characters
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### Frontend `.env` (or .env.local)
```bash
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=your_google_gemini_api_key
```

---

## 🧪 Testing API Endpoints

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
# Copy the token from response
```

### Get Current User (Protected)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Save Medical Profile
```bash
curl -X POST http://localhost:5000/api/user/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "age": 35,
    "hasDisease": true,
    "diseases": [
      {"name": "Type 2 Diabetes", "diagnosedYear": 2018}
    ],
    "medications": [
      {"name": "Metformin", "dosage": "500mg", "frequency": "Twice daily"}
    ],
    "country": "United States",
    "bloodType": "O+"
  }'
```

### Get Profile (Protected)
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🗄️ MongoDB Operations

### Connect to MongoDB
```bash
mongosh
# or for older versions:
mongo

# In MongoDB shell:
use avicennai

# View collections
show collections

# View users
db.users.find().pretty()

# View profiles
db.userprofiles.find().pretty()

# Find specific user
db.users.findOne({ email: "john@example.com" })

# Delete a user (for testing)
db.users.deleteOne({ email: "john@example.com" })

# Delete specific profile
db.userprofiles.deleteOne({ userId: ObjectId("...") })

# Clear all data
db.users.deleteMany({})
db.userprofiles.deleteMany({})

# Get user count
db.users.countDocuments()
```

---

## 💻 Browser Debugging

### Console Commands
```javascript
// Check if logged in
localStorage.getItem('authToken')

// Clear auth (logout)
localStorage.removeItem('authToken')
localStorage.removeItem('user')

// Get current user
JSON.parse(localStorage.getItem('user'))

// Check API URL
console.log(import.meta.env.VITE_API_URL)

// Make test API call
fetch('http://localhost:5000/health').then(r => r.json())
```

### Network Tab
```
1. Open: F12 → Network tab
2. Perform action (signup, login)
3. Click request
4. See: Headers, Payload, Response
5. Check: Status code, Authorization header
```

---

## 🔍 Common Commands

### Check Process on Port
```bash
# Mac/Linux
lsof -i :5000
lsof -i :5173

# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :5173

# Kill process (if needed)
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

### Git Commands
```bash
git status          # See changes
git add .           # Stage files
git commit -m "msg" # Commit
git push            # Push to remote
git log             # View history
```

### NPM Commands
```bash
npm install         # Install dependencies
npm start          # Run server
npm run dev        # Run development
npm run build      # Build for production
npm run lint       # Check code style
npm update         # Update packages
```

---

## 📱 User Journey Testing

### 1. Fresh Start
```bash
# Clear everything
localStorage.clear()

# Reload page
# ctrl+F5 (hard refresh)
```

### 2. Signup
```
1. Click "Sign Up"
2. Fill form: John | Doe | john@test.com | Password123 | Password123
3. Accept terms
4. Click "Create Account"
✓ Should redirect to Onboarding
```

### 3. Onboarding
```
Step 1: Age → 35
Step 2: Disease → Yes | Diabetes | 2018 | Medication | Metformin | 500mg | Twice daily
Step 3: Country → United States | Blood Type → O+
Step 4: Review → Click "Complete"
✓ Should redirect to Chatbot
```

### 4. Chatbot
```
1. Type: "I have chest pain"
2. Send message
✓ AI should respond considering diabetes
```

---

## 🐛 Debugging Checklist

```
□ Backend running?
  → Check terminal: "✓ Backend running on http://localhost:5000"
  
□ Frontend running?
  → Check terminal: "✓ Local: http://localhost:5173"
  
□ MongoDB running?
  → mongo or mongosh in another terminal
  
□ API URL correct?
  → Check .env: VITE_API_URL=http://localhost:5000/api
  
□ JWT_SECRET set?
  → Check backend .env: JWT_SECRET=...
  
□ Gemini API key valid?
  → Check .env: VITE_GEMINI_API_KEY=...
  
□ Token in localStorage?
  → Open console: localStorage.getItem('authToken')
  
□ No CORS errors?
  → Check browser console for CORS errors
  
□ Database has data?
  → mongosh → use avicennai → db.users.find()
  
□ Profile saved?
  → mongosh → db.userprofiles.find().pretty()
```

---

## 📊 File Locations

### Frontend
- **Main:** `App.tsx`
- **Signup:** `components/SignUp.tsx`
- **Onboarding:** `components/Onboarding.tsx`
- **Chatbot:** `components/ChatInterface.tsx`
- **Auth Service:** `services/AuthService.ts`
- **Profile Service:** `services/UserProfileService.ts`

### Backend
- **Server:** `backend/server.js`
- **Auth Routes:** `backend/routes/auth.js`
- **User Routes:** `backend/routes/user.js`
- **User Model:** `backend/models/User.js`
- **Profile Model:** `backend/models/UserProfile.js`

### Configuration
- **Frontend .env:** `.env` or `.env.local`
- **Backend .env:** `backend/.env`
- **Vite Config:** `vite.config.ts`

---

## 🔄 Full Reset (Start Fresh)

### Clear Everything
```bash
# Frontend
rm -rf node_modules package-lock.json
npm install

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# MongoDB (if using local)
mongosh
use avicennai
db.users.deleteMany({})
db.userprofiles.deleteMany({})
exit
```

### Restart
```
Terminal 1: mongod
Terminal 2: cd backend && npm start
Terminal 3: npm run dev
```

---

## 📖 Documentation Quick Links

| Document | Purpose |
|---|---|
| `FULL_SETUP_GUIDE.md` | Complete setup instructions |
| `INTEGRATION_GUIDE.md` | Code examples, integration patterns |
| `BEGINNERS_GUIDE.md` | Learn concepts step-by-step |
| `IMPLEMENTATION_SUMMARY.md` | What was built, features overview |
| `API_TESTING.md` | More testing examples |
| `AUTHENTICATION_SETUP.md` | Auth-specific setup |

---

## 🎯 Quick Workflows

### Add New Field to User Profile
```bash
1. Update schema: backend/models/UserProfile.js
2. Update service: services/UserProfileService.ts
3. Update component: components/Onboarding.tsx
4. Update API response handling if needed
```

### Fix Authentication Issue
```bash
1. Check: Backend running? (terminal shows no errors)
2. Check: JWT_SECRET in .env matches
3. Check: Token in localStorage? (F12 → Console)
4. Check: Bearer token in header? (F12 → Network → Request)
5. Test: curl -H "Authorization: Bearer TOKEN" ...
```

### Debug API Call
```bash
1. Frontend → F12 → Network tab
2. Perform action
3. Click failed request
4. See: Request payload (what was sent)
5. See: Response (what backend returned)
6. Check status code (200, 400, 401, 500)
```

---

## 🚀 Production Checklist

Before deploying:
```
□ Remove console.log() debug statements
□ Set NODE_ENV=production
□ Use strong JWT_SECRET (32+ characters)
□ Verify CORS_ORIGIN is production domain
□ Enable HTTPS in production
□ Set secure cookie flags if using cookies
□ Rate limit login attempts
□ Enable MongoDB authentication
□ Backup database regularly
□ Monitor error logs
```

---

## 📞 Resources

### Documentation
- [Express.js](https://expressjs.com/)
- [MongoDB](https://docs.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - DB GUI
- [VS Code](https://code.visualstudio.com/) - Editor

### Debugging
- Browser DevTools: F12
- Network Tab: See all API calls
- Console Tab: See errors and logs
- Redux DevTools: State management (if added)

---

## ⚡ Performance Tips

```bash
# Frontend
npm run build             # Check build size
npm run preview          # Test production build

# Backend
node --inspect server.js # Debug with Chrome DevTools

# MongoDB
db.collection.createIndex({ field: 1 }) # Add indexes
```

---

## 🔒 Security Reminders

```
✓ Never commit .env files
✓ Always use HTTPS in production
✓ JWT_SECRET should be 32+ characters
✓ Validate all inputs on backend
✓ Use environment variables for secrets
✓ Hash passwords with bcryptjs (10 rounds)
✓ Implement rate limiting for login
✓ Use CORS carefully
✓ Keep dependencies updated
✓ Monitor for security vulnerabilities
```

---

**Last Updated:** January 2025

**Quick Ref Version:** 1.0
