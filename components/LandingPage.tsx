import React from 'react';
import { HeartPulse, FileText, Activity, Send } from './Icons';

interface LandingPageProps {
  onStart: (mode?: 'login' | 'signup') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      
      {/* Navbar */}
      <header className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <HeartPulse className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">AvicennAI</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onStart('login')}
            className="text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
          >
            Login
          </button>
          <button 
            onClick={() => onStart('signup')}
            className="text-sm font-semibold bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-20 text-center max-w-5xl mx-auto w-full">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs font-bold uppercase tracking-wider mb-8">
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
          AI-Powered Healthcare
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
          Your Intelligent <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-teal-700">
            Medical Companion
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed">
          Upload medical reports, understand complex lab results, and get plain-language health guidance instantly using advanced AI.
        </p>

        <button 
          onClick={() => onStart('login')}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-teal-600 rounded-full hover:bg-teal-700 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600"
        >
          Start Your Consultation
          <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 text-left w-full">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Analyze Reports</h3>
            <p className="text-slate-500 leading-relaxed">
              Upload photos of lab results or doctor's notes. We extract the data and explain it simply.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
              <HeartPulse className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Plain Language</h3>
            <p className="text-slate-500 leading-relaxed">
              No more confusing jargon. Get clear explanations for medical terms and conditions.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Track Trends</h3>
            <p className="text-slate-500 leading-relaxed">
              Visualize your health data over time with automatic graphs and smart insights.
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} AvicennAI. Not a substitute for professional medical advice.</p>
      </footer>

    </div>
  );
};

export default LandingPage;