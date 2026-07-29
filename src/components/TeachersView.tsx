import React, { useState } from 'react';
import { Plus, Phone, Mail, BookOpen, Edit2, Trash2, Key, Shield, Eye, EyeOff, Lock, Check, Camera, Upload, Image as ImageIcon, Search, Users, GraduationCap, Wrench } from 'lucide-react';
import { Teacher, Language } from '../types';
import { translations } from '../translations/translations';

// Dynamically import all images from the teacher folder
const teacherImageModules = import.meta.glob('../assets/teacher/*.{jpg,png,jpeg}', { eager: true, import: 'default' });
const allTeacherAvatars = Object.values(teacherImageModules) as string[];

export type TeacherGroup = 'all' | 'primary' | 'secondary' | 'technical' | 'support';

export const getTeacherGroup = (teacher: Teacher): 'primary' | 'secondary' | 'technical' | 'support' => {
  const text = `${teacher.qualification} ${teacher.subject} ${teacher.assignedClasses.join(' ')} ${teacher.nameEn} ${teacher.nameKh}`.toLowerCase();
  
  if (
    text.includes('computer') ||
    text.includes('electrical') ||
    text.includes('cnc') ||
    text.includes('mechanical') ||
    text.includes('tech') ||
    text.includes('it ') ||
    text.includes('បច្ចេកទេស') ||
    text.includes('កុំព្យូទ័រ') ||
    text.includes('អគ្គិសនី') ||
    text.includes('ម៉ាស៊ីន')
  ) {
    return 'technical';
  }

  if (
    text.includes('primary') ||
    text.includes('បឋម') ||
    text.includes('grade 1') ||
    text.includes('grade 2') ||
    text.includes('grade 3') ||
    text.includes('grade 4') ||
    text.includes('grade 5') ||
    text.includes('grade 6')
  ) {
    return 'primary';
  }

  if (
    text.includes('secondary') ||
    text.includes('high school') ||
    text.includes('general education') ||
    text.includes('មធ្យមសិក្សា') ||
    text.includes('វិទ្យាល័យ') ||
    text.includes('grade 7') ||
    text.includes('grade 8') ||
    text.includes('grade 9') ||
    text.includes('grade 10') ||
    text.includes('grade 11') ||
    text.includes('grade 12')
  ) {
    return 'secondary';
  }

  if (
    text.includes('farm') ||
    text.includes('guard') ||
    text.includes('cook') ||
    text.includes('kitchen') ||
    text.includes('fund') ||
    text.includes('security') ||
    text.includes('ចុងភៅ') ||
    text.includes('សន្តិសុខ') ||
    text.includes('កសិដ្ឋាន') ||
    text.includes('កុមារ')
  ) {
    return 'support';
  }

  return 'secondary';
};

interface TeachersViewProps {
  teachers: Teacher[];
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  onAddTeacher: (teacher: Omit<Teacher, 'id' | 'teacherId'>) => void;
  onEditTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
}

