# AvicennAI - Step-by-Step Tutorial

**Complete walkthrough for first-time users - from installation to chatting**

---

## ⏱️ Expected Time: 15-20 minutes

---

## Part 1: Installation (5 minutes)

### Step 1.1: Install Node.js
```typescript
// Skip if already installed

1. Go to https://nodejs.org/
2. Download LTS version (left button)
3. Install with default settings
4. Open terminal/command prompt
5. Verify: node --version && npm --version
   ✓ Should show version numbers
```

### Step 1.2: Install MongoDB (Choose One)

**Option A: Local MongoDB**
```bash
# Mac:
brew install mongodb-community
brew services start mongodb-community

# Windows:
# Download from https://www.mongodb.com/try/download/community
# Run installer, keep defaults
# Should auto-start

# Linux:
sudo apt-get install -y mongodb
sudo systemctl start mongodb

# Verify:
mongosh
> use avicennai
> exit
```

**Option B: MongoDB Atlas (Cloud)**
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free tier)
3. Create cluster
4. Get connection string
5. Add to backend .env:
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/avicennai
```

### Step 1.3: Get Google Gemini API Key
```
1. Go to https://aistudio.google.com/
2. Click "Get API Key"
3. Create new API key
4. Copy the key
5. Save for later
```

---

## Part 2: Backend Setup (5 minutes)

### Step 2.1: Open Terminal in Backend Folder

**Mac/Linux Terminal:**
```bash
cd /path/to/avicennai-healthcare-assistant/backend
pwd  # Verify you're in backend folder
```

**Windows Command Prompt:**
```bash
cd C:\Users\yourname\Downloads\avicennai-healthcare-assistant\backend
cd  # Verify path
```

### Step 2.2: Create .env File

**In backend folder, create file called `.env`:**

```bash
# Copy this exactly:

MONGODB_URI=mongodb://localhost:27017/avicennai
JWT_SECRET=my_super_secret_jwt_key_that_is_at_least_32_characters_long_12345
PORT=5000
CORS_ORIGIN=http://localhost:5173

# If using MongoDB Atlas instead:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/avicennai
```

### Step 2.3: Install & Run Backend

```bash
# Install dependencies
npm install

# Start backend
npm start

# You should see:
# ✓ MongoDB connected
# ✓ Backend running on http://localhost:5000
```

**Keep this terminal open!** <- Important

---

## Part 3: Frontend Setup (5 minutes)

### Step 3.1: Open New Terminal

**Don't use the backend terminal!** Open a new one.

```bash
# Navigate to project root (parent of backend folder)
cd /path/to/avicennai-healthcare-assistant

# Verify you see:
# - App.tsx
# - package.json
# - components (folder)
```

### Step 3.2: Create .env File

**In root folder, create file `.env.local`:**

```bash
# Copy this:

VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=paste_your_gemini_key_here_from_step_1_3
```

### Step 3.3: Install & Run Frontend

```bash
# Install dependencies
npm install

# Start frontend
npm run dev

# You should see:
# ✓ Local: http://localhost:5173
# ✓ press q to quit
```

**Keep this terminal open!**

---

## Part 4: First Test Run (5 minutes)

### Step 4.1: Open Application

```
In web browser (Chrome, Firefox, Safari):
1. Go to http://localhost:5173
2. You should see AvicennAI landing page
3. Click "Sign Up" button
```

### Step 4.2: Create Test Account

```
Fill form with test data:
┌─────────────────────────┐
│ First Name:   John      │
│ Last Name:    Doe       │
│ Email:        john@test │
│ Password:     Test1234  │
│ Confirm Pwd:  Test1234  │
│ ✓ Accept terms (check)  │
│                         │
│ [Create Account]        │
└─────────────────────────┘
```

⏳ **Wait 2-3 seconds while processing...**

✅ **Should automatically go to Onboarding page**

### Step 4.3: Complete Onboarding

**Step 1: Age**
```
Enter: 30
Click: Next
```

**Step 2: Medical History**
```
Check: "Do you have any chronic diseases?"
Add Disease:
  ├─ Name: Type 2 Diabetes
  └─ Year: 2018
  
Add Medication:
  ├─ Name: Metformin
  ├─ Dosage: 500mg
  └─ Frequency: Twice daily
  
Click: Next
```

**Step 3: Location & Blood Type**
```
Country: United States (scroll and select)
Blood Type: O+
Click: Next
```

**Step 4: Review**
```
Review the info shown
Click: Complete Onboarding
```

⏳ **Wait for processing...**

✅ **Should automatically go to Chatbot**

### Step 4.4: Chat with AI

```
Chatbot is ready! Type:
"I have been feeling tired lately"

