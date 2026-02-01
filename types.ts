export interface LabResult {
  name: string;
  value: number | string;
  unit: string;
  status: 'Normal' | 'High' | 'Low' | 'Critical' | 'Unknown';
  referenceRange?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  attachment?: {
    type: 'image';
    url: string;
    base64: string;
  };
  extractedData?: LabResult[];
  isThinking?: boolean;
}

export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  ONBOARDING = 'ONBOARDING',
  WELCOME = 'WELCOME',
  CHAT = 'CHAT',
  DASHBOARD = 'DASHBOARD'
}