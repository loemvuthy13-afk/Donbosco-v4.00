import React from 'react';
import {
  Users,
  GraduationCap,
  Calendar,
  CheckCircle2,
  DollarSign,
  AlertCircle,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Megaphone,
  Award
} from 'lucide-react';
import { Student, Teacher, ClassItem, FeePayment, Announcement, Language, NavigationTab } from '../types';
import { translations } from '../translations/translations';
import { getKhmerFullDate } from '../utils/khmerDate';

interface DashboardViewProps {
  students: Student[];
  teachers: Teacher[];
  classes: ClassItem[];
  fees: FeePayment[];
  announcements: Announcement[];
  currentLang: Language;
  onNavigate: (tabId: NavigationTab['id']) => void;
  onOpenAddStudent: () => void;
  onOpenAddPayment: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  students,
  teachers,
  classes,
  fees,
  announcements,
  currentLang,
  onNavigate,
  onOpenAddStudent,
  onOpenAddPayment
}) => {
  const t = translations[currentLang];

  // Calculated Metrics
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalClasses = classes.length;
  
  const totalCollectedUsd = fees.reduce((sum, f) => sum + f.paidAmountUsd, 0);
  const totalPendingUsd = fees.reduce((sum, f) => sum + (f.amountUsd - f.paidAmountUsd), 0);

  const urgentAnnouncements = announcements.filter(a => a.isUrgent);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-3">
            {t.academicYear}
          </span>
          <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'សូមស្វាគមន៍មកកាន់ ប្រព័ន្ធគ្រប់គ្រងសាលារៀន' : 'Welcome to School Management Dashboard'}
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed mb-6">
            {currentLang === 'kh'
              ? 'គ្រប់គ្រងព័ត៌មានសិស្ស វត្តមាន ពិន្ទុប្រឡង និងថ្លៃសិក្សាដោយរហ័ស និងមានប្រសិទ្ធភាព។'
              : 'Effortlessly manage student profiles, attendance, examination scores, and financial records in one centralized bilingual platform.'}
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenAddStudent}
              className="flex items-center gap-2 px-4 py-2.5 bg-white text-blue-800 hover:bg-blue-50 font-bold rounded-xl text-xs shadow-md transition-all transform active:scale-95"
            >
              <Plus className="w-4 h-4 text-blue-600" />
              <span>{t.metrics.addStudent}</span>
            </button>

            <button
              onClick={() => onNavigate('attendance')}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl text-xs backdrop-blur-md transition-all active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>{t.metrics.takeAttendance}</span>
            </button>

            <button
              onClick={onOpenAddPayment}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl text-xs backdrop-blur-md transition-all active:scale-95"
            >
              <DollarSign className="w-4 h-4 text-amber-300" />
              <span>{t.metrics.collectPayment}</span>
            </button>
          </div>
        </div>

        {/* Decorative background graphics */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-20 top-10 w-40 h-40 rounded-full bg-indigo-500/20 blur-xl pointer-events-none" />
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Students */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <span className="flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-800">{totalStudents}</p>
          <p className={`text-xs text-slate-500 font-medium mt-0.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.metrics.totalStudents}
          </p>
        </div>

        {/* Total Teachers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="flex items-center text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-800">{totalTeachers}</p>
          <p className={`text-xs text-slate-500 font-medium mt-0.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.metrics.totalTeachers}
          </p>
        </div>

        {/* Active Classes */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              96.5% {currentLang === 'kh' ? 'វត្តមាន' : 'Attendance'}
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-800">{totalClasses}</p>
          <p className={`text-xs text-slate-500 font-medium mt-0.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.metrics.activeClasses}
          </p>
        </div>

        {/* Tuition Fees Collected */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="flex items-center text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              ${totalPendingUsd} {currentLang === 'kh' ? 'ជំពាក់' : 'Pending'}
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-800">${totalCollectedUsd.toLocaleString()}</p>
          <p className={`text-xs text-slate-500 font-medium mt-0.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.metrics.revenueCollected}
          </p>
        </div>

      </div>

      {/* Middle Grid: Charts & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weekly Attendance Trend Visualization */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {t.metrics.attendanceTrend}
              </h3>
              <p className="text-xs text-slate-400">Weekly average rate across all grades</p>
            </div>
            <button
              onClick={() => onNavigate('attendance')}
              className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              <span>{t.metrics.viewAll}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Simple custom visual bar chart */}
          <div className="h-48 pt-6 flex items-end justify-between gap-3 sm:gap-6 border-b border-slate-100 pb-2">
            {[
              { day: 'Mon', rate: 98, label: 'ច័ន្ទ' },
              { day: 'Tue', rate: 95, label: 'អង្គារ' },
              { day: 'Wed', rate: 96, label: 'ពុធ' },
              { day: 'Thu', rate: 94, label: 'ព្រហស្បតិ៍' },
              { day: 'Fri', rate: 97, label: 'សុក្រ' },
              { day: 'Sat', rate: 92, label: 'សៅរ៍' },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-bold text-slate-600 group-hover:text-blue-600 transition opacity-0 group-hover:opacity-100">
                  {bar.rate}%
                </span>
                <div className="w-full bg-slate-100 rounded-t-xl h-36 flex items-end p-1">
                  <div
                    style={{ height: `${bar.rate}%` }}
                    className="w-full bg-gradient-to-t from-blue-600 to-indigo-500 rounded-lg transition-all duration-500 group-hover:brightness-110"
                  />
                </div>
                <span className={`text-xs font-semibold text-slate-500 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? bar.label : bar.day}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-around text-xs text-slate-500 pt-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-600" />
              <span>{currentLang === 'kh' ? 'វត្តមាន (Present)' : 'Present'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span>{currentLang === 'kh' ? 'យឺត / មានច្បាប់' : 'Late / Excused'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span>{currentLang === 'kh' ? 'អវត្តមាន (Absent)' : 'Absent'}</span>
            </div>
          </div>
        </div>

        {/* Grade Distribution & Announcements */}
        <div className="space-y-6">
          
          {/* Urgent Notices Panel */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-rose-500" />
                <h3 className={`font-bold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {t.metrics.urgentAnnouncements}
                </h3>
              </div>
              <button
                onClick={() => onNavigate('announcements')}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                {t.metrics.viewAll}
              </button>
            </div>

            <div className="space-y-2.5">
              {urgentAnnouncements.map((a) => {
                const khmerDate = getKhmerFullDate(a.date, a.dateKh);
                return (
                  <div key={a.id} className="p-3 bg-rose-50/60 rounded-2xl border border-rose-100 text-xs space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className={`font-bold text-rose-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                        {currentLang === 'kh' ? a.titleKh : a.titleEn}
                      </span>
                      <span className={`text-[10px] text-rose-600 font-semibold shrink-0 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                        {currentLang === 'kh' ? khmerDate.lunarLine : a.date}
                      </span>
                    </div>
                    <p className={`text-slate-600 text-[11px] line-clamp-2 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      {currentLang === 'kh' ? a.contentKh : a.contentEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-5 rounded-3xl text-white shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                {currentLang === 'kh' ? 'លទ្ធផលឆមាសទី១' : 'Semester 1 Standing'}
              </span>
              <Award className="w-5 h-5 text-amber-400" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300">Grade A (90-100%)</span>
                <span className="font-bold text-emerald-400">38%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div className="bg-emerald-400 h-1.5 rounded-full w-[38%]" />
              </div>

              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-slate-300">Grade B (80-89%)</span>
                <span className="font-bold text-blue-400">42%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div className="bg-blue-400 h-1.5 rounded-full w-[42%]" />
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
