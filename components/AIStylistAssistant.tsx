
import React, { useState, useRef, useEffect } from 'react';
import { getAIStylistResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AIStylistAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Greetings, operative. I am the MENPO AI Stylist. How can I assist in optimizing your urban visual profile today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const responseText = await getAIStylistResponse(input, history);
    setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-tc">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl border ${isOpen ? 'bg-primary border-primary-glow scale-90' : 'bg-surface-dark border-white/10 hover:border-primary'}`}
      >
        <span className="material-symbols-outlined text-white text-2xl">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
        {!isOpen && (
           <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-neon-cyan/80"></span>
          </span>
        )}
      </button>

      {/* Chat Window */}
      <div className={`absolute bottom-20 right-0 w-[90vw] sm:w-[380px] h-[500px] bg-background-dark border border-white/10 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none'}`}>
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-surface-dark rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/50">
              <span className="material-symbols-outlined text-primary text-sm">terminal</span>
            </div>
            <div>
              <h4 className="text-white text-xs font-bold tracking-widest uppercase">MENPO AI STYLIST</h4>
              <p className="text-[10px] text-neon-cyan/60 tracking-tighter flex items-center gap-1">
                <span className="w-1 h-1 bg-neon-cyan rounded-full animate-pulse"></span>
                UPLINK ACTIVE
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-lg text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary text-white font-medium' : 'bg-surface-dark border border-white/5 text-gray-300'}`}>
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-surface-dark border border-white/5 px-4 py-3 rounded-lg flex items-center gap-2">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-text-dim rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-text-dim rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-text-dim rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
                <span className="text-[10px] text-text-dim font-mono tracking-tighter">DECRYPTING...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/5 bg-surface-dark rounded-b-xl">
          <div className="relative flex items-center">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter styling query..." 
              className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-primary transition-colors tracking-widest font-mono"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 p-1.5 text-primary hover:text-white transition-colors disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>
          <p className="mt-2 text-[9px] text-text-dim text-center tracking-tighter uppercase opacity-50">
            Powered by Gemini Operative Uplink
          </p>
        </form>
      </div>
    </div>
  );
};

export default AIStylistAssistant;
