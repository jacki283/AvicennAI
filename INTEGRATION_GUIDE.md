# Frontend-Backend Integration Guide

## Overview

This guide explains how frontend and backend communicate in AvicennAI, with practical code examples.

---

## 1. Authentication Service Integration

### Frontend: AuthService.ts

```typescript
// services/AuthService.ts
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class AuthService {
  // SIGNUP - User creates account
  static async signup(data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }): Promise<any> {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      // If signup successful, store token
      if (result.success && result.token) {
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
      }

      return result;
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, message: 'Network error' };
    }
  }

  // LOGIN - User signs in
  static async login(email: string, password: string): Promise<any> {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (result.success && result.token) {
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
      }

      return result;
    } catch (error) {
      return { success: false, message: 'Network error' };
    }
  }

  // GET CURRENT USER - For protected routes
  static async getCurrentUser(): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return { success: false, message: 'Not authenticated' };
      }

      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return await response.json();
    } catch (error) {
      return { success: false, message: 'Error fetching user' };
    }
  }

  // LOGOUT - Clear local storage
  static logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }

  // HELPER: Get token
  static getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // HELPER: Check if authenticated
  static isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }
}

export default AuthService;
```

### Backend: auth.js Routes

```javascript
// backend/routes/auth.js - Signup endpoint
router.post('/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;

    // 1. Validate all fields exist
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // 2. Validate email format
    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // 3. Validate password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return res.status(400).json({
        success: false,
        message: passwordValidation.message
      });
    }

    // 4. Check passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match'
      });
    }

    // 5. Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // 6. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. Create user in MongoDB
    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase(),
      password: hashedPassword
    });

    // 8. Generate JWT token (expires in 7 days)
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    // 9. Return success response
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Signup error:', error);

    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating user'
    });
  }
});
```

---

## 2. Profile Service Integration

### Frontend: UserProfileService.ts

```typescript
// services/UserProfileService.ts
class UserProfileService {
  static async saveProfile(profileData: Partial<UserProfile>): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return { success: false, message: 'No authentication token' };
      }

      // Send POST request with Bearer token
      const response = await fetch(`${API_URL}/user/profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`  // Include token in header
        },
        body: JSON.stringify(profileData)
      });

      const data = await response.json();
      return data;

    } catch (error) {
      console.error('Error saving profile:', error);
      return { success: false, message: 'Failed to save profile' };
    }
  }

  static async getProfile(): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return { success: false, message: 'No authentication token' };
      }

      const response = await fetch(`${API_URL}/user/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return await response.json();

    } catch (error) {
      console.error('Error fetching profile:', error);
      return { success: false, message: 'Failed to fetch profile' };
    }
  }

  // Format profile for AI context
  static formatProfileForContext(profile: UserProfile, user: any): string {
    const lines = [
      `User: ${user?.firstName} ${user?.lastName}`,
      `Age: ${profile.age} years old`,
      `Location: ${profile.country}`
    ];

    if (profile.hasDisease && profile.diseases.length > 0) {
      const diseaseList = profile.diseases
        .map(d => `${d.name}${d.diagnosedYear ? ` (since ${d.diagnosedYear})` : ''}`)
        .join(', ');
      lines.push(`Medical Conditions: ${diseaseList}`);
    }

    if (profile.medications && profile.medications.length > 0) {
      const medList = profile.medications
        .map(m => `${m.name}${m.dosage ? ` (${m.dosage})` : ''}`)
        .join(', ');
      lines.push(`Current Medications: ${medList}`);
    }

    return lines.join('\n');
  }
}
```

### Backend: user.js Routes

```javascript
// backend/routes/user.js - Save profile endpoint
router.post('/profile', authMiddleware, async (req, res) => {
  try {
    const { age, hasDisease, diseases, medications, country } = req.body;

    // 1. Validate required fields
    if (!age || !country) {
      return res.status(400).json({
        success: false,
        message: 'Age and country are required'
      });
    }

    // 2. Validate age range
    if (age < 1 || age > 150) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid age'
      });
    }

    // 3. If has disease, validate at least one is provided
    if (hasDisease && (!diseases || diseases.length === 0)) {
      return res.status(400).json({
        success: false,
        message: 'Please specify at least one disease'
      });
    }

    // 4. Find existing profile or create new
    let userProfile = await UserProfile.findOne({ userId: req.userId });

    if (userProfile) {
      // UPDATE existing profile
      userProfile.age = age;
      userProfile.hasDisease = hasDisease;
      userProfile.diseases = hasDisease ? diseases : [];
      userProfile.medications = medications || [];
      userProfile.country = country;
      userProfile.profileCompleted = true;
    } else {
      // CREATE new profile (first time)
      userProfile = new UserProfile({
        userId: req.userId,  // From auth middleware
        age,
        hasDisease,
        diseases: hasDisease ? diseases : [],
        medications: medications || [],
        country,
        profileCompleted: true
      });
    }

    // 5. Save to MongoDB
    await userProfile.save();

    // 6. Return success response
    res.status(200).json({
      success: true,
      message: 'Profile saved successfully',
      profile: userProfile
    });

  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving profile'
    });
  }
});

