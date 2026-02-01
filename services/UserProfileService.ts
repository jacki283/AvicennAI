export interface Disease {
  name: string;
  diagnosedYear?: number;
}

export interface Medication {
  name: string;
  dosage?: string;
  frequency?: string;
}

export interface UserProfile {
  userId: string;
  age: number;
  hasDisease: boolean;
  diseases: Disease[];
  medications: Medication[];
  country: string;
  bloodType?: string;
  allergies?: string[];
  profileCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class UserProfileService {
  /**
   * Save user onboarding profile
   */
  static async saveProfile(profileData: Partial<UserProfile>): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return {
          success: false,
          message: 'No authentication token found'
        };
      }

      const response = await fetch(`${API_URL}/user/profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error saving profile:', error);
      return {
        success: false,
        message: 'Failed to save profile'
      };
    }
  }

  /**
   * Get user profile
   */
  static async getProfile(): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return {
          success: false,
          message: 'No authentication token found'
        };
      }

      const response = await fetch(`${API_URL}/user/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      return {
        success: false,
        message: 'Failed to fetch profile'
      };
    }
  }

  /**
   * Get user profile with full user data (for context)
   */
  static async getProfileWithUser(): Promise<any> {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return {
          success: false,
          message: 'No authentication token found'
        };
      }

      const response = await fetch(`${API_URL}/user/profile-full`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching profile with user:', error);
      return {
        success: false,
        message: 'Failed to fetch profile'
      };
    }
  }

  /**
   * Format profile data for AI context
   */
  static formatProfileForContext(profile: UserProfile, user: any): string {
    if (!profile) return '';

    const lines = [
      `User: ${user?.firstName} ${user?.lastName}`,
      `Age: ${profile.age} years old`,
      `Location: ${profile.country}`,
    ];

    if (profile.bloodType && profile.bloodType !== 'Unknown') {
      lines.push(`Blood Type: ${profile.bloodType}`);
    }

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

    if (profile.allergies && profile.allergies.length > 0) {
      lines.push(`Allergies: ${profile.allergies.join(', ')}`);
    }

    return lines.join('\n');
  }
}

export default UserProfileService;
