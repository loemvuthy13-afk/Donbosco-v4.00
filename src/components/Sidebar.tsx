import React from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  CalendarDays,
  ClipboardCheck,
  FileSpreadsheet,
  Receipt,
  Megaphone,
  Mail,
  Settings,
  ChevronRight
} from 'lucide-react';
import { Language, NavigationTab } from '../types';
import { translations } from '../translations/translations';
import { DonBoscoLogo } from './DonBoscoLogo';

interface SidebarProps {
  currentTab: NavigationTab['id'];
  onSelectTab: (tabId: NavigationTab['id']) => void;
  currentLang: Language;
  studentCount: number;
  teacherCount: number;
  urgentAnnouncementsCount: number;
  pendingApplicationsCount?: number;
  userRole?: 'guest' | 'teacher' | 'manager';
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  currentLang,
  studentCount,
  teacherCount,
  urgentAnnouncementsCount,
  pendingApplicationsCount = 0,
  userRole = 'manager'
}) => {
  const t = translations[currentLang];

  const menuItems: { id: NavigationTab['id']; icon: React.ReactNode; label: string; badge?: string | number }[] = [
    {
      id: 'dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />,
      label: t.nav.dashboard
    },
    {
      id: 'students',
      icon: <Users className="w-4 h-4" />,
      label: t.nav.students,
      badge: studentCount
    },
    {
      id: 'applications',
      icon: <FileText className="w-4 h-4 text-amber-500" />,
      label: t.nav.applications,
      badge: pendingApplicationsCount > 0 ? `${pendingApplicationsCount} New` : undefined
    },
    {
      id: 'teachers',
      icon: <GraduationCap className="w-4 h-4" />,
      label: t.nav.teachers,
      badge: teacherCount
    },
    {
      id: 'classes',
      icon: <CalendarDays className="w-4 h-4" />,
      label: t.nav.classes
    },
    {
      id: 'attendance',
      icon: <ClipboardCheck className="w-4 h-4" />,
      label: t.nav.attendance
    },
    {
      id: 'grades',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      label: t.nav.grades
    },
    {
      id: 'finance',
      icon: <Receipt className="w-4 h-4" />,
      label: t.nav.finance
    },
    {
      id: 'announcements',
      icon: <Megaphone className="w-4 h-4" />,
      label: t.nav.announcements,
      badge: urgentAnnouncementsCount > 0 ? `${urgentAnnouncementsCount}` : undefined
    },
    {
      id: 'messages',
      icon: <Mail className="w-4 h-4" />,
      label: currentLang === 'kh' ? 'សារទំនាក់ទំនង' : 'Messages'
    },
    {
      id: 'settings',
      icon: <Settings className="w-4 h-4" />,
      label: t.nav.settings
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 h-full overflow-y-auto border-r border-slate-800 transition-all">
      
      {/* Brand Header */}
      <div className="p-5 flex items-center gap-3 border-b border-slate-800/80">
        <DonBoscoLogo size="md" className="w-10 h-10" />
        <div>
          <h1 className={`font-bold text-base text-white tracking-tight ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.appName}
          </h1>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          {currentLang === 'kh' ? 'មេនុយចម្បង' : 'Main Navigation'}
        </div>

        {menuItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                  {item.icon}
                </span>
                <span className={`${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {item.label}
                </span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* School Footer Card */}
      <div className="p-3 m-3 bg-slate-800/50 rounded-2xl border border-slate-700/50 text-xs space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-slate-200">
              {currentLang === 'kh' ? 'ប្រព័ន្ធដំណើការ' : 'Portal Active'}
            </span>
          </div>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
            userRole === 'manager'
              ? 'bg-indigo-600 text-white'
              : 'bg-blue-600 text-white'
          }`}>
            {userRole === 'manager' ? (currentLang === 'kh' ? 'អ្នកគ្រប់គ្រង' : 'Manager') : (currentLang === 'kh' ? 'គ្រូបង្រៀន' : 'Teacher')}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          {currentLang === 'kh'
            ? 'ប្រព័ន្ធគ្រប់គ្រងសាលារៀនកម្ពុជា ២០២៦'
            : 'Cambodia School Management v2.4'}
        </p>
      </div>

    </aside>
  );
};
