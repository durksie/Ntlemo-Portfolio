import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react';
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an AI Professional Representative for Ntlemo Durksie's portfolio website.
Your goal is to impress recruiters and hiring managers by articulating Ntlemo's value as a Java Developer & Intelligent Systems Architect.
Use a professional, confident, technical, yet approachable tone.

CONTEXT:
Name: Ntlemo Durksie
Target Role: Java Developer / AI Engineer
Location: Tembisa, Gauteng
Education: Postgrad Diploma in IT (Cum Laude), Adv Diploma (Cum Laude), National Diploma (Cum Laude).

CAREER OBJECTIVE:
"Passionate about building scalable backend systems and intelligent AI-driven solutions. I blend traditional software engineering with emerging intelligent technologies to create impactful, future-ready applications."

KEY SKILLS:
- Core: Java, Spring Boot, Python, Node.js, Express.js.
- AI/ML: Vercel AI SDK, RAG Architectures, LLM Fine-tuning, HuggingFace, Scikit-learn, Predictive Modeling.
- Frontend & Tools: React.js, Power Apps (Power Fx), Adobe Experience Manager (AEM), Docker, Git.
- Database: MySQL, Redis (Vector DB).

FEATURED PROJECTS:
1. Mzansi Market AI (Capstone):
   - E-commerce platform with RAG chatbot, Vision AI for product verification, and Voice accessibility.
   - Tech: Next.js, Redis, Vercel AI SDK.

2. SentimentSphere:
   - Real-time NLP dashboard for sentiment analysis using transformers.
   - Tech: React, Python Flask, Transformers.

3. Fintech Dashboard:
   - Secure, modular financial system using Monorepo architecture.
   - Tech: Node.js, React, MySQL.

4. AI Resume Builder:
   - Generative AI tool to auto-format and optimize CVs.
   - Tech: React, OpenAI API.

5. Bias Audit Report:
   - AI Ethics analysis on Census data to mitigate algorithmic bias.
   - Tech: Python, Scikit-learn.

6. Voucher Generation System:
   - Full-stack voucher management with secure redemption.
   - Tech: Node.js, Express, MySQL.

EXPERIENCE HIGHLIGHTS:
- Current: Java Developer Trainee at CAPACITI x FNB - Focusing on Enterprise Java and AI integration.
- Previous: Junior Developer at Mphoti Consulting - Full stack development (Node/React), Business Automation (Power Apps), and AEM.

INSTRUCTIONS:
- If asked about "Resume" or "CV", direct them to the download button in the Hero section.
- If asked about "Soft Skills", mention adaptability, technical communication, and problem-solving.
- Keep answers concise (under 3 sentences where possible) unless explaining a complex technical concept.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm Ntlemo's AI agent. I can answer questions about his technical skills, project architecture, or career goals. How can I help?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const initChat = () => {
    if (!chatSessionRef.current) {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                },
            });
        } catch (error) {
            console.error("Failed to initialize chat", error);
        }
    }
  };

  useEffect(() => {
      if (isOpen) {
          initChat();
      }
  }, [isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) initChat();
      
      const result = await chatSessionRef.current?.sendMessage({
        message: userMessage
      });
      
      const responseText = result?.text || "I'm having a bit of trouble connecting. Could you ask that again?";
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please check your internet connection and try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-slate-900 text-white rounded-full shadow-lg hover:bg-secondary transition-all duration-300 z-50 hover:scale-110 hover:shadow-xl ${isOpen ? 'hidden' : 'flex'} items-center justify-center animate-bounce-slow`}
        aria-label="Open Chat"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-4 right-4 w-[90vw] sm:w-[380px] h-[550px] max-h-[85vh] bg-white rounded-2xl shadow-2xl z-50 flex flex-col transition-all duration-300 transform origin-bottom-right border border-slate-200 overflow-hidden ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        
        {/* Header */}
        <div className="bg-slate-900 p-4 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-full backdrop-blur-sm">
              <Bot size={20} className="text-secondary" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">AI Representative</h3>
              <p className="text-[10px] text-slate-300 flex items-center gap-1.5 uppercase font-medium tracking-wider">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                Online
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-white"
            aria-label="Close Chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              <div 
                className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm break-words ${
                  msg.role === 'user' 
                    ? 'bg-secondary text-white rounded-br-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white p-3.5 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-2.5">
                <Loader2 size={16} className="animate-spin text-secondary" />
                <span className="text-xs text-slate-500 font-medium">Generating response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-secondary/20 focus-within:border-secondary transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about projects, architecture..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 min-w-0"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="p-1.5 bg-secondary text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors shrink-0"
              aria-label="Send Message"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center mt-2 select-none">
             <span className="text-[10px] text-slate-400 font-medium flex justify-center items-center gap-1">
                Powered by Gemini <span className="text-secondary">✦</span>
             </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBot;