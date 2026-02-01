import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Onboarding from './components/Onboarding';
import { ViewState, LabResult } from './types';
import { HeartPulse, Activity, FileText } from './components/Icons';

const App: React.FC = () => {
  // Set initial state to LANDING
  const [activeView, setActiveView] = useState<ViewState>(ViewState.LANDING);
  const [labData, setLabData] = useState<LabResult[]>([]);

  // If new data comes in, we can optionally notify or update state
  const handleNewLabData = (newData: LabResult[]) => {
    setLabData(prev => {
      const existingNames = new Set(prev.map(p => p.name));
      const filteredNew = newData.filter(d => !existingNames.has(d.name));
      return [...prev, ...filteredNew];
    });
  };

  // Handle navigation from landing page
  const handleLandingStart = (mode?: 'login' | 'signup') => {
    if (mode === 'login') {
      setActiveView(ViewState.LOGIN);
    } else if (mode === 'signup') {
      setActiveView(ViewState.SIGNUP);
    } else {
      // Default to chat if no mode specified
      setActiveView(ViewState.CHAT);
    }
  };

  // If we are on the landing page, render it full screen without the sidebar
  if (activeView === ViewState.LANDING) {
    return <LandingPage onStart={handleLandingStart} />;
  }

  // If we are on the login page
  if (activeView === ViewState.LOGIN) {
    return (
      <Login
        onLogin={() => setActiveView(ViewState.CHAT)}
        onSwitchToSignup={() => setActiveView(ViewState.SIGNUP)}
        onBackToLanding={() => setActiveView(ViewState.LANDING)}
      />
    );
  }

  // If we are on the signup page
  if (activeView === ViewState.SIGNUP) {
    return (
      <SignUp
        onSignUp={() => setActiveView(ViewState.ONBOARDING)}
        onSwitchToLogin={() => setActiveView(ViewState.LOGIN)}
        onBackToLanding={() => setActiveView(ViewState.LANDING)}
      />
    );
  }

  // If we are on the onboarding page
  if (activeView === ViewState.ONBOARDING) {
    return (
      <Onboarding
        onComplete={() => setActiveView(ViewState.CHAT)}
        onBackToLanding={() => setActiveView(ViewState.LANDING)}
      />
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row bg-slate-50 overflow-hidden text-slate-800">
      
      {/* Sidebar / Mobile Header */}
      <div className="md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col z-20 shadow-sm">
        <div className="p-4 md:p-6 flex items-center gap-3 cursor-pointer" onClick={() => setActiveView(ViewState.LANDING)}>
          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center shadow-lg">
            <HeartPulse className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-slate-900 leading-tight">AvicennAI</h1>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Healthcare Assistant</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 md:px-4 md:space-y-1 flex md:flex-col overflow-x-auto md:overflow-visible no-scrollbar">
          <button 
            onClick={() => setActiveView(ViewState.CHAT)}
            className={`flex-1 md:flex-none flex items-center gap-3 px-4 py-3 md:rounded-xl transition-all whitespace-nowrap
              ${activeView === ViewState.CHAT 
                ? 'bg-teal-50 text-teal-700 font-medium ring-1 ring-teal-100' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
          >
            <FileText className="w-5 h-5" />
            <span>Consultation</span>
          </button>

          <button 
            onClick={() => setActiveView(ViewState.DASHBOARD)}
            className={`flex-1 md:flex-none flex items-center gap-3 px-4 py-3 md:rounded-xl transition-all whitespace-nowrap
              ${activeView === ViewState.DASHBOARD 
                ? 'bg-teal-50 text-teal-700 font-medium ring-1 ring-teal-100' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
          >
            <Activity className="w-5 h-5" />
            <span>Lab Results</span>
            {labData.length > 0 && (
              <span className="ml-auto bg-teal-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {labData.length}
              </span>
            )}
          </button>
        </nav>

        {/* Desktop Footer */}
        <div className="hidden md:block p-4 border-t border-slate-100">
          <div className="bg-slate-800 rounded-xl p-4 text-white">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Capabilities</h4>
            <ul className="text-xs space-y-1.5 opacity-80">
              <li className="flex items-center gap-2">✓ Explain Medical Terms</li>
              <li className="flex items-center gap-2">✓ Analyze Lab Reports</li>
              <li className="flex items-center gap-2">✓ Track Health Trends</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden bg-slate-50">
        
        {/* Views */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${activeView === ViewState.CHAT ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <ChatInterface onNewLabData={handleNewLabData} />
        </div>

        <div className={`absolute inset-0 transition-opacity duration-300 ${activeView === ViewState.DASHBOARD ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Dashboard labData={labData} />
        </div>

      </main>
    </div>
  );
};

export default App;