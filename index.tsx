
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Search, Phone, ShieldAlert, Heart, Activity, 
  Flame, Ambulance, Zap, Wrench, Info, Image as ImageIcon,
  User, Facebook, ExternalLink, ChevronRight, MessageCircle, X, Send, Users, MapPin
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- Types & Data ---

interface UserProfile {
  name: string;
  phone: string;
  address: string;
}

interface Contact {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  phone: string;
  location?: string;
  isEmergency?: boolean;
}

const HELPLINE_DATA: Contact[] = [
  // Emergency
  { id: '1', name: 'ভোলাহাট স্বাস্থ্য কমপ্লেক্স', category: 'Medical', subCategory: 'Doctor', phone: '01711223344', isEmergency: true },
  { id: '2', name: 'ভোলাহাট ফায়ার সার্ভিস', category: 'Fire', phone: '01711223355', isEmergency: true },
  { id: '3', name: 'ভোলাহাট থানা', category: 'Police', phone: '01711223366', isEmergency: true },
  { id: '4', name: 'উপজেলা অ্যাম্বুলেন্স', category: 'Ambulance', phone: '01711223377', isEmergency: true },
  // Blood Donors
  { id: 'b1', name: 'করিম হোসেন', category: 'Blood', subCategory: 'A+', phone: '01811111111', location: 'ভোলাহাট' },
  { id: 'b2', name: 'রাহুল মিয়া', category: 'Blood', subCategory: 'B+', phone: '01822222222', location: 'মুশরীভুজা' },
  { id: 'b3', name: 'সোহেল রানা', category: 'Blood', subCategory: 'O+', phone: '01833333333', location: 'গোহালবাড়ী' },
  { id: 'b4', name: 'আসাদ আলী', category: 'Blood', subCategory: 'AB+', phone: '01844444444', location: 'ভোলাহাট' },
  // Services
  { id: 's1', name: 'জাকির টেকনিশিয়ান', category: 'Technician', subCategory: 'Electrician', phone: '01911111111', location: 'বাজার' },
  { id: 's2', name: 'আব্দুর রহিম', category: 'Technician', subCategory: 'Plumber', phone: '01922222222', location: 'ভোলাহাট' },
];

const CATEGORIES = [
  { id: 'All', name: 'সব', icon: Activity },
  { id: 'Blood', name: 'রক্তদান', icon: Heart },
  { id: 'Medical', name: 'চিকিৎসা', icon: ShieldAlert },
  { id: 'Technician', name: 'টেকনিশিয়ান', icon: Zap },
  { id: 'Police', name: 'পুলিশ', icon: ShieldAlert },
  { id: 'Fire', name: 'ফায়ার সার্ভিস', icon: Flame },
];

// --- Components ---

