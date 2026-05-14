import { motion } from 'motion/react';
import { ArrowRight, Heart, Users, Building2, TrendingUp, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../App';

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass p-8 rounded-3xl hover:bg-black/5 dark:hover:bg-white/15 transition-all group cursor-default border border-black/5 dark:border-white/10"
  >
    <div className="w-14 h-14 bg-black/5 dark:bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all">
      <Icon size={28} />
    </div>
    <h3 className="font-display font-bold text-xl mb-3">{title}</h3>
    <p className="text-black/60 dark:text-white/60 leading-relaxed">{description}</p>
  </motion.div>
);

export default function Landing() {
  const { t, lang } = useContext(AppContext);
  const [volunteersCount, setVolunteersCount] = useState(0);
  const [totalDonated, setTotalDonated] = useState(0);
  const [reserves, setReserves] = useState(0);
  const [activeAppeals, setActiveAppeals] = useState(0);

  useEffect(() => {
    const updateStats = () => {
      // Volunteers
      const vSaved = localStorage.getItem('wadeeah_volunteers');
      const vCount = vSaved ? JSON.parse(vSaved).length : 0;
      setVolunteersCount(vCount);

      // Financials
      const fSaved = localStorage.getItem('wadeeah_financials');
      if (fSaved) {
        const records = JSON.parse(fSaved);
        const income = records.filter((r: any) => r.type === 'income').reduce((acc: number, r: any) => acc + r.amount, 0);
        const expense = records.filter((r: any) => r.type === 'expense').reduce((acc: number, r: any) => acc + r.amount, 0);
        setTotalDonated(expense);
        setReserves(income - expense);
      } else {
        setTotalDonated(0);
        setReserves(0);
      }

      // Appeals
      const aSaved = localStorage.getItem('wadeeah_appeals');
      const aCount = aSaved ? JSON.parse(aSaved).length : 0;
      setActiveAppeals(aCount);
    };

    updateStats();
    window.addEventListener('storage', updateStats);
    return () => window.removeEventListener('storage', updateStats);
  }, []);

  const formatCompact = (val: number) => {
    return new Intl.NumberFormat('en-PK', {
      notation: 'compact',
      compactDisplay: 'short'
    }).format(val);
  };

  return (
    <div className="relative pt-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-black/5 dark:bg-white/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-black/5 dark:bg-white/5 rounded-full blur-[150px] -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-40 text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 text-sm font-medium border border-black/5 dark:border-white/10"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          {t('batchRep')}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-12"
        >
          <div className="w-24 h-24 bg-white dark:bg-white/5 rounded-3xl flex items-center justify-center shadow-2xl p-2 border border-black/5 dark:border-white/10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B4513" />
                  <stop offset="100%" stopColor="#D2691E" />
                </linearGradient>
              </defs>
              <path d="M20 70 Q30 90 50 90 Q70 90 80 70" fill="none" stroke="url(#hero-grad)" strokeWidth="4" />
              <path d="M15 65 Q25 85 50 85 Q75 85 85 65" fill="none" stroke="url(#hero-grad)" strokeWidth="2" />
              <path d="M30 40 Q50 35 70 40 L70 65 Q50 60 30 65 Z" fill="white" stroke="url(#hero-grad)" strokeWidth="2" />
              <line x1="50" y1="38" x2="50" y2="62" stroke="url(#hero-grad)" strokeWidth="1" />
              <circle cx="40" cy="52" r="5" fill="#e11d48" />
              <path d="M60 55 Q60 45 65 45" stroke="#16a34a" strokeWidth="2" fill="none" />
              <circle cx="50" cy="25" r="8" fill="url(#hero-grad)" opacity="0.8" />
              <path d="M40 35 Q50 30 60 35" stroke="url(#hero-grad)" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tight mb-8 ${lang === 'ur' ? 'urdu' : ''}`}
        >
          Wadee’Ah <br />
          <span className="text-black/20 dark:text-white/30 italic uppercase">Foundation</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-black/40 dark:text-white/30 font-bold text-sm mb-8 uppercase tracking-[0.3em]"
        >
          <MapPin size={16} />
          {t('swatOrigin')}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`max-w-2xl mx-auto text-xl text-black/50 dark:text-white/50 mb-12 leading-relaxed ${lang === 'ur' ? 'urdu leading-[2]' : ''}`}
        >
          {t('impactDesc')}
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.6 }}
           className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link 
            to="/appeals"
            className="w-full sm:w-auto px-10 py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-2xl"
          >
            {t('donateNow')} <ArrowRight size={20} className={lang === 'ur' ? 'rotate-180' : ''} />
          </Link>
          <Link 
            to="/volunteers"
            className="w-full sm:w-auto px-10 py-5 glass rounded-2xl font-bold text-lg hover:bg-black/5 dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2 border border-black/5 dark:border-white/10"
          >
            {t('joinVolunteer')}
          </Link>
        </motion.div>

        {/* 3D Floating Elements Simulation */}
        <div className="absolute top-20 right-0 w-32 h-32 glass rounded-3xl rotate-12 blur-sm hidden lg:block animate-bounce-slow border border-black/5 dark:border-white/10" />
        <div className="absolute bottom-20 left-0 w-24 h-24 glass rounded-full -rotate-12 blur-md hidden lg:block animate-pulse border border-black/5 dark:border-white/10" />
      </section>

      {/* Quranic Ayah Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative group"
        >
          {/* Decorative Elements */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl text-black/5 dark:text-white/5 font-serif select-none group-hover:scale-110 transition-transform duration-1000">
            ﷽
          </div>
          
          <div className="glass p-12 md:p-20 rounded-[60px] border border-black/5 dark:border-white/10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-black/5 dark:bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 text-black/80 dark:text-white/90 leading-relaxed transition-all">
                وَيَسْأَلُونَكَ عَنِ الْيَتَامَىٰ ۖ قُلْ إِصْلَاحٌ لَّهُمْ خَيْرٌ ۖ
              </h2>
              
              <p className="text-lg md:text-xl text-black/50 dark:text-white/40 italic mb-8 max-w-2xl mx-auto leading-relaxed">
                "And they ask you about orphans. Say, 'Improvement for them is best...'"
              </p>

              <div className="urdu text-2xl md:text-3xl text-black/70 dark:text-white/60 mb-8 leading-relaxed">
                "اور وہ آپ سے یتیموں کے بارے میں دریافت کرتے ہیں۔ کہہ دیجیے: ان (کے حالات) کی اصلاح کرنا ہی بہتر ہے..."
              </div>

              <div className="flex items-center justify-center gap-4">
                <div className="h-[1px] w-12 bg-black/10 dark:bg-white/10" />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-black/30 dark:text-white/20">
                  Surah Al-Baqarah (2:220)
                </span>
                <div className="h-[1px] w-12 bg-black/10 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: lang === 'ur' ? 'رضاکار' : 'Active Volunteers', val: volunteersCount > 0 ? `${volunteersCount}+` : '---' },
            { label: lang === 'ur' ? 'کل شراکتیں' : 'Total Contributions', val: `PKR ${formatCompact(totalDonated)}` },
            { label: lang === 'ur' ? 'محفوظ فنڈز' : 'Batch Reserves', val: `PKR ${formatCompact(reserves)}` },
            { label: lang === 'ur' ? 'فعال اپیلیں' : 'Active Appeals', val: `${activeAppeals}` },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`text-center p-8 glass rounded-3xl border border-black/5 dark:border-white/10 ${i === 2 ? 'bg-black/5 dark:bg-white/5' : ''}`}
            >
              <div className="font-display font-bold text-4xl mb-2">{stat.val}</div>
              <div className="text-black/40 dark:text-white/40 uppercase tracking-widest text-[10px] font-bold leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h2 className="font-display font-black text-4xl md:text-5xl mb-6">Built for Impact</h2>
          <p className="text-black/50 dark:text-white/50 max-w-xl mx-auto">
            Wadee’Ah Foundation leverages modern technology to ensure every contribution reaches its destination with absolute transparency.
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 ${lang === 'ur' ? 'urdu' : ''}`}>
          <FeatureCard 
            icon={ShieldCheck}
            title={lang === 'ur' ? 'مالی شفافیت' : 'Financial Transparency'}
            description={lang === 'ur' ? 'ہمارے مختلف اسباب کے لیے عطیہ کردہ ہر روپے کے ریئل ٹائم استعمال کے ریکارڈز تک رسائی حاصل کریں۔' : 'Access real-time usage records of every rupee donated to our various causes.'}
            delay={0.1}
          />
          <FeatureCard 
            icon={Users}
            title={lang === 'ur' ? 'رضاکاروں کا نیٹ ورک' : 'Volunteer Network'}
            description={lang === 'ur' ? 'ہمارا بنیادی ڈھانچہ متعدد اداروں میں کام کرنے والے سرشار افراد پر مشتمل ہے۔' : 'Our backbone consists of dedicated individuals working across multiple institutes.'}
            delay={0.2}
          />
          <FeatureCard 
            icon={Building2}
            title={lang === 'ur' ? 'ادارہ جاتی ترقی' : 'Institutional Growth'}
            description={lang === 'ur' ? 'ہم اپنی پہنچ کو بڑھانے کے لیے تعلیمی اور صحت کی دیکھ بھال کے اداروں کے ساتھ تعاون کرتے ہیں۔' : 'We collaborate with educational and healthcare institutes to expand our reach.'}
            delay={0.3}
          />
        </div>
      </section>

      {/* Founder Section */}
      <section className="max-w-5xl mx-auto px-6 py-40">
        <div className="glass rounded-[40px] overflow-hidden flex flex-col md:flex-row relative border border-black/5 dark:border-white/10">
          <div className="md:w-1/2 h-80 md:h-auto overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop" 
              alt="SMC Batch 30" 
              className="w-full h-full object-cover grayscale dark:grayscale-0 dark:opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-12 md:w-1/2 flex flex-col justify-center bg-black/5 dark:bg-transparent">
            <div className="inline-block bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-full text-[10px] font-bold mb-6 uppercase tracking-widest">{t('founderVision')}</div>
            <h2 className={`font-display font-bold text-4xl mb-6 ${lang === 'ur' ? 'urdu' : ''}`}>SMC Batch 30</h2>
            <p className={`text-lg text-black/70 dark:text-white/70 italic leading-relaxed mb-8 ${lang === 'ur' ? 'urdu leading-[2]' : ''}`}>
              "{lang === 'ur' ? 'ودیعہ ایس ایم سی بیچ 30 کے مشترکہ جذبے سے پیدا ہوا تھا۔ ہم شفافیت اور خپال کور فاؤنڈیشن کے یتیموں کے لیے براہ راست تعاون کے لیے پرعزم ہیں۔' : 'Wadee’Ah was born from the combined spirit of SMC Batch 30. We are committed to transparency and direct support for the orphans of Khpal Kor Foundation.'}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-black/30 dark:bg-white/30" />
              <span className="text-sm font-bold tracking-widest text-black/40 dark:text-white/40 uppercase">{t('empowering')}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
