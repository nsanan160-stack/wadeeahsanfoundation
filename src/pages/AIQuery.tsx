import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, Loader2, ArrowLeft, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { askFoundationAI } from '../lib/gemini';
import { AppContext } from '../App';

const foundationInfo = {
  name: "Wadee’Ah Foundation",
  representedBy: "SMC Batch 30",
  origin: "Swat, KPK, Pakistan",
  mission: "Empowering humanity through transparency, supporting orphans at Khpal Kor Foundation, and collective action of SMC Batch 30.",
  coreValues: ["Transparency", "Impact", "Batch Unity", "Accountability"],
  contact: {
    email: "info@wadeeah.org",
    location: "SMC Batch 30 Collective, Swat, KPK"
  },
  stats: {
    volunteers: "50+",
    partners: "1 (Khpal Kor Foundation)",
    amountRaised: "PKR 5,000,000+"
  }
};

export default function AIQuery() {
  const { lang, t } = useContext(AppContext);
  const [messages, setMessages] = useState([
    { role: 'bot', text: lang === 'ur' ? 'ہیلو! میں Wadee’Ah AI ہوں۔ میں آج فاؤنڈیشن یا ہمارے مشن کے بارے میں آپ کی مدد کیسے کر سکتا ہوں؟' : 'Hello! I am Wadee’Ah AI. How can I help you learn about the foundation or our mission today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await askFoundationAI(userMsg, foundationInfo);
    
    setMessages(prev => [...prev, { role: 'bot', text: response || (lang === 'ur' ? "معذرت، میں اس سوال پر کارروائی نہیں کر سکا۔" : "I'm sorry, I couldn't process that query.") }]);
    setIsLoading(false);
  };

  return (
    <div className={`pt-40 pb-20 max-w-4xl mx-auto px-6 h-screen flex flex-col ${lang === 'ur' ? 'urdu' : ''}`}>
      <Link to="/" className="inline-flex items-center gap-2 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors mb-8 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> {lang === 'ur' ? 'ہوم پر واپس جائیں' : 'Back to Home'}
      </Link>
      
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-5xl flex items-center gap-4">
            Wadee’Ah <span className="text-black/30 dark:text-white/30">AI</span> <Sparkles className="text-black/40 dark:text-white/40" />
          </h1>
          <p className="text-black/40 dark:text-white/40 mt-2">{lang === 'ur' ? 'ہمارے اخراجات، رضاکاروں، یا مستقبل کے منصوبوں کے بارے میں پوچھیں۔' : 'Ask anything about our financials, volunteers, or future projects.'}</p>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="p-3 glass rounded-2xl text-black/40 dark:text-white/40 hover:text-red-500 transition-all border border-black/5 dark:border-white/10"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass rounded-[40px] p-8 overflow-y-auto mb-6 flex flex-col gap-6 relative border border-black/5 dark:border-white/10 shadow-2xl">
        <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/5 dark:from-white/5 to-transparent pointer-events-none" />
        
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-5 rounded-3xl flex gap-4 ${
                m.role === 'user' 
                  ? 'bg-black text-white dark:bg-white dark:text-black font-medium' 
                  : 'glass-dark border-black/5 dark:border-white/5 text-black/80 dark:text-white/80'
              }`}>
                <div className={`mt-1 shrink-0 ${m.role === 'user' ? 'text-white/30 dark:text-black/30' : 'text-black/30 dark:text-white/30'}`}>
                  {m.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                <div className="leading-relaxed whitespace-pre-wrap">{m.text}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="glass-dark border-black/5 dark:border-white/5 p-5 rounded-3xl flex items-center gap-3 text-black/50 dark:text-white/50">
              <Loader2 className="animate-spin" size={18} />
              <span className="text-sm font-medium">{lang === 'ur' ? 'اسسٹنٹ سوچ رہا ہے...' : 'Assistant is thinking...'}</span>
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative">
        <div className="absolute inset-0 bg-black/5 dark:bg-white/10 blur-3xl rounded-full -z-10 opacity-30" />
        <div className="glass-dark border border-black/10 dark:border-white/10 rounded-full p-2 pl-8 flex items-center shadow-2xl">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={lang === 'ur' ? 'رضاکاروں، بجٹ، یا ایس ایم سی بیچ 30 کے بارے میں پوچھیں...' : 'Ask about volunteers, budgets, or SMC Batch 30...'}
            className="flex-1 bg-transparent outline-none py-4 text-black dark:text-white placeholder:text-black/20 dark:placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="w-14 h-14 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-xl"
          >
            <Send size={20} className={lang === 'ur' ? 'rotate-180' : ''} />
          </button>
        </div>
        <div className="mt-4 flex gap-4 justify-center">
            {['SMC Batch 30', 'Financial Transparency', 'Join Volunteers'].map(q => (
              <button 
                key={q}
                onClick={() => setInput(q)}
                className="text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 hover:text-black/60 dark:hover:text-white/60 transition-all px-4 py-2 border border-black/10 dark:border-white/10 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
              >
                {q}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
