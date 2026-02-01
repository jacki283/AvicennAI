import React, { useState } from 'react';
import { HeartPulse, ChevronRight } from './Icons';
import UserProfileService, { UserProfile, Disease, Medication } from '../services/UserProfileService';

interface OnboardingProps {
  onComplete: () => void;
  onBackToLanding: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onBackToLanding }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    hasDisease: false,
    diseases: [] as Disease[],
    medications: [] as Medication[],
    country: '',
    bloodType: 'Unknown',
    allergies: [] as string[]
  });

  const countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia',
    'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados',
    'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina',
    'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia',
    'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad', 'Chile', 'China',
    'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czechia',
    'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador',
    'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France',
    'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala',
    'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India',
    'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Ivory Coast', 'Jamaica',
    'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait', 'Kyrgyzstan',
    'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania',
    'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands',
    'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro',
    'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
    'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan',
    'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland',
    'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia',
    'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia',
    'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands',
    'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname',
    'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste',
    'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda',
    'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
    'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const addDisease = () => {
    setFormData(prev => ({
      ...prev,
      diseases: [...prev.diseases, { name: '', diagnosedYear: undefined }]
    }));
  };

  const updateDisease = (index: number, field: string, value: any) => {
    setFormData(prev => {
      const newDiseases = [...prev.diseases];
      newDiseases[index] = { ...newDiseases[index], [field]: value };
      return { ...prev, diseases: newDiseases };
    });
  };

  const removeDisease = (index: number) => {
    setFormData(prev => ({
      ...prev,
      diseases: prev.diseases.filter((_, i) => i !== index)
    }));
  };

  const addMedication = () => {
    setFormData(prev => ({
      ...prev,
      medications: [...prev.medications, { name: '', dosage: '', frequency: '' }]
    }));
  };

  const updateMedication = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newMeds = [...prev.medications];
      newMeds[index] = { ...newMeds[index], [field]: value };
      return { ...prev, medications: newMeds };
    });
  };

  const removeMedication = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medications: prev.medications.filter((_, i) => i !== index)
    }));
  };

  const handleNextStep = () => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.gender) {
        newErrors.gender = 'Gender is required';
      }
      if (!formData.age) {
        newErrors.age = 'Age is required';
      } else if (parseInt(formData.age) < 1 || parseInt(formData.age) > 150) {
        newErrors.age = 'Please enter a valid age';
      }
    }

    if (currentStep === 2) {
      if (formData.hasDisease && formData.diseases.length === 0) {
        newErrors.disease = 'Please add at least one disease';
      }
      if (formData.hasDisease && formData.diseases.some(d => !d.name.trim())) {
        newErrors.disease = 'All disease names are required';
      }
    }

    if (currentStep === 3) {
      if (!formData.country) {
        newErrors.country = 'Country is required';
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = async () => {
    const submitErrors: Record<string, string> = {};

    if (!formData.gender) submitErrors.gender = 'Gender is required';
    if (!formData.age) submitErrors.age = 'Age is required';
    if (!formData.country) submitErrors.country = 'Country is required';
    if (formData.hasDisease && formData.diseases.length === 0) {
      submitErrors.disease = 'Please add at least one disease';
    }

    setErrors(submitErrors);

    if (Object.keys(submitErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await UserProfileService.saveProfile({
        gender: formData.gender,
        age: parseInt(formData.age),
        hasDisease: formData.hasDisease,
        diseases: formData.diseases,
        medications: formData.medications,
        country: formData.country,
        bloodType: formData.bloodType,
        allergies: formData.allergies
      });

      if (response.success) {
        onComplete();
      } else {
        setErrors({ submit: response.message || 'Error saving profile' });
      }
    } catch (error) {
      setErrors({ submit: 'Connection error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-teal-50 flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between">
        <button
          onClick={onBackToLanding}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <span className="text-xl">←</span>
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <HeartPulse className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">AvicennAI</span>
        </div>
        <div className="w-16"></div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8 md:py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
            
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  {currentStep === 1 && 'Your Age'}
                  {currentStep === 2 && 'Medical History'}
                  {currentStep === 3 && 'Location & Blood Type'}
                  {currentStep === 4 && 'Review & Complete'}
                </h2>
                <span className="text-xs text-slate-500">Step {currentStep} of 4</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-teal-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{errors.submit}</p>
              </div>
            )}

            {/* Step 1: Age & Gender */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="gender" className="block text-sm font-semibold text-slate-900 mb-2">
                    What is your gender?
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                      errors.gender ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    }`}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && (
                    <p className="text-xs text-red-600 mt-1">{errors.gender}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="age" className="block text-sm font-semibold text-slate-900 mb-2">
                    How old are you?
                  </label>
                  <input
                    id="age"
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                      errors.age ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 30"
                    min="1"
                    max="150"
                  />
                  {errors.age && (
                    <p className="text-xs text-red-600 mt-1">{errors.age}</p>
                  )}
                </div>
                <p className="text-sm text-slate-500">
                  Help us personalize health recommendations based on your age.
                </p>
              </div>
            )}

            {/* Step 2: Medical History */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <input
                      id="hasDisease"
                      type="checkbox"
                      name="hasDisease"
                      checked={formData.hasDisease}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <label htmlFor="hasDisease" className="text-sm font-semibold text-slate-900">
                      Do you have any chronic diseases or medical conditions?
                    </label>
                  </div>

                  {formData.hasDisease && (
                    <div className="space-y-3 mt-4 pl-8">
                      {formData.diseases.map((disease, idx) => (
                        <div key={idx} className="flex gap-2">
                          <div className="flex-1 space-y-2">
                            <input
                              type="text"
                              value={disease.name}
                              onChange={(e) => updateDisease(idx, 'name', e.target.value)}
                              placeholder="e.g., Diabetes, Hypertension"
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                              disabled={loading}
                            />
                            <input
                              type="number"
                              value={disease.diagnosedYear || ''}
                              onChange={(e) => updateDisease(idx, 'diagnosedYear', parseInt(e.target.value) || null)}
                              placeholder="Year diagnosed (optional)"
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                              disabled={loading}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeDisease(idx)}
                            disabled={loading}
                            className="text-red-600 hover:text-red-700 transition-colors mt-2"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      {errors.disease && (
                        <p className="text-xs text-red-600">{errors.disease}</p>
                      )}
                      <button
                        type="button"
                        onClick={addDisease}
                        disabled={loading}
                        className="text-sm text-teal-600 hover:text-teal-700 transition-colors font-medium"
                      >
                        + Add Another Disease
                      </button>
                    </div>
                  )}
                </div>

                {/* Medications */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Are you taking any medications?
                  </h4>
                  <div className="space-y-3">
                    {formData.medications.map((med, idx) => (
                      <div key={idx} className="flex gap-2">
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={med.name}
                            onChange={(e) => updateMedication(idx, 'name', e.target.value)}
                            placeholder="Medication name"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                            disabled={loading}
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={med.dosage}
                              onChange={(e) => updateMedication(idx, 'dosage', e.target.value)}
                              placeholder="Dosage (optional)"
                              className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                              disabled={loading}
                            />
                            <input
                              type="text"
                              value={med.frequency}
                              onChange={(e) => updateMedication(idx, 'frequency', e.target.value)}
                              placeholder="Frequency (optional)"
                              className="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                              disabled={loading}
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMedication(idx)}
                          disabled={loading}
                          className="text-red-600 hover:text-red-700 transition-colors mt-2"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addMedication}
                      disabled={loading}
                      className="text-sm text-teal-600 hover:text-teal-700 transition-colors font-medium"
                    >
                      + Add Medication
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Location & Blood Type */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="country" className="block text-sm font-semibold text-slate-900 mb-2">
                    What is your country?
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed ${
                      errors.country ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    }`}
                  >
                    <option value="">Select a country</option>
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="text-xs text-red-600 mt-1">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="bloodType" className="block text-sm font-semibold text-slate-900 mb-2">
                    Blood Type (Optional)
                  </label>
                  <select
                    id="bloodType"
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm disabled:bg-slate-50 disabled:cursor-not-allowed"
                  >
                    {bloodTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                  <h4 className="font-semibold text-teal-900 mb-3">Summary of Your Information</h4>
                  <div className="space-y-2 text-sm text-slate-700">
                      {formData.gender && (
                        <p><strong>Gender:</strong> {formData.gender}</p>
                      )}
                      <p><strong>Age:</strong> {formData.age} years</p>
                    <p><strong>Country:</strong> {formData.country}</p>
                    {formData.bloodType !== 'Unknown' && (
                      <p><strong>Blood Type:</strong> {formData.bloodType}</p>
                    )}
                    {formData.hasDisease && formData.diseases.length > 0 && (
                      <p>
                        <strong>Conditions:</strong> {formData.diseases.map(d => d.name).join(', ')}
                      </p>
                    )}
                    {formData.medications.length > 0 && (
                      <p>
                        <strong>Medications:</strong> {formData.medications.map(m => m.name).join(', ')}
                      </p>
                    )}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  This information helps us provide personalized health recommendations and context-aware responses.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <button
                  onClick={handlePrevStep}
                  disabled={loading}
                  className="flex-1 py-3 border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
              )}
              {currentStep < 4 ? (
                <button
                  onClick={handleNextStep}
                  disabled={loading}
                  className="flex-1 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Completing...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Onboarding</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
