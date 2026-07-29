import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  Award,
  Plus,
  FileText,
  Search,
  CheckCircle,
  XCircle,
  Printer,
  Calendar,
  Save,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  BookOpen,
  UserCheck,
  ChevronRight,
  Clock,
  Trash2,
  Filter
} from 'lucide-react';
import { Student, ClassItem, GradeRecord, Language, SubjectItem } from '../types';
import { translations } from '../translations/translations';

interface GradesViewProps {
  students: Student[];
  classes: ClassItem[];
  grades: GradeRecord[];
  subjects: SubjectItem[];
  setSubjects: React.Dispatch<React.SetStateAction<SubjectItem[]>>;
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  onAddGrade: (grade: Omit<GradeRecord, 'id'>) => void;
  onSaveBatchGrades?: (grades: Omit<GradeRecord, 'id'>[]) => void;
}

const MONTHS_LIST = [
  { key: 'October', en: 'October (Month 1)', kh: 'ខែតុលា (ខែទី១)' },
  { key: 'November', en: 'November (Month 2)', kh: 'ខែវិច្ឆិកា (ខែទី២)' },
  { key: 'December', en: 'December (Month 3)', kh: 'ខែធ្នូ (ខែទី៣)' },
  { key: 'January', en: 'January (Month 4)', kh: 'ខែមករា (ខែទី៤)' },
  { key: 'February', en: 'February (Month 5)', kh: 'ខែកុម្ភៈ (ខែទី៥)' },
  { key: 'March', en: 'March (Month 6)', kh: 'ខែមីនា (ខែទី៦)' },
  { key: 'April', en: 'April (Month 7)', kh: 'ខែមេសា (ខែទី៧)' },
  { key: 'May', en: 'May (Month 8)', kh: 'ខែឧសភា (ខែទី៨)' },
  { key: 'June', en: 'June (Month 9)', kh: 'ខែមិថុនា (ខែទី៩)' }
];

const QUARTERS_LIST = [
  { key: 'Quarter 1', en: 'Quarter 1 (Q1)', kh: 'ត្រីមាសទី១ (Q1)' },
  { key: 'Quarter 2', en: 'Quarter 2 (Q2)', kh: 'ត្រីមាសទី២ (Q2)' },
  { key: 'Quarter 3', en: 'Quarter 3 (Q3)', kh: 'ត្រីមាសទី៣ (Q3)' },
  { key: 'Quarter 4', en: 'Quarter 4 (Q4)', kh: 'ត្រីមាសទី៤ (Q4)' }
];

const SEMESTERS_LIST = [
  { key: 'Semester 1', en: 'Semester 1', kh: 'ឆមាសទី១' },
  { key: 'Semester 2', en: 'Semester 2', kh: 'ឆមាសទី២' }
];

