import React, { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Award, Users, CheckCircle2, ChevronRight,
  Sparkles, ShieldCheck, Heart, Megaphone, ArrowRight, Star,
  Compass, Cpu, Microscope, Dumbbell, Globe2, ChevronLeft, Image as ImageIcon
} from 'lucide-react';
import { Language, WebsiteTab, Announcement } from '../../types';
import { translations } from '../../translations/translations';

// Import images from uploaded mypicture folder
import dronePic from '../../assets/mypicture/DB-Poipet-Picture-captured-by-Drone-3-min-1024x768.jpg';
import computerPic1 from '../../assets/mypicture/Computer-students_Computer-room_Don-Bosco-Poipet_April-2024-10-min.jpg';
import computerPic2 from '../../assets/mypicture/Break-time_outside-classroom-activities_Don-Bosco-Poipet_April-2024-1-min.jpg';
import libraryPic1 from '../../assets/mypicture/Students-reading-in-library_Reading-book_Don-Bosco-Poipet_April-2024-2-min.jpg';
import libraryPic2 from '../../assets/mypicture/Students-ready-to-go-home_fund_students-on-the-care_Don-Bosco-Poipet_April-2024-4-min.jpg';
import electricalPic from '../../assets/mypicture/Electrical-students_activities-in-workshop_Don-Bosco-Poipet_April-2024-5-min.jpg';
import cncPic from '../../assets/mypicture/Fun_performance_celebration_general-activities_Don-Bosco-Poipet_April-2024-8-min.jpg';
import volunteersPic2 from '../../assets/mypicture/Don-Bosco-Poipet_Korean-Volunteers_November-2024-1-min-scaled.jpg';
import campusLifePic from '../../assets/mypicture/Students-ready-to-go-home_fund_students-on-the-care_Don-Bosco-Poipet_April-2024-4-min.jpg';
import studentEventPic from '../../assets/mypicture/254292319_3176453539250897_1286649585202076135_n-1024x683.jpg';

// Import images from uploaded class folder
import primaryClassPic from '../../assets/class/Primary School (Grades 1 - 6).jpg';
import lowerSecClassPic from '../../assets/class/Lower Secondary (Grades 7 - 9).jpg';
import upperSecClassPic from '../../assets/class/Upper Secondary (Grades 10 - 12).jpg';
import computerClassPic from '../../assets/class/computer.jpg';
import electricClassPic from '../../assets/class/electric.jpg';

interface SlideshowImage {
  url: string;
  titleEn: string;
  titleKh: string;
  tagline: string;
}

export const HERO_SLIDES: SlideshowImage[] = [
  {
    url: dronePic,
    titleEn: 'Don Bosco Poipet School Campus',
    titleKh: 'ទិដ្ឋភាពទូទៅនៃសាលាដុនបូស្កូប៉ោយប៉ែត',
    tagline: 'Campus & Facilities'
  },
  {
    url: computerPic1,
    titleEn: 'Interactive Computer & IT Lab Training',
    titleKh: 'ការបណ្តុះបណ្តាលបច្ចេកវិទ្យាព័ត៌មាន និងកុំព្យូទ័រ',
    tagline: 'Computer Science & Software'
  },
  {
    url: electricalPic,
    titleEn: 'Electrical Engineering & Workshop Training',
    titleKh: 'ការហ្វឹកហាត់អនុវត្តជាក់ស្តែងក្នុងរោងជាងអគ្គិសនី',
    tagline: 'Electrical Workshop'
  },
  {
    url: libraryPic1,
    titleEn: 'Library & Academic Excellence',
    titleKh: 'ការសិក្សាស្រាវជ្រាវក្នុងបណ្ណាល័យ',
    tagline: 'General Education & Reading'
  },
  {
    url: campusLifePic,
    titleEn: 'Student Activities & Creative Learning',
    titleKh: 'សកម្មភាពសិស្ស និងការរៀនសូត្រប្រកបដោយការច្នៃប្រឌិត',
    tagline: 'Student Life & Learning'
  },
  {
    url: cncPic,
    titleEn: 'CNC & Mechanical Engineering Workshop',
    titleKh: 'រោងជាងបច្ចេកទេសម៉ាស៊ីន CNC និងមេកានិច',
    tagline: 'Mechanical Vocational Training'
  }
];

