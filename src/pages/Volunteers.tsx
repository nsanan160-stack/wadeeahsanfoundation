import { motion, AnimatePresence } from 'motion/react';
import { Users, Mail, Camera, Heart, Trash2, Loader2, Plus, Sparkles } from 'lucide-react';
import { useState, useContext, useEffect, FormEvent } from 'react';
import { AppContext } from '../App';

interface Volunteer {
  id: string;
  name: string;
  role: string;
  email: string;
  imageUrl: string;
  joinedAt: string;
}

export default function Volunteers() {
  const { lang, t } = useContext(AppContext);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    imageUrl: ''
  });

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('wadeeah_volunteers');
    if (saved) {
      setVolunteers(JSON.parse(saved));
    }
  }, []);

  const handleJoin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.role.trim()) {
      setError(lang === 'ur' ? 'براہ کرم تمام خانے پُر کریں۔' : 'Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(lang === 'ur' ? 'براہ کرم ایک درست ای میل درج کریں۔' : 'Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newVolunteer: Volunteer = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      imageUrl: `https://i.pravatar.cc/150?u=${encodeURIComponent(formData.email)}`,
      joinedAt: new Date().toISOString()
    };

    const updated = [newVolunteer, ...volunteers];
    setVolunteers(updated);
    localStorage.setItem('wadeeah_volunteers', JSON.stringify(updated));
    
    setFormData({ name: '', email: '', role: '', imageUrl: '' });
    setIsSubmitting(false);
    
    // Dispatch storage event to update other components
    window.dispatchEvent(new Event('storage'));
  };

  const clearAll = () => {
    if (window.confirm(lang === 'ur' ? 'کیا آپ تمام ڈیٹا حذف کرنا چاہتے ہیں؟' : 'Are you sure you want to clear all volunteer records?')) {
      setVolunteers([]);
      localStorage.removeItem('wadeeah_volunteers');
      window.dispatchEvent(new Event('storage'));
    }
  };

  return (
    <div className={`pt-40 pb-20 max-w-7xl mx-auto px-6 ${lang === 'ur' ? 'urdu' : ''}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 glass rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 dark:text-white/40 mb-6 border border-black/5 dark:border-white/10"
          >
            {lang === 'ur' ? 'رضاکار کمیونٹی' : 'Volunteer Community'}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-black text-5xl md:text-8xl mb-6"
          >
            {lang === 'ur' ? 'شراکت دار' : 'The Force'}
          </motion.h1>
          <p className="text-black/50 dark:text-white/50 max-w-2xl text-xl leading-relaxed">
            {lang === 'ur' ? 'خپال کور فاؤنڈیشن میں ہمارے وژن کی حمایت کرنے والے سرشار ممبران اور رضاکار۔' : 'Meet the individuals driving change. Join our real-time community roster below.'}
          </p>
        </div>
        
        {volunteers.length > 0 && (
          <button 
            onClick={clearAll}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-500/50 hover:text-red-500 transition-colors p-4 glass rounded-2xl"
          >
            <Trash2 size={14} /> {lang === 'ur' ? 'تمام حذف کریں' : 'Clear Roster'}
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Join Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-40">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-10 rounded-[40px] border border-black/5 dark:border-white/10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.02] dark:bg-white/[0.02] rounded-full blur-3xl -mr-16 -mt-16" />
              
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center">
                  <Plus size={24} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-2xl">{lang === 'ur' ? 'شامل ہوں' : 'Join the Roster'}</h2>
                  <p className="text-black/40 dark:text-white/40 text-xs tracking-tight">{lang === 'ur' ? 'اپنی تفصیلات درج کریں' : 'Register your commitment in real-time.'}</p>
                </div>
              </div>

              <form onSubmit={handleJoin} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 mb-2 ml-1">Full Name</label>
                  <input 
                    required
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-black/40 dark:focus:border-white/40 transition-all text-black dark:text-white"
                    placeholder="Wadee'Ah Ally"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 mb-2 ml-1">Email Address</label>
                  <input 
                    required
                    type="email"
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-black/40 dark:focus:border-white/40 transition-all text-black dark:text-white"
                    placeholder="ally@wadeeah.org"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 mb-2 ml-1">Proposed Role</label>
                  <input 
                    required
                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-black/40 dark:focus:border-white/40 transition-all text-black dark:text-white"
                    placeholder="e.g. Logistics, Outreach"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-red-500 text-[10px] font-bold uppercase tracking-wider bg-red-500/5 p-4 rounded-xl border border-red-500/10"
                  >
                    {error}
                  </motion.div>
                )}

                <button 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : (lang === 'ur' ? 'رجسٹر کریں' : 'COMMIT TO CAUSE')}
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Right: Live List */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display font-bold text-2xl flex items-center gap-3">
              <Sparkles size={20} />
              {lang === 'ur' ? 'لائیو فیڈ' : 'Real-time Feed'}
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-black/40 dark:text-white/40 uppercase tracking-widest">Active System</span>
            </div>
          </div>

          {volunteers.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-[40px] p-24 text-center border-dashed border-black/20 dark:border-white/20"
            >
              <div className="w-20 h-20 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={40} className="text-black/20 dark:text-white/20" />
              </div>
              <h3 className="font-display font-bold text-2xl text-black/40 dark:text-white/40 mb-2 uppercase tracking-widest">No Allies Yet</h3>
              <p className="text-black/30 dark:text-white/30 text-sm">Be the first to join the Wadee'Ah foundation movement.</p>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {volunteers.map((v, i) => (
                  <motion.div
                    key={v.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: -20 }}
                    className="glass rounded-[32px] overflow-hidden group hover:bg-black/5 dark:hover:bg-white/[0.02] transition-colors border border-black/5 dark:border-white/10"
                  >
                    <div className="p-8 flex items-center gap-6">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black/5 dark:bg-white/5 shadow-xl transition-transform duration-500 group-hover:scale-110">
                          <img src={v.imageUrl} className="w-full h-full object-cover" alt={v.name} />
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 border-4 border-white dark:border-[#0f0f0f] rounded-full" />
                      </div>
                      
                      <div>
                        <h3 className={`font-display font-black text-xl mb-1 ${lang === 'ur' ? 'urdu' : ''}`}>{v.name}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40 dark:text-white/40 mb-3">{v.role}</p>
                        <div className="flex items-center gap-2 text-black/30 dark:text-white/30 truncate max-w-[150px]">
                          <Mail size={12} />
                          <span className="text-[10px] lowercase">{v.email}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Media Feed */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-40 glass rounded-[60px] p-20 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/[0.02] dark:to-white/[0.01]" />
        <div className="relative z-10">
          <Camera size={48} className="mx-auto mb-8 text-black/10 dark:text-white/10" />
          <h2 className="font-display font-black text-4xl mb-6">{lang === 'ur' ? 'رضاکارانہ لمحات' : 'Volunteer Moments'}</h2>
          <p className="text-black/40 dark:text-white/40 mb-12 max-w-xl mx-auto text-lg leading-relaxed">{lang === 'ur' ? 'خپال کور کمیونٹی میں دوسروں کی حوصلہ افزائی کے لیے اپنے رضاکارانہ کام کی تصاویر اور ویڈیوز اپ لوڈ کریں۔' : 'Inspire the Wadee’Ah community. Document your impact through shared visual stories.'}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-5 glass border border-black/10 dark:border-white/10 rounded-2xl font-bold hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all uppercase tracking-widest text-[10px]">Upload Photos</button>
            <button className="px-10 py-5 glass border border-black/10 dark:border-white/10 rounded-2xl font-bold hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all uppercase tracking-widest text-[10px]">Post Stories</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
