import React, { useState } from 'react';
import { FileText, CheckCircle2, DollarSign, Calendar, Send, HelpCircle, ShieldCheck, Clock, AlertCircle, Sparkles } from 'lucide-react';
import { Language, AdmissionApplication } from '../../types';
import { translations } from '../../translations/translations';

interface AdmissionsViewProps {
  currentLang: Language;
  onNewApplication?: (app: AdmissionApplication) => void;
}

export const AdmissionsView: React.FC<AdmissionsViewProps> = ({ currentLang, onNewApplication }) => {
  const t = translations[currentLang];

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [appRefNumber, setAppRefNumber] = useState('');
  const [submissionCount, setSubmissionCount] = useState(() => {
    return parseInt(localStorage.getItem('brightedu_app_submissions') || '0', 10);
  });

  const [formData, setFormData] = useState({
    studentNameEn: '',
    studentNameKh: '',
    gender: 'Male',
    dob: '',
    gradeApplying: 'Grade 1',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionCount >= 2) {
      alert(currentLang === 'kh' ? 'អ្នកមិនអាចដាក់ពាក្យស្នើសុំលើសពី ២ដងទេ' : 'You cannot submit the application more than 2 times.');
      return;
    }

    const refNum = `APP-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setAppRefNumber(refNum);

    const newApp: AdmissionApplication = {
      id: `app-${Date.now()}`,
      refNumber: refNum,
      studentNameEn: formData.studentNameEn,
      studentNameKh: formData.studentNameKh,
      gender: formData.gender as 'Male' | 'Female',
      dob: formData.dob || new Date().toISOString().split('T')[0],
      gradeApplying: formData.gradeApplying,
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail,
      notes: formData.notes,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    if (onNewApplication) {
      onNewApplication(newApp);
    }

    const newCount = submissionCount + 1;
    setSubmissionCount(newCount);
    localStorage.setItem('brightedu_app_submissions', newCount.toString());

    setFormSubmitted(true);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-3 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          Student Admissions
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.website.applyOnlineTitle}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {t.website.applyOnlineSubtitle}
        </p>
      </div>

      {/* Admission Steps */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'ដំណាក់កាលនៃការចុះឈ្មោះចូលរៀន' : '4-Step Enrollment Process'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {[
            { step: '01', title: 'Submit Online Form', desc: 'Fill out the online application below with student details.' },
            { step: '02', title: 'Placement Evaluation', desc: 'Short English and Math placement test for accurate grade placement.' },
            { step: '03', title: 'Tuition & Registration', desc: 'Settle tuition fees and submit official birth certificate copies.' },
            { step: '04', title: 'Welcome & Orientation', desc: 'Receive uniforms, student ID card, textbooks, and timetable.' },
          ].map((s, idx) => (
            <div key={idx} className="p-5 bg-slate-50 rounded-2xl space-y-2 border border-slate-100">
              <span className="text-2xl font-black text-blue-600 font-mono">{s.step}</span>
              <h3 className="font-bold text-slate-800 text-sm">{s.title}</h3>
              <p className="text-slate-500 text-[11px] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tuition Fee Structure Table */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? 'តារាងថ្លៃសិក្សាពេញមួយឆ្នាំ (Tuition Fee Structure)' : 'Tuition Fee Structure (2026 - 2027)'}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              {currentLang === 'kh' 
                ? 'ថ្លៃសិក្សាថេរ ១៦៥ $ ក្នុងមួយឆ្នាំ សម្រាប់គ្រប់កម្រិតសិក្សាទាំងអស់ រួមទាំងសៀវភៅសិក្សា និងបន្ទប់ពិសោធន៍' 
                : 'Flat rate of $165 USD for the full academic year across all programs (includes textbooks & lab access).'}
            </p>
          </div>

          <div className="px-4 py-2.5 bg-emerald-600 text-white font-black text-sm rounded-2xl shadow-md flex items-center gap-2 self-start sm:self-auto">
            <DollarSign className="w-5 h-5 text-emerald-200" />
            <span>
              {currentLang === 'kh' ? 'ពេញមួយឆ្នាំ ១៦៥ ដុល្លារ (គ្រប់កម្រិត)' : 'Full Year $165 USD (All Programs)'}
            </span>
          </div>
        </div>

        {/* Highlight Fee Guarantee Banner */}
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-900">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-emerald-600 text-white rounded-xl font-bold text-sm">$165</span>
            <div>
              <p className="font-extrabold text-sm">
                {currentLang === 'kh' ? 'ថ្លៃសិក្សាពេញមួយឆ្នាំ៖ ១៦៥ $ ទាំងអស់ (Full Year $165 All)' : 'Unified Tuition Fee: $165 USD / Full Year'}
              </p>
              <p className="text-emerald-700 text-[11px]">
                {currentLang === 'kh' 
                  ? 'អនុវត្តចំពោះបឋមសិក្សា, អនុវិទ្យាល័យ, វិទ្យាល័យ, និងថ្នាក់បច្ចេកទេស (កុំព្យូទ័រ, អគ្គិសនី, CNC)'
                  : 'Applies to Primary, Lower & Upper Secondary, and Technical Skills (Computer, Electrical, CNC).'}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-white border border-emerald-300 text-emerald-800 rounded-lg font-bold text-[11px] self-start sm:self-auto">
            {currentLang === 'kh' ? 'គ្មានថ្លៃលាក់បាំង' : 'No Hidden Charges'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold rounded-t-xl">
              <tr>
                <th className="p-3.5 rounded-tl-xl">Academic Program / Level</th>
                <th className="p-3.5">Quarterly Term Option</th>
                <th className="p-3.5 text-emerald-300 font-black">Full Year Tuition</th>
                <th className="p-3.5 rounded-tr-xl">Registration Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 border border-slate-200">
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3.5 font-bold text-slate-800">
                  {currentLang === 'kh' ? 'បឋមសិក្សា (ថ្នាក់ទី ១ - ៦)' : 'Primary School (Grades 1-6)'}
                </td>
                <td className="p-3.5 font-semibold text-slate-600">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-slate-500 font-semibold">{currentLang === 'kh' ? 'រួមបញ្ចូលរួចរាល់' : 'Included'}</td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3.5 font-bold text-slate-800">
                  {currentLang === 'kh' ? 'អនុវិទ្យាល័យ (ថ្នាក់ទី ៧ - ៩)' : 'Lower Secondary (Grades 7-9)'}
                </td>
                <td className="p-3.5 font-semibold text-slate-600">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-slate-500 font-semibold">{currentLang === 'kh' ? 'រួមបញ្ចូលរួចរាល់' : 'Included'}</td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3.5 font-bold text-slate-800">
                  {currentLang === 'kh' ? 'វិទ្យាល័យ (ថ្នាក់ទី ១០ - ១២)' : 'Upper Secondary (Grades 10-12)'}
                </td>
                <td className="p-3.5 font-semibold text-slate-600">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-slate-500 font-semibold">{currentLang === 'kh' ? 'រួមបញ្ចូលរួចរាល់' : 'Included'}</td>
              </tr>
              <tr className="bg-emerald-50/60 hover:bg-emerald-50 transition">
                <td className="p-3.5 font-bold text-emerald-950">
                  {currentLang === 'kh' ? 'បច្ចេកទេសកុំព្យូទ័រ (Computer Skill Years 1-3)' : 'Technical: Computer Skill (Years 1-3)'}
                </td>
                <td className="p-3.5 font-semibold text-emerald-900">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-emerald-800 font-bold">{currentLang === 'kh' ? 'មានអាហារូបករណ៍' : 'Scholarship Support'}</td>
              </tr>
              <tr className="bg-amber-50/60 hover:bg-amber-50 transition">
                <td className="p-3.5 font-bold text-amber-950">
                  {currentLang === 'kh' ? 'បច្ចេកទេសអគ្គិសនី (Electrical Skill Years 1-3)' : 'Technical: Electrical Skill (Years 1-3)'}
                </td>
                <td className="p-3.5 font-semibold text-amber-900">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-amber-800 font-bold">{currentLang === 'kh' ? 'មានអាហារូបករណ៍' : 'Scholarship Support'}</td>
              </tr>
              <tr className="bg-rose-50/60 hover:bg-rose-50 transition">
                <td className="p-3.5 font-bold text-rose-950">
                  {currentLang === 'kh' ? 'បច្ចេកទេសម៉ាស៊ីន CNC (CNC Skill Years 1-3)' : 'Technical: CNC Skill (Years 1-3)'}
                </td>
                <td className="p-3.5 font-semibold text-rose-900">$45 USD / Term</td>
                <td className="p-3.5 font-black text-emerald-700 text-sm">$165 USD / Year</td>
                <td className="p-3.5 text-rose-800 font-bold">{currentLang === 'kh' ? 'មានអាហារូបករណ៍' : 'Scholarship Support'}</td>
              </tr>
              <tr className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white font-bold shadow-md">
                <td className="p-3.5 rounded-bl-xl font-extrabold flex items-center gap-2 text-white">
                  <span className="text-base">🏠</span>
                  <div>
                    <p>{currentLang === 'kh' ? 'អន្តេវាសិកដ្ឋានស្នាក់នៅសិស្ស (សិស្សប្រុស និងសិស្សស្រី)' : 'Student Accommodation & Boarding Houses (Boys & Girls)'}</p>
                    <p className="text-[10px] text-blue-200 font-normal">
                      {currentLang === 'kh' ? 'រួមបញ្ចូលកន្លែងស្នាក់នៅ បន្ទប់គេង អាហារ ៣ពេល និងសុវត្ថិភាព ២៤/៧' : 'Includes housing, dormitory bed, 3 meals daily & 24/7 security.'}
                    </p>
                  </div>
                </td>
                <td className="p-3.5 font-semibold text-blue-200">$90 USD / Term</td>
                <td className="p-3.5 font-black text-amber-300 text-base">$360 USD / Year</td>
                <td className="p-3.5 rounded-br-xl text-emerald-300 font-bold">{currentLang === 'kh' ? 'ស្នាក់នៅ + អាហារ ៣ពេល' : 'Housing + 3 Meals Daily'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Important Admission Dates & Deadlines Section */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-lg text-xs font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'កាលបរិច្ឆេទសំខាន់ៗ' : 'Official Deadlines'}</span>
              </span>
              <span className="text-xs text-blue-300 font-semibold">Academic Year 2026 - 2027</span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-black text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ថ្ងៃខែកំណត់នៃការចុះឈ្មោះចូលរៀន (Key Admission Dates)' : 'Key Admission Dates & Deadlines'}
            </h2>
          </div>

          <div className="px-4 py-2 bg-amber-500/20 border border-amber-400/30 rounded-2xl text-amber-200 text-xs font-bold flex items-center gap-2 shrink-0">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{currentLang === 'kh' ? 'ឈប់ទទួលពាក្យផ្លូវការ៖ ១៥ សីហា ២០២៦' : 'Final Deadline: August 15, 2026'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Date Card 1 */}
          <div className="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl space-y-2 hover:border-blue-500/50 transition">
            <div className="flex items-center justify-between text-blue-400 font-bold">
              <span>{currentLang === 'kh' ? 'ដំណាក់កាលទី ១' : 'Phase 1'}</span>
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded text-[10px]">Early Bird</span>
            </div>
            <h3 className={`font-black text-white text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ទទួលពាក្យអាហារូបករណ៍ / Early Bird' : 'Early Bird Applications'}
            </h3>
            <p className="text-amber-300 font-extrabold text-xs">
              01 May 2026 – 30 June 2026
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {currentLang === 'kh' ? 'ទទួលបានការបញ្ចុះតម្លៃ ១០% លើថ្លៃសិក្សាប្រចាំឆ្នាំ' : 'Includes 10% tuition discount & priority scholarship evaluation.'}
            </p>
          </div>

          {/* Date Card 2 */}
          <div className="bg-slate-800/80 border border-rose-500/40 p-5 rounded-2xl space-y-2 hover:border-rose-500 transition relative overflow-hidden">
            <span className="absolute top-0 right-0 bg-rose-600 text-white text-[9px] font-black px-3 py-0.5 rounded-bl-xl uppercase tracking-wider">
              Deadline
            </span>
            <div className="flex items-center justify-between text-rose-400 font-bold">
              <span>{currentLang === 'kh' ? 'ដំណាក់កាលទី ២' : 'Phase 2'}</span>
            </div>
            <h3 className={`font-black text-white text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ថ្ងៃឈប់ទទួលពាក្យផ្លូវការ' : 'Regular Application Deadline'}
            </h3>
            <p className="text-rose-400 font-black text-sm">
              15 August 2026 (5:00 PM)
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {currentLang === 'kh' ? 'ថ្ងៃចុងក្រោយនៃការដាក់ពាក្យសុំតាមអនឡាញ ឬផ្ទាល់' : 'Final day for submitting online & walk-in admission forms.'}
            </p>
          </div>

          {/* Date Card 3 */}
          <div className="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl space-y-2 hover:border-indigo-500/50 transition">
            <div className="flex items-center justify-between text-indigo-400 font-bold">
              <span>{currentLang === 'kh' ? 'ការប្រឡង' : 'Assessment'}</span>
            </div>
            <h3 className={`font-black text-white text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ថ្ងៃប្រឡងវាស់ស្ទង់សមត្ថភាព' : 'Placement Evaluation Test'}
            </h3>
            <p className="text-indigo-300 font-extrabold text-xs">
              20 August – 22 August 2026
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {currentLang === 'kh' ? 'ប្រឡងមុខវិជ្ជាភាសាអង់គ្លេស និងគណិតវិទ្យា' : 'English & Mathematics placement test at Poipet campus.'}
            </p>
          </div>

          {/* Date Card 4 */}
          <div className="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl space-y-2 hover:border-emerald-500/50 transition">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span>{currentLang === 'kh' ? 'បវេសនកាល' : 'School Start'}</span>
            </div>
            <h3 className={`font-black text-white text-sm ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ថ្ងៃបើកបវេសនកាលឆ្នាំសិក្សាថ្មី' : 'Official Academic Year Starts'}
            </h3>
            <p className="text-emerald-300 font-extrabold text-xs">
              01 September 2026
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {currentLang === 'kh' ? 'បើកបវេសនកាលផ្លូវការ និងការស្វាគមន៍សិស្សថ្មី' : 'First day of classes and welcome orientation for all students.'}
            </p>
          </div>
        </div>
      </div>

      {/* Online Application Form */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ទម្រង់ពាក្យសុំចុះឈ្មោះចូលរៀនតាមអនឡាញ' : 'Online Student Application Form'}
            </h2>
            <p className={`text-xs mt-1 font-semibold text-rose-600 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ចំណាំ * អ្នកអាចមានសិទ្ធស្នើសុំចុះឈ្មោះតែ ២ដងប៉ុណ្ណោះ' : 'Note * You are only allowed to submit the application up to 2 times.'}
            </p>
          </div>

          {/* Form Deadline Badge Alert */}
          <div className="px-3.5 py-2 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs font-bold flex items-center gap-2 self-start sm:self-auto">
            <Clock className="w-4 h-4 text-rose-600 animate-pulse shrink-0" />
            <div>
              <p className="text-[10px] text-rose-500 uppercase tracking-wider font-extrabold">
                {currentLang === 'kh' ? 'ថ្ងៃខែកំណត់ឈប់ទទួលពាក្យ' : 'Application Deadline'}
              </p>
              <p className="text-xs font-black">
                {currentLang === 'kh' ? 'ថ្ងៃទី ១៥ ខែសីហា ឆ្នាំ២០២៦ (ម៉ោង ៥:០០ ល្ងាច)' : 'August 15, 2026 (at 5:00 PM)'}
              </p>
            </div>
          </div>
        </div>

        {formSubmitted ? (
          <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className={`text-2xl font-bold text-emerald-950 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'បានទទួលពាក្យសុំចុះឈ្មោះចូលរៀនរួចរាល់!' : 'Application Submitted Successfully!'}
            </h3>
            <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
              Thank you for applying to Don Bosco Poipet. Your application reference number is:
            </p>
            <p className="text-xl font-mono font-black text-emerald-950 bg-white px-4 py-2 rounded-2xl inline-block border border-emerald-300">
              {appRefNumber}
            </p>
            <p className="text-xs text-slate-600">
              Our Admissions Officer will contact you at <strong className="text-slate-900">{formData.parentPhone}</strong> within 24 hours to schedule the placement evaluation.
            </p>
            <button
              onClick={() => {
                setFormSubmitted(false);
                setFormData({
                  studentNameEn: '',
                  studentNameKh: '',
                  gender: 'Male',
                  dob: '',
                  gradeApplying: 'Grade 1',
                  parentName: '',
                  parentPhone: '',
                  parentEmail: '',
                  notes: ''
                });
              }}
              className="mt-4 px-6 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 transition"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Student Full Name (English) *</label>
                <input
                  type="text"
                  required
                  value={formData.studentNameEn}
                  onChange={(e) => setFormData({ ...formData, studentNameEn: e.target.value })}
                  placeholder="e.g. Sok Chanvatey"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1 font-khmer">ឈ្មោះពេញសិស្ស (ភាសាខ្មែរ) *</label>
                <input
                  type="text"
                  required
                  value={formData.studentNameKh}
                  onChange={(e) => setFormData({ ...formData, studentNameKh: e.target.value })}
                  placeholder="ឧទាហរណ៍៖ សុខ ចាន់វតី"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-khmer focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Grade Applying For *</label>
                <select
                  value={formData.gradeApplying}
                  onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <optgroup label="General Education (MoEYS)">
                    <option value="Primary School (Grade 1)">Primary School - Grade 1</option>
                    <option value="Primary School (Grade 2)">Primary School - Grade 2</option>
                    <option value="Primary School (Grade 3)">Primary School - Grade 3</option>
                    <option value="Primary School (Grade 4)">Primary School - Grade 4</option>
                    <option value="Primary School (Grade 5)">Primary School - Grade 5</option>
                    <option value="Primary School (Grade 6)">Primary School - Grade 6</option>
                    <option value="Lower Secondary (Grade 7)">Lower Secondary - Grade 7</option>
                    <option value="Lower Secondary (Grade 8)">Lower Secondary - Grade 8</option>
                    <option value="Lower Secondary (Grade 9)">Lower Secondary - Grade 9</option>
                    <option value="Upper Secondary (Grade 10)">Upper Secondary - Grade 10</option>
                    <option value="Upper Secondary (Grade 11)">Upper Secondary - Grade 11</option>
                    <option value="Upper Secondary (Grade 12)">Upper Secondary - Grade 12</option>
                  </optgroup>
                  <optgroup label="Technical & Vocational Skills (3 Years)">
                    <option value="Computer Skill Year 1">Computer Skill - Year 1</option>
                    <option value="Computer Skill Year 2">Computer Skill - Year 2</option>
                    <option value="Computer Skill Year 3">Computer Skill - Year 3</option>
                    <option value="Electrical Skill Year 1">Electrical Skill - Year 1</option>
                    <option value="Electrical Skill Year 2">Electrical Skill - Year 2</option>
                    <option value="Electrical Skill Year 3">Electrical Skill - Year 3</option>
                    <option value="CNC Skill Year 1">CNC Skill - Year 1</option>
                    <option value="CNC Skill Year 2">CNC Skill - Year 2</option>
                    <option value="CNC Skill Year 3">CNC Skill - Year 3</option>
                  </optgroup>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Parent / Guardian Name *</label>
                <input
                  type="text"
                  required
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  placeholder="e.g. Heng Vuthy"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Contact Phone Number *</label>
                <input
                  type="text"
                  required
                  value={formData.parentPhone}
                  onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                  placeholder="+855 12 345 678"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                  placeholder="parent@gmail.com"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Additional Notes / Medical Conditions</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any special learning needs, previous school, or health notes..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex items-center justify-end pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition transform active:scale-95 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Submit Admission Application</span>
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};