export const GradesView: React.FC<GradesViewProps> = ({
  students,
  classes,
  grades,
  subjects,
  setSubjects,
  currentLang,
  userRole = 'manager',
  onAddGrade,
  onSaveBatchGrades
}) => {
  const t = translations[currentLang];

  // Primary active sub-view: 'batch' (Batch Score Entry) or 'overview' (Records & Report Cards)
  const [activeTab, setActiveTab] = useState<'batch' | 'overview'>('batch');

  // Selected class for entry / viewing
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || 'c1');
  const selectedClass = classes.find(c => c.id === selectedClassId) || classes[0];
  const classStudents = students.filter(s => s.gradeClass === selectedClass?.name);

  const getCategoryForClass = (className: string) => {
    if (!className) return 'General';
    if (className.includes('Computer')) return 'Computer & IT';
    if (className.includes('Electrical')) return 'Electrical';
    if (className.includes('CNC') || className.includes('Mechanical')) return 'CNC & Mechanical';
    return 'General';
  };

  const currentCategory = getCategoryForClass(selectedClass?.name || '');
  const isTechnical = currentCategory === 'Computer & IT' || currentCategory === 'Electrical' || currentCategory === 'CNC & Mechanical';

  const availableSubjects = subjects.filter(s => {
    if (!s.category || s.category === 'All') return true;
    if (isTechnical && s.category === 'Technical') {
      if (s.en === 'Moral-Civics' && selectedClass?.name?.includes('Year 3')) return false;
      return true;
    }
    return s.category === currentCategory;
  });

  // Selected subject for batch entry
  const [selectedSubject, setSelectedSubject] = useState(availableSubjects[0] || { id: '', en: '', kh: '' });
  
  useEffect(() => {
    if (!availableSubjects.find(s => s.id === selectedSubject.id)) {
      setSelectedSubject(availableSubjects[0] || { id: '', en: '', kh: '' });
    }
  }, [selectedClassId, subjects]);

  // Selected evaluation type for batch entry: 'monthly' | 'quarterly' | 'semester'
  const [evalType, setEvalType] = useState<'monthly' | 'quarterly' | 'semester'>('monthly');

  // Selected sub-period
  const [selectedMonth, setSelectedMonth] = useState<string>('October');
  const [selectedQuarter, setSelectedQuarter] = useState<string>('Quarter 1');
  const [selectedSemester, setSelectedSemester] = useState<string>('Semester 1');

  // Term string representation
  const getTermString = () => {
    if (evalType === 'monthly') return `Month: ${selectedMonth}`;
    if (evalType === 'quarterly') return selectedQuarter;
    return selectedSemester;
  };

  // Local state for batch score inputs: { [studentId]: { score: number | '', notes: string } }
  const [batchScores, setBatchScores] = useState<Record<string, { score: number | ''; notes?: string }>>({});
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  // Search filter query for student name or student number
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Quick single-student score entry bar state
  const [quickStudentId, setQuickStudentId] = useState<string>('');
  const [quickScoreInput, setQuickScoreInput] = useState<string>('');
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);

  // Load existing scores into batch state whenever class, subject, evalType, or month/quarter changes
  useEffect(() => {
    const term = getTermString();
    const newBatch: Record<string, { score: number | ''; notes?: string }> = {};

    classStudents.forEach(stu => {
      // Find matching existing grade record
      const match = grades.find(g =>
        g.studentId === stu.id &&
        g.subjectEn === selectedSubject.en &&
        (g.term === term || g.monthName === selectedMonth || g.quarterName === selectedQuarter)
      );

      if (match) {
        newBatch[stu.id] = { score: match.score };
      } else {
        newBatch[stu.id] = { score: '' };
      }
    });

    setBatchScores(newBatch);
  }, [selectedClassId, selectedSubject.en, evalType, selectedMonth, selectedQuarter, selectedSemester, grades]);

  // Handler for batch score change
  const handleScoreChange = (studentId: string, value: string) => {
    const num = value === '' ? '' : Math.min(100, Math.max(0, Number(value)));
    setBatchScores(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        score: num
      }
    }));
  };

  // Filtered class students based on search query (by student name or student ID number)
  const filteredClassStudents = classStudents.filter(s => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      s.studentId.toLowerCase().includes(q) ||
      s.nameEn.toLowerCase().includes(q) ||
      s.nameKh.toLowerCase().includes(q)
    );
  });

  // Handler for quick entry by student name/number and score
  const handleQuickScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickStudentId) {
      alert(currentLang === 'kh' ? 'សូមជ្រើសរើសសិស្ស!' : 'Please select a student!');
      return;
    }
    if (quickScoreInput === '' || isNaN(Number(quickScoreInput))) {
      alert(currentLang === 'kh' ? 'សូមបញ្ចូលពិន្ទុត្រឹមត្រូវ (0-100)!' : 'Please enter a valid score (0-100)!');
      return;
    }

    const val = Math.min(100, Math.max(0, Number(quickScoreInput)));
    handleScoreChange(quickStudentId, String(val));

    const matchedStudent = classStudents.find(s => s.id === quickStudentId);
    const stuName = matchedStudent ? `${matchedStudent.nameEn} (${matchedStudent.studentId})` : 'Student';

    setQuickFeedback(
      currentLang === 'kh'
        ? `បានបញ្ចូលពិន្ទុ ${val} ជូនសិស្ស ${stuName} ដោយជោគជ័យ!`
        : `Set score ${val} for ${stuName} successfully!`
    );

    setQuickScoreInput('');
    setTimeout(() => setQuickFeedback(null), 4000);
  };

  // Save single student score row
  const handleSaveSingleRow = (studentId: string) => {
    const item = batchScores[studentId];
    if (!item || item.score === '' || typeof item.score !== 'number') {
      alert(currentLang === 'kh' ? 'សូមបញ្ចូលពិន្ទុត្រឹមត្រូវ!' : 'Please enter a valid score!');
      return;
    }

    const term = getTermString();
    const today = new Date().toISOString().slice(0, 10);
    const matchedStudent = classStudents.find(s => s.id === studentId);

    const record: Omit<GradeRecord, 'id'> = {
      studentId,
      classId: selectedClassId,
      subjectEn: selectedSubject.en,
      subjectKh: selectedSubject.kh,
      term,
      evaluationType: evalType,
      monthName: evalType === 'monthly' ? selectedMonth : undefined,
      quarterName: evalType === 'quarterly' ? selectedQuarter : undefined,
      score: item.score,
      maxScore: 100,
      date: today
    };

    if (onSaveBatchGrades) {
      onSaveBatchGrades([record]);
    } else {
      onAddGrade(record);
    }

    const name = matchedStudent ? matchedStudent.nameEn : 'Student';
    setSaveSuccessMessage(
      currentLang === 'kh'
        ? `បានរក្សាទុកពិន្ទុ (${item.score}) ជូនសិស្ស ${name} រួចរាល់!`
        : `Saved score (${item.score}) for ${name} successfully!`
    );
    setTimeout(() => setSaveSuccessMessage(null), 4000);
  };

  // Save all class scores in batch
  const handleSaveAllScores = () => {
    const term = getTermString();
    const today = new Date().toISOString().slice(0, 10);

    const recordsToSave: Omit<GradeRecord, 'id'>[] = [];

    Object.entries(batchScores).forEach(([studentId, val]) => {
      const item = val as { score: number | ''; notes?: string };
      if (item.score !== '' && typeof item.score === 'number') {
        recordsToSave.push({
          studentId,
          classId: selectedClassId,
          subjectEn: selectedSubject.en,
          subjectKh: selectedSubject.kh,
          term,
          evaluationType: evalType,
          monthName: evalType === 'monthly' ? selectedMonth : undefined,
          quarterName: evalType === 'quarterly' ? selectedQuarter : undefined,
          score: item.score,
          maxScore: 100,
          date: today
        });
      }
    });

    if (recordsToSave.length === 0) {
      alert(currentLang === 'kh' ? 'សូមបញ្ចូលពិន្ទុយ៉ាងហោចណាស់សិស្សម្នាក់!' : 'Please enter scores for at least one student!');
      return;
    }

    if (onSaveBatchGrades) {
      onSaveBatchGrades(recordsToSave);
    } else {
      recordsToSave.forEach(r => onAddGrade(r));
    }

    const periodLabel = evalType === 'monthly'
      ? (currentLang === 'kh' ? `ខែ ${selectedMonth}` : `Month ${selectedMonth}`)
      : evalType === 'quarterly'
      ? (currentLang === 'kh' ? `ត្រីមាស ${selectedQuarter}` : selectedQuarter)
      : selectedSemester;

    setSaveSuccessMessage(
      currentLang === 'kh'
        ? `បានរក្សាទុកពិន្ទុមុខវិជ្ជា ${selectedSubject.kh} (${periodLabel}) សម្រាប់សិស្ស ${recordsToSave.length} នាក់ ដោយជោគជ័យ!`
        : `Successfully saved ${selectedSubject.en} scores (${periodLabel}) for ${recordsToSave.length} students!`
    );

    setTimeout(() => setSaveSuccessMessage(null), 5000);
  };

  // Quick preset helper: Fill empty fields with a default passing score (e.g., 75)
  const handleQuickFill = (defaultScore: number) => {
    const updated = { ...batchScores };
    classStudents.forEach(s => {
      if (!updated[s.id] || updated[s.id].score === '') {
        updated[s.id] = { score: defaultScore };
      }
    });
    setBatchScores(updated);
  };

  // Helper function to convert 0-100 score to Letter Grade
  const getGradeLetter = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<Student | null>(null);

  // Subject Manager Modal State
  const [showSubjectManager, setShowSubjectManager] = useState(false);
  const [subjectForm, setSubjectForm] = useState<SubjectItem>({ id: '', en: '', kh: '', category: 'General' });
  const [editingSubject, setEditingSubject] = useState(false);

  // Single Add Modal form state
  const [singleForm, setSingleForm] = useState({
    studentId: classStudents[0]?.id || '',
    subjectEn: subjects[0]?.en || '',
    subjectKh: subjects[0]?.kh || '',
    evalType: 'monthly' as 'monthly' | 'quarterly' | 'semester',
    monthName: 'October',
    quarterName: 'Quarter 1',
    semesterName: 'Semester 1',
    score: 85,
    maxScore: 100,
    date: new Date().toISOString().slice(0, 10)
  });

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectForm.en.trim()) return;

    if (editingSubject && subjectForm.id) {
      setSubjects(prev => prev.map(s => s.id === subjectForm.id ? subjectForm : s));
    } else {
      setSubjects(prev => [...prev, { ...subjectForm, id: `sub_${Date.now()}` }]);
    }
    setSubjectForm({ id: '', en: '', kh: '', category: 'General' });
    setEditingSubject(false);
  };

  const handleEditSubject = (subject: SubjectItem) => {
    setSubjectForm(subject);
    setEditingSubject(true);
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    if (selectedSubject.id === id) {
      setSelectedSubject(subjects.find(s => s.id !== id) || { id: '', en: '', kh: '' });
    }
  };

  const singleStudent = students.find(s => s.id === singleForm.studentId);
  const singleStudentClassCategory = getCategoryForClass(singleStudent?.gradeClass || '');
  const singleIsTechnical = singleStudentClassCategory === 'Computer & IT' || singleStudentClassCategory === 'Electrical' || singleStudentClassCategory === 'CNC & Mechanical';

  const singleAvailableSubjects = subjects.filter(s => {
    if (!s.category || s.category === 'All') return true;
    if (singleIsTechnical && s.category === 'Technical') {
      if (s.en === 'Moral-Civics' && singleStudent?.gradeClass?.includes('Year 3')) return false;
      return true;
    }
    return s.category === singleStudentClassCategory;
  });

  useEffect(() => {
    if (showAddModal) {
      if (!singleAvailableSubjects.find(s => s.en === singleForm.subjectEn)) {
        setSingleForm(prev => ({
          ...prev,
          subjectEn: singleAvailableSubjects[0]?.en || '',
          subjectKh: singleAvailableSubjects[0]?.kh || ''
        }));
      }
    }
  }, [singleForm.studentId, showAddModal, subjects]);

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const termStr = singleForm.evalType === 'monthly'
      ? `Month: ${singleForm.monthName}`
      : singleForm.evalType === 'quarterly'
      ? singleForm.quarterName
      : singleForm.semesterName;

    onAddGrade({
      studentId: singleForm.studentId,
      classId: selectedClassId,
      subjectEn: singleForm.subjectEn,
      subjectKh: singleForm.subjectKh,
      term: termStr,
      evaluationType: singleForm.evalType,
      monthName: singleForm.evalType === 'monthly' ? singleForm.monthName : undefined,
      quarterName: singleForm.evalType === 'quarterly' ? singleForm.quarterName : undefined,
      score: singleForm.score,
      maxScore: singleForm.maxScore,
      date: singleForm.date
    });

    setShowAddModal(false);
  };

  const reportStudentClassCategory = getCategoryForClass(selectedStudentForReport?.gradeClass || '');
  const reportIsTechnical = reportStudentClassCategory === 'Computer & IT' || reportStudentClassCategory === 'Electrical' || reportStudentClassCategory === 'CNC & Mechanical';
  const reportAvailableSubjects = subjects.filter(s => {
    if (!s.category || s.category === 'All') return true;
    if (reportIsTechnical && s.category === 'Technical') {
      if (s.en === 'Moral-Civics' && selectedStudentForReport?.gradeClass?.includes('Year 3')) return false;
      return true;
    }
    return s.category === reportStudentClassCategory;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-12">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-lg border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'ប្រព័ន្ធគ្រប់គ្រងពិន្ទុ និងការប្រឡង' : 'Teacher Gradebook Engine'}</span>
              </span>
            </div>
            <h1 className={`text-2xl sm:text-3xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ការបញ្ចូល និងគ្រប់គ្រងពិន្ទុសិស្ស' : 'Student Scores & Report Cards'}
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              {currentLang === 'kh'
                ? 'គ្រូបង្រៀនអាចបញ្ចូលពិន្ទុប្រចាំខែ (Monthly Scores) ពិន្ទុប្រចាំត្រីមាស (Quarterly Scores) ឬពិន្ទុឆមាស ព្រមទាំងចេញសៀវភៅតាមដានលទ្ធផលសិក្សាជូនសិស្ស'
                : 'Teachers can quickly input monthly scores, quarterly evaluations, and semester grades, as well as generate printed report cards.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl text-xs shadow-md transition transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{currentLang === 'kh' ? 'បញ្ចូលពិន្ទុទោល' : 'Single Score Entry'}</span>
            </button>
          </div>
        </div>

        {/* View Mode Switcher Tabs */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80 overflow-x-auto">
          <button
            onClick={() => setActiveTab('batch')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === 'batch'
                ? 'bg-white text-slate-900 shadow-md font-black'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>{currentLang === 'kh' ? 'បញ្ចូលពិន្ទុរួមថ្នាក់ (ប្រចាំខែ/ត្រីមាស)' : 'Batch Class Score Sheet (Monthly/Quarterly)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === 'overview'
                ? 'bg-white text-slate-900 shadow-md font-black'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>{currentLang === 'kh' ? 'តារាងលទ្ធផល & សៀវភៅតាមដាន' : 'Grades Records & Report Cards'}</span>
          </button>
        </div>
      </div>

      {/* Toast Notification Alert */}
      {saveSuccessMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl text-xs font-bold flex items-center justify-between gap-3 shadow-sm animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{saveSuccessMessage}</span>
          </div>
          <button onClick={() => setSaveSuccessMessage(null)} className="text-emerald-700 hover:text-emerald-900 font-black text-sm">
            ×
          </button>
        </div>
      )}

      {/* ==================== TAB 1: BATCH CLASS SCORE ENTRY ==================== */}
      {activeTab === 'batch' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          
          {/* Controls Bar */}
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs space-y-4">
            
            {/* Step 1: Choose Evaluation Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                1. {currentLang === 'kh' ? 'ជ្រើសរើសប្រភេទការវាយតម្លៃពិន្ទុ' : 'Select Score Evaluation Period:'}
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setEvalType('monthly')}
                  className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                    evalType === 'monthly'
                      ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Calendar className={`w-5 h-5 ${evalType === 'monthly' ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div>
                      <div className="font-bold text-xs">{currentLang === 'kh' ? 'ពិន្ទុប្រចាំខែ' : 'Monthly Scores'}</div>
                      <div className="text-[10px] text-slate-500">{currentLang === 'kh' ? 'តុលា ដល់ មិថុនា' : 'Month 1 - Month 9'}</div>
                    </div>
                  </div>
                  {evalType === 'monthly' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                </button>

                <button
                  type="button"
                  onClick={() => setEvalType('quarterly')}
                  className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                    evalType === 'quarterly'
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-900 ring-2 ring-indigo-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Award className={`w-5 h-5 ${evalType === 'quarterly' ? 'text-indigo-600' : 'text-slate-400'}`} />
                    <div>
                      <div className="font-bold text-xs">{currentLang === 'kh' ? 'ពិន្ទុប្រចាំត្រីមាស' : 'Quarterly Scores'}</div>
                      <div className="text-[10px] text-slate-500">{currentLang === 'kh' ? 'ត្រីមាសទី១ ដល់ ទី៤' : 'Quarter 1 - Quarter 4'}</div>
                    </div>
                  </div>
                  {evalType === 'quarterly' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                </button>

                <button
                  type="button"
                  onClick={() => setEvalType('semester')}
                  className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                    evalType === 'semester'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className={`w-5 h-5 ${evalType === 'semester' ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <div>
                      <div className="font-bold text-xs">{currentLang === 'kh' ? 'ពិន្ទុប្រចាំឆមាស' : 'Semester Exams'}</div>
                      <div className="text-[10px] text-slate-500">{currentLang === 'kh' ? 'ឆមាសទី១ និង ទី២' : 'Semester 1 & 2'}</div>
                    </div>
                  </div>
                  {evalType === 'semester' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                </button>
              </div>
            </div>

            {/* Step 2: Choose Sub-period, Class, and Subject */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100 text-xs">
              
              {/* Specific Month / Quarter / Semester Dropdown */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {evalType === 'monthly'
                    ? (currentLang === 'kh' ? 'ជ្រើសរើសខែទី *' : 'Select Month *')
                    : evalType === 'quarterly'
                    ? (currentLang === 'kh' ? 'ជ្រើសរើសត្រីមាស *' : 'Select Quarter *')
                    : (currentLang === 'kh' ? 'ជ្រើសរើសឆមាស *' : 'Select Semester *')}
                </label>

                {evalType === 'monthly' && (
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  >
                    {MONTHS_LIST.map(m => (
                      <option key={m.key} value={m.key}>
                        {currentLang === 'kh' ? m.kh : m.en}
                      </option>
                    ))}
                  </select>
                )}

                {evalType === 'quarterly' && (
                  <select
                    value={selectedQuarter}
                    onChange={(e) => setSelectedQuarter(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  >
                    {QUARTERS_LIST.map(q => (
                      <option key={q.key} value={q.key}>
                        {currentLang === 'kh' ? q.kh : q.en}
                      </option>
                    ))}
                  </select>
                )}

                {evalType === 'semester' && (
                  <select
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  >
                    {SEMESTERS_LIST.map(s => (
                      <option key={s.key} value={s.key}>
                        {currentLang === 'kh' ? s.kh : s.en}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Class Dropdown */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {currentLang === 'kh' ? 'ជ្រើសរើសថ្នាក់រៀន *' : 'Select Target Class *'}
                </label>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                >
                  {classes.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.studentCount} students)
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject Dropdown */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {currentLang === 'kh' ? 'ជ្រើសរើសមុខវិជ្ជា *' : 'Select Subject *'}
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedSubject.en}
                    onChange={(e) => {
                      const found = availableSubjects.find(s => s.en === e.target.value);
                      if (found) setSelectedSubject(found);
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  >
                    {availableSubjects.map(s => (
                      <option key={s.en} value={s.en}>
                        {currentLang === 'kh' ? `${s.kh} (${s.en})` : `${s.en} (${s.kh})`}
                      </option>
                    ))}
                  </select>
                  {(userRole === 'manager' || userRole === 'teacher') && (
                    <button
                      type="button"
                      onClick={() => setShowSubjectManager(true)}
                      className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition"
                      title={currentLang === 'kh' ? 'គ្រប់គ្រងមុខវិជ្ជា' : 'Manage Subjects'}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Direct Student Lookup & Score Entry Box */}
          <form onSubmit={handleQuickScoreSubmit} className="bg-gradient-to-r from-blue-50 via-indigo-50/60 to-white p-4 rounded-3xl border border-blue-100/90 shadow-2xs space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>{currentLang === 'kh' ? 'ស្វែងរក និងបញ្ចូលពិន្ទុផ្ទាល់តាមអត្តលេខ ឬឈ្មោះសិស្ស' : 'Enter Student Name / ID Number & Score Directly'}</span>
              </span>
              {quickFeedback && (
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-3 py-0.5 rounded-full border border-emerald-200 animate-in fade-in">
                  {quickFeedback}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs">
              <div className="sm:col-span-6 relative">
                <select
                  value={quickStudentId}
                  onChange={(e) => setQuickStudentId(e.target.value)}
                  className="w-full p-2.5 bg-white border border-blue-200 rounded-xl font-bold text-slate-800 shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">{currentLang === 'kh' ? '-- ជ្រើសរើសសិស្ស (ឈ្មោះ ឬអត្តលេខ) --' : '-- Select Student by Name or ID # --'}</option>
                  {classStudents.map(s => (
                    <option key={s.id} value={s.id}>
                      [{s.studentId}] {s.nameEn} ({s.nameKh})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder={currentLang === 'kh' ? 'បញ្ចូលពិន្ទុ (០ - ១០០)' : 'Score (0 - 100)'}
                  value={quickScoreInput}
                  onChange={(e) => setQuickScoreInput(e.target.value)}
                  className="w-full p-2.5 bg-white border border-blue-200 rounded-xl font-extrabold text-slate-900 text-center shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{currentLang === 'kh' ? 'បញ្ចូលពិន្ទុ' : 'Set Score'}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Teacher Action Controls & Table Search Filter Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
            
            {/* Search Input for Student Name or Number */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={currentLang === 'kh' ? 'ស្វែងរកតាមអត្តលេខ ឬឈ្មោះសិស្ស...' : 'Filter by Student Name or Student ID # (e.g., STU-001 or John)...'}
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  ×
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 flex-1">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>
                  <strong>{filteredClassStudents.length}</strong> / <strong>{classStudents.length}</strong> {currentLang === 'kh' ? 'សិស្ស' : 'students'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px] font-medium hidden sm:inline">{currentLang === 'kh' ? 'ឧបករណ៍ជំនួយ៖' : 'Quick fill:'}</span>
                <button
                  type="button"
                  onClick={() => handleQuickFill(75)}
                  className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-100 transition shadow-2xs"
                >
                  + Fill 75
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickFill(85)}
                  className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-100 transition shadow-2xs"
                >
                  + Fill 85
                </button>
                <button
                  type="button"
                  onClick={handleSaveAllScores}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{currentLang === 'kh' ? 'រក្សាទុកពិន្ទុទាំងអស់' : 'Save All Class Scores'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Batch Entry Sheet Table */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4 w-12 text-center">#</th>
                    <th className="py-3.5 px-4">{currentLang === 'kh' ? 'អត្តលេខសិស្ស' : 'Student ID'}</th>
                    <th className="py-3.5 px-4">{currentLang === 'kh' ? 'ឈ្មោះសិស្ស' : 'Student Name'}</th>
                    <th className="py-3.5 px-4 text-center w-36">
                      {currentLang === 'kh' ? 'ពិន្ទុ (០ - ១០០)' : 'Score (0 - 100)'}
                    </th>
                    <th className="py-3.5 px-4 text-center">{currentLang === 'kh' ? 'និទ្ទេស' : 'Grade'}</th>
                    <th className="py-3.5 px-4 text-center">{currentLang === 'kh' ? 'លទ្ធផល' : 'Result'}</th>
                    <th className="py-3.5 px-4 text-center">{currentLang === 'kh' ? 'សកម្មភាព' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredClassStudents.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400 font-medium">
                        {currentLang === 'kh'
                          ? `រកមិនឃើញសិស្សតាមឈ្មោះ ឬអត្តលេខ «${searchQuery}» ឡើយ`
                          : `No students found matching "${searchQuery}"`}
                      </td>
                    </tr>
                  ) : (
                    filteredClassStudents.map((student, idx) => {
                      const currentItem = batchScores[student.id] || { score: '' };
                      const numScore = typeof currentItem.score === 'number' ? currentItem.score : null;
                      const letter = numScore !== null ? getGradeLetter(numScore) : '-';
                      const isPass = numScore !== null ? numScore >= 50 : null;

                      return (
                      <tr key={student.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3 px-4 text-center font-mono font-bold text-slate-400 text-[11px]">
                          {idx + 1}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-blue-600">
                          {student.studentId}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={student.photoUrl}
                              alt={student.nameEn}
                              className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{student.nameEn}</p>
                              <p className="text-[11px] text-slate-500 font-khmer">{student.nameKh}</p>
                            </div>
                          </div>
                        </td>

                        {/* Editable Score Input */}
                        <td className="py-3 px-4 text-center">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            placeholder="0-100"
                            value={currentItem.score === '' ? '' : currentItem.score}
                            onChange={(e) => handleScoreChange(student.id, e.target.value)}
                            className="w-24 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center font-extrabold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm shadow-2xs"
                          />
                        </td>

                        {/* Live Grade Badge */}
                        <td className="py-3 px-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-black ${
                            letter === 'A' ? 'bg-emerald-100 text-emerald-800' :
                            letter === 'B' ? 'bg-blue-100 text-blue-800' :
                            letter === 'C' ? 'bg-amber-100 text-amber-800' :
                            letter === 'D' ? 'bg-orange-100 text-orange-800' :
                            letter === 'F' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-400'
                          }`}>
                            {letter}
                          </span>
                        </td>

                        {/* Live Pass/Fail Badge */}
                        <td className="py-3 px-4 text-center">
                          {isPass === null ? (
                            <span className="text-slate-400 text-[11px]">{currentLang === 'kh' ? 'មិនទាន់វាយតម្លៃ' : 'Ungraded'}</span>
                          ) : (
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isPass ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}>
                              {isPass ? t.grades.pass : t.grades.fail}
                            </span>
                          )}
                        </td>

                        {/* Inline Row Save Button */}
                        <td className="py-3 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleSaveSingleRow(student.id)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-bold rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-center gap-1 mx-auto text-[11px]"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>{currentLang === 'kh' ? 'រក្សាទុក' : 'Save'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
                </tbody>
              </table>
            </div>

            {/* Bottom Save Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                {currentLang === 'kh'
                  ? 'សូមចុច «រក្សាទុកពិន្ទុ» ដើម្បីធ្វើបច្ចុប្បន្នភាពទិន្នន័យពិន្ទុផ្លូវការ'
                  : 'Click Save Scores to commit all updated scores to official records.'}
              </div>

              <button
                type="button"
                onClick={handleSaveAllScores}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{currentLang === 'kh' ? 'រក្សាទុកពិន្ទុទាំងអស់' : 'Save All Class Scores'}</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ==================== TAB 2: OVERVIEW & REPORT CARDS ==================== */}
      {activeTab === 'overview' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div>
                <label className="block text-slate-400 font-medium mb-1">{t.classes.selectClass}</label>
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

              <div>
                <label className="block text-slate-400 font-medium mb-1">{t.grades.term}</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-800 focus:outline-none"
                >
                  {MONTHS_LIST.map(m => (
                    <option key={m.key} value={m.key}>
                      {currentLang === 'kh' ? m.kh : m.en}
                    </option>
                  ))}
                </select>
              </div>

              {/* Student Name / Number Search Box */}
              <div className="flex-1 min-w-[200px] max-w-xs">
                <label className="block text-slate-400 font-medium mb-1">
                  {currentLang === 'kh' ? 'ស្វែងរកសិស្ស' : 'Search Student'}
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={currentLang === 'kh' ? 'អត្តលេខ ឬឈ្មោះសិស្ស...' : 'Student ID or Name...'}
                    className="w-full pl-8 pr-7 py-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="text-slate-500 font-semibold text-xs">
              {currentLang === 'kh'
                ? `បង្ហាញសិស្ស៖ ${filteredClassStudents.length} / ${classStudents.length} នាក់`
                : `Showing ${filteredClassStudents.length} / ${classStudents.length} Students`}
            </div>
          </div>

          {/* Grades Summary Table */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">{t.students.studentId}</th>
                    <th className="py-3.5 px-4">{t.students.fullName}</th>
                    <th className="py-3.5 px-4 text-center">{t.grades.average}</th>
                    <th className="py-3.5 px-4 text-center">{t.grades.gradeLetter}</th>
                    <th className="py-3.5 px-4 text-center">{t.grades.result}</th>
                    <th className="py-3.5 px-4 text-right">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {filteredClassStudents.map((student) => {
                    const studentGrades = grades.filter(g => g.studentId === student.id);
                    const totalScore = studentGrades.reduce((sum, g) => sum + g.score, 0);
                    const avgScore = studentGrades.length > 0 ? Math.round(totalScore / studentGrades.length) : 82;
                    const letter = getGradeLetter(avgScore);
                    const isPass = avgScore >= 50;

                    return (
                      <tr key={student.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3.5 px-4 font-mono font-bold text-blue-600">
                          {student.studentId}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={student.photoUrl}
                              alt={student.nameEn}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{student.nameEn}</p>
                              <p className="text-[11px] text-slate-500 font-khmer">{student.nameKh}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold text-slate-900">
                          {avgScore} / 100
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                            letter === 'A' ? 'bg-emerald-100 text-emerald-800' :
                            letter === 'B' ? 'bg-blue-100 text-blue-800' :
                            letter === 'C' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {letter}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isPass ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {isPass ? t.grades.pass : t.grades.fail}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setSelectedStudentForReport(student)}
                            className="flex items-center gap-1 ml-auto px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold transition text-[11px]"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>{t.grades.reportCard}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* Single Add Grade Score Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {t.grades.addGrade}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ×
              </button>
            </div>

            <form onSubmit={handleSingleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-bold mb-1">
                  {t.students.title} ({currentLang === 'kh' ? 'អត្តលេខ ឬឈ្មោះសិស្ស' : 'Student ID or Name'})
                </label>
                <select
                  value={singleForm.studentId}
                  onChange={(e) => setSingleForm({ ...singleForm, studentId: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      [{s.studentId}] {s.nameEn} ({s.nameKh}) - Class {s.gradeClass}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">{t.grades.subject}</label>
                <div className="flex items-center gap-2">
                  <select
                    value={singleForm.subjectEn}
                    onChange={(e) => {
                      const found = singleAvailableSubjects.find(sub => sub.en === e.target.value);
                      setSingleForm({
                        ...singleForm,
                        subjectEn: e.target.value,
                        subjectKh: found ? found.kh : e.target.value
                      });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    {singleAvailableSubjects.map((sub, idx) => (
                      <option key={idx} value={sub.en}>{sub.en} ({sub.kh})</option>
                    ))}
                  </select>
                  {(userRole === 'manager' || userRole === 'teacher') && (
                    <button
                      type="button"
                      onClick={() => setShowSubjectManager(true)}
                      className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition shrink-0"
                      title={currentLang === 'kh' ? 'គ្រប់គ្រងមុខវិជ្ជា' : 'Manage Subjects'}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Evaluation Type */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {currentLang === 'kh' ? 'ប្រភេទការវាយតម្លៃ' : 'Assessment Type'}
                  </label>
                  <select
                    value={singleForm.evalType}
                    onChange={(e) => setSingleForm({ ...singleForm, evalType: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    <option value="monthly">Monthly Test (ប្រចាំខែ)</option>
                    <option value="quarterly">Quarterly (ប្រចាំត្រីមាស)</option>
                    <option value="semester">Semester (ប្រចាំឆមាស)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {singleForm.evalType === 'monthly'
                      ? (currentLang === 'kh' ? 'ខែទី' : 'Month')
                      : singleForm.evalType === 'quarterly'
                      ? (currentLang === 'kh' ? 'ត្រីមាស' : 'Quarter')
                      : (currentLang === 'kh' ? 'ឆមាស' : 'Semester')}
                  </label>

                  {singleForm.evalType === 'monthly' && (
                    <select
                      value={singleForm.monthName}
                      onChange={(e) => setSingleForm({ ...singleForm, monthName: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    >
                      {MONTHS_LIST.map(m => (
                        <option key={m.key} value={m.key}>
                          {currentLang === 'kh' ? m.kh : m.en}
                        </option>
                      ))}
                    </select>
                  )}

                  {singleForm.evalType === 'quarterly' && (
                    <select
                      value={singleForm.quarterName}
                      onChange={(e) => setSingleForm({ ...singleForm, quarterName: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    >
                      {QUARTERS_LIST.map(q => (
                        <option key={q.key} value={q.key}>
                          {currentLang === 'kh' ? q.kh : q.en}
                        </option>
                      ))}
                    </select>
                  )}

                  {singleForm.evalType === 'semester' && (
                    <select
                      value={singleForm.semesterName}
                      onChange={(e) => setSingleForm({ ...singleForm, semesterName: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    >
                      {SEMESTERS_LIST.map(s => (
                        <option key={s.key} value={s.key}>
                          {currentLang === 'kh' ? s.kh : s.en}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-1">{t.grades.score} (0-100) *</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={singleForm.score}
                  onChange={(e) => setSingleForm({ ...singleForm, score: Number(e.target.value) })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-extrabold text-slate-900"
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

      {/* Official Khmer Student Report Card Modal */}
      {selectedStudentForReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-150 border border-slate-100 my-8">
            
            {/* School Header */}
            <div className="text-center border-b border-slate-200 pb-4 space-y-1">
              <p className="text-xs font-bold text-blue-800 uppercase tracking-widest font-khmer">
                ព្រះរាជាណាចក្រកម្ពុជា ជាតិ សាសនា ព្រះមហាក្សត្រ
              </p>
              <h3 className="text-xl font-extrabold text-slate-900 font-khmer">
                សៀវភៅតាមដាន និងលទ្ធផលសិក្សាប្រចាំឆ្នាំ
              </h3>
              <p className="text-xs text-slate-500 font-semibold">
                BRIGHT FUTURE INTERNATIONAL ACADEMY — POIPET
              </p>
            </div>

            {/* Student Info Row */}
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <img
                src={selectedStudentForReport.photoUrl}
                alt={selectedStudentForReport.nameEn}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-200 shrink-0"
              />
              <div className="flex-1 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-extrabold text-slate-900 text-base">
                    {selectedStudentForReport.nameEn} ({selectedStudentForReport.nameKh})
                  </p>
                  <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                    {selectedStudentForReport.studentId}
                  </span>
                </div>
                <div className="text-slate-600 flex flex-wrap items-center gap-3">
                  <span><strong>{currentLang === 'kh' ? 'ថ្នាក់រៀន៖' : 'Class:'}</strong> {selectedStudentForReport.gradeClass}</span>
                  <span><strong>{currentLang === 'kh' ? 'អាណាព្យាបាល៖' : 'Guardian:'}</strong> {selectedStudentForReport.guardianName}</span>
                </div>
              </div>
            </div>

            {/* Scores Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3.5">{t.grades.subject}</th>
                    <th className="py-2.5 px-3 text-center">{currentLang === 'kh' ? 'ពិន្ទុប្រចាំខែ' : 'Monthly Avg'}</th>
                    <th className="py-2.5 px-3 text-center">{currentLang === 'kh' ? 'ត្រីមាស Q1' : 'Q1'}</th>
                    <th className="py-2.5 px-3 text-center">{currentLang === 'kh' ? 'ត្រីមាស Q2' : 'Q2'}</th>
                    <th className="py-2.5 px-3 text-center">{t.grades.gradeLetter}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reportAvailableSubjects.map((sub, idx) => {
                    const mScore = 82 + (idx * 4) % 16;
                    const q1Score = 80 + (idx * 3) % 18;
                    const q2Score = 85 + (idx * 2) % 14;
                    const letter = getGradeLetter(mScore);

                    return (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-3.5 font-bold text-slate-800">
                          {currentLang === 'kh' ? sub.kh : sub.en}
                        </td>
                        <td className="py-2.5 px-3 text-center font-extrabold text-blue-700">{mScore}</td>
                        <td className="py-2.5 px-3 text-center font-semibold text-slate-700">{q1Score}</td>
                        <td className="py-2.5 px-3 text-center font-semibold text-slate-700">{q2Score}</td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="font-extrabold text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md">
                            {letter}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Signatures & Approval Footer */}
            <div className="grid grid-cols-2 gap-4 text-center text-xs text-slate-600 pt-4 border-t border-slate-100 font-khmer">
              <div>
                <p className="font-bold">{currentLang === 'kh' ? 'ហត្ថលេខាគ្រូប្រចាំថ្នាក់' : 'Homeroom Teacher Signature'}</p>
                <div className="h-12"></div>
                <p className="text-[11px] text-slate-400">....................................................</p>
              </div>

              <div>
                <p className="font-bold">{currentLang === 'kh' ? 'បានឃើញ និងឯកភាពពីនាយកសាលា' : 'Approved by Principal'}</p>
                <div className="h-12"></div>
                <p className="text-[11px] text-slate-400">....................................................</p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>{t.common.print}</span>
              </button>

              <button
                onClick={() => setSelectedStudentForReport(null)}
                className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs shadow-md"
              >
                {t.common.close}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Subject Manager Modal */}
      {showSubjectManager && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                {currentLang === 'kh' ? 'គ្រប់គ្រងមុខវិជ្ជា' : 'Manage Subjects'}
              </h3>
              <button
                onClick={() => setShowSubjectManager(false)}
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveSubject} className="flex flex-col gap-2 mb-4 shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={subjectForm.en}
                  onChange={(e) => setSubjectForm({ ...subjectForm, en: e.target.value })}
                  placeholder="English Name"
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
                <input
                  type="text"
                  required
                  value={subjectForm.kh}
                  onChange={(e) => setSubjectForm({ ...subjectForm, kh: e.target.value })}
                  placeholder="Khmer Name"
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-khmer"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={subjectForm.category || 'General'}
                  onChange={(e) => setSubjectForm({ ...subjectForm, category: e.target.value as any })}
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="General">General Education</option>
                  <option value="Computer & IT">Computer & IT</option>
                  <option value="Electrical">Electrical</option>
                  <option value="CNC & Mechanical">CNC & Mechanical</option>
                  <option value="Technical">Technical Core</option>
                  <option value="All">All Pathways</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition text-xs shrink-0"
                >
                  {editingSubject ? (currentLang === 'kh' ? 'កែប្រែ' : 'Update') : (currentLang === 'kh' ? 'បន្ថែម' : 'Add')}
                </button>
                {editingSubject && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSubject(false);
                      setSubjectForm({ id: '', en: '', kh: '', category: 'General' });
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition text-xs shrink-0"
                  >
                    {t.common.cancel}
                  </button>
                )}
              </div>
            </form>

            <div className="flex-1 overflow-y-auto border border-slate-100 rounded-2xl p-2 bg-slate-50/50 space-y-1.5">
              {subjects.map(s => (
                <div key={s.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-xs">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{s.en} <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-medium ml-1">{s.category || 'General'}</span></p>
                    <p className="text-xs text-slate-500 font-khmer">{s.kh}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleEditSubject(s)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit"
                    >
                      <Plus className="w-4 h-4" style={{ transform: 'rotate(45deg)' /* Just an edit icon approx if no Edit2 imported */ }} />
                    </button>
                    <button
                      onClick={() => handleDeleteSubject(s.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {subjects.length === 0 && (
                <p className="text-center text-slate-400 text-xs p-4">No subjects found.</p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
