import { motion, AnimatePresence } from 'motion/react';
import { Users, Mail, Camera, Heart, X, Loader2 } from 'lucide-react';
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
  const [isJoining, setIsJoining] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Load from LocalStorage since Firebase is not available
  useEffect(() => {
    const saved = localStorage.getItem('wadeeah_volunteers');
    if (saved) {
      setVolunteers(JSON.parse(saved));
    } else {
      // Default members if empty
      const defaults = [
        { id: '1', name: 'Zaid Hussain', role: 'Logistics', email: 'zaid@smc.org', joinedAt: new Date().toISOString(), imageUrl: 'https://i.pravatar.cc/150?u=11' },
        { id: '2', name: 'Sara Omer', role: 'Outreach', email: 'sara@smc.org', joinedAt: new Date().toISOString(), imageUrl: 'https://i.pravatar.cc/150?u=22' }
      ];
      setVolunteers(defaults);
      localStorage.setItem('wadeeah_volunteers', JSON.stringify(defaults));
    }
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Volunteer',
    imageUrl: `https://i.pravatar.cc/150?u=${Math.random()}`
  });

  const handleJoin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    // Manual Validation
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
    
    // Simulate network delay for polish
    await new Promise(resolve => setTimeout(resolve, 800));

    const newVolunteer: Volunteer = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      joinedAt: new Date().toISOString()
    };

    const updated = [newVolunteer, ...volunteers];
    setVolunteers(updated);
    localStorage.setItem('wadeeah_volunteers', JSON.stringify(updated));
    
    setIsJoining(false);
    setFormData({
      name: '',
      email: '',
      role: 'Volunteer',
      imageUrl: `https://i.pravatar.cc/150?u=${Math.random()}`
    });
    setIsSubmitting(false);
  };

  return (
    <div className={`pt-40 pb-20 max-w-7xl mx-auto px-6 ${lang === 'ur' ? 'urdu' : ''}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-black text-5xl md:text-7xl mb-6"
          >
            SMC <span className="text-black/30 dark:text-white/30 text-4xl md:text-6xl">{lang === 'ur' ? 'بیچ 30 کے ممبران' : 'Batch 30 Members'}</span>
          </motion.h1>
          <p className="text-black/50 dark:text-white/50 max-w-2xl text-lg">
            {lang === 'ur' ? 'خپال کور فاؤنڈیشن میں ہمارے وژن کی حمایت کرنے والے سرشار ممبران اور رضاکار۔' : 'Dedicated members and volunteers supporting our mission at Khpal Kor Foundation.'}
          </p>
        </div>
      </div>

      {/* Members Section */}
      <h2 className="font-display font-bold text-3xl mb-12 border-b border-black/10 dark:border-white/10 pb-4">{lang === 'ur' ? 'فعال ممبران' : 'Active Members'}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {volunteers.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all duration-500 border border-black/5 dark:border-white/10 shadow-lg"
          >
            <div className="p-6">
              <div className="h-40 w-full mb-6 rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all shadow-xl bg-black/5">
                 <img src={v.imageUrl} className="w-full h-full object-cover" />
              </div>
              <h3 className={`font-display font-bold text-xl mb-1 ${lang === 'ur' ? 'urdu' : ''}`}>{v.name}</h3>
              <p className="text-black/40 dark:text-white/40 text-sm mb-6 font-sans">{v.role}</p>
              
              <div className={`space-y-3 ${lang === 'ur' ? 'urdu text-xs' : ''}`}>
                <div className="flex items-center gap-3 text-black/60 dark:text-white/60 text-sm">
                  <Mail size={16} />
                  <span className="font-sans break-all">{v.email}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <motion.div
          onClick={() => setIsJoining(true)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-3xl p-6 border-dashed border-black/20 dark:border-white/30 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-black/5 dark:hover:bg-white/[0.02] min-h-[300px]"
        >
          <div className="w-16 h-16 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
            <Users size={32} />
          </div>
          <h3 className="font-display font-bold text-xl mb-2">{lang === 'ur' ? 'ہماری ٹیم میں شامل ہوں' : 'Join Our Team'}</h3>
          <p className="text-black/40 dark:text-white/40 text-sm mb-8">{lang === 'ur' ? 'فرق کرنے کے لیے تیار ہیں؟ ہم ہمیشہ پرجوش رضاکاروں کی تلاش میں رہتے ہیں۔' : 'Ready to make a difference? Join our real-time community list.'}</p>
          <div className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-sm shadow-xl group-hover:scale-110 transition-transform">{lang === 'ur' ? 'ابھی شامل ہوں' : 'Join Now'}</div>
        </motion.div>
      </div>

      {/* Join Modal */}
      <AnimatePresence>
        {isJoining && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsJoining(false); setError(null); }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark p-10 rounded-[40px] border border-white/20 shadow-2xl"
            >
              <button 
                onClick={() => { setIsJoining(false); setError(null); }}
                className="absolute top-6 right-6 text-white/50 hover:text-white"
              >
                <X />
              </button>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black">
                  <Heart size={24} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-3xl text-white">Join the Mission</h2>
                  <p className="text-white/40">Enter your details to be listed in real-time.</p>
                </div>
              </div>

              <form onSubmit={handleJoin} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Full Name</label>
                  <input 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                    placeholder="Wadee'Ah Volunteer"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Email Address</label>
                  <input 
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                    placeholder="volunteer@wadeeah.org"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Preferred Role</label>
                  <input 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                    placeholder="Logistics / Outreach / Tech"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-xl text-sm font-bold urdu-text"
                  >
                    {error}
                  </motion.div>
                )}

                <div className="pt-4">
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'REGISTER AS VOLUNTEER'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      
      {/* Upload Media Placeholder */}
      <div className="mt-40 glass rounded-[40px] p-12 text-center">
        <Camera size={48} className="mx-auto mb-6 text-white/20" />
        <h2 className="font-display font-bold text-3xl mb-4">Volunteer Moments</h2>
        <p className="text-white/40 mb-8 max-w-lg mx-auto">Upload images and videos of your volunteer work to inspire others in the Wadee’Ah community.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-8 py-4 bg-white/10 rounded-2xl font-bold hover:bg-white/20 transition-all">Upload Photos</button>
          <button className="px-8 py-4 bg-white/10 rounded-2xl font-bold hover:bg-white/20 transition-all">Upload Stories</button>
        </div>
      </div>
    </div>
  );
}
