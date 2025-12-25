import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate 
} from 'react-router-dom';
import { 
  Plus, 
  X, 
  RotateCw, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Star, 
  Heart, 
  Mic, 
  Check, 
  ChevronRight, 
  Music,
  Users,
  Lightbulb,
  Mic2,
  Trash2,
  Trophy,
  History,
  Upload
} from 'lucide-react';

// --- Types ---
interface Player { id: string; name: string; }
interface GameOption { id: string; text: string; }
interface Word { text: string; category: string; difficulty: 'easy' | 'medium' | 'hard'; hint: string; }
interface AudioPart { id: string; name: string; url: string; duration: number; }

// --- Expanded Word Bank ---
const generateWords = () => {
  const easy: Word[] = [
    { text: 'خرگوش', category: 'حیوانات', difficulty: 'easy', hint: 'گوش‌های بلند' },
    { text: 'مسواک', category: 'اشیاء', difficulty: 'easy', hint: 'دندان‌ها' },
    { text: 'شنا کردن', category: 'ورزش', difficulty: 'easy', hint: 'توی آب' },
    { text: 'هواپیما', category: 'وسایل نقلیه', difficulty: 'easy', hint: 'پرواز' },
    { text: 'بستنی', category: 'خوراکی', difficulty: 'easy', hint: 'سرد و لیسیدنی' },
    { text: 'خوابیدن', category: 'اعمال', difficulty: 'easy', hint: 'شب‌ها' },
    { text: 'فوتبال', category: 'ورزش', difficulty: 'easy', hint: 'شوت زدن' },
    { text: 'موز', category: 'میوه', difficulty: 'easy', hint: 'میمون‌ها دوست دارند' },
    { text: 'ماشین', category: 'وسایل نقلیه', difficulty: 'easy', hint: 'رانندگی' },
    { text: 'باران', category: 'طبیعت', difficulty: 'easy', hint: 'چتر باز کن' },
    { text: 'میمون', category: 'حیوانات', difficulty: 'easy', hint: 'بالا رفتن از درخت' },
    { text: 'آشپزی', category: 'اعمال', difficulty: 'easy', hint: 'هم زدن غذا' },
    { text: 'جاروبرقی', category: 'خانه', difficulty: 'easy', hint: 'تمیزکاری' },
    { text: 'کلاه', category: 'پوشاک', difficulty: 'easy', hint: 'روی سر' },
    { text: 'گریه کردن', category: 'احساسات', difficulty: 'easy', hint: 'اشک' },
    { text: 'خندیدن', category: 'احساسات', difficulty: 'easy', hint: 'قهقهه' },
    { text: 'عینک', category: 'اشیاء', difficulty: 'easy', hint: 'روی چشم' },
    { text: 'برف', category: 'طبیعت', difficulty: 'easy', hint: 'آدم‌برفی' },
    { text: 'پروانه', category: 'حیوانات', difficulty: 'easy', hint: 'بال زدن رنگارنگ' },
    { text: 'تلفن', category: 'اشیاء', difficulty: 'easy', hint: 'الو الو!' },
    { text: 'گربه', category: 'حیوانات', difficulty: 'easy', hint: 'میو میو' },
    { text: 'سیب', category: 'میوه', difficulty: 'easy', hint: 'گرد و قرمز' },
    { text: 'کفش', category: 'پوشاک', difficulty: 'easy', hint: 'توی پا' },
    { text: 'کتاب', category: 'اشیاء', difficulty: 'easy', hint: 'خواندن' },
    { text: 'مداد', category: 'اشیاء', difficulty: 'easy', hint: 'نوشتن' },
    { text: 'ماهی', category: 'حیوانات', difficulty: 'easy', hint: 'توی پارچ آب' },
    { text: 'خورشید', category: 'طبیعت', difficulty: 'easy', hint: 'گرم و زرد' },
    { text: 'گل', category: 'طبیعت', difficulty: 'easy', hint: 'بو کردن' },
  ];

  const medium: Word[] = [
    { text: 'بند کفش بستن', category: 'اعمال', difficulty: 'medium', hint: 'گره زدن' },
    { text: 'نقاشی کشیدن', category: 'هنر', difficulty: 'medium', hint: 'بوم و قلم‌مو' },
    { text: 'دندان‌پزشک', category: 'مشاغل', difficulty: 'medium', hint: 'آااو... درد!' },
    { text: 'عکاسی', category: 'هنر', difficulty: 'medium', hint: 'لبخند بزنید' },
    { text: 'شطرنج', category: 'بازی', difficulty: 'medium', hint: 'کیش و مات' },
    { text: 'آتش‌نشان', category: 'مشاغل', difficulty: 'medium', hint: 'آب پاشیدن' },
    { text: 'جارو کردن', category: 'اعمال', difficulty: 'medium', hint: 'تمیز کردن زمین' },
    { text: 'تولدت مبارک', category: 'مناسبت', difficulty: 'medium', hint: 'فوت کردن شمع' },
    { text: 'پیتزا پختن', category: 'خوراکی', difficulty: 'medium', hint: 'خمیر پهن کردن' },
    { text: 'اسکیت‌سواری', category: 'ورزش', difficulty: 'medium', hint: 'تعادل روی چرخ' },
    { text: 'ماهیگیری', category: 'تفریح', difficulty: 'medium', hint: 'قلاب انداختن' },
    { text: 'بادکنک باد کردن', category: 'بازی', difficulty: 'medium', hint: 'پووووف!' },
    { text: 'آرایشگاه', category: 'مشاغل', difficulty: 'medium', hint: 'کوتاه کردن مو' },
    { text: 'پیانو زدن', category: 'موسیقی', difficulty: 'medium', hint: 'کلیدهای سیاه و سفید' },
    { text: 'باغبانی', category: 'مشاغل', difficulty: 'medium', hint: 'کاشتن گل' },
    { text: 'نجاری', category: 'مشاغل', difficulty: 'medium', hint: 'اره و میخ' },
    { text: 'خیاطی', category: 'مشاغل', difficulty: 'medium', hint: 'سوزن و نخ' },
    { text: 'کوهنوردی', category: 'ورزش', difficulty: 'medium', hint: 'بالا رفتن از قله' },
    { text: 'چتر نجات', category: 'ورزش', difficulty: 'medium', hint: 'پریدن از هواپیما' },
    { text: 'بستن چمدان', category: 'سفر', difficulty: 'medium', hint: 'آماده شدن' },
    { text: 'تایپ کردن', category: 'اعمال', difficulty: 'medium', hint: 'با کامپیوتر' },
    { text: 'نانوایی', category: 'مشاغل', difficulty: 'medium', hint: 'پختن نان' },
    { text: 'گیتار زدن', category: 'موسیقی', difficulty: 'medium', hint: 'تار زدن' },
    { text: 'دویدن در باران', category: 'اعمال', difficulty: 'medium', hint: 'خیس شدن' },
  ];

  const hard: Word[] = [
    { text: 'پانتومیم بازی کردن', category: 'بازی', difficulty: 'hard', hint: 'خودِ همین بازی!' },
    { text: 'آسانسور خراب', category: 'اتفاق', difficulty: 'hard', hint: 'گیر افتادن' },
    { text: 'برق‌گرفتگی', category: 'اتفاق', difficulty: 'hard', hint: 'لرزش بدن' },
    { text: 'مجسمه آزادی', category: 'مکان', difficulty: 'hard', hint: 'مشعل در دست' },
    { text: 'فضانورد در ماه', category: 'مشاغل', difficulty: 'hard', hint: 'پرش‌های بلند' },
    { text: 'رنگین‌کمان', category: 'طبیعت', difficulty: 'hard', hint: 'هفت رنگ' },
    { text: 'سینما رفتن', category: 'تفریح', difficulty: 'hard', hint: 'خوردن پاپ‌کورن' },
    { text: 'مسابقه طناب‌کشی', category: 'ورزش', difficulty: 'hard', hint: 'کشیدن با قدرت' },
    { text: 'دوش آب سرد', category: 'اعمال', difficulty: 'hard', hint: 'لرزیدن از سرما' },
    { text: 'پنچرگیری ماشین', category: 'اعمال', difficulty: 'hard', hint: 'جک زدن' },
    { text: 'رهبر ارکستر', category: 'مشاغل', difficulty: 'hard', hint: 'تکان دادن چوبدستی' },
    { text: 'ساختمان نیمه‌کاره', category: 'مکان', difficulty: 'hard', hint: 'بنایی' },
    { text: 'خواب دیدن', category: 'احساسات', difficulty: 'hard', hint: 'رویا' },
    { text: 'موج‌سواری', category: 'ورزش', difficulty: 'hard', hint: 'روی موج آب' },
    { text: 'تئاتر بازی کردن', category: 'هنر', difficulty: 'hard', hint: 'تعظیم آخر' },
    { text: 'غرق شدن', category: 'اتفاق', difficulty: 'hard', hint: 'کمک کمک!' },
    { text: 'آرایش غلیظ', category: 'اعمال', difficulty: 'hard', hint: 'رژ لب و سایه' },
    { text: 'گارسون رستوران', category: 'مشاغل', difficulty: 'hard', hint: 'سینی در دست' },
    { text: 'تعمیرکار ساعت', category: 'مشاغل', difficulty: 'hard', hint: 'ذره‌بین به چشم' },
    { text: 'هواپیماربایی', category: 'اتفاق', difficulty: 'hard', hint: 'ترس و وحشت' },
    { text: 'برف‌روبی', category: 'اعمال', difficulty: 'hard', hint: 'پرت کردن برف' },
    { text: 'چای داغ نوشیدن', category: 'اعمال', difficulty: 'hard', hint: 'سوختن زبان' },
    { text: 'بندبازی', category: 'هنر', difficulty: 'hard', hint: 'روی طناب نازک' },
  ];

  const expand = (list: Word[]) => {
    const expanded: Word[] = [];
    while(expanded.length < 200) {
      expanded.push(...list);
    }
    return expanded.slice(0, 200);
  };

  return [...expand(easy), ...expand(medium), ...expand(hard)];
};

