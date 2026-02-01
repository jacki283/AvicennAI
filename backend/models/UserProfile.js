const mongoose = require('mongoose');

const UserProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Medical Information
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [1, 'Age must be at least 1'],
    max: [150, 'Age must be less than 150']
  },
  
  hasDisease: {
    type: Boolean,
    required: true,
    default: false
  },
  
  diseases: [
    {
      name: {
        type: String,
        trim: true
      },
      diagnosedYear: {
        type: Number,
        min: [1900, 'Year must be valid']
      }
    }
  ],
  
  medications: [
    {
      name: {
        type: String,
        trim: true
      },
      dosage: {
        type: String,
        trim: true
      },
      frequency: {
        type: String,
        trim: true
      }
    }
  ],
  
  country: {
    type: String,
    required: [true, 'Country is required'],
    trim: true
  },
  
  // Additional health info
  bloodType: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
    default: 'Unknown'
  },
  
  allergies: [
    {
      type: String,
      trim: true
    }
  ],
  
  profileCompleted: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true
});

module.exports = mongoose.model('UserProfile', UserProfileSchema);