const HeroSlideshow: React.FC<{ currentLang: Language, slides: SlideshowImage[] }> = ({ currentLang, slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 2000); // Step by step every 2 seconds

    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const currentSlide = slides[currentIndex] || slides[0];

  return (
    <div 
      className="relative rounded-3xl overflow-hidden bg-slate-800/50 backdrop-blur-sm p-2 group"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      <div className="relative w-full h-80 sm:h-96 overflow-hidden rounded-2xl bg-slate-950">
        {/* Horizontal sliding track */}
        <div 
          className="flex w-full h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="w-full h-full shrink-0 relative">
              <img
                src={slide.url}
                alt={slide.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          ))}
        </div>

        {/* Manual Navigation Buttons */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition opacity-0 group-hover:opacity-100 border border-white/10"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition opacity-0 group-hover:opacity-100 border border-white/10"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>



      </div>
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1800
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing easeOutExpo for slick animated count-up feel
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = easeProgress * value;
      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
};

interface HomeViewProps {
  currentLang: Language;
  announcements: Announcement[];
  onSelectTab: (tab: WebsiteTab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  currentLang,
  announcements,
  onSelectTab
}) => {
  const t = translations[currentLang];
  const urgentAnnouncements = announcements.filter(a => a.isUrgent);

  const defaultWebsiteSettings = {
    heroTitleEn: t.website.heroTitle,
    heroTitleKh: translations.kh.website.heroTitle,
    heroSubtitleEn: t.website.heroSubtitle,
    heroSubtitleKh: translations.kh.website.heroSubtitle,
    stats: {
      students: 635,
      teachers: 35,
      volunteers: 2,
      pastPupils: 5000,
      passRate: 99.4,
      campuses: 1,
    }
  };

  const [websiteSettings, setWebsiteSettings] = useState(() => {
    const saved = localStorage.getItem('brightedu_website_data');
    return saved ? JSON.parse(saved) : defaultWebsiteSettings;
  });

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('brightedu_website_data');
      if (saved) {
        setWebsiteSettings(JSON.parse(saved));
      }
    };
    window.addEventListener('website_content_updated', handleUpdate);
    return () => window.removeEventListener('website_content_updated', handleUpdate);
  }, []);

  return (
    <div className="space-y-16 animate-in fade-in duration-300 pb-16">
      
      {/* Announcement Ticker Bar */}
      {urgentAnnouncements.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 flex items-center gap-3 max-w-7xl mx-auto text-xs font-semibold text-amber-900">
          <span className="flex items-center gap-1 bg-amber-500 text-slate-900 font-extrabold px-2.5 py-0.5 rounded-full text-[10px] shrink-0 uppercase tracking-wide">
            <Megaphone className="w-3 h-3" />
            Notice
          </span>
          <p className={`truncate ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? urgentAnnouncements[0].titleKh : urgentAnnouncements[0].titleEn}
          </p>
          <button
            onClick={() => onSelectTab('news')}
            className="ml-auto underline font-bold text-amber-800 hover:text-amber-950 shrink-0 text-[11px]"
          >
            {t.metrics.viewAll}
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl max-w-7xl mx-auto border border-slate-800">
        
        {/* Decorative background lights */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 font-bold text-xs tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.website.heroBadge}</span>
            </div>

            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white ${currentLang === 'kh' ? 'font-khmer leading-snug' : ''}`}>
              {currentLang === 'kh' ? websiteSettings.heroTitleKh : websiteSettings.heroTitleEn}
            </h1>

            <p className={`text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl ${currentLang === 'kh' ? 'font-khmer text-xs sm:text-sm' : ''}`}>
              {currentLang === 'kh' ? websiteSettings.heroSubtitleKh : websiteSettings.heroSubtitleEn}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onSelectTab('admissions')}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-2xl text-xs sm:text-sm shadow-xl shadow-blue-600/30 transition transform active:scale-95 flex items-center gap-2"
              >
                <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{t.website.applyNow}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectTab('academics')}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-2xl text-xs sm:text-sm backdrop-blur-xs transition"
              >
                <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{t.website.explorePrograms}</span>
              </button>
            </div>

            {/* Quick feature checklist */}
            <div className="pt-6 flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Vocational & Technical Skills</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>MoEYS Accredited Diploma</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Computer Science & English</span>
              </span>
            </div>

          </div>

          {/* Hero Visual Card - Animated 2s Slideshow */}
          <div className="lg:col-span-5 relative">
            <HeroSlideshow currentLang={currentLang} slides={websiteSettings.heroSlides || HERO_SLIDES} />
          </div>

        </div>

      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
        {[
          { label: t.website.quickStats.students, value: websiteSettings.stats.students, decimals: 0, suffix: '', icon: Users, color: 'text-blue-600 bg-blue-50' },
          { label: t.website.quickStats.teachers, value: websiteSettings.stats.teachers, decimals: 0, suffix: '', icon: Award, color: 'text-indigo-600 bg-indigo-50' },
          { label: t.website.quickStats.volunteers, value: websiteSettings.stats.volunteers || 2, decimals: 0, suffix: '', icon: Heart, color: 'text-rose-600 bg-rose-50' },
          { label: t.website.quickStats.pastPupils, value: websiteSettings.stats.pastPupils || 5000, decimals: 0, suffix: '+', icon: Star, color: 'text-yellow-600 bg-yellow-50' },
          { label: t.website.quickStats.passRate, value: websiteSettings.stats.passRate, decimals: 1, suffix: '%', icon: GraduationCap, color: 'text-emerald-600 bg-emerald-50' },
          { label: t.website.quickStats.campuses, value: websiteSettings.stats.campuses, decimals: 0, suffix: '', icon: Compass, color: 'text-amber-600 bg-amber-50' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-2 text-center sm:text-left hover:shadow-md transition">
            <div className={`w-10 h-10 rounded-2xl ${stat.color} flex items-center justify-center mx-auto sm:mx-0`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">
              <AnimatedCounter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </p>
            <p className={`text-xs text-slate-500 font-bold ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Academic & Technical Education Pathway Section */}
      <section className="max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-extrabold uppercase tracking-wider">
            {currentLang === 'kh' ? 'ផ្លូវរៀនសូត្រ និងបច្ចេកទេស' : 'Don Bosco Education Pathway'}
          </span>
          <h2 className={`text-2xl sm:text-3xl font-black text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'កម្មវិធីសិក្សាចំណេះទូទៅ និងជំនាញបច្ចេកទេស' : 'General & Technical Vocational Education Pathways'}
          </h2>
          <p className={`text-xs sm:text-sm text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh'
              ? 'សាលាដុនបូស្កូប៉ោយប៉ែត ផ្តល់ជូននូវការអប់រំពីរជម្រើស៖ ចំណេះទូទៅពីថ្នាក់ទី ១-១២ និងវគ្គជំនាញបច្ចេកទេស រយៈពេល ៣ឆ្នាំ សម្រាប់យុវជនប៉ោយប៉ែត។'
              : 'Don Bosco Poipet offers comprehensive educational pathways combining MoEYS General Education (Grades 1–12) with hands-on 3-Year Technical Vocational Skills.'}
          </p>
        </div>

        {/* 1. General Education Pathway (Grades 1-12) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              📚
            </div>
            <div>
              <h3 className={`font-black text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? '១. កម្មវិធីសិក្សាចំណេះទូទៅ (General Education)' : '1. General Education Pathway (Grades 1 - 12)'}
              </h3>
              <p className="text-[11px] text-slate-400">MoEYS National Curriculum with Cambridge English Integration</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Primary School */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={primaryClassPic}
                  alt="Primary School"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-extrabold text-[10px] rounded-full">
                      Grades 1 - 6
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">6-Year Program</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'បឋមសិក្សា (ថ្នាក់ទី ១ - ៦)' : 'Primary School (Grades 1 - 6)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'បណ្ដុះអក្សរសាស្ត្រខ្មែរ គណិតវិទ្យា វិទ្យាសាស្ត្រ ភាសាអង់គ្លេសខេមប្រ៊ីជ និងការអប់រំសីលធម៌សម្រាប់កុមារ។'
                      : 'Comprehensive Khmer literacy, Singapore Math, Cambridge Science, English language, and moral discipline.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Curriculum Details'}
                </button>
              </div>
            </div>

            {/* Lower Secondary */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={lowerSecClassPic}
                  alt="Lower Secondary"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 font-extrabold text-[10px] rounded-full">
                      Grades 7 - 9
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">3-Year Program</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'អនុវិទ្យាល័យ (ថ្នាក់ទី ៧ - ៩)' : 'Lower Secondary (Grades 7 - 9)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'ពង្រឹងការគិតពិចារណា វិទ្យាសាស្ត្រ STEM បច្ចេកវិទ្យាព័ត៌មាន និងការត្រៀមប្រឡងសញ្ញាបត្រអនុវិទ្យាល័យ។'
                      : 'Strengthening STEM subjects, ICT skills, Khmer history, and preparation for MoEYS Grade 9 exams.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Curriculum Details'}
                </button>
              </div>
            </div>

            {/* Upper Secondary */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={upperSecClassPic}
                  alt="Upper Secondary"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 font-extrabold text-[10px] rounded-full">
                      Grades 10 - 12
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">3-Year Program</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'វិទ្យាល័យ (ថ្នាក់ទី ១០ - ១២)' : 'Upper Secondary (Grades 10 - 12)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'បង្វឹកយ៉ាងស្និទ្ធសម្រាប់ការប្រឡងបាក់ឌុប (BacII) ភាសាអង់គ្លេស IELTS និងការត្រៀមចូលរៀនសាកលវិទ្យាល័យ។'
                      : 'Intensive prep for the MoEYS Grade 12 National Exam (BacII), IELTS English, and university counseling.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Curriculum Details'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Technical & Vocational Education Pathway (3 Years) */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
              ⚙️
            </div>
            <div>
              <h3 className={`font-black text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? '២. កម្មវិធីសិក្សាជំនាញបច្ចេកទេស (Technical Skill - Years 1 to 3)' : '2. Technical Vocational Skill Pathway (Years 1 to 3)'}
              </h3>
              <p className="text-[11px] text-slate-400">3-Year Practical Workshop Training & Professional Industry Certification</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Computer Skill */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={computerClassPic}
                  alt="Computer Skill"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 font-extrabold text-[10px] rounded-full">
                      Year 1 - Year 3
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold">IT & Software</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញកុំព្យូទ័រ (Computer Skill Year 1-3)' : 'Computer Skill (Years 1 - 3)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'បណ្តុះបណ្តាលការសរសេរកូដ ឌីហ្សាញ បណ្តាញ Network ជួសជុលកុំព្យូទ័រ និងការគ្រប់គ្រងប្រព័ន្ធព័ត៌មានវិទ្យា។'
                      : 'Hands-on programming, web design, graphic arts, network setup, hardware repair, and IT administration.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Course Outline'}
                </button>
              </div>
            </div>

            {/* Electrical Skill */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={electricClassPic}
                  alt="Electrical Skill"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 font-extrabold text-[10px] rounded-full">
                      Year 1 - Year 3
                    </span>
                    <span className="text-[10px] text-amber-600 font-semibold">Electrical Engineering</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញអគ្គិសនី (Electrical Skill Year 1-3)' : 'Electrical Skill (Years 1 - 3)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'បណ្តុះបណ្តាលការតបណ្តាញអគ្គិសនីអាគារ អគ្គិសនីឧស្សាហកម្ម ប្រព័ន្ធសូឡា និងការបញ្ជា PLC ស្វ័យប្រវត្តិ។'
                      : 'Residential & industrial electrical wiring, motor control circuits, solar energy, and PLC automation systems.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Course Outline'}
                </button>
              </div>
            </div>

            {/* CNC Skill */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden hover:shadow-md transition space-y-4 flex flex-col justify-between">
              <div>
                <img
                  src={cncPic}
                  alt="CNC Skill"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-rose-50 text-rose-700 font-extrabold text-[10px] rounded-full">
                      Year 1 - Year 3
                    </span>
                    <span className="text-[10px] text-rose-600 font-semibold">Mechanical & CNC</span>
                  </div>
                  <h4 className={`font-extrabold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញម៉ាស៊ីន CNC (CNC Skill Year 1-3)' : 'CNC Skill (Years 1 - 3)'}
                  </h4>
                  <p className={`text-xs text-slate-500 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh'
                      ? 'បណ្តុះបណ្តាលការគូរផ្លង់ CAD/CAM ការបញ្ជាម៉ាស៊ីន CNC ស្វ័យប្រវត្តិ មេកានិច និងការផលិតគ្រឿងបន្លាស់។'
                      : 'Computer Numerical Control machining, CAD/CAM 3D design, lathe lathe operating, precision mechanical engineering.'}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectTab('academics')}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  {currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Course Outline'}
                </button>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Facilities Showcase */}
      <section className="max-w-7xl mx-auto bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-extrabold uppercase tracking-wider">
            Campus Life
          </span>
          <h2 className={`text-2xl sm:text-3xl font-bold text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.website.facilitiesTitle}
          </h2>
          <p className={`text-xs sm:text-sm text-slate-400 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.website.facilitiesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          {[
            { icon: Cpu, title: "Robotics & STEM Lab", desc: "Hands-on coding, 3D printing, and robotics kits." },
            { icon: Microscope, title: "Modern Science Lab", desc: "Fully equipped Physics, Chemistry, and Biology labs." },
            { icon: BookOpen, title: "Digital Library", desc: "Over 15,000 Khmer & English books and online research portals." },
            { icon: Dumbbell, title: "Sports Complex", desc: "Indoor basketball court, football pitch, and swimming pool." }
          ].map((fac, idx) => (
            <div key={idx} className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <fac.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white">{fac.title}</h3>
              <p className="text-slate-400 leading-relaxed text-[11px]">{fac.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className={`text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ចំណាប់អារម្មណ៍ពីអាណាព្យាបាល និងអតីតសិស្ស' : 'What Our Parents & Graduates Say'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "Don Bosco Poipet gave my son free vocational training in electricity and mechanics. Now he is employed with a good salary in Banteay Meanchey.",
              name: "Sok Rath",
              role: "Parent of Vocational Graduate",
              rating: 5
            },
            {
              quote: "The computer science and English courses at Don Bosco Poipet prepared me for university and job opportunities in Poipet.",
              name: "Keo Sopheak",
              role: "Alumni, Technical Class of 2024",
              rating: 5
            },
            {
              quote: "The Salesian fathers and teachers instill strong moral values, discipline, and practical technical skills in all young people.",
              name: "Srey Leak",
              role: "Parent of Grade 10 Student",
              rating: 5
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">"{item.quote}"</p>
              <div className="pt-2 border-t border-slate-100">
                <p className="font-bold text-slate-800 text-xs">{item.name}</p>
                <p className="text-[10px] text-slate-400">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enrollment Call to Action */}
      <section className="max-w-7xl mx-auto bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <h2 className={`text-2xl sm:text-3xl font-extrabold ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ចូលរួមជាមួយគ្រួសារដុនបូស្កូប៉ោយប៉ែត?' : 'Join Don Bosco Poipet Family'}
          </h2>
          <p className={`text-xs sm:text-sm text-blue-100 max-w-xl ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'ការចុះឈ្មោះចូលរៀនថ្នាក់ចំណេះទូទៅ និងវគ្គបច្ចេកទេសសម្រាប់ឆ្នាំសិក្សា ២០២៥-២០២៦ បានបើកហើយ។' : 'Applications are open for general education & technical vocational courses in Poipet.'}
          </p>
        </div>

        <button
          onClick={() => onSelectTab('admissions')}
          className="px-6 py-3.5 bg-white hover:bg-slate-100 text-blue-900 font-extrabold rounded-2xl text-xs sm:text-sm shadow-md transition transform active:scale-95 shrink-0"
        >
          {t.website.applyNow}
        </button>
      </section>

    </div>
  );
};
