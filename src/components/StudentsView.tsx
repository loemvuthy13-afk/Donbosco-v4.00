import React, { useState } from 'react';
import {
  Search,
  Plus,
  Filter,
  Eye,
  Edit2,
  Trash2,
  GraduationCap,
  Download,
  LayoutGrid,
  List,
  Camera,
  Upload,
  Image as ImageIcon,
  Check
} from 'lucide-react';
import { Student, Language, ClassItem } from '../types';
import { translations } from '../translations/translations';

interface StudentsViewProps {
  students: Student[];
  classes: ClassItem[];
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectStudent: (student: Student) => void;
  onAddStudent: (student: Omit<Student, 'id' | 'studentId' | 'enrolledDate'>) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({
  students,
  classes,
  currentLang,
  userRole = 'manager',
  searchQuery,
  onSearchChange,
  onSelectStudent,
  onAddStudent,
  onEditStudent,
  onDeleteStudent
}) => {
  const t = translations[currentLang];

  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Photo Update State
  const [photoStudent, setPhotoStudent] = useState<Student | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [photoSavedNotice, setPhotoSavedNotice] = useState(false);

  const handleOpenPhotoModal = (student: Student) => {
    setPhotoStudent(student);
    setNewPhotoUrl(student.photoUrl || '');
    setPhotoSavedNotice(false);
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (photoStudent && newPhotoUrl.trim()) {
      onEditStudent({
        ...photoStudent,
        photoUrl: newPhotoUrl.trim()
      });
      setPhotoSavedNotice(true);
      setTimeout(() => {
        setPhotoSavedNotice(false);
        setPhotoStudent(null);
      }, 1000);
    }
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isFormData = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (isFormData) {
          setFormData(prev => ({ ...prev, photoUrl: result }));
        } else {
          setNewPhotoUrl(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Form State
  const [formData, setFormData] = useState({
    nameEn: '',
    nameKh: '',
    gender: 'Female' as 'Male' | 'Female',
    dob: '2008-01-01',
    gradeClass: classes[0]?.name || 'Grade 10A',
    guardianName: '',
    guardianPhone: '',
    address: 'Phnom Penh',
    email: '',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'Active' as 'Active' | 'On Leave' | 'Graduated'
  });

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.nameKh.includes(searchQuery) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.guardianName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = selectedClassFilter === 'All' || student.gradeClass === selectedClassFilter;
    const matchesStatus = selectedStatusFilter === 'All' || student.status === selectedStatusFilter;

    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setFormData({
      nameEn: '',
      nameKh: '',
      gender: 'Female',
      dob: '2008-01-01',
      gradeClass: classes[0]?.name || 'Grade 10A',
      guardianName: '',
      guardianPhone: '',
      address: 'Phnom Penh',
      email: '',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'Active'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (student: Student, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingStudent(student);
    setFormData({
      nameEn: student.nameEn,
      nameKh: student.nameKh,
      gender: student.gender,
      dob: student.dob,
      gradeClass: student.gradeClass,
      guardianName: student.guardianName,
      guardianPhone: student.guardianPhone,
      address: student.address,
      email: student.email || '',
      photoUrl: student.photoUrl,
      status: student.status
    });
    setShowAddModal(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      onEditStudent({
        ...editingStudent,
        ...formData
      });
    } else {
      onAddStudent(formData);
    }
    setShowAddModal(false);
  };

  const handleExportCSV = () => {
    const headers = ["Student ID", "English Name", "Khmer Name", "Gender", "Class", "Guardian", "Phone", "Status"];
    const rows = filteredStudents.map(s => [
      s.studentId,
      s.nameEn,
      s.nameKh,
      s.gender,
      s.gradeClass,
      s.guardianName,
      s.guardianPhone,
      s.status
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `students_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.students.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.students.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold rounded-xl text-xs transition"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>{t.common.exportData}</span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{t.students.addNewStudent}</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Box */}
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Class Filter */}
          <div className="flex items-center gap-1 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedClassFilter}
              onChange={(e) => setSelectedClassFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none"
            >
              <option value="All">{t.common.all} {t.classes.selectClass}</option>
              {classes.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1 text-xs">
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none"
            >
              <option value="All">{t.common.all} {t.common.status}</option>
              <option value="Active">{t.common.active}</option>
              <option value="On Leave">{t.common.onLeave}</option>
              <option value="Graduated">{t.common.graduated}</option>
            </select>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg text-xs ${viewMode === 'list' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'}`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg text-xs ${viewMode === 'grid' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'}`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Student List View */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">{t.students.studentId}</th>
                  <th className="py-3 px-4">{t.students.fullName}</th>
                  <th className="py-3 px-4">{t.common.gender}</th>
                  <th className="py-3 px-4">{t.students.class}</th>
                  <th className="py-3 px-4">{t.students.guardian}</th>
                  <th className="py-3 px-4">{t.common.status}</th>
                  <th className="py-3 px-4 text-right">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      {t.common.noDataFound}
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr
                      key={student.id}
                      onClick={() => onSelectStudent(student)}
                      className="hover:bg-slate-50/80 cursor-pointer transition"
                    >
                      <td className="py-3 px-4 font-mono text-blue-600 font-bold">
                        {student.studentId}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative group/avatar shrink-0">
                            <img
                              src={student.photoUrl}
                              alt={student.nameEn}
                              className="w-10 h-10 rounded-full object-cover border border-slate-200"
                            />
                            {(userRole === 'manager' || userRole === 'teacher') && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenPhotoModal(student);
                                }}
                                className="absolute inset-0 bg-slate-900/60 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover/avatar:opacity-100 transition duration-200 cursor-pointer"
                                title={currentLang === 'kh' ? 'ប្តូររូបថត' : 'Change Photo'}
                              >
                                <Camera className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-800">{student.nameEn}</p>
                            <p className="text-[11px] text-slate-500 font-khmer">{student.nameKh}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${student.gender === 'Female' ? 'bg-pink-50 text-pink-700' : 'bg-blue-50 text-blue-700'}`}>
                          {student.gender === 'Female' ? (currentLang === 'kh' ? 'ស្រី' : 'Female') : (currentLang === 'kh' ? 'ប្រុស' : 'Male')}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {student.gradeClass}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-800">{student.guardianName}</p>
                        <p className="text-[11px] text-slate-400">{student.guardianPhone}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {student.status === 'Active' ? t.common.active : student.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => onSelectStudent(student)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title={t.common.view}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleOpenEditModal(student, e)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                            title={t.common.edit}
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteStudent(student.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            title={t.common.delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              onClick={() => onSelectStudent(student)}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md cursor-pointer transition space-y-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="relative group/avatar shrink-0">
                  <img
                    src={student.photoUrl}
                    alt={student.nameEn}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-blue-100"
                  />
                  {(userRole === 'manager' || userRole === 'teacher') && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenPhotoModal(student);
                      }}
                      className="absolute inset-0 bg-slate-900/60 rounded-2xl flex flex-col items-center justify-center text-white opacity-0 group-hover/avatar:opacity-100 transition duration-200 cursor-pointer"
                      title={currentLang === 'kh' ? 'ប្តូររូបថត' : 'Change Photo'}
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                    {student.studentId}
                  </span>
                  <h3 className="font-bold text-slate-800 text-sm truncate mt-1">{student.nameEn}</h3>
                  <p className="text-xs text-slate-500 font-khmer truncate">{student.nameKh}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-400 text-[10px]">{t.students.class}</span>
                  <p className="font-semibold text-slate-700">{student.gradeClass}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">{t.students.guardian}</span>
                  <p className="font-semibold text-slate-700 truncate">{student.guardianName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {editingStudent ? t.students.editStudent : t.students.addNewStudent}
            </h3>

            <form onSubmit={handleSubmitForm} className="space-y-3 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.englishName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Sokha Chan"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.khmerName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameKh}
                    onChange={(e) => setFormData({ ...formData, nameKh: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-khmer"
                    placeholder="ចាន់ សុខា"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.gender}</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Female">{currentLang === 'kh' ? 'ស្រី' : 'Female'}</option>
                    <option value="Male">{currentLang === 'kh' ? 'ប្រុស' : 'Male'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.dob}</label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.class}</label>
                  <select
                    value={formData.gradeClass}
                    onChange={(e) => setFormData({ ...formData, gradeClass: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {classes.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.status}</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Active">{t.common.active}</option>
                    <option value="On Leave">{t.common.onLeave}</option>
                    <option value="Graduated">{t.common.graduated}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.guardian} *</label>
                  <input
                    type="text"
                    required
                    value={formData.guardianName}
                    onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Chan Sambath"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.guardianPhone} *</label>
                  <input
                    type="text"
                    required
                    value={formData.guardianPhone}
                    onChange={(e) => setFormData({ ...formData, guardianPhone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="012 889 911"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.common.address}</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  placeholder="Phnom Penh"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-md"
                >
                  {t.common.save}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Photo Update Modal */}
      {photoStudent && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-600" />
                {currentLang === 'kh' ? 'ប្តូររូបថតសិស្ស' : 'Change Student Photo'}
              </h3>
              <button
                onClick={() => setPhotoStudent(null)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePhoto} className="space-y-4 text-xs">
              {/* Image Preview & Upload Button */}
              <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <img
                  src={newPhotoUrl || photoStudent.photoUrl}
                  alt={photoStudent.nameEn}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-500/20 shrink-0"
                />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer transition text-xs shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    {currentLang === 'kh' ? 'ជ្រើសរើសរូបថត (Upload)' : 'Upload New Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoFileUpload(e, false)}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    {currentLang === 'kh' ? 'ទំហំល្អបំផុត: 400x400px (JPG/PNG)' : 'Recommended size: 400x400px (JPG/PNG)'}
                  </p>
                </div>
              </div>

              {photoSavedNotice && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  {currentLang === 'kh' ? 'រក្សាទុករួចរាល់!' : 'Photo saved successfully!'}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPhotoStudent(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={!newPhotoUrl.trim() || newPhotoUrl === photoStudent.photoUrl}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md transition"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
