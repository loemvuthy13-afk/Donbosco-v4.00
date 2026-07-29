import React from 'react';
import { Phone, Mail, MapPin, Facebook, Youtube, Globe, ShieldCheck, Heart, Sparkles, Quote } from 'lucide-react';
import { Language, WebsiteTab } from '../../types';
import { translations } from '../../translations/translations';
import { DonBoscoLogo } from '../DonBoscoLogo';

interface WebsiteFooterProps {
  currentLang: Language;
  onSelectTab: (tab: WebsiteTab) => void;
}

export const WebsiteFooter: React.FC<WebsiteFooterProps> = ({
  currentLang,
  onSelectTab
}) => {
  const t = translations[currentLang];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <DonBoscoLogo size="md" className="w-10 h-10" />
              <div>
                <h3 className={`font-black text-lg text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'សាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'DON BOSCO POIPET'}
                </h3>
              </div>
            </div>

            <p className={`text-xs text-slate-400 leading-relaxed max-w-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.website.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a 
                href="https://web.facebook.com/donboscocenterpoipet" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 font-bold text-xs transition shadow-xs"
                title="Facebook Page"
              >
                <Facebook className="w-4 h-4 shrink-0" />
                <span>Facebook</span>
              </a>
              <a 
                href="https://www.youtube.com/channel/UCu8lJrOjfnKtummPuJoGEcg/featured" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/30 font-bold text-xs transition shadow-xs"
                title="YouTube Channel"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'តំណភ្ជាប់រហ័ស' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onSelectTab('home')} className="hover:text-white transition">
                  {t.website.home}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('about')} className="hover:text-white transition">
                  {t.website.about}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('academics')} className="hover:text-white transition">
                  {t.website.academics}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('admissions')} className="hover:text-white transition">
                  {t.website.admissions}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('news')} className="hover:text-white transition">
                  {t.website.news}
                </button>
              </li>
            </ul>
          </div>

          {/* Portal Access */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ប្រព័ន្ធគ្រប់គ្រង' : 'School System'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onSelectTab('portal')} className="hover:text-blue-400 font-bold transition flex items-center gap-1">
                  <span>Student & Teacher Portal</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('admissions')} className="hover:text-white transition">
                  Online Application Form
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('contact')} className="hover:text-white transition">
                  Campus Visit Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className={`font-bold text-white text-xs uppercase tracking-wider ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'អាសយដ្ឋានសាលា' : 'Contact Information'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Don Bosco Center – Poipet Palilai Village, Poipet Commune, O’chrov District Banteay Meanchey Province – CAMBODIA.</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+855 17447122</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>saythatpp@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <p>© 2026 Don Bosco Poipet School. All Rights Reserved.</p>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-950/80 to-indigo-950/80 border border-blue-500/30 text-blue-300 font-bold text-xs shadow-xs ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{currentLang === 'kh' ? 'បាវចនា៖ «ឧស្សាហ៍ សទ្ធា រីករាយ»' : 'Motto: "Industry, Faith, Joy"'}</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">MoEYS & Salesian Education</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
