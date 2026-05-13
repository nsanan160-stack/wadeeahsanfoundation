/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Users, 
  DollarSign, 
  Building2, 
  MessageSquare, 
  Home, 
  ArrowRight,
  Menu,
  X,
  Languages,
  Sun,
  Moon,
  MapPin
} from 'lucide-react';
import { useState, useEffect, createContext, useContext } from 'react';

// Components
import Landing from './pages/Landing';
import Volunteers from './pages/Volunteers';
import Financials from './pages/Financials';
import Collaborations from './pages/Collaborations';
import Appeals from './pages/Appeals';
import AIQuery from './pages/AIQuery';

// Context for Language and Theme
export const AppContext = createContext({
  lang: 'en',
  setLang: (lang: string) => {},
  theme: 'dark',
  setTheme: (theme: string) => {},
  t: (key: string) => key
});

const translations: any = {
  en: {
    home: 'Home',
    volunteers: 'Volunteers',
    records: 'Records',
    institutes: 'Institutes',
    appeals: 'Appeals',
    aiAssistant: 'AI Assistant',
    batchRep: 'Representing SMC Batch 30',
    swatOrigin: 'Swat, KPK, Pakistan',
    donateNow: 'Donate Now',
    joinVolunteer: 'Join as Volunteer',
    impactDesc: 'A new era of community empowerment. Dedicated to supporting orphans through Khpal Kor Foundation.',
    founderVision: 'COLLECTIVE VISION',
    empowering: 'United for Humanity',
    totalBatchFunds: 'Total Batch Funds',
    donatedKhpalKor: 'Donated to Khpal Kor',
    orphansFund: 'Donated funds for orphans of Khpal Kor Foundation',
    reserves: 'Current Reserves',
    usageOfMoney: 'Usage of Money',
    membersHeading: 'Batch 30 Members',
    activeAppeals: 'Active Appeals',
    origin: 'Origin'
  },
  ur: {
    home: 'ہوم',
    volunteers: 'رضاکار',
    records: 'ریکارڈز',
    institutes: 'ادارے',
    appeals: 'اپیلیں',
    aiAssistant: 'اے آئی اسسٹنٹ',
    batchRep: 'ایس ایم سی بیچ 30 کی نمائندگی',
    swatOrigin: 'سوات، کے پی کے، پاکستان',
    donateNow: 'ابھی عطیہ کریں',
    joinVolunteer: 'بطور رضاکار شامل ہوں',
    impactDesc: 'کمیونٹی کی بااختیار بنانے کا ایک نیا دور۔ خپال کور فاؤنڈیشن کے ذریعے یتیموں کی مدد کے لیے وقف۔',
    founderVision: 'مجموعی وژن',
    empowering: 'انسانیت کے لیے متحد',
    totalBatchFunds: 'کل بیچ فنڈز',
    donatedKhpalKor: 'خپال کور کو عطیہ کیا گیا',
    orphansFund: 'خپال کور فاؤنڈیشن کے یتیم بچوں کے لیے عطیہ کردہ فنڈز',
    reserves: 'موجودہ ذخائر',
    usageOfMoney: 'رقم کا استعمال',
    membersHeading: 'بیچ 30 کے ممبران',
    activeAppeals: 'فعال اپیلیں',
    origin: 'اصل مقام'
  }
};

