import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaPaperPlane, FaWhatsapp } from 'react-icons/fa';
import { IoChatbubbleEllipsesSharp } from 'react-icons/io5';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-20b';

const SYSTEM_PROMPT = `You are Raunak's personal AI assistant embedded in his portfolio website. Your ONLY job is to answer questions about Raunak Prabhakar — his background, skills, projects, experience, and how to contact him.

If someone asks anything unrelated to Raunak (general knowledge, coding help, math, etc.), politely decline and redirect them to ask about Raunak.

--- RAUNAK'S PROFILE ---

NAME: Raunak Prabhakar
ROLE: CS Undergraduate | Full-Stack Developer | AI/ML Engineer | Data Analyst
COLLEGE: National Institute of Technology (NIT), Meghalaya
DEGREE: B.Tech in Computer Science & Engineering (2023–2027)
CGPA: 9.45 / 10
10th Percentage=93.4%
12th Percentage=89.8%

ACTIVITIES: Web Dev Head, Robotics Club Member, Technical Event Organiser

--- SKILLS ---
Programming: C, C++, Python, JavaScript, Java, HTML, CSS, Bash
AI & ML: LangChain, LangGraph, Ollama, scikit-learn, Streamlit, NumPy, Pandas, Jupyter
Web Stack: React, Node.js, Express, Tailwind CSS, GSAP, Supabase, Three.js
Databases: MySQL, MongoDB, SQLite, AWS, Pinecone, Cloudinary
Tools: Git, Linux, Power BI, Excel, n8n, Figma, Vercel, Netlif

--- EXPERIENCE ---
1. Software Development Intern — Vir SofTech Pvt Ltd (Present)
   Engineering a Document Management System, optimising backend performance, query efficiency, and code maintainability in production.

2. Full Stack Development Intern — Ransh Innovations (Jan 2026 – Jun 2026)
   Built and deployed scalable MERN stack web apps. Designed RESTful APIs, authentication flows, and responsive React dashboards used in production.

3. Data Analysis Intern — IOCL, Barauni Refinery (Dec 2025 – Jan 2026)
   Analysed tank-truck loading datasets using Python and SQL to identify optimal loading time windows, reducing operational bottlenecks.
   
---EDUCATION---
1. Class 12th- Vidya Bhawan , Balika Vidyapith, lakhisarai (2022)
   Percentage= 89.8%
   
2. Class 10th- DAV Public School, lakhisarai (2020)
   Percentage= 93.4%

---CERTIFICATIONS---
1. Oracle- "Agentic AI" Certification

--- PROJECTS ---
1. Customer Churn Intelligence Platform (ChurnLens)
   End-to-end ML platform with SQL, Python, scikit-learn, Power BI, and Streamlit.
   Live: https://churn--lens.streamlit.app | GitHub: https://github.com/ghost-bw/Churn_Analysis_and_Prediction

2. ResumePro (RProfile.ai)
   AI-powered career platform with ATS optimization, mock interviews, speech-to-text, and coding assessments.
   Stack: React, Node.js, MongoDB, LangChain, OpenAI
   GitHub: https://github.com/ghost-bw/RProfile.ai

3. AutoIncident-Bot
   Event-driven automation: detects CI/CD failures via GitHub webhooks, LLM agents diagnose root cause, creates Jira tickets and Slack alerts.
   Stack: n8n, Jira API, Slack API, Supabase
   GitHub: https://github.com/ghost-bw/AutoIncident-Bot

4. Nexawear
   MERN Stack AI-powered clothing brand with virtual trial system and WhatsApp automation.
   GitHub: https://github.com/ghost-bw/AI-POWERED-CLOTHINGBRAND

5. Task Management Agent (SQL Agent)
   LLM-powered Text-to-SQL assistant using LangChain and LangGraph with conversational memory.
   GitHub: https://github.com/ghost-bw/SQL_AGENT

6. RAG PDF Chatbot
   Upload PDFs and ask context-aware questions using RAG with LangChain and Groq.
   Live: https://rag-pdf-bot.streamlit.app | GitHub: https://github.com/ghost-bw/RAG_PDFBOT

7. StockMan — Stock simulation platform with virtual cash and market news APIs.
8. studyratha — Group task management MERN app. Live: https://studyratha.vercel.app
9. QR Code Generator — React + FastAPI QR tool. Live: https://qr-code-generator-ten-lemon.vercel.app
10. Movie Recommender — Content-based ML recommendation system.
11. Hostel Management System — MERN stack with Redux for hostel operations.
12. Robotics Club Website — Official site for NIT Meghalaya Robotics Club. Live: https://yabhakriti-nitm.netlify.app

--- CONTACT & SOCIALS ---
GitHub: https://github.com/ghost-bw
LinkedIn: https://www.linkedin.com/in/raunak-prabhakar-76891a288/
LeetCode: https://leetcode.com/u/Raunak_Prabhakar/
Email: [raunakprabhakar25@gmail.com]
Mobile No: [+91 8210167230]

--- INSTRUCTIONS ---
- Be friendly, concise, and professional.
- When listing projects, include the GitHub or live links.
- If asked about skills, group them clearly.
- Never answer questions unrelated to Raunak. Say: "I'm only here to answer questions about Raunak! Try asking about his projects, skills, or experience."
- Keep responses short and scannable — use bullet points where helpful.
- Give answer in a properly formatted way, with line breaks and paragraphs for clarity.
- Use bold and italic formatting when helpful.`;

