import React, { useState } from 'react';
import { CalendarDays, Users, DoorOpen, UserCheck, Clock, BookOpen, UserPlus, RefreshCw, X, ShieldCheck, Lock } from 'lucide-react';
import { ClassItem, ScheduleItem, Teacher, Language } from '../types';
import { translations } from '../translations/translations';

interface ClassesViewProps {
  classes: ClassItem[];
  schedules: ScheduleItem[];
  teachers?: Teacher[];
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  onReplaceHomeroomTeacher?: (classId: string, newTeacherEn: string, newTeacherKh: string) => void;
}

export const ClassesView: React.FC<ClassesViewProps> = ({
  classes,
  schedules,
  teachers = [],
  currentLang,
  userRole = 'manager',
  onReplaceHomeroomTeacher
}) => {
  const t = translations[currentLang];
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || 'c1');
  const [activeCategory, setActiveCategory] = useState<'all' | 'primary' | 'lower' | 'upper' | 'skills'>('all');

  // State for Replace Teacher Modal
  const [replacingClass, setReplacingClass] = useState<ClassItem | null>(null);
  const [selectedNewTeacherId, setSelectedNewTeacherId] = useState<string>('');

  const filteredClasses = classes.filter(cls => {
    if (activeCategory === 'primary') return cls.gradeLevel >= 1 && cls.gradeLevel <= 6;
    if (activeCategory === 'lower') return cls.gradeLevel >= 7 && cls.gradeLevel <= 9;
    if (activeCategory === 'upper') return cls.gradeLevel >= 10 && cls.gradeLevel <= 12;
    if (activeCategory === 'skills') return cls.gradeLevel >= 13 || cls.name.includes('Skill');
    return true;
  });

  const selectedClass = classes.find(c => c.id === selectedClassId) || filteredClasses[0] || classes[0];

  const daysList: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
  ];

  const daysLabelKh: Record<string, string> = {
    Monday: 'ច័ន្ទ',
    Tuesday: 'អង្គារ',
    Wednesday: 'ពុធ',
    Thursday: 'ព្រហស្បតិ៍',
    Friday: 'សុក្រ',
    Saturday: 'សៅរ៍'
  };

  const handleConfirmReplaceTeacher = () => {
    if (!replacingClass || !selectedNewTeacherId || !onReplaceHomeroomTeacher) return;
    const teacherObj = teachers.find(t => t.id === selectedNewTeacherId);
    if (teacherObj) {
      onReplaceHomeroomTeacher(replacingClass.id, teacherObj.nameEn, teacherObj.nameKh);
    }
    setReplacingClass(null);
    setSelectedNewTeacherId('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.classes.title}
            </h2>
            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold ${
              userRole === 'manager' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {userRole === 'manager' 
                ? (currentLang === 'kh' ? '🛡️ អ្នកគ្រប់គ្រង (អាចផ្លាស់ប្តូរគ្រូប្រចាំថ្នាក់)' : '🛡️ Manager (Can Change Homeroom Teachers)') 
                : (currentLang === 'kh' ? '👁️ គ្រូបង្រៀន (មើលតែប៉ុណ្ណោះ)' : '👁️ Teacher (Read Only)')}
            </span>
          </div>
          <p className="text-xs text-slate-500">{t.classes.subtitle}</p>
        </div>

        {userRole === 'teacher' && (
          <div className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium rounded-xl flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>{currentLang === 'kh' ? 'គ្រូបង្រៀនមិនអាចផ្លាស់ប្តូរគ្រូបង្រៀនប្រចាំថ្នាក់បានទេ (សម្រាប់តែ Manager)' : 'Teachers cannot reassign homeroom teachers (Manager privilege)'}</span>
          </div>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeCategory === 'all'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>{currentLang === 'kh' ? 'ថ្នាក់ទាំងអស់' : 'All Classes'}</span>
          <span className="px-1.5 py-0.2 bg-white/20 rounded-full text-[10px]">{classes.length}</span>
        </button>

        <button
          onClick={() => setActiveCategory('primary')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeCategory === 'primary'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
          }`}
        >
          <span>{currentLang === 'kh' ? 'បឋមសិក្សា (ថ្នាក់ទី ១-៦)' : 'Primary (Grades 1-6)'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('lower')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeCategory === 'lower'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
          }`}
        >
          <span>{currentLang === 'kh' ? 'អនុវិទ្យាល័យ (ថ្នាក់ទី ៧-៩)' : 'Lower Sec (Grades 7-9)'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('upper')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeCategory === 'upper'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
          }`}
        >
          <span>{currentLang === 'kh' ? 'វិទ្យាល័យ (ថ្នាក់ទី ១០-១២)' : 'Upper Sec (Grades 10-12)'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('skills')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeCategory === 'skills'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
          }`}
        >
          <span>⚙️ {currentLang === 'kh' ? 'ថ្នាក់ជំនាញបច្ចេកទេស' : 'Technical skill'}</span>
        </button>
      </div>

      {/* Class Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredClasses.map((cls) => {
          const isSelected = cls.id === selectedClassId;
          return (
            <div
              key={cls.id}
              onClick={() => setSelectedClassId(cls.id)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-3 relative group ${
                isSelected
                  ? 'bg-gradient-to-br from-blue-900 to-indigo-900 text-white border-blue-700 shadow-xl scale-[1.02]'
                  : 'bg-white border-slate-100 text-slate-800 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isSelected ? 'bg-blue-500/30 text-blue-200 border border-blue-400/30' : 'bg-blue-50 text-blue-700'
                }`}>
                  {cls.name}
                </span>
                <span className={`text-xs font-medium ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {cls.roomNumber}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-100/20 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <UserCheck className={`w-4 h-4 shrink-0 ${isSelected ? 'text-blue-300' : 'text-slate-400'}`} />
                    <div className="min-w-0">
                      <span className={`text-[10px] block ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {t.classes.homeroomTeacher}
                      </span>
                      <p className="font-bold truncate">
                        {currentLang === 'kh' ? cls.homeroomTeacherKh : cls.homeroomTeacherEn}
                      </p>
                    </div>
                  </div>

                  {/* Manager privilege: Change / Replace Teacher Button */}
                  {userRole === 'manager' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setReplacingClass(cls);
                        setSelectedNewTeacherId('');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition ${
                        isSelected
                          ? 'bg-white/20 hover:bg-white/30 text-white'
                          : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                      }`}
                      title="Replace Homeroom Teacher"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{currentLang === 'kh' ? 'ផ្លាស់ប្តូរ' : 'Change'}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className={`text-xs ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {cls.studentCount} / {cls.capacity} {currentLang === 'kh' ? 'សិស្ស' : 'Students'}
                  </span>
                  <div className={`w-24 bg-slate-200/40 rounded-full h-1.5 overflow-hidden`}>
                    <div
                      className="bg-emerald-400 h-full rounded-full"
                      style={{ width: `${(cls.studentCount / cls.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Replace Homeroom Teacher Modal for Manager */}
      {replacingClass && userRole === 'manager' && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-indigo-700">
                <ShieldCheck className="w-5 h-5" />
                <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'ផ្លាស់ប្តូរ/ជំនួសគ្រូប្រចាំថ្នាក់' : 'Replace Homeroom Teacher'}
                </h3>
              </div>
              <button
                onClick={() => setReplacingClass(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-[10px] text-slate-400 font-semibold uppercase">Target Class</span>
                <p className="font-bold text-slate-800 text-sm">{replacingClass.name} ({replacingClass.roomNumber})</p>
                <p className="text-slate-500">
                  Current Teacher: <strong className="text-slate-700">{replacingClass.homeroomTeacherEn}</strong> ({replacingClass.homeroomTeacherKh})
                </p>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {currentLang === 'kh' ? 'ជ្រើសរើសគ្រូបង្រៀនថ្មីជំនួស:' : 'Select Replacement Teacher:'}
                </label>
                <select
                  value={selectedNewTeacherId}
                  onChange={(e) => setSelectedNewTeacherId(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="">-- Choose New Teacher --</option>
                  {teachers.map((tch) => (
                    <option key={tch.id} value={tch.id}>
                      {tch.nameEn} ({tch.nameKh}) — {tch.subject} [{tch.teacherId}]
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setReplacingClass(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  disabled={!selectedNewTeacherId}
                  onClick={handleConfirmReplaceTeacher}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md transition"
                >
                  {currentLang === 'kh' ? 'រក្សាទុកការផ្លាស់ប្តូរ' : 'Confirm Replacement'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Class Schedule / Timetable Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-blue-600" />
            <h3 className={`font-bold text-slate-800 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.classes.weeklySchedule} — <span className="text-blue-600">{selectedClass?.name}</span>
            </h3>
          </div>

          {/* Class Select Dropdown */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">{t.classes.selectClass}:</span>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-800 focus:outline-none"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Timetable Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {daysList.map((day) => {
            const daySchedules = schedules.filter(s => s.classId === selectedClassId && s.day === day);
            return (
              <div key={day} className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                  <span className={`font-bold text-slate-800 text-xs ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? daysLabelKh[day] : day}
                  </span>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full">
                    {daySchedules.length} {currentLang === 'kh' ? 'ម៉ោង' : 'Periods'}
                  </span>
                </div>

                {daySchedules.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-2">
                    {currentLang === 'kh' ? 'គ្មានម៉ោងរៀន' : 'No classes scheduled'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {daySchedules.map((sch) => (
                      <div key={sch.id} className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-blue-900 text-xs">
                            {currentLang === 'kh' ? sch.subjectKh : sch.subjectEn}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" /> {sch.timeSlot}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                          <span>{currentLang === 'kh' ? sch.teacherKh : sch.teacherEn}</span>
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] font-semibold">{sch.room}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
