'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { gsap } from 'gsap';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Welcome to the Nexus. I am your guide through this digital realm. How can I assist your journey?' }
  ]);
  const [input, setInput] = useState('');
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (orbRef.current) {
      gsap.to(orbRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
      
      gsap.to(orbRef.current.querySelector('.orb-glow'), {
        scale: 1.2,
        opacity: 0.8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    
    // Set a loading state
    setMessages(prev => [...prev, { role: 'ai', content: '...' }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      
      const data = await response.json();
      
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'ai', content: data.content }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'ai', content: 'Neural links unstable. Connection lost.' }
      ]);
    }
  };

  return (
    <>
      {/* Floating Orb */}
      <div 
        ref={orbRef}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-[100] cursor-pointer group"
      >
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="orb-glow absolute inset-0 bg-accent rounded-full blur-xl opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative w-12 h-12 glass rounded-full flex items-center justify-center border border-white/20 overflow-hidden">
            <Bot className="text-white w-6 h-6" />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-8 z-[101] w-[350px] h-[500px] glass-dark rounded-3xl overflow-hidden border border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="font-semibold text-sm tracking-wider uppercase">Nexus Intelligence</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-accent text-white rounded-tr-none' 
                      : 'bg-white/10 text-white/80 rounded-tl-none border border-white/5'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask the Nexus..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent hover:text-white transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