const NavItem = ({ to, icon: Icon, children, onClick }: any) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
        isActive 
          ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg' 
          : 'hover:bg-black/5 dark:hover:bg-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white'
      }`}
    >
      <Icon size={18} />
      <span className="font-medium">{children}</span>
    </Link>
  );
};

function Navigation() {
  const { lang, setLang, theme, setTheme, t } = useContext(AppContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'py-4' : 'py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass mx-auto rounded-full px-6 py-2 flex items-center justify-between transition-all duration-500 border border-black/5 dark:border-white/10 ${
          isScrolled ? 'max-w-4xl glass-light dark:glass-dark' : 'max-w-6xl bg-white/20 dark:bg-white/5'
        } ${lang === 'ur' ? 'flex-row-reverse urdu' : ''}`}>
          
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg overflow-hidden border border-black/5 dark:border-white/10">
              <svg viewBox="0 0 100 100" className="w-full h-full p-1">
                <defs>
                  <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B4513" />
                    <stop offset="100%" stopColor="#D2691E" />
                  </linearGradient>
                </defs>
                {/* Hands */}
                <path d="M20 70 Q30 90 50 90 Q70 90 80 70" fill="none" stroke="url(#logo-grad)" strokeWidth="4" />
                <path d="M15 65 Q25 85 50 85 Q75 85 85 65" fill="none" stroke="url(#logo-grad)" strokeWidth="2" />
                {/* Book */}
                <path d="M30 40 Q50 35 70 40 L70 65 Q50 60 30 65 Z" fill="white" stroke="url(#logo-grad)" strokeWidth="2" />
                <line x1="50" y1="38" x2="50" y2="62" stroke="url(#logo-grad)" strokeWidth="1" />
                {/* Heart/Cross Placeholder */}
                <circle cx="40" cy="52" r="5" fill="#e11d48" />
                {/* Seedling Placeholder */}
                <path d="M60 55 Q60 45 65 45" stroke="#16a34a" strokeWidth="2" fill="none" />
                {/* Figures Silhouettes */}
                <circle cx="50" cy="25" r="8" fill="url(#logo-grad)" opacity="0.8" />
                <path d="M40 35 Q50 30 60 35" stroke="url(#logo-grad)" strokeWidth="2" fill="none" />
              </svg>
            </div>
            <div className="flex flex-col -gap-1">
              <span className="font-display font-black text-xl tracking-tight leading-none text-black dark:text-white uppercase">
                Wadee’Ah
              </span>
              <span className="text-[8px] font-bold text-black/40 dark:text-white/40 uppercase tracking-[0.2em] leading-none">
                Foundation
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <NavItem to="/" icon={Home}>{t('home')}</NavItem>
            <NavItem to="/volunteers" icon={Users}>{t('volunteers')}</NavItem>
            <NavItem to="/financials" icon={DollarSign}>{t('records')}</NavItem>
            <NavItem to="/collaborations" icon={Building2}>{t('institutes')}</NavItem>
            <NavItem to="/appeals" icon={Heart}>{t('appeals')}</NavItem>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-all text-black dark:text-white"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              className="flex items-center gap-2 px-3 py-2 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-all font-bold text-xs"
            >
              <Languages size={16} />
              {lang === 'en' ? 'اردو' : 'EN'}
            </button>
            
            <Link 
              to="/query"
              className={`hidden sm:flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-5 py-2 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl ${lang === 'ur' ? 'urdu' : ''}`}
            >
              <MessageSquare size={16} />
              {t('aiAssistant')}
            </Link>
            
            <button 
              className="md:hidden text-black dark:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 px-6"
          >
            <div className={`glass-light dark:glass-dark rounded-3xl p-6 flex flex-col gap-4 ${lang === 'ur' ? 'urdu' : ''}`}>
              <NavItem to="/" icon={Home} onClick={() => setIsMobileMenuOpen(false)}>{t('home')}</NavItem>
              <NavItem to="/volunteers" icon={Users} onClick={() => setIsMobileMenuOpen(false)}>{t('volunteers')}</NavItem>
              <NavItem to="/financials" icon={DollarSign} onClick={() => setIsMobileMenuOpen(false)}>{t('records')}</NavItem>
              <NavItem to="/collaborations" icon={Building2} onClick={() => setIsMobileMenuOpen(false)}>{t('institutes')}</NavItem>
              <NavItem to="/appeals" icon={Heart} onClick={() => setIsMobileMenuOpen(false)}>{t('appeals')}</NavItem>
              <Link 
                to="/query"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold"
              >
                <MessageSquare size={18} />
                {t('aiAssistant')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default function App() {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  const t = (key: string) => translations[lang][key] || key;

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Set RTL for Urdu and persist lang
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, t }}>
      <BrowserRouter>
        <div className={`min-h-screen bg-white dark:bg-[#050505] text-black dark:text-white selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black transition-colors duration-500 ${lang === 'ur' ? 'urdu' : ''}`}>
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/volunteers" element={<Volunteers />} />
              <Route path="/financials" element={<Financials />} />
              <Route path="/collaborations" element={<Collaborations />} />
              <Route path="/appeals" element={<Appeals />} />
              <Route path="/query" element={<AIQuery />} />
            </Routes>
          </main>
          
          <footer className="py-20 border-t border-black/5 dark:border-white/10 mt-20">
            <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="font-display font-bold text-3xl mb-4">Wadee’Ah Foundation</h2>
              <div className="flex items-center justify-center gap-2 text-black/40 dark:text-white/30 font-bold text-sm mb-8 uppercase tracking-[0.2em]">
                <MapPin size={16} />
                {t('swatOrigin')}
              </div>
              <p className="text-black/50 dark:text-white/50 mb-8 max-w-xl mx-auto">
                {t('impactDesc')}
              </p>
              <div className="flex justify-center gap-6 text-black/40 dark:text-white/40 text-sm">
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">LinkedIn</a>
              </div>
              <p className="mt-12 text-black/20 dark:text-white/20 text-xs">
                © 2026 Wadee’Ah Foundation. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
