import { motion } from 'motion/react';
import { Building2, Globe, Calendar, Link as LinkIcon, Briefcase } from 'lucide-react';
import { useState } from 'react';

const mockCollabs = [
  { id: '1', name: 'Indus Hospital & Health Network', logo: 'https://seeklogo.com/images/I/indus-hospital-logo-5D5C642A5E-seeklogo.com.png', description: 'Partnering for rural healthcare equipment and specialist volunteer placement.', since: '2024-06-12', impact: '34,000+ patients served' },
  { id: '2', name: 'NED University of Engineering', logo: 'https://seeklogo.com/images/N/ned-university-logo-D09D5B184F-seeklogo.com.png', description: 'Collaboration on community infrastructure and renewable energy systems.', since: '2025-01-05', impact: '12 sustainability projects' },
  { id: '3', name: 'The Citizens Foundation', logo: 'https://seeklogo.com/images/T/the-citizens-foundation-logo-C727A348CC-seeklogo.com.png', description: 'Supporting secondary education for girls in urban slums of Karachi.', since: '2025-03-15', impact: '5 local schools supported' },
];

export default function Collaborations() {
  const [collabs] = useState(mockCollabs);

  return (
    <div className="pt-40 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-24">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display font-black text-6xl md:text-8xl mb-8"
        >
          Our <span className="text-white/20 italic">Institutes</span>
        </motion.h1>
        <p className="text-white/40 max-w-xl mx-auto text-lg leading-relaxed">
          Wadee’Ah Foundation joins forces with leading institutes to maximize impact and ensure sustainable community growth.
        </p>
      </div>

      <div className="space-y-12">
        {collabs.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="glass rounded-[48px] p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center relative overflow-hidden group"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-all duration-700" />
            
            <div className="w-full md:w-1/3 aspect-square glass rounded-[40px] p-12 flex items-center justify-center relative z-10 transition-transform group-hover:rotate-3">
              <img 
                src={c.logo} 
                className="w-full h-full object-contain filter invert opacity-80 group-hover:opacity-100 transition-all" 
                alt={c.name}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 relative z-10">
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold tracking-widest text-white/50 border border-white/10 flex items-center gap-2">
                  <Calendar size={14} /> Established {new Date(c.since).getFullYear()}
                </div>
                <div className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold tracking-widest text-white/50 border border-white/10 flex items-center gap-2">
                  <Briefcase size={14} /> Shared Resources
                </div>
              </div>
              
              <h2 className="font-display font-bold text-4xl mb-6 group-hover:text-glow transition-all">{c.name}</h2>
              <p className="text-white/50 text-xl leading-relaxed mb-10 max-w-2xl">
                {c.description}
              </p>
              
              <div className="flex items-center gap-12 border-t border-white/10 pt-8 mt-4">
                <div>
                  <div className="font-display font-black text-3xl mb-1">{c.impact.split(' ')[0]}</div>
                  <div className="text-xs font-bold text-white/30 uppercase tracking-widest">{c.impact.split(' ').slice(1).join(' ')}</div>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-white/40 hover:text-white transition-colors group/btn">
                  View Partnership Details <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-40 grid md:grid-cols-2 gap-8">
        <div className="glass p-12 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent">
          <Building2 size={40} className="mb-6" />
          <h3 className="font-display font-bold text-3xl mb-4">Request a Collaboration</h3>
          <p className="text-white/50 mb-8 max-w-sm">Is your organization aligned with our vision? Let's join forces for a better tomorrow.</p>
          <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all">Submit Proposal</button>
        </div>
        <div className="glass p-12 rounded-[40px] border-white/5 bg-black/20">
          <Globe size={40} className="mb-6 mb-6" />
          <h3 className="font-display font-bold text-3xl mb-4">Global Reach</h3>
          <p className="text-white/50 mb-8 max-w-sm">Explore our network map and see the impact we've made across continents with our institutional partners.</p>
          <button className="glass px-8 py-4 rounded-2xl font-bold hover:bg-white text-black transition-all">Interactive Map</button>
        </div>
      </div>
    </div>
  );
}

function ArrowUpRight({ size, className }: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}