const PANTOMIME_WORDS = generateWords();

// --- Components ---

const Layout = ({ children, title, backTo = "/" }: { children?: React.ReactNode, title: string, backTo?: string }) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      <header className="p-4 flex items-center justify-between bg-white border-b border-gray-100">
        <button onClick={() => navigate(backTo)} className="p-2 rounded-full bg-gray-100 text-gray-600">
          <ChevronRight size={24} />
        </button>
        <h1 className="font-lalezar text-2xl text-teal-600">{title}</h1>
        <div className="w-10"></div>
      </header>
      <main className="flex-1 overflow-y-auto p-4 pb-24">
        {children}
      </main>
    </div>
  );
};

// 1. Home Page
const Home = () => {
  const menuItems = [
    { name: 'یارکشی', path: '/teams', color: 'bg-teal-400', icon: <Users className="text-white" /> },
    { name: 'چرخ گردون', path: '/wheel', color: 'bg-purple-400', icon: <RotateCw className="text-white" /> },
    { name: 'ایست رقص', path: '/dance', color: 'bg-pink-400', icon: <Music className="text-white" /> },
    { name: 'پانتومیم', path: '/charades', color: 'bg-yellow-400', icon: <Lightbulb className="text-white" /> },
    { name: 'داستان‌سازی', path: '/stories', color: 'bg-indigo-400', icon: <Mic2 className="text-white" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-gray-50 p-6">
      <div className="text-center mb-10 mt-12">
        <h1 className="font-lalezar text-5xl text-teal-500 mb-2 leading-relaxed">بچه‌های ایران زمین ۲</h1>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`${item.color} p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center gap-3 transition-transform active:scale-95`}
          >
            <div className="p-3 bg-white/20 rounded-2xl">
              {React.cloneElement(item.icon as React.ReactElement, { size: 40 })}
            </div>
            <span className="font-lalezar text-white text-xl">{item.name}</span>
          </Link>
        ))}
      </div>
      <div className="mt-auto pt-10 text-center">
        <div className="bg-white/50 p-4 rounded-3xl flex flex-col items-center justify-center">
          <p className="text-[10px] text-gray-300 font-medium tracking-wider">
            Created by Parmis Parsaei
          </p>
        </div>
      </div>
    </div>
  );
};

