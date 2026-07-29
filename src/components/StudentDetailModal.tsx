import React, { useState } from 'react';
import { X, GraduationCap, Calendar, Phone, MapPin, Award, Receipt, Clock } from 'lucide-react';
import { Student, AttendanceRecord, GradeRecord, FeePayment, Language } from '../types';
import { translations } from '../translations/translations';

interface StudentDetailModalProps {
  student: Student;
  attendance: AttendanceRecord[];
  grades: GradeRecord[];
  fees: FeePayment[];
  currentLang: Language;
  onClose: () => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  attendance,
  grades,
  fees,
  currentLang,
  onClose
}) => {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'profile' | 'attendance' | 'grades' | 'fees'>('profile');

  const studentAttendance = attendance.filter(a => a.studentId === student.id);
  const studentGrades = grades.filter(g => g.studentId === student.id);
  const studentFees = fees.filter(f => f.studentId === student.id);

  // Compute average score
  const avgScore = studentGrades.length > 0
    ? Math.round(studentGrades.reduce((sum, g) => sum + g.score, 0) / studentGrades.length)
    : 88;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 border border-slate-100 max-h-[90vh] overflow-y-auto relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Student Banner Card */}
        <div className="flex items-center gap-4 bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-5 rounded-2xl shadow-md">
          <img
            src={student.photoUrl}
            alt={student.nameEn}
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/30"
          />
          <div className="flex-1 min-w-0">
            <span className="px-2.5 py-0.5 bg-white/20 text-blue-200 rounded-full font-mono font-bold text-[10px]">
              {student.studentId}
            </span>
            <h3 className="font-extrabold text-lg text-white truncate mt-1">{student.nameEn}</h3>
            <p className="text-xs text-indigo-200 font-khmer truncate">{student.nameKh}</p>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full font-bold text-xs">
              {student.status}
            </span>
            <p className="text-[11px] text-indigo-200 mt-1">{student.gradeClass}</p>
          </div>
        </div>

        {/* Tabs Header */}
        <div className="flex items-center border-b border-slate-200 text-xs font-bold space-x-1">
          {[
            { id: 'profile', label: t.students.studentDetails },
            { id: 'attendance', label: t.students.attendanceRecord },
            { id: 'grades', label: t.students.academicSummary },
            { id: 'fees', label: t.students.feeHistory },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs space-y-0">
            <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1">
              <span className="text-slate-400 text-[10px]">{t.students.dob}</span>
              <p className="font-bold text-slate-800">{student.dob}</p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1">
              <span className="text-slate-400 text-[10px]">{t.common.gender}</span>
              <p className="font-bold text-slate-800">{student.gender}</p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1">
              <span className="text-slate-400 text-[10px]">{t.students.guardian}</span>
              <p className="font-bold text-slate-800">{student.guardianName}</p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1">
              <span className="text-slate-400 text-[10px]">{t.students.guardianPhone}</span>
              <p className="font-bold text-slate-800">{student.guardianPhone}</p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1 sm:col-span-2">
              <span className="text-slate-400 text-[10px]">{t.common.address}</span>
              <p className="font-bold text-slate-800">{student.address}</p>
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-3 text-xs">
            {studentAttendance.length === 0 ? (
              <p className="text-slate-400 italic py-4 text-center">No recent attendance entries recorded.</p>
            ) : (
              studentAttendance.map((a) => (
                <div key={a.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl">
                  <span className="font-medium text-slate-700">{a.date}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                    a.status === 'present' ? 'bg-emerald-100 text-emerald-800' :
                    a.status === 'absent' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {a.status}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'grades' && (
          <div className="space-y-3 text-xs">
            <div className="p-4 bg-indigo-50 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-indigo-600 font-bold text-[10px] uppercase tracking-wider">{t.students.overallGpa}</span>
                <p className="text-2xl font-extrabold text-indigo-900">{avgScore} / 100</p>
              </div>
              <span className="px-3 py-1 bg-indigo-600 text-white font-black rounded-xl text-sm">
                Grade {avgScore >= 90 ? 'A' : avgScore >= 80 ? 'B' : 'C'}
              </span>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 font-bold text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="p-2.5">{t.grades.subject}</th>
                    <th className="p-2.5 text-center">{t.grades.score}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentGrades.map(g => (
                    <tr key={g.id}>
                      <td className="p-2.5 font-semibold text-slate-800">
                        {currentLang === 'kh' ? g.subjectKh : g.subjectEn}
                      </td>
                      <td className="p-2.5 text-center font-bold text-blue-700">{g.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'fees' && (
          <div className="space-y-3 text-xs">
            {studentFees.length === 0 ? (
              <p className="text-slate-400 italic py-4 text-center">No fee transactions found for this student.</p>
            ) : (
              studentFees.map(f => (
                <div key={f.id} className="p-3.5 bg-slate-50 rounded-2xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800">{f.termDescription}</p>
                    <p className="text-[10px] text-slate-400">{f.receiptNo} • {f.paymentDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-slate-900">${f.paidAmountUsd} / ${f.amountUsd}</p>
                    <span className={`text-[10px] font-bold ${f.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {f.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
