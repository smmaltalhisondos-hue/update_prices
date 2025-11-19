import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Sparkles, Bot } from 'lucide-react';
import { consultGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AiConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: 'Hello! I can help you choose the perfect package for your brand.\n\nمرحبًا! يمكنني مساعدتك في اختيار الباقة المثالية لعلامتك التجارية.' 
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const responseText = await consultGemini(userText);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, I'm unable to connect to the server at this moment. / عذراً، لا يمكنني الاتصال بالخادم حالياً." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-500 border border-brand-green-light/30 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <Sparkles size={18} />
        <span className="font-heading font-medium tracking-wide text-sm">Consultant / المستشار</span>
      </button>

      {/* Chat Interface */}
      <div className={`fixed bottom-6 right-6 z-50 w-[90vw] max-w-md bg-brand-black border border-brand-gold/20 rounded-sm shadow-2xl transition-all duration-500 origin-bottom-right flex flex-col max-h-[600px] ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-beige/10 bg-neutral-900/80 backdrop-blur-md">
          <div className="flex items-center gap-3 text-brand-beige">
            <div className="p-1.5 bg-brand-green rounded-full text-white">
                <Bot size={18} />
            </div>
            <h3 className="font-heading font-semibold tracking-wide text-brand-beige">AI Consultant</h3>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-brand-beige-dim hover:text-brand-gold transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 h-[400px] bg-brand-black">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 text-sm leading-relaxed font-sans font-light tracking-wide whitespace-pre-line ${
                msg.role === 'user' 
                  ? 'bg-brand-green text-white rounded-t-lg rounded-bl-lg' 
                  : 'bg-neutral-900 text-brand-beige rounded-t-lg rounded-br-lg border border-brand-beige/10'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-neutral-900 text-brand-beige-dim p-4 rounded-sm border border-brand-beige/10 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-5 border-t border-brand-beige/10 bg-neutral-900/50">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type here... / اكتب هنا..."
              className="flex-grow bg-neutral-900 border border-brand-beige/20 rounded-sm px-4 py-3 text-sm text-brand-beige focus:outline-none focus:border-brand-gold placeholder-brand-beige-dim/40 font-sans font-light transition-colors"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isLoading}
              className="bg-brand-gold hover:bg-brand-beige disabled:opacity-50 disabled:cursor-not-allowed text-brand-black p-3 rounded-sm transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
};