Hit Enter or click Send

⏳ Wait 2-3 seconds...

✅ Should get personalized response like:
"Given your Type 2 Diabetes history and that
you're taking Metformin, fatigue can be related
to blood sugar levels..."
```

---

## Part 5: Verify Everything Works

### Check 5.1: Verify Backend

**In backend terminal:**
```bash
# Should show logs like:
POST /api/auth/signup 201
POST /api/user/profile 200
GET /api/user/profile-full 200
```

### Check 5.2: Verify Database

**In new terminal:**
```bash
mongosh
use avicennai
db.users.find().pretty()

# Should show your user!
```

### Check 5.3: Check Browser Console

**Press F12 in browser:**
```
Console tab should be clean (no red errors)
Network tab should show:
  ✓ POST /auth/signup (201)
  ✓ POST /user/profile (200)
  ✓ GET /user/profile-full (200)
```

---

## 🎉 Success!

Congratulations! Your full-stack application is working! 

```
You've successfully:
✓ Installed Node.js & MongoDB
✓ Set up backend server
✓ Set up frontend development
✓ Created an account
✓ Completed onboarding
✓ Used AI chatbot with medical context
✓ Verified data in database
```

---

## Next Steps

### Option 1: Explore the Code
```
Suggested reading order:
1. BEGINNERS_GUIDE.md - Understand concepts
2. App.tsx - See page routing
3. components/SignUp.tsx - See form example
4. components/Onboarding.tsx - See multi-step form
5. backend/routes/auth.js - See API handlers
```

### Option 2: Add More Features
```
Easy additions:
1. Google OAuth login
2. Password reset
3. Email verification
4. Edit profile
5. Logout button
```

### Option 3: Deploy to Cloud
```
When ready for production:
1. Deploy backend to Heroku, Railway, or AWS
2. Deploy frontend to Vercel, Netlify, or GitHub Pages
3. Configure environment variables
4. Set production MongoDB
```

---

## Common Issues During Tutorial

### Issue: "Cannot GET /"
**Problem:** Frontend not running
**Solution:** Check terminal 2, see if `npm run dev` is running

### Issue: "MongoDB connection refused"
**Problem:** MongoDB not running
**Solution:** 
- Mac: `brew services start mongodb-community`
- Windows: Restart MongoDB service
- Linux: `sudo systemctl start mongodb`

### Issue: "Email already registered"
**Problem:** Already tested with this email
**Solution:** Use different email (e.g., john2@test, jane@test)

### Issue: "Cannot read property 'data' of null"
**Problem:** Gemini API key invalid
**Solution:** Check .env file, verify key is correct

---

## Keyboard Shortcuts

```
Dev Tools (Browser):
├─ F12 or Ctrl+Shift+I (Windows/Linux)
├─ Cmd+Option+I (Mac)
└─ Then tab to "Network" or "Console"

Terminal:
├─ Ctrl+C - Stop server
├─ Ctrl+L - Clear screen
└─ Arrow up - Last command

MongoDB:
├─ mongosh - Start
├─ use avicennai - Select database
├─ show collections - List tables
└─ exit - Close
```

---

## File Locations

```
Project Root:
├─ App.tsx (main page routing)
├─ vite.config.ts (build settings)
├─ .env.local (YOUR API KEYS)
│
├─ backend/
│  ├─ server.js (starts server)
│  ├─ .env (YOUR DATABASE URL & SECRET)
│  ├─ models/ (database schemas)
│  └─ routes/ (API endpoints)
│
├─ components/ (React pages)
│  ├─ SignUp.tsx
│  ├─ Onboarding.tsx
│  ├─ ChatInterface.tsx
│  └─ ...
│
└─ services/
   ├─ AuthService.ts (login/signup)
   ├─ UserProfileService.ts (profile)
   └─ Service.ts (Gemini AI)
```

---

## What's Running?

```
Terminal 1 (MongoDB):
┌─────────────────────────────┐
│ mongod or mongosh           │
│ Database server running     │
│ Listening on port 27017     │
└─────────────────────────────┘
        ├─ Stores user data
        ├─ Stores medical profiles
        └─ Stores conversation history

Terminal 2 (Backend):
┌─────────────────────────────┐
│ npm start                   │
│ Express server running      │
│ http://localhost:5000       │
└─────────────────────────────┘
        ├─ Handles signup/login
        ├─ Verifies passwords
        ├─ Creates JWT tokens
        └─ Manages profiles

