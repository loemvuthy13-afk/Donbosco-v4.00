import React, { useState } from 'react';
import { Phone, Mail, MapPin, LayoutDashboard, ChevronRight } from 'lucide-react';
import { Language, WebsiteTab } from '../../types';
import { translations } from '../../translations/translations';
import { DonBoscoLogo } from '../DonBoscoLogo';

interface WebsiteHeaderProps {
  currentTab: WebsiteTab;
  onSelectTab: (tab: WebsiteTab) => void;
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const WebsiteHeader: React.FC<WebsiteHeaderProps> = ({
  currentTab,
  onSelectTab,
  currentLang,
  onLanguageChange
}) => {
  const t = translations[currentLang];

  const navItems: { id: WebsiteTab; label: string }[] = [
    { id: 'home', label: t.website.home },
    { id: 'about', label: t.website.about },
    { id: 'academics', label: t.website.academics },
    { id: 'admissions', label: t.website.admissions },
    { id: 'news', label: t.website.news },
    { id: 'contact', label: t.website.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      
      {/* Top Utility Bar */}
      <div className="hidden sm:block bg-slate-900 text-slate-300 py-1.5 px-4 text-[11px]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="hidden sm:flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>+855 17447122</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>saythatpp@gmail.com</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Don Bosco Center – Poipet Palilai Village, Banteay Meanchey</span>
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 w-full sm:w-auto ml-auto">
            <span className="hidden lg:inline text-[10px] bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded-full border border-blue-700/50">
              {t.academicYear}
            </span>
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg text-[10px]">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-0.5 rounded-md font-bold transition ${
                  currentLang === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('kh')}
                className={`px-2 py-0.5 rounded-md font-bold transition font-khmer ${
                  currentLang === 'kh'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ខ្មែរ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <button
          onClick={() => {
            onSelectTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 sm:gap-3 text-left group shrink-0"
        >
          <DonBoscoLogo size="md" className="w-10 h-10 sm:w-12 sm:h-12" />
          <div>
            <h1 className={`font-black text-sm sm:text-lg lg:text-xl text-blue-950 leading-none ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'DON BOSCO POIPET'}
            </h1>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-bold text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`px-3.5 py-2 rounded-xl transition ${
                currentTab === item.id
                  ? 'bg-blue-50 text-blue-700 font-extrabold'
                  : 'hover:bg-slate-50 hover:text-slate-900'
              } ${currentLang === 'kh' ? 'font-khmer text-xs' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => onSelectTab('portal')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs transition shadow-sm ${
              currentTab === 'portal'
                ? 'bg-indigo-700 text-white ring-2 ring-indigo-400'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
            <span className={`hidden sm:inline ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.website.schoolPortalBtn}
            </span>
            <span className={`sm:hidden ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              Portal
            </span>
          </button>
          <button
            onClick={() => onSelectTab('admissions')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition transform active:scale-95"
          >
            <span className={currentLang === 'kh' ? 'font-khmer' : ''}>
              {t.website.applyNow}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