// 2. Team Sorting
const TeamSorting = () => {
  const [name, setName] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<{ a: string[], b: string[] } | null>(null);

  const addPlayer = () => {
    if (name.trim()) {
      setPlayers([...players, { id: Date.now().toString(), name: name.trim() }]);
      setName('');
    }
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const sortTeams = () => {
    if (players.length < 2) return;
    const shuffled = [...players].sort(() => Math.random() - 0.5).map(p => p.name);
    const mid = Math.ceil(shuffled.length / 2);
    setTeams({ a: shuffled.slice(0, mid), b: shuffled.slice(mid) });
  };

  return (
    <Layout title="یارکشی">
      <div className="space-y-6">
        <div className="space-y-3">
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
            placeholder="نام بچه را وارد کنید..."
            className="w-full p-4 rounded-2xl bg-gray-100 border-none focus:ring-2 focus:ring-teal-400 text-lg outline-none"
          />
          <button 
            onClick={addPlayer}
            className="w-full bg-teal-400 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
          >
            <Plus size={24} />
            <span>افزودن به لیست</span>
          </button>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-gray-700">لیست بازیکن‌ها ({players.length} نفر)</h3>
          <div className="flex flex-wrap gap-2">
            {players.map(p => (
              <div key={p.id} className="bg-yellow-200 text-gray-800 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                <span>{p.name}</span>
                <button onClick={() => removePlayer(p.id)} className="text-gray-500"><X size={16} /></button>
              </div>
            ))}
          </div>
        </div>
        {players.length >= 2 && (
          <button onClick={sortTeams} className="w-full bg-green-400 text-white p-5 rounded-3xl font-lalezar text-2xl shadow-lg active:scale-95 flex items-center justify-center gap-3">
            <Shuffle size={28} /> یارکشی کن!
          </button>
        )}
        {teams && (
          <div className="grid grid-cols-2 gap-4 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-teal-50 border-2 border-teal-100 p-4 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-teal-600 mb-2"><Star size={20} fill="currentColor" /><span className="font-lalezar text-xl">گروه الف</span></div>
              {teams.a.map((n, i) => <div key={i} className="bg-white p-2 rounded-xl text-center text-teal-800 shadow-sm">{n}</div>)}
            </div>
            <div className="bg-purple-50 border-2 border-purple-100 p-4 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-purple-600 mb-2"><Heart size={20} fill="currentColor" /><span className="font-lalezar text-xl">گروه ب</span></div>
              {teams.b.map((n, i) => <div key={i} className="bg-white p-2 rounded-xl text-center text-purple-800 shadow-sm">{n}</div>)}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

// 3. Spin the Wheel
const WheelOfFortune = () => {
  const [option, setOption] = useState('');
  const [options, setOptions] = useState<GameOption[]>([{ id: '1', text: 'قایم موشک' }, { id: '2', text: 'گرگم به هوا' }, { id: '3', text: 'وسطی' }, { id: '4', text: 'بالابلندی' }]);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const addOption = () => { if (option.trim()) { setOptions([...options, { id: Date.now().toString(), text: option.trim() }]); setOption(''); } };
  const spin = () => {
    if (isSpinning || options.length === 0) return;
    setIsSpinning(true); setWinner(null);
    const newRotation = rotation + 1440 + Math.random() * 360;
    setRotation(newRotation);
    setTimeout(() => {
      setIsSpinning(false);
      const sliceSize = 360 / options.length;
      const winningIndex = Math.floor(((360 - (newRotation % 360)) % 360) / sliceSize);
      setWinner(options[winningIndex].text);
    }, 4000);
  };

  const colors = ['#4FD1C5', '#B794F4', '#F6E05E', '#F687B3', '#63B3ED', '#FBD38D'];

  return (
    <Layout title="چرخ گردون">
      <div className="flex flex-col items-center space-y-8">
        <div className="w-full flex gap-2">
          <input type="text" value={option} onChange={(e) => setOption(e.target.value)} placeholder="گزینه جدید..." className="flex-1 p-4 rounded-2xl bg-gray-100 outline-none" />
          <button onClick={addOption} className="bg-teal-400 text-white p-4 rounded-2xl"><Plus size={24} /></button>
        </div>
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 z-10 text-pink-500">
            <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-pink-500"></div>
          </div>
          <div className="w-full h-full rounded-full border-8 border-white shadow-2xl relative overflow-hidden wheel-container" style={{ transform: `rotate(${rotation}deg)`, background: `conic-gradient(${options.map((_, i) => `${colors[i % colors.length]} ${i * (360/options.length)}deg ${(i+1) * (360/options.length)}deg`).join(', ')})` }}>
            {options.map((o, i) => (
              <div key={o.id} className="absolute w-full h-full flex items-start justify-center pt-8 font-bold text-white text-[10px] text-center" style={{ transform: `rotate(${i * (360/options.length) + (180/options.length)}deg)` }}>
                <span className="[writing-mode:vertical-rl] rotate-180">{o.text}</span>
              </div>
            ))}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-inner flex items-center justify-center"><Star size={24} className="text-yellow-400" fill="currentColor" /></div>
          </div>
        </div>
        <button disabled={isSpinning || options.length < 2} onClick={spin} className="w-full bg-teal-400 text-white p-5 rounded-3xl font-lalezar text-2xl shadow-lg active:scale-95 disabled:opacity-50">بچرخون!</button>
        {winner && <div className="text-center p-4 bg-yellow-100 rounded-3xl border-2 border-yellow-200 animate-bounce"><span className="text-gray-600 block text-sm">برنده شد:</span><span className="font-lalezar text-3xl text-yellow-700">{winner}</span></div>}
      </div>
    </Layout>
  );
};

// 4. Freeze Dance
const FreezeDance = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoMode, setIsAutoMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [songName, setSongName] = useState('آهنگ پیش‌فرض');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const autoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    }
    const audio = audioRef.current;
    
    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', updateProgress);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (isPlaying) audioRef.current?.play().catch(() => {});
    else audioRef.current?.pause();
  }, [isPlaying]);

  useEffect(() => {
    if (isAutoMode) {
      const scheduleNext = () => {
        const delay = 2000 + Math.random() * 5000;
        autoTimerRef.current = window.setTimeout(() => {
          setIsPlaying(prev => !prev);
          scheduleNext();
        }, delay);
      };
      scheduleNext();
    } else {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    }
    return () => { if (autoTimerRef.current) clearTimeout(autoTimerRef.current); };
  }, [isAutoMode]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.load();
        setSongName(file.name);
        setIsPlaying(false);
        setProgress(0);
      }
    }
  };

  return (
    <Layout title="ایست رقص">
      <div className="flex flex-col items-center space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-700">{songName}</h2>
          <p className="text-gray-400">فایل شما</p>
        </div>

        <div className={`w-60 h-60 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-500 border-8 ${isPlaying ? 'bg-teal-400 border-teal-200 scale-105' : 'bg-red-400 border-red-200'}`}>
          {isPlaying ? (
            <div className="flex flex-col items-center animate-bounce">
              <Music size={60} className="text-white mb-2" />
              <span className="font-lalezar text-3xl text-white">برقص!</span>
            </div>
          ) : (
            <div className="flex flex-col items-center animate-pulse">
              <Pause size={60} className="text-white mb-2" />
              <span className="font-lalezar text-3xl text-white">یخ بزن!</span>
            </div>
          )}
        </div>

        <div className="w-full space-y-4">
          <label className="w-full flex items-center justify-center gap-2 p-3 bg-gray-100 rounded-2xl cursor-pointer border-2 border-dashed border-gray-300 text-gray-600 hover:bg-gray-200 transition-all">
            <Upload size={20} />
            <span className="font-bold">انتخاب آهنگ از گوشی</span>
            <input type="file" accept="audio/*" className="hidden" onChange={handleFileChange} />
          </label>

          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-teal-400 transition-all" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="flex items-center justify-between px-8">
            <button className="text-gray-300"><SkipBack size={32} /></button>
            <button onClick={() => { setIsPlaying(!isPlaying); setIsAutoMode(false); }} className={`p-6 rounded-full shadow-xl transition-all ${isPlaying ? 'bg-pink-400 text-white' : 'bg-teal-400 text-white'}`}>
              {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" />}
            </button>
            <button className="text-gray-300"><SkipForward size={32} /></button>
          </div>

          <button onClick={() => setIsAutoMode(!isAutoMode)} className={`w-full p-4 rounded-3xl font-bold flex items-center justify-center gap-2 border-2 transition-all ${isAutoMode ? 'bg-purple-100 border-purple-400 text-purple-700' : 'bg-white border-gray-200 text-gray-400'}`}>
            <Shuffle size={20} />
            <span>حالت تصادفی: {isAutoMode ? 'فعال' : 'غیرفعال'}</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

// 5. Charades
const Charades = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  
  // Choose initial word randomly
  const getRandomWord = (diff: 'easy' | 'medium' | 'hard', excludeText?: string) => {
    const filtered = PANTOMIME_WORDS.filter(w => w.difficulty === diff && w.text !== excludeText);
    return filtered[Math.floor(Math.random() * filtered.length)];
  };

  const [currentWord, setCurrentWord] = useState<Word>(() => getRandomWord('easy'));
  const [isGameStarted, setIsGameStarted] = useState(false);

  useEffect(() => {
    let timer: number;
    if (isGameStarted && timeLeft > 0) timer = window.setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isGameStarted, timeLeft]);

  const nextWord = (isCorrect: boolean) => {
    if (isCorrect) setScore(score + 10);
    const randomWord = getRandomWord(difficulty, currentWord.text);
    setCurrentWord(randomWord);
    if (!isGameStarted) setIsGameStarted(true);
  };

  const changeDifficulty = (newDiff: 'easy' | 'medium' | 'hard') => {
    setDifficulty(newDiff);
    const randomWord = getRandomWord(newDiff, currentWord.text);
    setCurrentWord(randomWord);
    if (!isGameStarted) setIsGameStarted(true);
  };

  return (
    <Layout title="پانتومیم">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="bg-yellow-100 px-4 py-2 rounded-2xl flex items-center gap-2 text-yellow-700 font-bold shadow-sm">
            <Trophy size={20} /><span>امتیاز: {score}</span>
          </div>
          <div className={`px-4 py-2 rounded-2xl flex items-center gap-2 font-bold shadow-sm ${timeLeft < 10 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-100 text-blue-600'}`}>
            <History size={20} /><span>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {([['easy', 'آسان', 'bg-green-100 text-green-700'], ['medium', 'متوسط', 'bg-blue-100 text-blue-700'], ['hard', 'سخت', 'bg-red-100 text-red-700']] as const).map(([key, label, color]) => (
            <button 
              key={key} 
              onClick={() => changeDifficulty(key)} 
              className={`flex-1 p-2 rounded-xl text-sm font-bold border-2 transition-all ${difficulty === key ? color + ' border-current' : 'bg-gray-50 text-gray-400 border-transparent'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border-2 border-dashed border-teal-200 flex flex-col items-center text-center space-y-6 min-h-[280px] justify-center">
          <div className="bg-teal-50 text-teal-600 p-3 rounded-2xl flex items-center gap-2 font-bold"><Users size={20} /><span className="text-sm">{currentWord.category}</span></div>
          <h2 className="font-lalezar text-5xl text-gray-800 leading-tight">{currentWord.text}</h2>
          <p className="text-gray-400 text-lg">{currentWord.hint}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => nextWord(true)} className="bg-teal-400 text-white p-6 rounded-3xl shadow-lg active:scale-95 flex flex-col items-center gap-1"><Check size={32} /><span className="font-bold">درست بود!</span></button>
          <button onClick={() => nextWord(false)} className="bg-pink-400 text-white p-6 rounded-3xl shadow-lg active:scale-95 flex flex-col items-center gap-1"><SkipForward size={32} /><span className="font-bold">بعدی</span></button>
        </div>
      </div>
    </Layout>
  );
};

// 6. StoryMaker
const StoryMaker = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState<AudioPart[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder; audioChunksRef.current = [];
      recorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordings(prev => [...prev, { id: Date.now().toString(), name: `قسمت ${prev.length + 1}`, url, duration: 3 }]);
      };
      recorder.start(); setIsRecording(true);
    } catch (err) { alert("نیاز به دسترسی میکروفون است."); }
  };

  const stopRecording = () => { mediaRecorderRef.current?.stop(); setIsRecording(false); };
  const playAll = async () => {
    for (const part of recordings) {
      const audio = new Audio(part.url);
      await new Promise(res => { audio.onended = res; audio.play(); });
    }
  };

  return (
    <Layout title="داستان‌سازی">
      <div className="flex flex-col items-center space-y-8">
        <button onClick={isRecording ? stopRecording : startRecording} className={`w-32 h-32 rounded-full shadow-2xl flex items-center justify-center transition-all ${isRecording ? 'bg-red-500 scale-110' : 'bg-teal-400'}`}>
          {isRecording ? <div className="w-10 h-10 bg-white rounded-lg"></div> : <Mic size={56} className="text-white" />}
        </button>
        <span className={`text-lg font-bold ${isRecording ? 'text-red-500' : 'text-gray-400'}`}>{isRecording ? 'در حال ضبط...' : 'آماده ضبط'}</span>
        <div className="w-full space-y-3">
          {recordings.map((p, idx) => (
            <div key={p.id} className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3"><div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold">{idx + 1}</div><div><h4 className="font-bold text-gray-700">{p.name}</h4><p className="text-xs text-gray-400">ضبط شده</p></div></div>
              <div className="flex gap-2">
                <button onClick={() => new Audio(p.url).play()} className="p-2 bg-white text-teal-500 rounded-xl shadow-sm"><Play size={20} fill="currentColor" /></button>
                <button onClick={() => setRecordings(recordings.filter(r => r.id !== p.id))} className="p-2 bg-white text-red-400 rounded-xl shadow-sm"><Trash2 size={20} /></button>
              </div>
            </div>
          ))}
        </div>
        {recordings.length > 0 && <button onClick={playAll} className="w-full bg-purple-500 text-white p-5 rounded-3xl font-lalezar text-2xl shadow-lg active:scale-95 flex items-center justify-center gap-3"><Play size={28} fill="currentColor" />پخش کل داستان</button>}
      </div>
    </Layout>
  );
};

// --- App Root ---
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teams" element={<TeamSorting />} />
        <Route path="/wheel" element={<WheelOfFortune />} />
        <Route path="/dance" element={<FreezeDance />} />
        <Route path="/charades" element={<Charades />} />
        <Route path="/stories" element={<StoryMaker />} />
      </Routes>
    </Router>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);