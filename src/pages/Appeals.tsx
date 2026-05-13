import { motion, AnimatePresence } from 'motion/react';
import { Heart, Target, Clock, ArrowRight, Video, Image as ImageIcon, PlayCircle, Plus, X, Trash2 } from 'lucide-react';
import { useState, useContext, useEffect } from 'react';
import { AppContext } from '../App';

interface Appeal {
  id: string;
  title: string;
  goalAmount: number;
  currentAmount: number;
  description: string;
  deadline: string;
  imageUrl: string;
  category: string;
}

export default function Appeals() {
  const { lang, t } = useContext(AppContext);
  const [appeals, setAppeals] = useState<Appeal[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newAppeal, setNewAppeal] = useState<Partial<Appeal>>({
    title: '',
    goalAmount: 0,
    currentAmount: 0,
    description: '',
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bba677912?q=80&w=2070&auto=format&fit=crop',
    category: 'General'
  });

  // Load appeals
  useEffect(() => {
    const saved = localStorage.getItem('wadeeah_appeals');
    if (saved) {
      setAppeals(JSON.parse(saved));
    } else {
      const defaults: Appeal[] = [
        { 
          id: '1', 
          title: 'Winter Warmth Drive 2026', 
          goalAmount: 2500000, 
          currentAmount: 1850000, 
          description: 'Providing high-quality blankets, jackets, and heaters to thousands of internally displaced families in Northern Pakistan.',
          deadline: '2026-06-30',
          imageUrl: 'https://images.unsplash.com/photo-1469571483398-843b976567bf?q=80&w=2070&auto=format&fit=crop',
          category: 'Winter Relief'
        },
        { 
          id: '2', 
          title: 'Khpal Kor Foundation - Orphan Support', 
          goalAmount: 10000000, 
          currentAmount: 5500000, 
          description: 'Specialized support for the orphans of Khpal Kor Foundation. Our flagship initiative representing the unity of SMC Batch 30.',
          deadline: '2026-12-31',
          imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bba677912?q=80&w=2070&auto=format&fit=crop',
          category: 'Orphan Care'
        },
      ];
      setAppeals(defaults);
      localStorage.setItem('wadeeah_appeals', JSON.stringify(defaults));
    }
  }, []);

  const saveAppeals = (newAppeals: Appeal[]) => {
    setAppeals(newAppeals);
    localStorage.setItem('wadeeah_appeals', JSON.stringify(newAppeals));
    window.dispatchEvent(new Event('storage'));
  };

  const handleAdd = () => {
    if (!newAppeal.title || !newAppeal.goalAmount) return;
    const appeal: Appeal = {
      id: Math.random().toString(36).substr(2, 9),
      title: newAppeal.title,
      goalAmount: Number(newAppeal.goalAmount),
      currentAmount: Number(newAppeal.currentAmount) || 0,
      description: newAppeal.description || '',
      deadline: newAppeal.deadline || new Date().toISOString().split('T')[0],
      imageUrl: newAppeal.imageUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bba677912?q=80&w=2070&auto=format&fit=crop',
      category: newAppeal.category || 'General'
    };
    saveAppeals([appeal, ...appeals]);
    setIsAdding(false);
    setNewAppeal({
      title: '',
      goalAmount: 0,
      currentAmount: 0,
      description: '',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bba677912?q=80&w=2070&auto=format&fit=crop',
      category: 'General'
    });
  };

  const handleDelete = (id: string) => {
    saveAppeals(appeals.filter(a => a.id !== id));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className={`pt-40 pb-20 max-w-7xl mx-auto px-6 ${lang === 'ur' ? 'urdu' : ''}`}>
      <div className="mb-20 flex justify-between items-end">
        <div>
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-block px-4 py-1 glass rounded-full text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/50 mb-4 border border-black/5 dark:border-white/10"
          >
            {lang === 'ur' ? 'ایس ایم سی بیچ 30 اقدامات' : 'SMC Batch 30 Initiatives'}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-black text-5xl md:text-8xl mb-8"
          >
            {t('activeAppeals')}
          </motion.h1>
          <p className="text-black/50 dark:text-white/50 max-w-3xl text-xl leading-relaxed">
            {lang === 'ur' ? 'تبدیلی بنیں۔ Wadee’Ah فاؤنڈیشن کی تصدیق شدہ مہمات خپال کور فاؤنڈیشن کے یتیم بچوں کے لیے براہ راست اثر ڈالنے کے لیے بنائی گئی ہیں۔' : "Be the change. Wadee’Ah Foundation's verified campaigns are designed for direct impact for orphans at Khpal Kor Foundation."}
          </p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-black dark:bg-white text-white dark:text-black w-24 h-24 rounded-[32px] flex flex-col items-center justify-center gap-1 hover:scale-110 active:scale-95 transition-all shadow-2xl mb-8 group"
        >
          <Plus size={32} className="group-hover:rotate-90 transition-transform duration-500" />
          <span className="text-[10px] font-black uppercase tracking-widest">{lang === 'ur' ? 'نیا' : 'New'}</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <AnimatePresence initial={false}>
          {appeals.map((appeal, i) => {
            const progress = (appeal.currentAmount / appeal.goalAmount) * 100;
            const daysLeft = Math.ceil((new Date(appeal.deadline || '').getTime() - Date.now()) / (1000*60*60*24));

            return (
              <motion.div
                key={appeal.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.2 }}
                className="group relative"
              >
                <div className="glass rounded-[40px] overflow-hidden flex flex-col h-full hover:shadow-[0_0_80px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_0_80px_rgba(255,255,255,0.05)] transition-all duration-500 border border-black/5 dark:border-white/10 shadow-2xl">
                  <div className="h-80 relative overflow-hidden">
                    <img 
                      src={appeal.imageUrl} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      alt={appeal.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    
                    <div className="absolute top-6 left-6 flex items-center justify-between w-full pr-12">
                      <span className="glass px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 text-white">
                         <Clock size={12} /> {daysLeft > 0 ? daysLeft : 0} {lang === 'ur' ? 'دن باقی' : 'Days Left'}
                      </span>
                      <button 
                        onClick={() => handleDelete(appeal.id)}
                        className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="p-10 flex-1 flex flex-col">
                    <h2 className={`font-display font-bold text-3xl mb-4 transition-all ${lang === 'ur' ? 'urdu' : ''}`}>{appeal.title}</h2>
                    <p className="text-black/50 dark:text-white/50 mb-10 leading-relaxed overflow-hidden line-clamp-3">
                      {appeal.description}
                    </p>

                    <div className="mt-auto">
                      <div className="flex justify-between items-end mb-4">
                        <div>
                          <div className="text-black/40 dark:text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">{lang === 'ur' ? 'جمع شدہ' : 'Funded'}</div>
                          <div className="font-display font-black text-3xl">{formatCurrency(appeal.currentAmount)}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-black/40 dark:text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">{lang === 'ur' ? 'ہدف' : 'Goal'}</div>
                          <div className="font-display font-bold text-xl text-black/60 dark:text-white/80">{formatCurrency(appeal.goalAmount)}</div>
                        </div>
                      </div>

                      <div className="h-3 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden mb-10 backdrop-blur-md border border-black/5 dark:border-white/5">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(progress, 100)}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-black/60 to-black/20 dark:from-white dark:to-white/40 rounded-full"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <button className="py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl">
                          {lang === 'ur' ? 'عطیہ کریں' : 'Donate Now'}
                        </button>
                        <button className="py-4 glass rounded-2xl font-bold hover:bg-black/5 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2 border border-black/5 dark:border-white/10">
                          {lang === 'ur' ? 'شیئر کریں' : 'Share'} <ArrowRight size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Add Appeal Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass-dark p-12 rounded-[40px] border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsAdding(false)}
                className="absolute top-8 right-8 text-white/50 hover:text-white"
              >
                <X />
              </button>
              
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-black">
                  <Heart size={32} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-4xl text-white">Scale Impact</h2>
                  <p className="text-white/40">Launch a new verified appeal for Khpal Kor Foundation.</p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Appeal Title</label>
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-white/40 transition-all text-white font-display text-xl"
                    placeholder="Wadeeah Support Drive..."
                    value={newAppeal.title}
                    onChange={e => setNewAppeal({...newAppeal, title: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Goal (PKR)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-white/40 transition-all text-white font-mono"
                      placeholder="500000"
                      value={newAppeal.goalAmount || ''}
                      onChange={e => setNewAppeal({...newAppeal, goalAmount: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Initial Amount (Optional)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-white/40 transition-all text-white font-mono"
                      placeholder="0"
                      value={newAppeal.currentAmount || ''}
                      onChange={e => setNewAppeal({...newAppeal, currentAmount: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Deadline Date</label>
                    <input 
                      type="date"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-white/40 transition-all text-white/50"
                      value={newAppeal.deadline}
                      onChange={e => setNewAppeal({...newAppeal, deadline: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Cover Image Source</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-white/40 transition-all text-white text-xs"
                      placeholder="https://images.unsplash.com/..."
                      value={newAppeal.imageUrl}
                      onChange={e => setNewAppeal({...newAppeal, imageUrl: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 ml-1">Mission Details</label>
                  <textarea 
                    className="w-full h-40 bg-white/5 border border-white/10 rounded-[32px] px-8 py-6 outline-none focus:border-white/40 transition-all resize-none text-white leading-relaxed"
                    placeholder="Detail the impact of this campaign..."
                    value={newAppeal.description}
                    onChange={e => setNewAppeal({...newAppeal, description: e.target.value})}
                  />
                </div>

                <div className="pt-6">
                  <button 
                    onClick={handleAdd}
                    className="w-full py-6 bg-white text-black rounded-[24px] font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl uppercase tracking-widest"
                  >
                    LAUNCH APPEAL
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