const LoginScreen = ({ onLogin }: { onLogin: (user: UserProfile) => void }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      setError('দয়া করে সব ঘর পূরণ করুন');
      return;
    }
    onLogin(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden border border-emerald-100 animate-in fade-in zoom-in duration-500">
        <div className="bg-emerald-900 p-8 text-center text-white relative">
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-900 shadow-lg border-4 border-emerald-900">
            <User size={24} />
          </div>
          <h1 className="text-2xl font-bold mt-2">BMSS হেল্পলাইনে স্বাগতম</h1>
          <p className="text-emerald-300 text-sm mt-1">শুরু করতে আপনার তথ্য দিন</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 pt-12 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-emerald-900 flex items-center gap-2 px-1">
              <User size={16} className="text-emerald-600" /> নাম
            </label>
            <input 
              type="text"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="আপনার পুরো নাম লিখুন"
              className="w-full bg-emerald-50 border-none rounded-2xl py-4 px-5 text-emerald-900 placeholder-emerald-300 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-emerald-900 flex items-center gap-2 px-1">
              <Phone size={16} className="text-emerald-600" /> ফোন নাম্বার
            </label>
            <input 
              type="tel"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              placeholder="০১৭XXXXXXXX"
              className="w-full bg-emerald-50 border-none rounded-2xl py-4 px-5 text-emerald-900 placeholder-emerald-300 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-emerald-900 flex items-center gap-2 px-1">
              <MapPin size={16} className="text-emerald-600" /> ঠিকানা
            </label>
            <input 
              type="text"
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
              placeholder="গ্রাম বা এলাকার নাম"
              className="w-full bg-emerald-50 border-none rounded-2xl py-4 px-5 text-emerald-900 placeholder-emerald-300 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-emerald-900 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-emerald-800 active:scale-95 transition-all mt-4 flex items-center justify-center gap-2"
          >
            প্রবেশ করুন <ChevronRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

const SearchBar = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => (
  <div className="sticky top-0 z-40 p-4 glass-effect shadow-sm">
    <div className="max-w-4xl mx-auto relative group">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 group-focus-within:text-emerald-700 transition-colors" size={20} />
      <input 
        type="text"
        placeholder="নাম বা ক্যাটাগরি দিয়ে খুঁজুন..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-emerald-50/50 border border-emerald-100 py-3 pl-12 pr-4 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:bg-white transition-all text-emerald-900"
      />
    </div>
  </div>
);

const CategoryPills = ({ active, onSelect }: { active: string, onSelect: (id: string) => void }) => (
  <div className="flex gap-3 overflow-x-auto px-4 py-6 hide-scrollbar max-w-4xl mx-auto">
    {CATEGORIES.map((cat) => {
      const Icon = cat.icon;
      return (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all m3-card ${
            active === cat.id 
              ? 'bg-emerald-900 text-white shadow-lg' 
              : 'bg-white text-emerald-900 border border-emerald-50 hover:bg-emerald-50'
          }`}
        >
          <Icon size={18} className={active === cat.id ? 'text-white' : 'text-emerald-600'} />
          <span className="font-semibold text-sm">{cat.name}</span>
        </button>
      );
    })}
  </div>
);

const ContactCard = ({ contact }: { contact: Contact; key?: React.Key }) => (
  <div className="bg-white p-5 m3-card border border-emerald-50 shadow-sm flex items-center justify-between group">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${contact.isEmergency ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
        {contact.category === 'Blood' ? <Heart size={24} /> : 
         contact.category === 'Technician' ? <Zap size={24} /> : <Phone size={24} />}
      </div>
      <div>
        <h3 className="font-bold text-emerald-900 text-lg">{contact.name}</h3>
        <div className="flex items-center gap-2 text-sm text-emerald-600">
          <span className="bg-emerald-50 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
            {contact.subCategory || contact.category}
          </span>
          {contact.location && <span className="opacity-60">• {contact.location}</span>}
        </div>
      </div>
    </div>
    <a 
      href={`tel:${contact.phone}`}
      className="bg-emerald-900 text-white p-3 rounded-2xl hover:bg-emerald-800 hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2"
    >
      <Phone size={20} />
      <span className="hidden sm:inline font-bold">কল করুন</span>
    </a>
  </div>
);

const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
  <div className="flex items-center gap-2 px-4 mb-4 max-w-4xl mx-auto mt-4">
    <Icon className="text-emerald-600" size={24} />
    <h2 className="text-xl font-bold text-emerald-900">{title}</h2>
  </div>
);

const DevProfile = () => (
  <div className="max-w-4xl mx-auto px-4 mt-12 mb-20">
    <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 p-8 rounded-[30px] text-white shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/10 transition-colors"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-emerald-800 border-4 border-emerald-500/30 flex items-center justify-center overflow-hidden shadow-inner">
          <User size={48} className="text-emerald-200" />
        </div>
        <div className="text-center md:text-left flex-1">
          <h2 className="text-2xl font-bold tracking-tight">মোঃ নাসিফ ইকবাল</h2>
          <p className="text-emerald-300 font-medium mb-4">ডেভেলপার এবং টেকনিক্যাল কনসালট্যান্ট</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a 
              href="https://www.facebook.com/share/17NipBUBth/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all border border-white/10"
            >
              <Facebook size={18} />
              <span>ফেসবুক প্রোফাইল</span>
              <ExternalLink size={14} className="opacity-50" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PhotoGallery = () => (
  <div className="max-w-4xl mx-auto px-4 mt-8">
    <SectionHeader title="কার্যক্রম গ্যালারি" icon={ImageIcon} />
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="aspect-square bg-emerald-50 rounded-2xl overflow-hidden m3-card relative group">
          <div className="absolute inset-0 flex items-center justify-center text-emerald-300 bg-emerald-900/5 group-hover:bg-emerald-900/20 transition-all">
            <ImageIcon size={32} />
          </div>
          <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur p-2 rounded-lg translate-y-full group-hover:translate-y-0 transition-transform text-[10px] font-bold text-emerald-900">
            BMSS কার্যক্রম {i}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Assistant = ({ userName }: { userName: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai'|'user', text: string}[]>([
    { role: 'ai', text: `আসসালামু আলাইকুম ${userName}! আমি BMSS ডিজিটাল সহকারী। ভোলাহাটের যেকোনো সাহায্য বা তথ্য জানতে আমাকে জিজ্ঞাসা করুন।` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: `You are a polite, helpful rural assistant for the 'Bholahat Manobseba Songothon' (BMSS). Help users find doctors, blood donors, and local services in Bholahat. The user's name is ${userName}. Always reply in Bengali. Be compassionate and use respectful address (Apni). If an emergency is mentioned, strongly suggest calling the 999 or the direct helpline numbers provided in the app.`
        }
      });
      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'দুঃখিত, আমি উত্তর দিতে পারছি না।' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', text: 'নেটওয়ার্ক সমস্যা। দয়া করে আবার চেষ্টা করুন।' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-emerald-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2"
        >
          <MessageCircle size={24} />
          <span className="font-bold pr-2">জিজ্ঞাসা করুন</span>
        </button>
      ) : (
        <div className="bg-white w-[340px] h-[480px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-emerald-100 animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="bg-emerald-900 p-5 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                <Heart size={16} fill="white" />
              </div>
              <span className="font-bold">BMSS সহকারী</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full"><X size={20}/></button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-emerald-50/20">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-emerald-900 text-white rounded-tr-none' : 'bg-white border border-emerald-100 text-emerald-900 rounded-tl-none'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs text-emerald-400 italic">সহকারী লিখছে...</div>}
          </div>
          <div className="p-4 bg-white border-t border-emerald-50 flex gap-2">
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="প্রশ্ন লিখুন..."
              className="flex-1 bg-emerald-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/20"
            />
            <button onClick={handleSend} className="bg-emerald-900 text-white p-2 rounded-xl"><Send size={18}/></button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Application ---

const App = () => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('bmss_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const handleLogin = (data: UserProfile) => {
    localStorage.setItem('bmss_user', JSON.stringify(data));
    setUser(data);
  };

  const filteredContacts = useMemo(() => {
    return HELPLINE_DATA.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                            c.category.toLowerCase().includes(search.toLowerCase()) ||
                            (c.subCategory && c.subCategory.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const emergencyContacts = filteredContacts.filter(c => c.isEmergency);
  const otherContacts = filteredContacts.filter(c => !c.isEmergency);

  const resetToHome = () => {
    setActiveCategory('All');
    setSearch('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen pb-20 animate-in fade-in duration-700">
      {/* Header */}
      <div className="bg-emerald-900 text-white px-4 py-12 pt-16">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">BMSS হেল্পলাইন</h1>
            <p className="text-emerald-300 font-medium mt-1">শুভেচ্ছা, {user.name}!</p>
          </div>
          <button 
            onClick={() => {
              if(confirm('লগআউট করতে চান?')) {
                localStorage.removeItem('bmss_user');
                setUser(null);
              }
            }}
            className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center shadow-lg hover:bg-emerald-700 transition-colors"
          >
            <User size={24} className="text-emerald-400" />
          </button>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} />
      <CategoryPills active={activeCategory} onSelect={setActiveCategory} />

      <main className="max-w-4xl mx-auto px-4 space-y-8">
        {emergencyContacts.length > 0 && (
          <div>
            <SectionHeader title="জরুরী সেবা" icon={ShieldAlert} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyContacts.map(c => <ContactCard key={c.id} contact={c} />)}
            </div>
          </div>
        )}

        {otherContacts.length > 0 && (
          <div>
            <SectionHeader 
              title={activeCategory === 'Blood' ? 'রক্তদাতা' : activeCategory === 'Technician' ? 'টেকনিশিয়ান' : 'হেল্পলাইন তালিকা'} 
              icon={activeCategory === 'Blood' ? Heart : Users} 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {otherContacts.map(c => <ContactCard key={c.id} contact={c} />)}
            </div>
          </div>
        )}

        {filteredContacts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[30px] border border-dashed border-emerald-100">
            <Search size={48} className="mx-auto text-emerald-200 mb-4" />
            <p className="text-emerald-900 font-bold">দুঃখিত, কোনো তথ্য পাওয়া যায়নি</p>
            <p className="text-emerald-600 text-sm mt-1">অন্য কিছু লিখে চেষ্টা করুন</p>
          </div>
        )}

        <div className="bg-white p-8 rounded-[30px] border border-emerald-50 mt-12">
          <SectionHeader title="আমাদের লক্ষ্য ও উদ্দেশ্য" icon={Info} />
          <p className="text-emerald-900 leading-relaxed">
            ভোলাহাট মানবসেবা সংগঠন (BMSS) একটি অলাভজনক ও অরাজনৈতিক সেবামূলক প্রতিষ্ঠান। আমাদের লক্ষ্য ভোলাহাটের প্রত্যন্ত অঞ্চলের মানুষকে জরুরী রক্তদান, স্বাস্থ্যসেবা ও দুর্যোগকালীন সহায়তা প্রদান করা। এই অ্যাপটি মূলত সাধারণ মানুষের জন্য একটি ডিজিটাল ডিরেক্টরি হিসেবে কাজ করে যাতে করে বিপদের সময় দ্রুত সাহায্য পাওয়া যায়।
          </p>
        </div>

        <PhotoGallery />
        <DevProfile />
      </main>

      <Assistant userName={user.name} />

      {/* App Bar Simulation (Mobile UI) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-50 px-6 py-4 flex justify-between items-center md:hidden z-30">
        <button 
          onClick={resetToHome}
          className={`flex flex-col items-center gap-1 transition-colors ${activeCategory === 'All' ? 'text-emerald-900' : 'text-emerald-400'}`}
        >
          <Activity size={24} />
          <span className="text-[10px] font-bold">হোম</span>
        </button>
        <button 
          onClick={() => setActiveCategory('Blood')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeCategory === 'Blood' ? 'text-emerald-900' : 'text-emerald-400'}`}
        >
          <Heart size={24} />
          <span className="text-[10px] font-bold">রক্তদান</span>
        </button>
        <div 
          onClick={resetToHome}
          className="w-12 h-12 -mt-10 bg-emerald-900 text-white rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-transform cursor-pointer"
        >
          <Phone size={24} />
        </div>
        <button 
          onClick={() => setActiveCategory('Technician')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeCategory === 'Technician' ? 'text-emerald-900' : 'text-emerald-400'}`}
        >
          <Zap size={24} />
          <span className="text-[10px] font-bold">সেবা</span>
        </button>
        <button 
          className="text-emerald-400 flex flex-col items-center gap-1"
          onClick={() => {
            const el = document.querySelector('.bg-white.p-8.rounded-\\[30px\\]');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <Info size={24} />
          <span className="text-[10px] font-bold">সম্পর্কে</span>
        </button>
      </div>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
