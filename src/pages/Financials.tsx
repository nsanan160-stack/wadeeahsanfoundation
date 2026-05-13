import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownLeft, ArrowUpRight, FileText, PieChart, TrendingUp, Search, Plus, Trash2, X } from 'lucide-react';
import { useState, useContext, useEffect } from 'react';
import { AppContext } from '../App';

interface FinancialRecord {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
  recipient: string;
}

export default function Financials() {
  const { lang, t } = useContext(AppContext);
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<FinancialRecord>>({
    type: 'income',
    date: new Date().toISOString().split('T')[0],
    amount: 0,
    description: '',
    category: 'General',
    recipient: 'Foundation'
  });

  // Load records
  useEffect(() => {
    const saved = localStorage.getItem('wadeeah_financials');
    if (saved) {
      setRecords(JSON.parse(saved));
    } else {
      const defaults: FinancialRecord[] = [
        { id: '1', type: 'income', amount: 500000, category: 'Batch Collection', date: '2026-05-01', description: 'Monthly contribution from SMC Batch 30', recipient: 'General Fund' },
        { id: '2', type: 'expense', amount: 150000, category: 'Orphan Support', date: '2026-05-05', description: 'Food and supplies for orphans', recipient: 'Khpal Kor Foundation' },
        { id: '3', type: 'income', amount: 350000, category: 'Individual Donation', date: '2026-05-10', description: 'Legacy grant for Khpal Kor infrastructure', recipient: 'Capital Fund' },
        { id: '4', type: 'expense', amount: 120000, category: 'Education Support', date: '2026-05-12', description: 'Scholarships for Khpal Kor orphans', recipient: 'Khpal Kor Education' },
      ];
      setRecords(defaults);
      localStorage.setItem('wadeeah_financials', JSON.stringify(defaults));
    }
  }, []);

  const saveRecords = (newRecords: FinancialRecord[]) => {
    setRecords(newRecords);
    localStorage.setItem('wadeeah_financials', JSON.stringify(newRecords));
    // Trigger storage event for other components (like Landing)
    window.dispatchEvent(new Event('storage'));
  };

  const handleAdd = () => {
    if (!newRecord.description || !newRecord.amount) return;
    const record: FinancialRecord = {
      id: Math.random().toString(36).substr(2, 9),
      type: newRecord.type as 'income' | 'expense',
      amount: Number(newRecord.amount),
      category: newRecord.category || 'General',
      date: newRecord.date || new Date().toISOString().split('T')[0],
      description: newRecord.description,
      recipient: newRecord.recipient || 'Foundation'
    };
    saveRecords([record, ...records]);
    setIsAdding(false);
    setNewRecord({
      type: 'income',
      date: new Date().toISOString().split('T')[0],
      amount: 0,
      description: '',
      category: 'General',
      recipient: 'Foundation'
    });
  };

  const handleDelete = (id: string) => {
    saveRecords(records.filter(r => r.id !== id));
  };

  // Dynamic calculations
  const totalIncome = records.filter(r => r.type === 'income').reduce((acc, r) => acc + r.amount, 0);
  const totalExpense = records.filter(r => r.type === 'expense').reduce((acc, r) => acc + r.amount, 0);
  const reserves = totalIncome - totalExpense;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className={`pt-40 pb-20 max-w-7xl mx-auto px-6 ${lang === 'ur' ? 'urdu' : ''}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-black text-5xl md:text-7xl mb-6"
          >
            {t('usageOfMoney')}
          </motion.h1>
          <p className="text-black/50 dark:text-white/50 max-w-2xl text-lg">
            {lang === 'ur' ? 'ہر روپے کے ساتھ خپال کور فاؤنڈیشن کی حمایت۔ ایس ایم سی بیچ 30 کی نمائندگی کرنے والے فنڈز کو ٹریک کرنا۔' : 'Supporting Khpal Kor Foundation with every rupee. Tracking funds representing SMC Batch 30.'}
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => setIsAdding(true)}
            className={`bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl ${lang === 'ur' ? 'urdu' : ''}`}
          >
            <Plus size={20} /> {lang === 'ur' ? 'نیا ریکارڈ' : 'Add Record'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-[32px] border border-black/5 dark:border-white/10 shadow-lg"
        >
          <div className="text-black/40 dark:text-white/40 text-xs font-bold uppercase tracking-widest mb-4">{t('totalBatchFunds')}</div>
          <div className={`font-display font-bold text-4xl mb-2 text-green-600 dark:text-green-400 ${lang === 'ur' ? 'text-right' : ''}`}>{formatCurrency(totalIncome)}</div>
          <div className="text-[10px] text-black/30 dark:text-white/30 font-bold uppercase tracking-[0.2em]">{lang === 'ur' ? 'کل آمدنی' : 'Total Income Incoming'}</div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-8 rounded-[32px] border border-black/5 dark:border-white/10 shadow-lg"
        >
          <div className="text-black/40 dark:text-white/40 text-xs font-bold uppercase tracking-widest mb-4">{t('donatedKhpalKor')}</div>
          <div className={`font-display font-bold text-4xl mb-2 text-orange-600 dark:text-orange-400 ${lang === 'ur' ? 'text-right' : ''}`}>{formatCurrency(totalExpense)}</div>
          <div className="text-[10px] text-black/30 dark:text-white/30 font-bold uppercase tracking-[0.2em]">{lang === 'ur' ? 'کل اخراجات' : 'Total Expenses / Aid'}</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-black dark:bg-white text-white dark:text-black p-8 rounded-[32px] shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-black/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
          <div className="text-white/40 dark:text-black/40 text-xs font-bold uppercase tracking-widest mb-4">{t('reserves')}</div>
          <div className={`font-display font-bold text-4xl mb-4 ${lang === 'ur' ? 'text-right' : ''}`}>{formatCurrency(reserves)}</div>
        </motion.div>
      </div>

      <div className="glass rounded-[40px] overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5">
                <th className={`px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 ${lang === 'ur' ? 'text-right' : ''}`}>{lang === 'ur' ? 'قسم' : 'Type'}</th>
                <th className={`px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 ${lang === 'ur' ? 'text-right' : ''}`}>{lang === 'ur' ? 'تفصیل' : 'Description'}</th>
                <th className={`px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 ${lang === 'ur' ? 'text-right' : ''}`}>{lang === 'ur' ? 'تاریخ' : 'Date'}</th>
                <th className={`px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 ${lang === 'ur' ? 'text-right' : ''}`}>{lang === 'ur' ? 'رقم' : 'Amount'}</th>
                <th className={`px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 ${lang === 'ur' ? 'text-right' : ''}`}>{lang === 'ur' ? 'وصول کنندہ' : 'Recipient'}</th>
                <th className="px-8 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              <AnimatePresence initial={false}>
                {records.map((record, i) => (
                  <motion.tr 
                    key={record.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-8 py-6">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        record.type === 'income' ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-orange-500/10 text-orange-600 dark:text-orange-400'
                      }`}>
                        {record.type === 'income' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`font-bold mb-1 ${lang === 'ur' ? 'urdu' : ''}`}>{record.description}</div>
                      <div className="text-black/40 dark:text-white/40 text-xs">{record.category}</div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-black/60 dark:text-white/60 text-sm">{new Date(record.date).toLocaleDateString()}</div>
                    </td>
                    <td className={`px-8 py-6 text-lg font-mono font-bold tracking-tight ${lang === 'ur' ? 'text-right' : ''}`}>
                      {record.type === 'income' ? '+' : '-'}{formatCurrency(record.amount)}
                    </td>
                    <td className={`px-8 py-6 text-right font-medium text-black/70 dark:text-white/70 ${lang === 'ur' ? 'urdu' : ''}`}>
                      {record.recipient}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button 
                        onClick={() => handleDelete(record.id)}
                        className="p-2 text-black/10 dark:text-white/10 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {records.length === 0 && (
            <div className="p-20 text-center text-black/20 dark:text-white/20 font-display font-bold text-2xl uppercase tracking-widest">
              No audit records found
            </div>
          )}
        </div>
      </div>

      {/* Add Record Modal */}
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
              className="relative w-full max-w-lg glass-dark p-10 rounded-[40px] border border-white/20 shadow-2xl"
            >
              <button 
                onClick={() => setIsAdding(false)}
                className="absolute top-6 right-6 text-white/50 hover:text-white"
              >
                <X />
              </button>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-3xl text-white">New Financial Log</h2>
                  <p className="text-white/40">Log income or expense for the batch fund.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
                  <button 
                    onClick={() => setNewRecord({...newRecord, type: 'income'})}
                    className={`flex-1 py-3 rounded-xl font-bold transition-all ${newRecord.type === 'income' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                  >
                    INCOME
                  </button>
                  <button 
                    onClick={() => setNewRecord({...newRecord, type: 'expense'})}
                    className={`flex-1 py-3 rounded-xl font-bold transition-all ${newRecord.type === 'expense' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                  >
                    EXPENSE
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Description</label>
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                    placeholder="Monthly collection..."
                    value={newRecord.description}
                    onChange={e => setNewRecord({...newRecord, description: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Amount (PKR)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white font-mono"
                      placeholder="0"
                      value={newRecord.amount || ''}
                      onChange={e => setNewRecord({...newRecord, amount: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Date</label>
                    <input 
                      type="date"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white/50"
                      value={newRecord.date}
                      onChange={e => setNewRecord({...newRecord, date: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Category</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                      placeholder="Batch Fund"
                      value={newRecord.category}
                      onChange={e => setNewRecord({...newRecord, category: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/30 mb-2 ml-1">Recipient/Source</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/40 transition-all text-white"
                      placeholder="SMC Batch 30"
                      value={newRecord.recipient}
                      onChange={e => setNewRecord({...newRecord, recipient: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={handleAdd}
                    className="w-full py-5 bg-white text-black rounded-2xl font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
                  >
                    POST RECORD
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

