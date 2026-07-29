import React, { useState } from 'react';
import {
  Settings,
  Globe,
  RefreshCw,
  Save,
  Building2,
  Shield,
  GraduationCap,
  Sun,
  Moon,
  ZoomIn,
  ZoomOut,
  Type,
  CheckCircle2,
  Sparkles,
  UserCheck,
  Upload,
  Image as ImageIcon,
  RotateCcw,
  Link as LinkIcon,
  History,
  Smartphone,
  Laptop,
  Trash2,
  Monitor
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations/translations';
import { DonBoscoLogo } from './DonBoscoLogo';
import { HERO_SLIDES } from './website/HomeView';

interface SettingsViewProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onResetData: () => void;
  userRole: 'guest' | 'teacher' | 'manager';
  onUserRoleChange: (role: 'teacher' | 'manager') => void;
  zoomLevel: number;
  onZoomChange: (level: number) => void;
  isDarkMode: boolean;
  onToggleDarkMode: (isDark: boolean) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  currentLang,
  onLanguageChange,
  onResetData,
  userRole,
  onUserRoleChange,
  zoomLevel,
  onZoomChange,
  isDarkMode,
  onToggleDarkMode
}) => {
  const t = translations[currentLang];

  const [schoolNameEn, setSchoolNameEn] = useState('DON BOSCO POIPET');
  const [schoolNameKh, setSchoolNameKh] = useState('សាលាដុនបូស្កូ ប៉ោយប៉ែត');
  const [phone, setPhone] = useState('+855 17447122');
  const [email, setEmail] = useState('saythatpp@gmail.com');
  const [address, setAddress] = useState('Don Bosco Center – Poipet Palilai Village, Poipet Commune, O’chrov District Banteay Meanchey Province – CAMBODIA.');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // School Logo state
  const [schoolLogo, setSchoolLogo] = useState<string>(() => {
    return localStorage.getItem('brightedu_school_logo') || '';
  });
  const [logoUrlInput, setLogoUrlInput] = useState<string>('');
  const [logoSuccessMessage, setLogoSuccessMessage] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert(currentLang === 'kh' ? 'សូមជ្រើសរើសរូបភាពដែលមានទំហំតូចជាង 5MB' : 'Please select an image smaller than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setSchoolLogo(result);
        localStorage.setItem('brightedu_school_logo', result);
        window.dispatchEvent(new Event('school_logo_updated'));
        setLogoSuccessMessage(currentLang === 'kh' ? 'បានប្តូររូបសញ្ញាសាលារៀនជោគជ័យ!' : 'School logo updated successfully!');
        setTimeout(() => setLogoSuccessMessage(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyLogoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logoUrlInput.trim()) return;
    setSchoolLogo(logoUrlInput.trim());
    localStorage.setItem('brightedu_school_logo', logoUrlInput.trim());
    window.dispatchEvent(new Event('school_logo_updated'));
    setLogoUrlInput('');
    setLogoSuccessMessage(currentLang === 'kh' ? 'បានប្តូររូបសញ្ញាសាលារៀនជោគជ័យ!' : 'School logo updated successfully!');
    setTimeout(() => setLogoSuccessMessage(''), 3000);
  };

  const handleResetLogo = () => {
    localStorage.removeItem('brightedu_school_logo');
    setSchoolLogo('');
    window.dispatchEvent(new Event('school_logo_updated'));
    setLogoSuccessMessage(currentLang === 'kh' ? 'បានស្តាររូបសញ្ញាសាលាដើមឡើងវិញ!' : 'Restored original default school logo!');
    setTimeout(() => setLogoSuccessMessage(''), 3000);
  };

  // Login Session Logs State
  const [loginLogs, setLoginLogs] = useState<any[]>(() => {
    const saved = localStorage.getItem('brightedu_login_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'LOG-DEFAULT',
        name: userRole === 'manager' ? 'School Administrator' : 'Teacher / Educator',
        role: userRole === 'guest' ? 'manager' : userRole,
        timestamp: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        }),
        device: 'Google Chrome on Windows PC'
      }
    ];
  });

  const handleClearLoginLogs = () => {
    if (window.confirm(currentLang === 'kh' ? 'តើអ្នកពិតជាចង់សម្អាតប្រវត្តិការចូលទាំងអស់មែនទេ?' : 'Are you sure you want to clear all login session logs?')) {
      localStorage.removeItem('brightedu_login_history');
      setLoginLogs([]);
    }
  };

  const handleRefreshLogs = () => {
    const saved = localStorage.getItem('brightedu_login_history');
    if (saved) {
      try {
        setLoginLogs(JSON.parse(saved));
      } catch (e) {
        setLoginLogs([]);
      }
    }
  };

  // Website Content Settings State
  const defaultWebsiteSettings = {
    heroTitleEn: "Empowering Poipet Youth through Quality Education",
    heroTitleKh: "បណ្ដុះបណ្ដាលបច្ចេកទេស ចំណេះដឹងទូទៅ និងចរិយាសម្បត្តិដល់យុវជនប៉ោយប៉ែត",
    heroSubtitleEn: "Don Bosco Poipet provides holistic education, secondary classes, Cambridge English, and moral character building for young people in Poipet, Banteay Meanchey, Cambodia.",
    heroSubtitleKh: "សាលាដុនបូស្កូ ប៉ោយប៉ែត ផ្តល់ការអប់រំ និងបណ្តុះបណ្តាលវិជ្ជាជីវៈដល់យុវជនយុវនារី នៅក្រុងប៉ោយប៉ែត។",
    stats: {
      students: 635,
      teachers: 35,
      volunteers: 2,
      pastPupils: 5000,
      passRate: 99.4,
      campuses: 1,
    },
    heroSlides: HERO_SLIDES,
    showAllCampuses: false
  };

  const [websiteSettings, setWebsiteSettings] = useState(() => {
    const saved = localStorage.getItem('brightedu_website_data');
    return saved ? JSON.parse(saved) : defaultWebsiteSettings;
  });

  const handleSaveWebsiteSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('brightedu_website_data', JSON.stringify(websiteSettings));
    window.dispatchEvent(new Event('website_content_updated'));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const isTeacher = userRole === 'teacher';
  const isManager = userRole === 'manager';

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl pb-10">
      
      {/* Page Title Header */}
      <div>
        <h2 className={`text-xl sm:text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.settings.title}
        </h2>
        <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>
          {t.settings.subtitle}
        </p>
      </div>

      {/* SECTION 1: Text Size Zoom In & Zoom Out Control */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            <Type className="w-5 h-5 text-amber-500" />
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ទំហំអក្សរ និង Zoom ផ្ទៃអេក្រង់ (Text Zoom In / Zoom Out)' : 'Text Size & Display Scale'}
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-500 border border-amber-500/30">
            {zoomLevel}% {zoomLevel === 100 ? '(Standard)' : zoomLevel > 100 ? '(Zoomed In)' : '(Zoomed Out)'}
          </span>
        </div>

        <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {currentLang === 'kh'
            ? 'ពង្រីក (Zoom In) ឬពង្រួម (Zoom Out) ទំហំអក្សរ និងរូបរាងអេក្រង់ ដើម្បីងាយស្រួលមើលសម្រាប់គ្រូ និងអ្នកគ្រប់គ្រង៖'
            : 'Adjust interface scale to zoom in or zoom out text sizes for optimal readability:'}
        </p>

        {/* Stepper Controls & Presets */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
          
          {/* Zoom Stepper */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onZoomChange(Math.max(85, zoomLevel - 5))}
              disabled={zoomLevel <= 85}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-bold transition shadow-2xs disabled:opacity-40 flex items-center gap-1"
              title="Zoom Out (-5%)"
            >
              <ZoomOut className="w-4 h-4" />
              <span className="text-xs font-bold">- Zoom</span>
            </button>

            <span className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-sm font-black text-slate-900 dark:text-white font-mono shadow-2xs">
              {zoomLevel}%
            </span>

            <button
              type="button"
              onClick={() => onZoomChange(Math.min(130, zoomLevel + 5))}
              disabled={zoomLevel >= 130}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-bold transition shadow-2xs disabled:opacity-40 flex items-center gap-1"
              title="Zoom In (+5%)"
            >
              <ZoomIn className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold">+ Zoom</span>
            </button>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { level: 90, label: '90% (Small)' },
              { level: 100, label: '100% (Default)' },
              { level: 110, label: '110% (Large)' },
              { level: 120, label: '120% (XL)' }
            ].map(p => (
              <button
                key={p.level}
                type="button"
                onClick={() => onZoomChange(p.level)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  zoomLevel === p.level
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

        </div>

        {/* Live Text Size Preview Box */}
        <div className={`p-4 rounded-2xl border ${
          isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-amber-50/50 border-amber-200/80 text-slate-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {currentLang === 'kh' ? 'កន្លែងមើលទំហំអក្សរជាក់ស្តែង (Live Preview)' : 'Live Typography Preview'}
            </span>
            <span className="text-[10px] opacity-60">Scale: {zoomLevel}%</span>
          </div>

          <div style={{ fontSize: `${zoomLevel}%` }} className="space-y-1 transition-all">
            <p className="font-extrabold text-base">
              {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត — ប្រព័ន្ធគ្រប់គ្រងសាលារៀន' : 'Don Bosco Poipet — School Management System'}
            </p>
            <p className="text-xs opacity-80">
              {currentLang === 'kh'
                ? 'អត្ថបទគំរូនេះបង្ហាញពីទំហំអក្សរជាក់ស្តែងដែលនឹងត្រូវបានបង្ហាញនៅលើតារាងពិន្ទុ បញ្ជីសិស្ស និងផ្ទាំងគ្រប់គ្រងទាំងអស់។'
                : 'This sample text displays the live scaling behavior for all gradebooks, student rosters, and portal views.'}
            </p>
          </div>
        </div>

      </div>

      {/* SECTION 3: Dark Mode & Light Mode Toggle */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            {isDarkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ប្រធានបទអេក្រង់ (Dark Mode & Light Mode)' : 'Appearance & Color Theme'}
            </h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            isDarkMode ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-amber-500/20 text-amber-700 border border-amber-500/30'
          }`}>
            {isDarkMode ? '🌙 Dark Mode Active' : '☀️ Light Mode Active'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          {/* Light Mode Card */}
          <button
            type="button"
            onClick={() => onToggleDarkMode(false)}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              !isDarkMode
                ? 'bg-amber-50/80 border-amber-500 text-amber-950 ring-2 ring-amber-500/20 shadow-xs'
                : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500 text-white shadow-2xs">
                <Sun className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-xs">
                  {currentLang === 'kh' ? 'របៀបពន្លឺ (Light Mode)' : 'Light Mode'}
                </p>
                <p className="text-[10px] opacity-75">
                  {currentLang === 'kh' ? 'ផ្ទៃសស្អាត ងាយស្រួលមើលពេលថ្ងៃ' : 'Clean white canvas for daytime'}
                </p>
              </div>
            </div>
            {!isDarkMode && <span className="w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-200" />}
          </button>

          {/* Dark Mode Card */}
          <button
            type="button"
            onClick={() => onToggleDarkMode(true)}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              isDarkMode
                ? 'bg-indigo-950/80 border-indigo-500 text-indigo-100 ring-2 ring-indigo-500/30 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-2xs">
                <Moon className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-xs">
                  {currentLang === 'kh' ? 'របៀបងងឹត (Dark Mode)' : 'Dark Mode'}
                </p>
                <p className="text-[10px] opacity-75">
                  {currentLang === 'kh' ? 'ផ្ទៃងងឹត ការពារភ្នែកពេលយប់' : 'Comfortable low-light theme'}
                </p>
              </div>
            </div>
            {isDarkMode && <span className="w-3 h-3 rounded-full bg-indigo-500 ring-2 ring-indigo-200" />}
          </button>

        </div>
      </div>

      {/* SECTION 4: Language Preference Box */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center gap-2 border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <Globe className="w-5 h-5 text-blue-600" />
          <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.language}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              currentLang === 'en'
                ? 'bg-blue-50/80 border-blue-500 text-blue-900 ring-2 ring-blue-500/20'
                : isDarkMode
                  ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-lg font-mono text-xs font-black">EN</span>
              <div className="text-left">
                <p className="font-bold text-xs">English (EN)</p>
                <p className="text-[10px] opacity-75">Default English interface</p>
              </div>
            </div>
            {currentLang === 'en' && <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
          </button>

          <button
            type="button"
            onClick={() => onLanguageChange('kh')}
            className={`p-4 rounded-2xl border flex items-center justify-between transition ${
              currentLang === 'kh'
                ? 'bg-blue-50/80 border-blue-500 text-blue-900 ring-2 ring-blue-500/20'
                : isDarkMode
                  ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇰🇭</span>
              <div className="text-left">
                <p className="font-bold text-xs font-khmer">ភាសាខ្មែរ (Khmer)</p>
                <p className="text-[10px] opacity-75">កំណត់ជាភាសាខ្មែរពេញលេញ</p>
              </div>
            </div>
            {currentLang === 'kh' && <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
          </button>
        </div>
      </div>

      {/* SECTION 4: School Logo Customization (Manager & Admin Option) */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-indigo-600" />
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'រូបសញ្ញាសាលារៀន (School Logo)' : 'School Official Logo'}
            </h3>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            isManager
              ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
              : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
          }`}>
            {isManager
              ? (currentLang === 'kh' ? 'សិទ្ធិអ្នកគ្រប់គ្រង (Admin / Manager)' : 'Admin / Manager Option')
              : (currentLang === 'kh' ? 'មើលតែប៉ុណ្ណោះ (គ្រូបង្រៀន)' : 'Read-only for Teachers')}
          </span>
        </div>

        <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {currentLang === 'kh'
            ? 'អ្នកគ្រប់គ្រងសាលា (Manager/Admin) អាចផ្ទុកឡើងរូបភាពសញ្ញាសាលាថ្មី ដើម្បីបង្ហាញនៅលើគេហទំព័រ ក្បាលសំបុត្រ និងប្រព័ន្ធគ្រប់គ្រងទាំងមូល៖'
            : 'School Administrators and Managers can upload or update the official school logo displayed across headers, portals, and reports:'}
        </p>

        {logoSuccessMessage && (
          <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{logoSuccessMessage}</span>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-center gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
          
          {/* Logo Live Preview */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="p-3 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              <DonBoscoLogo size="xl" className="w-24 h-24" />
            </div>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {currentLang === 'kh' ? 'រូបសញ្ញាបច្ចុប្បន្ន' : 'Current Active Logo'}
            </span>
          </div>

          {/* Action Controls */}
          <div className="flex-1 space-y-4 w-full text-xs">
            
            {/* Option A: Upload Image File */}
            <div>
              <label className={`block font-bold mb-1.5 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                {currentLang === 'kh' ? '១. ជ្រើសរើសរូបភាពពីកុំព្យូទ័រ (Upload Image File)' : '1. Upload Logo File (PNG, JPG, SVG, WEBP)'}
              </label>
              
              <div className="flex items-center gap-2">
                <label className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition ${
                  isTeacher
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                }`}>
                  <Upload className="w-4 h-4" />
                  <span>{currentLang === 'kh' ? 'ជ្រើសរើសរូបភាព...' : 'Choose Logo Image...'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isTeacher}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {schoolLogo && !isTeacher && (
                  <button
                    type="button"
                    onClick={handleResetLogo}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold transition"
                    title="Reset to default logo"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
                    <span>{currentLang === 'kh' ? 'ស្តាររូបដើម' : 'Reset Logo'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Option B: Enter Image Direct URL */}
            <form onSubmit={handleApplyLogoUrl} className="space-y-1.5">
              <label className={`block font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                {currentLang === 'kh' ? '២. ឬបញ្ចូលអាសយដ្ឋាន Link រូបភាព (Image URL)' : '2. Or Paste Image Direct URL'}
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="url"
                    disabled={isTeacher}
                    value={logoUrlInput}
                    onChange={(e) => setLogoUrlInput(e.target.value)}
                    placeholder="https://example.com/school-logo.png"
                    className={`w-full pl-8 pr-3 py-2 border rounded-xl disabled:opacity-60 text-xs ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isTeacher || !logoUrlInput.trim()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition shrink-0"
                >
                  {currentLang === 'kh' ? 'រក្សាទុក' : 'Apply URL'}
                </button>
              </div>
            </form>

            {isTeacher && (
              <p className="text-[11px] text-amber-500 font-medium pt-1">
                {currentLang === 'kh'
                  ? '🔒 លោកគ្រូ-អ្នកគ្រូអាចមើលឃើញរូបសញ្ញានេះ។ ដើម្បីប្តូររូបសញ្ញាសាលា សូមប្តូរទៅតួនាទី អ្នកគ្រប់គ្រង (Manager Mode)។'
                  : '🔒 Logged in as Teacher. Switch to Manager Mode in School Settings to update the official logo.'}
              </p>
            )}

          </div>

        </div>
      </div>

      {/* SECTION 5: School Information Form */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-600" />
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ព័ត៌មានទូទៅរបស់សាលារៀន' : 'School Profile & Metadata'}
            </h3>
          </div>
          {isTeacher && (
            <span className="text-[11px] text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 font-medium">
              {currentLang === 'kh' ? 'មើលតែប៉ុណ្ណោះ (តួនាទីគ្រូបង្រៀន)' : 'Read-only in Teacher Mode'}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block font-semibold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {t.settings.schoolNameEn}
              </label>
              <input
                type="text"
                disabled={isTeacher}
                value={schoolNameEn}
                onChange={(e) => setSchoolNameEn(e.target.value)}
                className={`w-full p-2.5 border rounded-xl disabled:opacity-60 ${
                  isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className={`block font-semibold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {t.settings.schoolNameKh}
              </label>
              <input
                type="text"
                disabled={isTeacher}
                value={schoolNameKh}
                onChange={(e) => setSchoolNameKh(e.target.value)}
                className={`w-full p-2.5 border rounded-xl font-khmer disabled:opacity-60 ${
                  isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block font-semibold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {t.settings.phone}
              </label>
              <input
                type="text"
                disabled={isTeacher}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full p-2.5 border rounded-xl disabled:opacity-60 ${
                  isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className={`block font-semibold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {t.settings.email}
              </label>
              <input
                type="email"
                disabled={isTeacher}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full p-2.5 border rounded-xl disabled:opacity-60 ${
                  isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div>
            <label className={`block font-semibold mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {t.settings.address}
            </label>
            <input
              type="text"
              disabled={isTeacher}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={`w-full p-2.5 border rounded-xl disabled:opacity-60 ${
                isDarkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-100'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>

          {!isTeacher && (
            <div className="flex items-center justify-between pt-2">
              {savedSuccess && (
                <span className="text-emerald-500 font-bold text-xs">
                  {currentLang === 'kh' ? 'បានរក្សាទុកការកំណត់!' : 'Settings saved successfully!'}
                </span>
              )}
              <button
                type="submit"
                className="ml-auto flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
              >
                <Save className="w-4 h-4" />
                <span>{t.common.save}</span>
              </button>
            </div>
          )}
        </form>
      </div>

      {/* SECTION 6: Website Content Management */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-600" />
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ការគ្រប់គ្រងមាតិកាគេហទំព័រ' : 'Website Content Management'}
            </h3>
          </div>
          {isTeacher && (
            <span className="text-[11px] text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 font-medium">
              {currentLang === 'kh' ? 'មើលតែប៉ុណ្ណោះ (តួនាទីគ្រូបង្រៀន)' : 'Read-only in Teacher Mode'}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveWebsiteSettings} className="space-y-6 text-xs">
          
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {currentLang === 'kh' ? 'ចំណងជើងធំ (Hero Section)' : 'Hero Section Text'}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">Hero Title (English)</label>
                <input
                  type="text"
                  disabled={isTeacher}
                  value={websiteSettings.heroTitleEn}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, heroTitleEn: e.target.value})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300 font-khmer">ចំណងជើងធំ (Khmer)</label>
                <input
                  type="text"
                  disabled={isTeacher}
                  value={websiteSettings.heroTitleKh}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, heroTitleKh: e.target.value})}
                  className="w-full p-2.5 border rounded-xl font-khmer disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">Hero Subtitle (English)</label>
                <textarea
                  disabled={isTeacher}
                  rows={2}
                  value={websiteSettings.heroSubtitleEn}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, heroSubtitleEn: e.target.value})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300 font-khmer">អត្ថបទរង (Khmer)</label>
                <textarea
                  disabled={isTeacher}
                  rows={2}
                  value={websiteSettings.heroSubtitleKh}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, heroSubtitleKh: e.target.value})}
                  className="w-full p-2.5 border rounded-xl font-khmer disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {currentLang === 'kh' ? 'ទិន្នន័យស្ថិតិ (Website Statistics)' : 'Website Statistics'}
            </h4>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'សិស្សសកម្ម' : 'Active Students'}</label>
                <input
                  type="number"
                  disabled={isTeacher}
                  value={websiteSettings.stats.students}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, students: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'គ្រូបង្រៀន' : 'Certified Educators'}</label>
                <input
                  type="number"
                  disabled={isTeacher}
                  value={websiteSettings.stats.teachers}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, teachers: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'អ្នកស្ម័គ្រចិត្ត' : 'Volunteers'}</label>
                <input
                  type="number"
                  disabled={isTeacher}
                  value={websiteSettings.stats.volunteers || 2}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, volunteers: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'អតីតសិស្ស' : 'Past Pupils'}</label>
                <input
                  type="number"
                  disabled={isTeacher}
                  value={websiteSettings.stats.pastPupils || 5000}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, pastPupils: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'អត្រាប្រឡងជាប់ (%)' : 'Pass Rate (%)'}</label>
                <input
                  type="number"
                  step="0.1"
                  disabled={isTeacher}
                  value={websiteSettings.stats.passRate}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, passRate: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300">{currentLang === 'kh' ? 'ទីតាំងសាខា' : 'Campuses'}</label>
                <input
                  type="number"
                  disabled={isTeacher}
                  value={websiteSettings.stats.campuses}
                  onChange={(e) => setWebsiteSettings({...websiteSettings, stats: {...websiteSettings.stats, campuses: Number(e.target.value)}})}
                  className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {currentLang === 'kh' ? 'ការកំណត់ទំនាក់ទំនង (Contact Settings)' : 'Contact Settings'}
            </h4>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showAllCampuses"
                disabled={isTeacher}
                checked={websiteSettings.showAllCampuses || false}
                onChange={(e) => setWebsiteSettings({...websiteSettings, showAllCampuses: e.target.checked})}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <label htmlFor="showAllCampuses" className="text-sm font-semibold dark:text-slate-300">
                {currentLang === 'kh' ? 'បង្ហាញទីតាំងសាខាទាំងអស់ក្នុងទំព័រទំនាក់ទំនង' : 'Show all campuses in Contact page'}
              </label>
            </div>
          </div>

          {/* Slideshow Images settings removed as requested 
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {currentLang === 'kh' ? 'រូបភាពស្លាយ (Slideshow Images)' : 'Slideshow Images'}
            </h4>
            <div className="space-y-3">
              {websiteSettings.heroSlides.map((slide: any, idx: number) => (
                <div key={idx} className="flex gap-3 items-center">
                  <div className="w-16 h-12 rounded-lg bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0 border border-slate-300 dark:border-slate-600">
                    <img src={slide.url} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <input
                      type="url"
                      disabled={isTeacher}
                      value={slide.url}
                      placeholder={`Slide ${idx + 1} Image URL`}
                      onChange={(e) => {
                        const newSlides = [...websiteSettings.heroSlides];
                        newSlides[idx].url = e.target.value;
                        setWebsiteSettings({ ...websiteSettings, heroSlides: newSlides });
                      }}
                      className="w-full p-2.5 border rounded-xl disabled:opacity-60 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-[10px]"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {currentLang === 'kh' 
                ? 'ចំណាំ៖ អ្នកអាចបញ្ចូល Link រូបភាពថ្មីៗសម្រាប់ស្លាយធំនៅខាងមុខគេហទំព័រ។'
                : 'Note: You can paste direct image URLs to replace the slideshow images on the home page.'}
            </p>
          </div>
          */}

          {!isTeacher && (
            <div className="flex items-center justify-between pt-4 border-t dark:border-slate-800">
              {savedSuccess && (
                <span className="text-emerald-500 font-bold text-xs">
                  {currentLang === 'kh' ? 'បានរក្សាទុកមាតិកា!' : 'Content saved successfully!'}
                </span>
              )}
              <button
                type="submit"
                className="ml-auto flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition"
              >
                <Save className="w-4 h-4" />
                <span>{currentLang === 'kh' ? 'រក្សាទុកមាតិកា' : 'Save Website Content'}</span>
              </button>
            </div>
          )}
        </form>
      </div>

      {/* SECTION: Login Activity & Device History */}
      <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-500" />
            <div>
              <h3 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? 'ប្រវត្តិការចូលប្រើប្រាស់ និងឧបករណ៍ (Login Activity & Device History)' : 'Login Activity & Device History'}
              </h3>
              <p className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {currentLang === 'kh' 
                  ? 'ដឹងថាអ្នកណាចូលប្រើប្រាស់ (គ្រូបង្រៀន ឬ អ្នកគ្រប់គ្រង) ថ្ងៃ ម៉ោង និងឧបករណ៍ណា' 
                  : 'Know who logged in (teachers & managers), exact login date, time, and device/browser'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefreshLogs}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold transition flex items-center gap-1"
              title="Refresh Logs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentLang === 'kh' ? 'ផ្ទុកឡើងវិញ' : 'Refresh'}</span>
            </button>
            {!isTeacher && loginLogs.length > 0 && (
              <button
                type="button"
                onClick={handleClearLoginLogs}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-400 text-xs font-bold transition flex items-center gap-1"
                title="Clear Logs"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{currentLang === 'kh' ? 'សម្អាត' : 'Clear'}</span>
              </button>
            )}
          </div>
        </div>

        {loginLogs.length === 0 ? (
          <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-xs">
            {currentLang === 'kh' ? 'មិនទាន់មានកំណត់ត្រាចូលប្រើប្រាស់នៅឡើយទេ' : 'No login session records found yet.'}
          </div>
        ) : (
          <div className="overflow-x-auto max-h-80 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead className={`sticky top-0 ${isDarkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-50 text-slate-700'}`}>
                <tr>
                  <th className="p-3 font-bold">{currentLang === 'kh' ? 'អ្នកប្រើប្រាស់ / ឈ្មោះ' : 'User / Name'}</th>
                  <th className="p-3 font-bold">{currentLang === 'kh' ? 'តួនាទី' : 'Role'}</th>
                  <th className="p-3 font-bold">{currentLang === 'kh' ? 'កាលបរិច្ឆេទ និងម៉ោង' : 'Date & Time'}</th>
                  <th className="p-3 font-bold">{currentLang === 'kh' ? 'ឧបករណ៍ / កម្មវិធីរុករក' : 'Device / Browser'}</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDarkMode ? 'divide-slate-800 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                {loginLogs.map((log: any, idx: number) => (
                  <tr key={log.id || idx} className={`hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition ${idx === 0 ? (isDarkMode ? 'bg-indigo-950/30' : 'bg-indigo-50/50') : ''}`}>
                    <td className="p-3 font-bold flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs ${
                        log.role === 'manager' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-emerald-600 text-white'
                      }`}>
                        {log.name ? log.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <div className="font-bold">{log.name}</div>
                        {idx === 0 && (
                          <span className="inline-block px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold">
                            {currentLang === 'kh' ? 'សកម្មចុងក្រោយ' : 'Latest Session'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        log.role === 'manager'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                      }`}>
                        {log.role === 'manager' 
                          ? (currentLang === 'kh' ? 'អ្នកគ្រប់គ្រង (Manager)' : 'Manager') 
                          : (currentLang === 'kh' ? 'គ្រូបង្រៀន (Teacher)' : 'Teacher')}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] opacity-90">
                      {log.timestamp}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <Monitor className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[200px]" title={log.device}>
                          {log.device || 'Browser on PC'}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
