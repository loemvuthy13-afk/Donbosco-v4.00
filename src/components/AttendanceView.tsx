import React, { useState } from 'react';
import {
  ClipboardCheck,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  Check
} from 'lucide-react';
import { Student, ClassItem, AttendanceRecord, AttendanceStatus, Language } from '../types';
import { translations } from '../translations/translations';

interface AttendanceViewProps {
  students: Student[];
  classes: ClassItem[];
  attendanceRecords: AttendanceRecord[];
  currentLang: Language;
  onSaveAttendance: (records: AttendanceRecord[]) => void;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({
  students,
  classes,
  attendanceRecords,
  currentLang,
  onSaveAttendance
}) => {
  const t = translations[currentLang];

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || 'c1');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [saveSuccess, setSaveSuccess] = useState(false);

  const selectedClass = classes.find(c => c.id === selectedClassId) || classes[0];
  const classStudents = students.filter(s => s.gradeClass === selectedClass?.name);

  // Local draft status state map: { studentId: status }
  const [attendanceDraft, setAttendanceDraft] = useState<Record<string, AttendanceStatus>>(() => {
    const map: Record<string, AttendanceStatus> = {};
    classStudents.forEach(s => {
      const existing = attendanceRecords.find(r => r.studentId === s.id && r.date === selectedDate);
      map[s.id] = existing ? existing.status : 'present';
    });
    return map;
  });

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceDraft(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleMarkAllPresent = () => {
    const map: Record<string, AttendanceStatus> = {};
    classStudents.forEach(s => {
      map[s.id] = 'present';
    });
    setAttendanceDraft(map);
  };

  const handleSave = () => {
    const updatedRecords: AttendanceRecord[] = classStudents.map(s => ({
      id: `att_${s.id}_${selectedDate}`,
      studentId: s.id,
      classId: selectedClassId,
      date: selectedDate,
      status: attendanceDraft[s.id] || 'present'
    }));

    onSaveAttendance(updatedRecords);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Summary counts
  const counts = {
    present: Object.values(attendanceDraft).filter(st => st === 'present').length,
    absent: Object.values(attendanceDraft).filter(st => st === 'absent').length,
    late: Object.values(attendanceDraft).filter(st => st === 'late').length,
    excused: Object.values(attendanceDraft).filter(st => st === 'excused').length,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.attendance.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.attendance.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleMarkAllPresent}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold rounded-xl text-xs transition"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t.attendance.markAllPresent}</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition active:scale-95"
          >
            {saveSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{saveSuccess ? (currentLang === 'kh' ? 'បានរក្សាទុក!' : 'Saved!') : t.attendance.saveAttendance}</span>
          </button>
        </div>
      </div>

      {/* Class & Date Selector Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <label className="block text-slate-400 font-medium mb-1">{t.classes.selectClass}</label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-800 focus:outline-none"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">{t.attendance.selectDate}</label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
              <Calendar className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-slate-800 font-bold focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Summary Badges */}
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-xl font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {t.attendance.present}: {counts.present}
          </span>
          <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-xl font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            {t.attendance.absent}: {counts.absent}
          </span>
          <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-xl font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            {t.attendance.late}: {counts.late}
          </span>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-xl font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            {t.attendance.excused}: {counts.excused}
          </span>
        </div>
      </div>

      {/* Attendance Roll Call Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
          <span className={`font-bold text-slate-800 text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? `បញ្ជីស្រង់វត្តមានសិស្ស - ${selectedClass?.name}` : `Student Roll Call List - ${selectedClass?.name}`}
          </span>
          <span className="text-xs text-slate-500">
            {classStudents.length} {currentLang === 'kh' ? 'នាក់' : 'Students'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/40 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">{t.students.studentId}</th>
                <th className="py-3 px-4">{t.students.fullName}</th>
                <th className="py-3 px-4 text-center">{t.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {classStudents.map((student, idx) => {
                const currentStatus = attendanceDraft[student.id] || 'present';
                return (
                  <tr key={student.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-3 px-4 text-slate-400 font-mono">{idx + 1}</td>
                    <td className="py-3 px-4 font-mono font-bold text-blue-600">
                      {student.studentId}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.photoUrl}
                          alt={student.nameEn}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{student.nameEn}</p>
                          <p className="text-[11px] text-slate-500 font-khmer">{student.nameKh}</p>
                        </div>
                      </div>
                    </td>

                    {/* Status Toggle Buttons */}
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        
                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'present')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                            currentStatus === 'present'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t.attendance.present}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'absent')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                            currentStatus === 'absent'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{t.attendance.absent}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'late')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                            currentStatus === 'late'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{t.attendance.late}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'excused')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                            currentStatus === 'excused'
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{t.attendance.excused}</span>
                        </button>

                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
