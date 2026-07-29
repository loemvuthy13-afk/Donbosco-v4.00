import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  UserCheck,
  XCircle,
  Phone,
  Mail,
  Calendar,
  GraduationCap,
  FileText,
  Trash2,
  UserPlus,
  Filter,
  Check,
  AlertCircle,
  Edit3,
  Save,
  X,
  User,
  Info
} from 'lucide-react';
import { AdmissionApplication, Language, Student, ClassItem } from '../types';
import { translations } from '../translations/translations';

interface ApplicationsViewProps {
  applications: AdmissionApplication[];
  classes: ClassItem[];
  currentLang: Language;
  onUpdateApplicationStatus: (id: string, status: AdmissionApplication['status']) => void;
  onUpdateApplication?: (updatedApp: AdmissionApplication) => void;
  onApproveAndEnroll: (application: AdmissionApplication, assignedClass: string) => void;
  onDeleteApplication: (id: string) => void;
}

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({
  applications,
  classes,
  currentLang,
  onUpdateApplicationStatus,
  onUpdateApplication,
  onApproveAndEnroll,
  onDeleteApplication
}) => {
  const t = translations[currentLang];

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AdmissionApplication['status']>('All');
  
  // Modal states for Confirm / Enroll & Edit
  const [enrollingApp, setEnrollingApp] = useState<AdmissionApplication | null>(null);
  const [editingApp, setEditingApp] = useState<AdmissionApplication | null>(null);

  const [selectedClass, setSelectedClass] = useState<string>(classes[0]?.name || 'Grade 10A');
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Filter applications
  const filteredApps = applications.filter(app => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      app.studentNameEn.toLowerCase().includes(q) ||
      (app.studentNameKh && app.studentNameKh.includes(q)) ||
      app.refNumber.toLowerCase().includes(q) ||
      app.parentName.toLowerCase().includes(q) ||
      app.parentPhone.includes(q) ||
      app.gradeApplying.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = applications.filter(a => a.status === 'Pending').length;
  const interviewCount = applications.filter(a => a.status === 'Interview Scheduled').length;
  const approvedCount = applications.filter(a => a.status === 'Approved').length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;

  const handleStartEnrollment = (app: AdmissionApplication) => {
    setEnrollingApp(app);
    // Auto guess matching class name if possible
    const matched = classes.find(c => app.gradeApplying.toLowerCase().includes(c.name.toLowerCase()));
    if (matched) {
      setSelectedClass(matched.name);
    } else {
      setSelectedClass(classes[0]?.name || 'Grade 10A');
    }
  };

  const handleConfirmEnrollment = () => {
    if (!enrollingApp) return;
    onApproveAndEnroll(enrollingApp, selectedClass);
    setNotificationMessage(
      currentLang === 'kh'
        ? `បានបញ្ជាក់ និងបញ្ចូលសិស្ស ${enrollingApp.studentNameKh || enrollingApp.studentNameEn} ទៅក្នុងបញ្ជីផ្លូវការថ្នាក់ ${selectedClass} ដោយជោគជ័យ!`
        : `Confirmed & enrolled ${enrollingApp.studentNameEn} into active student list (${selectedClass})!`
    );
    setEnrollingApp(null);
    setTimeout(() => setNotificationMessage(null), 5000);
  };

  const handleSaveEditedApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApp) return;
    if (onUpdateApplication) {
      onUpdateApplication(editingApp);
    } else {
      onUpdateApplicationStatus(editingApp.id, editingApp.status);
    }
    setNotificationMessage(
      currentLang === 'kh'
        ? `បានកែប្រែព័ត៌មានពាក្យសុំរបស់សិស្ស ${editingApp.studentNameEn} ដោយជោគជ័យ!`
        : `Successfully updated application details for ${editingApp.studentNameEn}!`
    );
    setEditingApp(null);
    setTimeout(() => setNotificationMessage(null), 5000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      
      {/* Top Banner & Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-lg border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'ពាក្យសុំចុះឈ្មោះតាមអនឡាញ' : 'Online Applications'}</span>
              </span>
              {pendingCount > 0 && (
                <span className="px-2.5 py-1 bg-amber-500 text-slate-950 font-black rounded-full text-xs animate-bounce shadow-md">
                  {pendingCount} {currentLang === 'kh' ? 'ពាក្យសុំថ្មី' : 'New Pending'}
                </span>
              )}
            </div>
            <h1 className={`text-2xl sm:text-3xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ការគ្រប់គ្រងពាក្យសុំចុះឈ្មោះចូលរៀន (គ្រូ)' : 'Online Student Applications Manager'}
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              {currentLang === 'kh'
                ? 'គ្រូបង្រៀន ឬអ្នកគ្រប់គ្រងអាចពិនិត្យ កែប្រែទិន្នន័យ (Edit) និងបញ្ជាក់ទទួលស្គាល់ (Confirm/Approve) ពាក្យសុំដែលបានដាក់តាមអនឡាញ'
                : 'Teachers and administrators can inspect, edit applicant information, and confirm/approve online student registrations.'}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-800/80 p-2 rounded-2xl border border-slate-700/80 self-start sm:self-auto text-xs">
            <div className="text-center px-3 py-1">
              <div className="text-lg font-black text-amber-400">{pendingCount}</div>
              <div className="text-[10px] text-slate-400">{currentLang === 'kh' ? 'រង់ចាំពិនិត្យ' : 'Pending'}</div>
            </div>
            <div className="w-px h-8 bg-slate-700"></div>
            <div className="text-center px-3 py-1">
              <div className="text-lg font-black text-blue-400">{interviewCount}</div>
              <div className="text-[10px] text-slate-400">{currentLang === 'kh' ? 'សម្ភាសន៍' : 'Interview'}</div>
            </div>
            <div className="w-px h-8 bg-slate-700"></div>
            <div className="text-center px-3 py-1">
              <div className="text-lg font-black text-emerald-400">{approvedCount}</div>
              <div className="text-[10px] text-slate-400">{currentLang === 'kh' ? 'បានអនុម័ត' : 'Approved'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification Alert */}
      {notificationMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl text-xs font-bold flex items-center justify-between gap-3 shadow-sm animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{notificationMessage}</span>
          </div>
          <button onClick={() => setNotificationMessage(null)} className="text-emerald-700 hover:text-emerald-900 font-black">
            ×
          </button>
        </div>
      )}

      {/* Filter Tabs & Search Controls */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setStatusFilter('All')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                statusFilter === 'All'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{currentLang === 'kh' ? 'ទាំងអស់' : 'All Applications'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${statusFilter === 'All' ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {applications.length}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('Pending')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                statusFilter === 'Pending'
                  ? 'bg-amber-500 text-slate-950 shadow-xs ring-2 ring-amber-300'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'រង់ចាំពិនិត្យ' : 'Pending'}</span>
              {pendingCount > 0 && (
                <span className="px-1.5 py-0.5 bg-amber-200 text-amber-950 rounded-full text-[10px] font-black">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setStatusFilter('Interview Scheduled')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                statusFilter === 'Interview Scheduled'
                  ? 'bg-blue-600 text-white shadow-xs ring-2 ring-blue-300'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'កាលវិភាគសម្ភាសន៍' : 'Interview Scheduled'}</span>
              <span className="px-1.5 py-0.5 bg-blue-100 text-blue-900 rounded-full text-[10px] font-bold">
                {interviewCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('Approved')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                statusFilter === 'Approved'
                  ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-300'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'បានអនុម័ត' : 'Approved / Enrolled'}</span>
              <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 rounded-full text-[10px] font-bold">
                {approvedCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('Rejected')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                statusFilter === 'Rejected'
                  ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-300'
                  : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'បានបដិសេធ' : 'Rejected'}</span>
              <span className="px-1.5 py-0.5 bg-rose-100 text-rose-900 rounded-full text-[10px] font-bold">
                {rejectedCount}
              </span>
            </button>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[240px] max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={currentLang === 'kh' ? 'ស្វែងរកឈ្មោះ លេខកូដ ឬទូរស័ព្ទ...' : 'Search student name, ref #, or phone...'}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

        </div>
      </div>

      {/* Applications List */}
      {filteredApps.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-3">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">
            {currentLang === 'kh' ? 'មិនមានពាក្យសុំចុះឈ្មោះទេ' : 'No student applications found'}
          </h3>
          <p className="text-xs text-slate-500">
            {currentLang === 'kh' ? 'មិនទាន់មានពាក្យសុំដែលត្រូវគ្នានឹងការស្វែងរករបស់អ្នកទេ' : 'There are no submitted online applications matching your filter parameters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => {
            const statusConfig = 
              app.status === 'Pending'
                ? { label: currentLang === 'kh' ? 'រង់ចាំពិនិត្យ' : 'Pending', bg: 'bg-amber-50 text-amber-900 border-amber-200', icon: Clock }
                : app.status === 'Interview Scheduled'
                ? { label: currentLang === 'kh' ? 'សម្ភាសន៍' : 'Interview Scheduled', bg: 'bg-blue-50 text-blue-900 border-blue-200', icon: Calendar }
                : app.status === 'Approved'
                ? { label: currentLang === 'kh' ? 'បានអនុម័ត' : 'Approved / Enrolled', bg: 'bg-emerald-50 text-emerald-900 border-emerald-200', icon: CheckCircle2 }
                : { label: currentLang === 'kh' ? 'បានបដិសេធ' : 'Rejected', bg: 'bg-rose-50 text-rose-900 border-rose-200', icon: XCircle };

            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={app.id}
                className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between relative group"
              >
                <div className="space-y-3">
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-black text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                      {app.refNumber}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${statusConfig.bg}`}>
                      <StatusIcon className="w-3 h-3" />
                      <span>{statusConfig.label}</span>
                    </span>
                  </div>

                  {/* Student Names & Basic Details */}
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-slate-900 text-base">{app.studentNameEn}</h3>
                    <p className="text-xs font-semibold text-slate-500 font-khmer">{app.studentNameKh}</p>
                  </div>

                  {/* Program / Grade Applying */}
                  <div className="p-3 bg-slate-50 rounded-2xl space-y-1.5 border border-slate-100 text-xs">
                    <div className="flex items-center justify-between text-slate-500 text-[11px]">
                      <span>{currentLang === 'kh' ? 'ថ្នាក់/ជំនាញស្នើសុំ' : 'Grade / Course Applied:'}</span>
                      <span className="font-bold text-blue-700">{app.gender} • DOB: {app.dob || 'N/A'}</span>
                    </div>
                    <div className="font-bold text-slate-800 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{app.gradeApplying}</span>
                    </div>
                  </div>

                  {/* Parent Contact Details */}
                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium">{currentLang === 'kh' ? 'អាណាព្យាបាល' : 'Parent / Guardian:'}</span>
                      <span className="font-bold text-slate-800">{app.parentName}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-500">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{app.parentPhone}</span>
                      </span>
                      <a
                        href={`tel:${app.parentPhone}`}
                        className="text-[10px] font-bold text-blue-600 hover:underline bg-blue-50 px-2 py-0.5 rounded-lg"
                      >
                        {currentLang === 'kh' ? 'ហៅទូរស័ព្ទ' : 'Call'}
                      </a>
                    </div>

                    {app.parentEmail && (
                      <div className="flex items-center gap-1 text-slate-500 truncate text-[11px]">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{app.parentEmail}</span>
                      </div>
                    )}

                    {app.notes && (
                      <p className="text-[11px] text-slate-500 italic bg-amber-50/60 p-2 rounded-xl border border-amber-100/60 mt-1">
                        "{app.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer Controls & Actions */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{currentLang === 'kh' ? 'កាលបរិច្ឆេទ:' : 'Submitted:'} {app.submittedDate}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingApp({ ...app })}
                        className="text-blue-600 hover:text-blue-800 font-bold text-xs flex items-center gap-1 px-2 py-0.5 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                        title={currentLang === 'kh' ? 'កែប្រែទិន្នន័យ' : 'Edit Details'}
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{currentLang === 'kh' ? 'កែប្រែ' : 'Edit'}</span>
                      </button>
                      <button
                        onClick={() => onDeleteApplication(app.id)}
                        className="text-rose-500 hover:text-rose-700 p-1"
                        title={currentLang === 'kh' ? 'លុបពាក្យសុំ' : 'Delete Application'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Status Dropdown & Confirm/Enroll Button */}
                  <div className="flex items-center gap-2">
                    <select
                      value={app.status}
                      onChange={(e) => onUpdateApplicationStatus(app.id, e.target.value as AdmissionApplication['status'])}
                      className="flex-1 py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none"
                    >
                      <option value="Pending">🕒 Pending</option>
                      <option value="Interview Scheduled">📅 Interview Scheduled</option>
                      <option value="Approved">✅ Approved</option>
                      <option value="Rejected">❌ Rejected</option>
                    </select>

                    {app.status !== 'Approved' ? (
                      <button
                        onClick={() => handleStartEnrollment(app)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shrink-0 shadow-xs"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{currentLang === 'kh' ? 'បញ្ជាក់ & បញ្ចូល' : 'Confirm'}</span>
                      </button>
                    ) : (
                      <span className="px-2.5 py-1.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-xl flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{currentLang === 'kh' ? 'បានបញ្ចូល' : 'Enrolled'}</span>
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Teacher Edit Application Modal */}
      {editingApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95 duration-150 border border-slate-100 my-8">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                  {editingApp.refNumber}
                </span>
                <h3 className="font-bold text-slate-900 text-lg mt-1">
                  {currentLang === 'kh' ? 'កែប្រែព័ត៌មានពាក្យសុំចុះឈ្មោះ (គ្រូ)' : 'Teacher Edit Application'}
                </h3>
                <p className="text-xs text-slate-500">
                  {currentLang === 'kh' ? 'កែប្រែទិន្នន័យសិស្ស ឬព័ត៌មានទំនាក់ទំនងអាណាព្យាបាល' : 'Modify student name, program, contact, or internal notes.'}
                </p>
              </div>
              <button
                onClick={() => setEditingApp(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg text-lg font-bold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedApp} className="space-y-4 text-xs">
              
              {/* Student Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ឈ្មោះសិស្ស (អង់គ្លេស) *' : 'Student Full Name (English) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingApp.studentNameEn}
                    onChange={(e) => setEditingApp({ ...editingApp, studentNameEn: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ឈ្មោះសិស្ស (ខ្មែរ)' : 'Student Full Name (Khmer)'}
                  </label>
                  <input
                    type="text"
                    value={editingApp.studentNameKh}
                    onChange={(e) => setEditingApp({ ...editingApp, studentNameKh: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-khmer"
                  />
                </div>
              </div>

              {/* Gender & DOB & Grade */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ភេទ' : 'Gender'}
                  </label>
                  <select
                    value={editingApp.gender}
                    onChange={(e) => setEditingApp({ ...editingApp, gender: e.target.value as 'Male' | 'Female' })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ថ្ងៃខែឆ្នាំកំណើត' : 'Date of Birth'}
                  </label>
                  <input
                    type="date"
                    value={editingApp.dob}
                    onChange={(e) => setEditingApp({ ...editingApp, dob: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ស្ថានភាពពាក្យសុំ' : 'Application Status'}
                  </label>
                  <select
                    value={editingApp.status}
                    onChange={(e) => setEditingApp({ ...editingApp, status: e.target.value as AdmissionApplication['status'] })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="Pending">🕒 Pending</option>
                    <option value="Interview Scheduled">📅 Interview Scheduled</option>
                    <option value="Approved">✅ Approved</option>
                    <option value="Rejected">❌ Rejected</option>
                  </select>
                </div>
              </div>

              {/* Grade Applying */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {currentLang === 'kh' ? 'ថ្នាក់/កម្មវិធីសិក្សាស្នើសុំ *' : 'Grade / Program Applying For *'}
                </label>
                <input
                  type="text"
                  required
                  value={editingApp.gradeApplying}
                  onChange={(e) => setEditingApp({ ...editingApp, gradeApplying: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Parent Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'ឈ្មោះអាណាព្យាបាល *' : 'Parent / Guardian Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingApp.parentName}
                    onChange={(e) => setEditingApp({ ...editingApp, parentName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {currentLang === 'kh' ? 'លេខទូរស័ព្ទអាណាព្យាបាល *' : 'Parent Phone Number *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingApp.parentPhone}
                    onChange={(e) => setEditingApp({ ...editingApp, parentPhone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {currentLang === 'kh' ? 'អ៊ីមែលអាណាព្យាបាល' : 'Parent Email'}
                </label>
                <input
                  type="email"
                  value={editingApp.parentEmail || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, parentEmail: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {currentLang === 'kh' ? 'កំណត់ចំណាំរបស់គ្រូ/សាលា' : 'Teacher / Administrative Notes'}
                </label>
                <textarea
                  rows={2}
                  value={editingApp.notes || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, notes: e.target.value })}
                  placeholder={currentLang === 'kh' ? 'បញ្ចូលកំណត់ចំណាំបន្ថែម...' : 'Add teacher notes, interview feedback...'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingApp(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition"
                >
                  {currentLang === 'kh' ? 'បោះបង់' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{currentLang === 'kh' ? 'រក្សាទុកការកែប្រែ' : 'Save Changes'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Enroll Student / Confirm Application Modal */}
      {enrollingApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95 duration-150 border border-slate-100">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {enrollingApp.refNumber}
                </span>
                <h3 className="font-bold text-slate-900 text-lg mt-1">
                  {currentLang === 'kh' ? 'បញ្ជាក់ និងបញ្ចូលសិស្សផ្លូវការ' : 'Confirm & Enroll Student'}
                </h3>
                <p className="text-xs text-slate-500">
                  {currentLang === 'kh' ? 'បង្កើតកាតសិស្ស និងបញ្ចូលទៅក្នុងបញ្ជីសិស្សសកម្ម' : 'Confirms application and creates active student profile.'}
                </p>
              </div>
              <button
                onClick={() => setEnrollingApp(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg text-lg font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-100 text-xs">
              <div className="font-bold text-slate-800 text-sm">
                {enrollingApp.studentNameEn} ({enrollingApp.studentNameKh})
              </div>
              <div className="text-slate-600">
                <strong>{currentLang === 'kh' ? 'ថ្នាក់ស្នើសុំ៖' : 'Applied For:'}</strong> {enrollingApp.gradeApplying}
              </div>
              <div className="text-slate-600">
                <strong>{currentLang === 'kh' ? 'អាណាព្យាបាល៖' : 'Guardian:'}</strong> {enrollingApp.parentName} ({enrollingApp.parentPhone})
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {currentLang === 'kh' ? 'ជ្រើសរើសថ្នាក់រៀនផ្លូវការ *' : 'Assign Official Class / Grade *'}
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.name}>
                    {cls.name} ({cls.studentCount}/{cls.capacity} students)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setEnrollingApp(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200"
              >
                {currentLang === 'kh' ? 'បោះបង់' : 'Cancel'}
              </button>
              <button
                onClick={handleConfirmEnrollment}
                className="px-5 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 shadow-md flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{currentLang === 'kh' ? 'បញ្ជាក់ការបញ្ចូលសិស្ស' : 'Confirm & Create Student'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
