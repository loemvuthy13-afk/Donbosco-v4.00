import React, { useState } from 'react';
import { Home, BookOpen, GraduationCap, Megaphone, Menu, Info, Mail, LayoutDashboard, X, ChevronRight, Languages } from 'lucide-react';
import { Language, WebsiteTab } from '../../types';
import { translations } from '../../translations/translations';

interface WebsiteBottomNavProps {
  currentTab: WebsiteTab;
  onSelectTab: (tab: WebsiteTab) => void;
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const WebsiteBottomNav: React.FC<WebsiteBottomNavProps> = ({
  currentTab,
  onSelectTab,
  currentLang,
  onLanguageChange,
}) => {
  const t = translations[currentLang];
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const tabs = [
    { id: 'home' as WebsiteTab, icon: Home, label: t.website.home },
    { id: 'academics' as WebsiteTab, icon: BookOpen, label: t.website.academics },
    { id: 'admissions' as WebsiteTab, icon: GraduationCap, label: t.website.admissions },
    { id: 'news' as WebsiteTab, icon: Megaphone, label: t.website.news },
    { id: 'more' as WebsiteTab | 'more', icon: Menu, label: currentLang === 'kh' ? 'ផ្សេងៗ' : 'Menu' },
  ];

  return (
    <>
      {/* Slide-up Menu Overlay */}
      {showMoreMenu && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowMoreMenu(false)}>
          <div 
            className="absolute bottom-0 left-0 right-0 bg-slate-50 rounded-t-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-full duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
              <h3 className={`font-black text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}
              </h3>
              <button onClick={() => setShowMoreMenu(false)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 space-y-2 pb-8">
              {[
                { id: 'about', label: t.website.about, icon: Info, color: 'text-blue-500 bg-blue-50' },
                { id: 'contact', label: t.website.contact, icon: Mail, color: 'text-indigo-500 bg-indigo-50' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id as WebsiteTab);
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100 active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className={`font-bold text-slate-700 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300" />
                </button>
              ))}

              <button
                onClick={() => {
                  onSelectTab('portal');
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center justify-between p-4 bg-slate-900 text-white rounded-2xl shadow-sm mt-4 active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-slate-800">
                    <LayoutDashboard className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className={`font-bold ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {t.website.schoolPortalBtn}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>

              <button
                onClick={() => {
                  onLanguageChange(currentLang === 'en' ? 'kh' : 'en');
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100 mt-2 active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-slate-100 text-slate-600">
                    <Languages className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-700">
                    {currentLang === 'kh' ? 'ប្តូរទៅភាសាអង់គ្លេស' : 'Switch to Khmer'}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                  {currentLang === 'kh' ? 'EN' : 'ខ្មែរ'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id || (tab.id === 'more' && (currentTab === 'about' || currentTab === 'contact'));
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'more') {
                    setShowMoreMenu(true);
                  } else {
                    onSelectTab(tab.id as WebsiteTab);
                  }
                }}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                  isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-blue-100/50' : ''}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'fill-blue-100' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[9px] font-bold ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
