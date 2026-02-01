import React, { useState, useRef, useEffect } from 'react';
import { Message, LabResult } from '../types';
import { Send, Upload, X, HeartPulse } from './Icons';
import { sendMessageToGemini } from '../services/Service';
import UserProfileService from '../services/UserProfileService';

interface ChatInterfaceProps {
  onNewLabData: (data: LabResult[]) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onNewLabData }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello! I'm AvicennAI. I can help you understand your medical reports, explain health terms, and organize your lab results. \n\n**How can I help you today?** You can type a question or upload a photo of a lab report.",
      timestamp: new Date(),
      button: "Upload Lab Report"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [userContext, setUserContext] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load user profile on component mount
  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const response = await UserProfileService.getProfileWithUser();
        if (response.success && response.profile) {
          const profileContext = UserProfileService.formatProfileForContext(response.profile, response.user);
          setUserContext(profileContext);
        }
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    };

    loadUserProfile();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSend = async () => {
    if ((!inputValue.trim() && !selectedImage) || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue,
      timestamp: new Date(),
      attachment: selectedImage ? {
        type: 'image',
        url: selectedImage,
        base64: selectedImage
      } : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    const currentImage = selectedImage; // capture for closure
    setSelectedImage(null);
    setIsTyping(true);

    try {
      const response = await sendMessageToGemini(
        userMessage.text || "Please analyze this image.",
        currentImage || undefined,
        userContext
      );
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        timestamp: new Date(),
        extractedData: response.labData
      };

      setMessages(prev => [...prev, botMessage]);
      
      if (response.labData && response.labData.length > 0) {
        onNewLabData(response.labData);
      }

    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Simple formatter for basic markdown-like bolding and bullets
  const formatText = (text: string): React.JSX.Element[] => {
    return text.split('\n').map((line, i) => {
      // Bold handling: **text**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <div key={i} className={`min-h-[1.2em] ${line.trim().startsWith('-') ? 'pl-4' : ''}`}>
           {parts.map((part, j) => {
             if (part.startsWith('**') && part.endsWith('**')) {
               return <strong key={j}>{part.slice(2, -2)}</strong>;
             }
             return <span key={j}>{part}</span>;
           })}
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg: Message) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-teal-600 text-white'}`}>
                {msg.role === 'user' ? (
                  <span className="text-xs font-bold">YOU</span>
                ) : (
                  <HeartPulse className="w-5 h-5" />
                )}
              </div>

              {/* Bubble */}
              <div className={`rounded-2xl px-5 py-3.5 shadow-sm text-sm md:text-base leading-relaxed
                ${msg.role === 'user' 
                  ? 'bg-slate-800 text-white rounded-tr-none' 
                  : 'bg-slate-50 border border-slate-100 text-slate-800 rounded-tl-none'
                }`}
              >
                {msg.attachment && (
                  <div className="mb-3">
                    <img 
                      src={msg.attachment.url} 
                      alt="User attachment" 
                      className="max-h-48 rounded-lg border border-white/20"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  {formatText(msg.text)}
                </div>
                
                {msg.extractedData && msg.extractedData.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200">
                    <p className="text-xs font-semibold text-teal-600 mb-1 flex items-center">
                       ✓ Data Extracted to Dashboard
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="flex flex-row gap-3">
               <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center">
                 <HeartPulse className="w-5 h-5 text-white animate-pulse" />
               </div>
               <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-5 py-3.5 flex items-center gap-2">
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        
        {/* Image Preview */}
        {selectedImage && (
          <div className="mb-3 relative inline-block">
             <img src={selectedImage} alt="Preview" className="h-20 rounded-lg border border-slate-200 shadow-sm" />
             <button 
               onClick={() => setSelectedImage(null)}
               className="absolute -top-2 -right-2 bg-slate-800 text-white rounded-full p-1 hover:bg-red-500 transition-colors"
             >
               <X className="w-3 h-3" />
             </button>
          </div>
        )}

        <div className="flex items-end gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all">
          <input 
            type="file" 
            ref={fileInputRef} 
            accept="image/*" 
            className="hidden" 
            onChange={handleImageUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
            title="Upload medical report"
          >
            <Upload className="w-5 h-5" />
          </button>
          
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your symptoms or ask about a report..."
            className="flex-1 bg-transparent border-none resize-none focus:ring-0 text-slate-800 placeholder:text-slate-400 max-h-32 py-2"
            rows={1}
            style={{ minHeight: '44px' }}
          />
          
          <button 
            onClick={handleSend}
            disabled={(!inputValue.trim() && !selectedImage) || isTyping}
            className={`p-2 rounded-lg transition-all
              ${(!inputValue.trim() && !selectedImage) || isTyping 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md'
              }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-2">
          AvicennAI can make mistakes. Always consult a doctor.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;