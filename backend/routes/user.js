const express = require('express');
const UserProfile = require('../models/UserProfile');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// CREATE / UPDATE USER PROFILE (Protected route)
router.post('/profile', authMiddleware, async (req, res) => {
  try {
    const {
      age,
      hasDisease,
      diseases,
      medications,
      country,
      bloodType,
      allergies
    } = req.body;

    // Validation
    if (!age || !country) {
      return res.status(400).json({
        success: false,
        message: 'Age and country are required'
      });
    }

    if (hasDisease && (!diseases || diseases.length === 0)) {
      return res.status(400).json({
        success: false,
        message: 'Please specify at least one disease'
      });
    }

    // Validate age
    if (age < 1 || age > 150) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid age'
      });
    }

    // Check if profile exists
    let userProfile = await UserProfile.findOne({ userId: req.userId });

    if (userProfile) {
      // UPDATE existing profile
      userProfile.age = age;
      userProfile.hasDisease = hasDisease;
      userProfile.diseases = hasDisease ? diseases : [];
      userProfile.medications = medications || [];
      userProfile.country = country;
      userProfile.bloodType = bloodType || 'Unknown';
      userProfile.allergies = allergies || [];
      userProfile.profileCompleted = true;
    } else {
      // CREATE new profile
      userProfile = new UserProfile({
        userId: req.userId,
        age,
        hasDisease,
        diseases: hasDisease ? diseases : [],
        medications: medications || [],
        country,
        bloodType: bloodType || 'Unknown',
        allergies: allergies || [],
        profileCompleted: true
      });
    }

    await userProfile.save();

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

// GET USER PROFILE (Protected route)
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const userProfile = await UserProfile.findOne({ userId: req.userId });

    if (!userProfile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }

    res.json({
      success: true,
      profile: userProfile
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile'
    });
  }
});

// GET USER PROFILE WITH FULL USER DATA (Protected route - for context)
router.get('/profile-full', authMiddleware, async (req, res) => {
  try {
    const User = require('../models/User');
    
    const user = await User.findById(req.userId).select('-password');
    const userProfile = await UserProfile.findOne({ userId: req.userId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user,
      profile: userProfile || null
    });

  } catch (error) {
    console.error('Get profile full error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user data'
    });
  }
});

module.exports = router;