Terminal 3 (Frontend):
┌─────────────────────────────┐
│ npm run dev                 │
│ Vite dev server             │
│ http://localhost:5173       │
└─────────────────────────────┘
        ├─ Shows web UI
        ├─ Your React components
        └─ Local development


Your Browser:
┌─────────────────────────────┐
│ http://localhost:5173       │
│ React App Interface         │
└─────────────────────────────┘
        ├─ See signup form
        ├─ Fill forms
        ├─ Make API calls
        └─ Display responses
```

---

## Environment Variables Explained

**Backend .env:**
```
MONGODB_URI=mongodb://localhost:27017/avicennai
├─ Where is database?
├─ Format: mongodb://host:port/dbname
└─ If cloud: mongodb+srv://user:pass@host/dbname

JWT_SECRET=my_super_secret...
├─ Secret key for token signing
├─ Should be 32+ characters
└─ NEVER share this!

PORT=5000
├─ Which port backend listens on
└─ 5000 is standard for Node.js

CORS_ORIGIN=http://localhost:5173
├─ Which frontend can make requests
├─ Prevents other sites calling your API
└─ Production: use your domain
```

**Frontend .env:**
```
VITE_API_URL=http://localhost:5000/api
├─ Where is backend?
├─ Development: localhost:5000
└─ Production: yoursite.com

VITE_GEMINI_API_KEY=sk-...
├─ Your Google API key
├─ For AI responses
└─ NEVER commit to GitHub!
```

---

## Testing Checklist

After following tutorial, verify:

```
□ Backend shows: ✓ MongoDB connected
□ Backend shows: ✓ Backend running on http://localhost:5000
□ Frontend shows: ✓ Local: http://localhost:5173
□ Browser shows: AvicennAI landing page
□ Can click "Sign Up" button
□ Signup form has all fields
□ Can create account
□ Automatically redirects to Onboarding
□ Onboarding has 4 steps with progress bar
□ Can complete all 4 steps
□ Automatically redirects to Chatbot
□ Can type message in chat
□ Gets AI response
□ F12 Console has no red errors
□ MongoDB shows new user: db.users.find()
□ MongoDB shows profile: db.userprofiles.find()
```

---

## Troubleshooting Terminal Output

### Good Backend Output:
```
> npm start

✓ MongoDB connected
✓ Backend running on http://localhost:5000
✓ MongoDB URI: mongodb://localhost:27017/avicennai
```

### Good Frontend Output:
```
> npm run dev

VITE v5.0.0  ready in 287 ms

➜  Local:   http://localhost:5173/
➜  press q to quit
```

### Bad Backend Output:
```
MongooseError: Cannot connect to MongoDB
→ Solution: Start MongoDB first!

SyntaxError: Unexpected token
→ Solution: Check .env file syntax

Cannot find module 'express'
→ Solution: npm install
```

---

## Next Commands to Try

### Test Chat Features:
```
1. "What is diabetes?"
2. "I'm feeling dizzy"
3. "Should I exercise?"
4. "Upload a medical report" (scan/photo)
5. "What are my symptoms?"

All should consider your medical profile!
```

### Test Backend (Advanced):
```bash
# Get user info
curl http://localhost:5000/health

# Test signup (use different email)
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "TestPass123",
    "confirmPassword": "TestPass123"
  }'
```

---

## 🎓 Learning Path

**Week 1:** Get it running (this tutorial)
**Week 2:** Understand the code (read guides)
**Week 3:** Modify something small (add a field)
**Week 4:** Deploy to cloud (Heroku, Vercel)

---

## 📞 Support Resources

### If stuck:
1. Check BEGINNERS_GUIDE.md (concepts)
2. Check FULL_SETUP_GUIDE.md (setup help)
3. Check INTEGRATION_GUIDE.md (code patterns)
4. Check troubleshooting in each guide

### Common solutions:
```
Clear browser cache: Ctrl+Shift+Delete
Hard refresh: Ctrl+Shift+F5
Clear localStorage: localStorage.clear()
Stop server: Ctrl+C
Check logs: Look at terminal output
```

---

## Congratulations! 🎉

You now have a fully functional healthcare AI assistant with:
- User authentication
- Medical profile management
- AI-powered health advice
- Secure database

**This is production-quality code.**

Happy coding! 🚀

---

**Version:** 1.0.0 | **Last Updated:** January 2025