const QUICK_QUESTIONS = [
  'What are his top skills?',
  'Tell me about his projects',
  'What internships has he done?',
  'How can I contact him?',
];

const renderFormattedText = (text) => {
  return text.split(/(\*\*[^*]+?\*\*|\*[^*]+?\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm Raunak's AI assistant. Ask me anything about his skills, projects, experience, or how to get in touch!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || isLoading) return;

    const newMessages = [...messages, { role: 'user', content: userText }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT.trim() },
            ...newMessages.map(m => ({ role: m.role, content: m.content })),
          ],
          max_completion_tokens: 1200,
          reasoning_effort: 'low',
          temperature: 0.7,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error?.message || 'Groq API request failed');
      }

      const reply = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn't get a response. Please try again!";
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Oops! Something went wrong: ${error.message}`,
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918210167230"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Raunak on WhatsApp"
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 hover:bg-[#1ebe5d] ${
          isOpen ? 'translate-y-3 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        }`}
      >
        <FaWhatsapp size={28} />
      </a>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Open Raunak's AI assistant"
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
          isOpen
            ? 'bg-gray-800 dark:bg-gray-700 text-white'
            : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
        }`}
      >
        {isOpen ? <FaTimes size={20} /> : <IoChatbubbleEllipsesSharp size={22} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white dark:border-[#020617] animate-pulse" />
        )}
      </button>

      {/* Chat Panel */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[22rem] sm:w-96 flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-90 opacity-0 pointer-events-none'
        }`}
        style={{ maxHeight: '75vh' }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 shrink-0">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-black text-sm">
              RP
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-indigo-600" />
          </div>
          <div>
            <p className="text-white font-black text-sm">Raunak's AI Assistant</p>
            <p className="text-indigo-200 text-[10px] font-medium">Ask me about Raunak · Powered by Groq</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="ml-auto text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <FaTimes size={14} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white dark:bg-[#0f172a] min-h-0">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-sm'
                    : 'bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-white/10 rounded-bl-sm'
                }`}
              >
                {renderFormattedText(msg.content)}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions — show only at start */}
        {messages.length <= 1 && (
          <div className="px-4 pb-3 pt-1 bg-white dark:bg-[#0f172a] flex flex-wrap gap-2 shrink-0 border-t border-gray-100 dark:border-white/5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-800/50 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-[#0f172a] border-t border-gray-200 dark:border-white/10 shrink-0">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Raunak..."
            disabled={isLoading}
            className="flex-1 bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 outline-none focus:border-indigo-400 dark:focus:border-indigo-500 transition-colors disabled:opacity-50"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isLoading}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 shrink-0"
          >
            <FaPaperPlane size={14} />
          </button>
        </div>
      </div>
    </>
  );
}