// Middleware: auth.js - JWT verification
module.exports = (req, res, next) => {
  try {
    // 1. Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No authorization token'
      });
    }

    // 2. Extract token
    const token = authHeader.substring(7);

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach user ID to request object
    req.userId = decoded.id;

    // 5. Continue to next middleware/route
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired'
      });
    }

    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
};
```

---

## 3. Onboarding Component Integration

### Frontend: Onboarding.tsx Form Submission

```typescript
// components/Onboarding.tsx - Step by step

const handleSubmit = async () => {
  // 1. Validate form
  const submitErrors: Record<string, string> = {};
  if (!formData.age) submitErrors.age = 'Age is required';
  if (!formData.country) submitErrors.country = 'Country is required';
  if (formData.hasDisease && formData.diseases.length === 0) {
    submitErrors.disease = 'Please add at least one disease';
  }

  setErrors(submitErrors);
  if (Object.keys(submitErrors).length > 0) {
    return;  // Stop if validation fails
  }

  // 2. Set loading state
  setLoading(true);

  try {
    // 3. Call UserProfileService to save profile
    const response = await UserProfileService.saveProfile({
      age: parseInt(formData.age),
      hasDisease: formData.hasDisease,
      diseases: formData.diseases,      // Array of {name, diagnosedYear}
      medications: formData.medications, // Array of {name, dosage, frequency}
      country: formData.country,
      bloodType: formData.bloodType,
      allergies: formData.allergies
    });

    // 4. Check response
    if (response.success) {
      // 5. Redirect to chatbot on success
      onComplete();  // Callback to App.tsx to redirect
    } else {
      // Show error message
      setErrors({ submit: response.message || 'Error saving profile' });
    }
  } catch (error) {
    setErrors({ submit: 'Connection error. Please try again.' });
  } finally {
    // 6. Stop loading
    setLoading(false);
  }
};
```

---

## 4. Chatbot Integration

### Frontend: ChatInterface.tsx - Loading Profile

```typescript
// components/ChatInterface.tsx

useEffect(() => {
  const loadUserProfile = async () => {
    try {
      // 1. Fetch user profile data from backend
      const response = await UserProfileService.getProfileWithUser();

      if (response.success && response.profile) {
        // 2. Format profile as text for AI context
        const profileContext = UserProfileService.formatProfileForContext(
          response.profile,
          response.user
        );

        // 3. Store in state
        setUserContext(profileContext);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  // Load profile when component mounts
  loadUserProfile();
}, []);

// When sending message
const handleSend = async () => {
  // ... prepare message ...

  try {
    // Include user context in API call
    const response = await sendMessageToGemini(
      userMessage.text,
      currentImage,
      userContext  // Send the formatted profile
    );

    // Process response...
  }
};
```

### Backend: AI Service Integration

```typescript
// services/Service.ts - Gemini with context

export const sendMessageToGemini = async (
  prompt: string,
  imageBase64?: string,
  userContext?: string  // Medical profile from frontend
): Promise<{ text: string; labData?: LabResult[] }> => {
  // Build system instruction that includes user context
  const systemInstruction = `
You are AvicennAI...

${userContext ? `
USER MEDICAL PROFILE:
${userContext}

Use this information to provide personalized, context-aware recommendations.
` : ''}

CRITICAL RULES:...
`;

  // Make Gemini API call with enhanced system instruction
  const response = await ai.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: systemInstruction
  }).generateContent({
    contents: [{ role: 'user', parts }],
    generationConfig: { temperature: 0.4 }
  });

  // Process and return response with extracted lab data
  return { text: cleanText, labData };
};
```

---

## 5. Complete User Flow - Code Example

```typescript
// Complete flow from signup to chat

// 1. USER SIGNS UP (SignUp.tsx)
async function handleSignUp() {
  const result = await AuthService.signup({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123'
  });

  if (result.success) {
    // Token is automatically stored in localStorage
    // Redirect to onboarding
  }
}

// 2. ONBOARDING (Onboarding.tsx)
async function handleOnboarding() {
  const result = await UserProfileService.saveProfile({
    age: 35,
    hasDisease: true,
    diseases: [{ name: 'Diabetes', diagnosedYear: 2018 }],
    medications: [{ name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' }],
    country: 'United States',
    bloodType: 'O+',
    allergies: ['Penicillin']
  });

  if (result.success) {
    // Redirect to chatbot
  }
}

// 3. CHATBOT (ChatInterface.tsx)
async function handleChatMessage() {
  // User profile is automatically loaded in useEffect
  // Medical context is included in system prompt
  
  const response = await sendMessageToGemini(
    'I have been feeling tired lately, should I be concerned?',
    undefined,
    userContext  // "User: John Doe, Age: 35..., Medical Conditions: Diabetes..."
  );

  // AI responds considering user's diabetes and age
  // Example: "At 35 with diabetes, fatigue can be related to blood sugar levels..."
}
```

---

## 6. Error Handling

### Frontend Error Handling

```typescript
try {
  const response = await AuthService.signup(data);
  
  if (!response.success) {
    // Backend returned error
    setErrors({ submit: response.message });
    return;
  }

  // Success - proceed
  onSignUp();

} catch (error) {
  // Network error or unexpected error
  if (error instanceof TypeError) {
    setErrors({ submit: 'Network connection error' });
  } else {
    setErrors({ submit: 'An unexpected error occurred' });
  }
}
```

### Backend Error Handling

```javascript
router.post('/signup', async (req, res) => {
  try {
    // Validation errors
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Mongoose validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    // Unexpected error
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error creating user'
    });
  }
});
```

---

## 7. Authentication Flow Diagram

```
Frontend               Backend               Database
  │                      │                      │
  ├─ POST /signup ──────>│                      │
  │  {email, pwd}        │                      │
  │                      ├─ Validate data ──────│
  │                      │                      │
  │                      ├─ Hash password       │
  │                      │                      │
  │                      ├─ Create User ────────>│
  │                      │                      │ User saved
  │                      │                      <─
  │                      ├─ Generate JWT        │
  │                      │                      │
  │  {token, user} <─────┤                      │
  │                      │                      │
  ├─ Store in           │                      │
  │  localStorage        │                      │
  │                      │                      │
  ├─ POST /user/profile ─>│                      │
  │  {auth header}       ├─ Verify JWT          │
  │                      │                      │
  │                      ├─ Create Profile ──── >│
  │                      │                      │ Profile saved
  │                      │                      <─
  │  {success} <─────────┤                      │
  │                      │                      │
  └─ Redirect chat      └─ Waiting ───────────│
```

---

**This guide covers the complete integration pattern for the healthcare assistant.**