export const TeachersView: React.FC<TeachersViewProps> = ({
  teachers,
  currentLang,
  userRole = 'manager',
  onAddTeacher,
  onEditTeacher,
  onDeleteTeacher
}) => {
  const t = translations[currentLang];

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  // Group filter & Search state
  const [selectedGroup, setSelectedGroup] = useState<TeacherGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Credentials Change Modal state
  const [credentialsTeacher, setCredentialsTeacher] = useState<Teacher | null>(null);
  const [credUsername, setCredUsername] = useState('');
  const [credPassword, setCredPassword] = useState('');
  const [showCredPassword, setShowCredPassword] = useState(false);
  const [credSavedNotice, setCredSavedNotice] = useState(false);

  // Quick Photo Change Modal state
  const [photoTeacher, setPhotoTeacher] = useState<Teacher | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [photoSavedNotice, setPhotoSavedNotice] = useState(false);

  // Group count calculations
  const primaryCount = teachers.filter(t => getTeacherGroup(t) === 'primary').length;
  const secondaryCount = teachers.filter(t => getTeacherGroup(t) === 'secondary').length;
  const technicalCount = teachers.filter(t => getTeacherGroup(t) === 'technical').length;
  const supportCount = teachers.filter(t => getTeacherGroup(t) === 'support').length;

  const filteredTeachers = teachers.filter(teacher => {
    const groupMatch = selectedGroup === 'all' || getTeacherGroup(teacher) === selectedGroup;
    const q = searchQuery.toLowerCase().trim();
    const searchMatch = !q ||
      teacher.nameEn.toLowerCase().includes(q) ||
      teacher.nameKh.toLowerCase().includes(q) ||
      teacher.teacherId.toLowerCase().includes(q) ||
      teacher.subject.toLowerCase().includes(q) ||
      teacher.qualification.toLowerCase().includes(q) ||
      teacher.phone.includes(q);
    return groupMatch && searchMatch;
  });

  // Preset Avatar collection for teachers
  const sampleAvatars = allTeacherAvatars;

  const [formData, setFormData] = useState({
    nameEn: '',
    nameKh: '',
    gender: 'Male' as 'Male' | 'Female',
    subject: 'Mathematics',
    phone: '',
    email: '',
    assignedClasses: ['Grade 10A'],
    qualification: 'Bachelor of Education',
    photoUrl: allTeacherAvatars[0] || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    status: 'Active' as 'Active' | 'On Leave',
    username: '',
    password: ''
  });

  const handleOpenAddModal = () => {
    setEditingTeacher(null);
    setFormData({
      nameEn: '',
      nameKh: '',
      gender: 'Male',
      subject: 'Mathematics',
      phone: '',
      email: '',
      assignedClasses: ['Grade 10A'],
      qualification: 'Bachelor of Education',
      photoUrl: allTeacherAvatars[0] || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      status: 'Active',
      username: '',
      password: 'teacher123'
    });
    setShowAddModal(true);
  };

  const handleOpenEditModal = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      nameEn: teacher.nameEn,
      nameKh: teacher.nameKh,
      gender: teacher.gender,
      subject: teacher.subject,
      phone: teacher.phone,
      email: teacher.email,
      assignedClasses: teacher.assignedClasses,
      qualification: teacher.qualification,
      photoUrl: teacher.photoUrl,
      status: teacher.status,
      username: teacher.username || teacher.teacherId.toLowerCase(),
      password: teacher.password || 'teacher123'
    });
    setShowAddModal(true);
  };

  const handleOpenPhotoModal = (teacher: Teacher) => {
    setPhotoTeacher(teacher);
    setNewPhotoUrl(teacher.photoUrl || '');
    setPhotoSavedNotice(false);
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (photoTeacher && newPhotoUrl.trim()) {
      onEditTeacher({
        ...photoTeacher,
        photoUrl: newPhotoUrl.trim()
      });
      setPhotoSavedNotice(true);
      setTimeout(() => {
        setPhotoSavedNotice(false);
        setPhotoTeacher(null);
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

  const handleOpenCredentialsModal = (teacher: Teacher) => {
    setCredentialsTeacher(teacher);
    setCredUsername(teacher.username || teacher.teacherId.toLowerCase());
    setCredPassword(teacher.password || 'teacher123');
    setShowCredPassword(false);
    setCredSavedNotice(false);
  };

  const handleSaveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (credentialsTeacher) {
      onEditTeacher({
        ...credentialsTeacher,
        username: credUsername.trim(),
        password: credPassword.trim()
      });
      setCredSavedNotice(true);
      setTimeout(() => {
        setCredSavedNotice(false);
        setCredentialsTeacher(null);
      }, 1200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTeacher) {
      onEditTeacher({ ...editingTeacher, ...formData });
    } else {
      onAddTeacher(formData);
    }
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.teachers.title}
            </h2>
            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold ${
              userRole === 'manager' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {userRole === 'manager' 
                ? (currentLang === 'kh' ? '🛡️ អ្នកគ្រប់គ្រង (គ្រប់គ្រងគណនីគ្រូ)' : '🛡️ Manager (Can Change Credentials)') 
                : (currentLang === 'kh' ? '👁️ គ្រូបង្រៀន (មើលតែប៉ុណ្ណោះ)' : '👁️ Teacher (Read Only)')}
            </span>
          </div>
          <p className="text-xs text-slate-500">{t.teachers.subtitle}</p>
        </div>

        {userRole === 'manager' ? (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{t.teachers.addNewTeacher}</span>
          </button>
        ) : (
          <div className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium rounded-xl flex items-center gap-1.5">
            <span>🔒</span>
            <span>{currentLang === 'kh' ? 'មានតែអ្នកគ្រប់គ្រង (Manager) ទេ ដែលអាចកែប្រែ ឬផ្លាស់ប្តូរគ្រូបង្រៀន' : 'Only Managers can add, edit, or set teacher credentials.'}</span>
          </div>
        )}
      </div>

      {/* Role Privilege Banner */}
      {userRole === 'teacher' && (
        <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-2xl text-xs text-blue-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">👨‍🏫</span>
            <p>
              <strong>{currentLang === 'kh' ? 'របៀបគ្រូបង្រៀន (Teacher Access):' : 'Logged in as Teacher:'}</strong>{' '}
              {currentLang === 'kh' 
                ? 'លោកអ្នកអាចមើលបញ្ជីគ្រូបង្រៀន។ ប្រសិនបើត្រូវការផ្លាស់ប្តូរឈ្មោះ/ពាក្យសម្ងាត់ សូមទាក់ទងអ្នកគ្រប់គ្រង (Manager)។'
                : 'You can view the staff directory. Changing teacher usernames and passwords requires Manager authorization.'}
            </p>
          </div>
        </div>
      )}

      {/* Group Filter Tabs & Search Bar */}
      <div className="bg-slate-50 p-4 rounded-3xl border border-slate-200/80 space-y-3 shadow-xs">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full scrollbar-none">
            <button
              onClick={() => setSelectedGroup('all')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                selectedGroup === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentLang === 'kh' ? 'បុគ្គលិកទាំងអស់' : 'All Staff'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedGroup === 'all' ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {teachers.length}
              </span>
            </button>

            <button
              onClick={() => setSelectedGroup('primary')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                selectedGroup === 'primary'
                  ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/30'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'គ្រូបឋមសិក្សា' : 'Primary Teachers'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedGroup === 'primary' ? 'bg-emerald-700 text-white' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {primaryCount}
              </span>
            </button>

            <button
              onClick={() => setSelectedGroup('secondary')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                selectedGroup === 'secondary'
                  ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/30'
                  : 'bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'គ្រូមធ្យមសិក្សា' : 'Secondary Teachers'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedGroup === 'secondary' ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-800'
              }`}>
                {secondaryCount}
              </span>
            </button>

            <button
              onClick={() => setSelectedGroup('technical')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                selectedGroup === 'technical'
                  ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-500/30'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'គ្រូបច្ចេកទេស' : 'Technical Teachers'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedGroup === 'technical' ? 'bg-amber-700 text-white' : 'bg-amber-100 text-amber-800'
              }`}>
                {technicalCount}
              </span>
            </button>

            <button
              onClick={() => setSelectedGroup('support')}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                selectedGroup === 'support'
                  ? 'bg-purple-600 text-white shadow-sm ring-2 ring-purple-500/30'
                  : 'bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{currentLang === 'kh' ? 'បុគ្គលិកគាំទ្រ' : 'Support Staff'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedGroup === 'support' ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-800'
              }`}>
                {supportCount}
              </span>
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={currentLang === 'kh' ? 'ស្វែងរកឈ្មោះ មុខវិជ្ជា ឬលេខសម្គាល់...' : 'Search name, subject, or ID...'}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredTeachers.length === 0 && (
        <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-3">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">
            {currentLang === 'kh' ? 'មិនមានគ្រូបង្រៀននៅក្នុងក្រុមនេះទេ' : 'No staff found in this group'}
          </h3>
          <p className="text-xs text-slate-500">
            {currentLang === 'kh' ? 'សូមសាកល្បងផ្លាស់ប្តូរការស្វែងរក ឬជ្រើសរើសក្រុមផ្សេងទៀត' : 'Try clearing your search or selecting a different staff group.'}
          </p>
        </div>
      )}

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher) => {
          const groupKey = getTeacherGroup(teacher);
          const badgeDetails = groupKey === 'primary' 
            ? { label: currentLang === 'kh' ? '🎒 គ្រូបឋមសិក្សា' : '🎒 Primary Teacher', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
            : groupKey === 'secondary'
            ? { label: currentLang === 'kh' ? '📚 គ្រូមធ្យមសិក្សា' : '📚 Secondary Teacher', className: 'bg-blue-50 text-blue-800 border-blue-200' }
            : groupKey === 'technical'
            ? { label: currentLang === 'kh' ? '⚙️ គ្រូបច្ចេកទេស' : '⚙️ Technical Teacher', className: 'bg-amber-50 text-amber-800 border-amber-200' }
            : { label: currentLang === 'kh' ? '🛠️ បុគ្គលិកគាំទ្រ' : '🛠️ Support Staff', className: 'bg-purple-50 text-purple-800 border-purple-200' };

          return (
            <div
              key={teacher.id}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition-all space-y-4 relative group"
            >
              {/* Header / Avatar */}
              <div className="flex items-center gap-3">
                <div className="relative group/avatar shrink-0">
                  <img
                    src={teacher.photoUrl}
                    alt={teacher.nameEn}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-100"
                  />
                  {userRole === 'manager' && (
                    <button
                      onClick={() => handleOpenPhotoModal(teacher)}
                      className="absolute inset-0 bg-slate-900/60 rounded-2xl flex flex-col items-center justify-center text-white opacity-0 group-hover/avatar:opacity-100 transition duration-200 cursor-pointer"
                      title={currentLang === 'kh' ? 'ប្តូររូបថត' : 'Change Photo'}
                    >
                      <Camera className="w-4 h-4" />
                      <span className="text-[8px] font-bold mt-0.5">{currentLang === 'kh' ? 'ប្តូររូប' : 'Photo'}</span>
                    </button>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {teacher.teacherId}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeDetails.className}`}>
                      {badgeDetails.label}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm truncate mt-1">{teacher.nameEn}</h3>
                  <p className="text-xs text-slate-500 font-khmer truncate">{teacher.nameKh}</p>
                </div>
              </div>

            {/* Subject badge & qualification */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{t.teachers.subject}</span>
                <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-full text-xs">
                  {teacher.subject}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{t.teachers.qualification}</span>
                <span className="font-medium text-slate-700">{teacher.qualification}</span>
              </div>
            </div>

            {/* Manager View: Login Credentials Card */}
            {userRole === 'manager' && (
              <div className="bg-indigo-50/60 border border-indigo-100 p-2.5 rounded-2xl space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-900 uppercase tracking-wide flex items-center gap-1">
                    <Key className="w-3 h-3 text-indigo-600" />
                    {currentLang === 'kh' ? 'គណនីចូលប្រព័ន្ធ (Login Credentials):' : 'Teacher Credentials:'}
                  </span>
                  <button
                    onClick={() => handleOpenCredentialsModal(teacher)}
                    className="text-[10px] font-bold text-indigo-700 hover:text-indigo-900 underline"
                  >
                    {currentLang === 'kh' ? 'កែប្រែ' : 'Edit'}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-700 pt-0.5">
                  <div className="truncate">
                    <span className="text-slate-400 font-normal">User: </span>
                    <span className="font-mono font-semibold">{teacher.username || teacher.teacherId.toLowerCase()}</span>
                  </div>
                  <div className="truncate text-right">
                    <span className="text-slate-400 font-normal">Pass: </span>
                    <span className="font-mono font-semibold">••••••••</span>
                  </div>
                </div>
              </div>
            )}

            {/* Contact details */}
            <div className="bg-slate-50 p-3 rounded-2xl space-y-1 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{teacher.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{teacher.email}</span>
              </div>
            </div>

            {/* Assigned classes tags & action buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex flex-wrap gap-1 max-w-[50%]">
                {teacher.assignedClasses.map((cls, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-lg text-[10px] font-semibold">
                    {cls}
                  </span>
                ))}
              </div>

              {userRole === 'manager' ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenCredentialsModal(teacher)}
                    className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-[11px] font-bold transition border border-amber-200/60"
                    title="Change Teacher Password"
                  >
                    <Key className="w-3.5 h-3.5 text-amber-600" />
                    <span>{currentLang === 'kh' ? 'គណនី' : 'Login'}</span>
                  </button>
                  <button
                    onClick={() => handleOpenEditModal(teacher)}
                    className="flex items-center gap-1 px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[11px] font-bold transition"
                    title="Change / Edit Teacher Profile"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>{currentLang === 'kh' ? 'កែប្រែ' : 'Edit'}</span>
                  </button>
                  <button
                    onClick={() => onDeleteTeacher(teacher.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title={t.common.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                  🔒 {currentLang === 'kh' ? 'មើលប៉ុណ្ណោះ' : 'Read-Only'}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>

      {/* Manager Change Password / Username Modal */}
      {credentialsTeacher && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-bold text-slate-900 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'កែប្រែឈ្មោះចូល ឬ ពាក្យសម្ងាត់គ្រូបង្រៀន' : 'Change Teacher Username & Password'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {credentialsTeacher.nameEn} ({credentialsTeacher.teacherId})
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveCredentials} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {currentLang === 'kh' ? 'ឈ្មោះអ្នកប្រើប្រាស់ (Teacher Username)' : 'Teacher Username'} *
                </label>
                <input
                  type="text"
                  required
                  value={credUsername}
                  onChange={(e) => setCredUsername(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-800 font-bold focus:ring-2 focus:ring-amber-500/20"
                  placeholder="e.g. naron.chea or TCH-101"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {currentLang === 'kh' ? 'ពាក្យសម្ងាត់ថ្មី (New Password)' : 'New Password'} *
                </label>
                <div className="relative">
                  <input
                    type={showCredPassword ? "text" : "password"}
                    required
                    value={credPassword}
                    onChange={(e) => setCredPassword(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-800 font-bold pr-10 focus:ring-2 focus:ring-amber-500/20"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCredPassword(!showCredPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showCredPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {credSavedNotice && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{currentLang === 'kh' ? 'បានរក្សាទុកពាក្យសម្ងាត់ថ្មីដោយជោគជ័យ!' : 'Teacher credentials updated successfully!'}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCredentialsTeacher(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-md transition"
                >
                  {currentLang === 'kh' ? 'រក្សាទុកពាក្យសម្ងាត់' : 'Save Credentials'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Change Profile Picture Modal */}
      {photoTeacher && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-bold text-slate-900 text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? 'ប្តូររូបថតគ្រូបង្រៀន' : 'Change Teacher Profile Picture'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {photoTeacher.nameEn} ({photoTeacher.teacherId})
                </p>
              </div>
            </div>

            <form onSubmit={handleSavePhoto} className="space-y-4 text-xs">
              {/* Image Preview & Upload Button */}
              <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <img
                  src={newPhotoUrl || photoTeacher.photoUrl}
                  alt={photoTeacher.nameEn}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-500/20 shrink-0"
                />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer transition text-xs shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{currentLang === 'kh' ? 'ជ្រើសរើសរូបពីម៉ាស៊ីន (Upload File)' : 'Upload from Device'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoFileUpload(e, false)}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[10px] text-slate-400">
                    {currentLang === 'kh' ? 'គាំទ្រ JPG, PNG, WEBP' : 'Supports JPG, PNG, WEBP images'}
                  </p>
                </div>
              </div>

              {/* Or Preset Avatars */}
              <div>
                <label className="block text-slate-700 font-bold mb-1.5">
                  {currentLang === 'kh' ? 'ឬ ជ្រើសរើសរូបថតគំរូ (Select Preset Avatar):' : 'Or Select Preset Avatar:'}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {sampleAvatars.map((avatar, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNewPhotoUrl(avatar)}
                      className={`relative rounded-xl overflow-hidden aspect-square border-2 transition transform active:scale-95 ${
                        newPhotoUrl === avatar ? 'border-blue-600 ring-2 ring-blue-500/30' : 'border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <img src={avatar} alt={`Avatar ${idx}`} className="w-full h-full object-cover" />
                      {newPhotoUrl === avatar && (
                        <div className="absolute inset-0 bg-blue-600/30 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>



              {photoSavedNotice && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{currentLang === 'kh' ? 'បានរក្សាទុករូបថតថ្មីដោយជោគជ័យ!' : 'Teacher photo updated successfully!'}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setPhotoTeacher(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
                >
                  {currentLang === 'kh' ? 'រក្សាទុករូបថត' : 'Save Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Teacher Full Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {editingTeacher ? t.teachers.editTeacher : t.teachers.addNewTeacher}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              {/* Photo Upload & Avatar selection in Add/Edit Teacher Modal */}
              <div className="p-3 bg-blue-50/60 border border-blue-100 rounded-2xl space-y-2">
                <label className="block text-blue-900 font-bold flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-blue-600" />
                  <span>{currentLang === 'kh' ? 'រូបថតផ្ទាល់ខ្លួនគ្រូ (Teacher Photo)' : 'Teacher Profile Picture'}</span>
                </label>
                
                <div className="flex items-center gap-3">
                  <img
                    src={formData.photoUrl || allTeacherAvatars[0] || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'}
                    alt="Preview"
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-400/30 shrink-0"
                  />
                  <div className="space-y-1 flex-1 min-w-0">
                    <label className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg font-bold cursor-pointer hover:bg-blue-700 text-[11px]">
                      <Upload className="w-3 h-3" />
                      <span>{currentLang === 'kh' ? 'អាប់ឡូតរូប (Upload File)' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoFileUpload(e, true)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Quick Avatar options */}
                <div className="pt-1">
                  <span className="text-[10px] text-slate-500 font-semibold mb-1 block">
                    {currentLang === 'kh' ? 'ឬ ជ្រើសរើសរូបថតគំរូ:' : 'Or Quick Avatars:'}
                  </span>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {sampleAvatars.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData({ ...formData, photoUrl: av })}
                        className={`w-8 h-8 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                          formData.photoUrl === av ? 'border-blue-600 ring-2 ring-blue-500/30 scale-105' : 'border-white hover:opacity-80'
                        }`}
                      >
                        <img src={av} alt={`Avatar ${idx}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.students.englishName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Dr. Chea Naron"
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
                    placeholder="បណ្ឌិត ជា ណារ៉ុន"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.teachers.subject}</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Khmer Literature"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.teachers.qualification}</label>
                  <input
                    type="text"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="Master Degree"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.phone}</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="012 990 011"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.common.email}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="teacher@brightedu.edu.kh"
                  />
                </div>
              </div>

              {/* Login Credentials Fields in Add/Edit Teacher Modal */}
              <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-2xl space-y-2">
                <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                  <Key className="w-4 h-4 text-amber-700" />
                  <span>{currentLang === 'kh' ? 'គណនីចូលប្រព័ន្ធរបស់គ្រូ (Login Credentials):' : 'Teacher Login Credentials'}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Username</label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      className="w-full p-2 bg-white border border-amber-200 rounded-xl font-mono text-slate-800"
                      placeholder="e.g. naron.chea"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Password</label>
                    <input
                      type="text"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full p-2 bg-white border border-amber-200 rounded-xl font-mono text-slate-800"
                      placeholder="teacher123"
                    />
                  </div>
                </div>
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

    </div>
  );
};

