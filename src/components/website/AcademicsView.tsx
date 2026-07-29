import React, { useState } from 'react';
import { BookOpen, Cpu, Globe, Award, CheckCircle2, Calculator, Wrench, Monitor, Zap, GraduationCap, ArrowRight, DollarSign } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../translations/translations';

interface AcademicsViewProps {
  currentLang: Language;
}

export const AcademicsView: React.FC<AcademicsViewProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'general' | 'technical'>('general');

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl">
        <span className="px-3.5 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          Don Bosco Educational Pathway
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'កម្មវិធីសិក្សាចំណេះទូទៅ និងបច្ចេកទេសវិជ្ជាជីវៈ' : 'General & Technical Vocational Education Pathways'}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-3xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh'
            ? 'សាលាដុនបូស្កូប៉ោយប៉ែត បណ្ដុះបណ្ដាលយុវជនលើ ២ផ្លូវ៖ ចំណេះទូទៅ (បឋមសិក្សា ១-៦, អនុវិទ្យាល័យ ៧-៩, វិទ្យាល័យ ១០-១២) និងជំនាញបច្ចេកទេស ៣ឆ្នាំ (កុំព្យូទ័រ, អគ្គិសនី, ម៉ាស៊ីន CNC)។'
            : 'Don Bosco Technical School Poipet empowers youth through structured MoEYS General Education (Primary 1-6, Lower Sec 7-9, Upper Sec 10-12) and hands-on 3-Year Technical Vocational Skills (Computer, Electrical, CNC).'}
        </p>
      </div>

      {/* Pathway Category Selector */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('general')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'general'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>{currentLang === 'kh' ? '១. ចំណេះទូទៅ (ថ្នាក់ទី ១ - ១២)' : '1. General Education (Grades 1-12)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('technical')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'technical'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>{currentLang === 'kh' ? '២. ជំនាញបច្ចេកទេស (ឆ្នាំទី ១ - ៣)' : '2. Technical Skills (Years 1-3)'}</span>
          </button>
        </div>

        <span className="text-xs text-slate-400 font-semibold px-2">
          {currentLang === 'kh' ? 'សាលាដុនបូស្កូប៉ោយប៉ែត • ឆ្នាំ២០២៥-២០២៦' : 'Don Bosco Poipet Academic Year 2025-2026'}
        </span>
      </div>

      {/* 1. GENERAL EDUCATION PATHWAY SECTION */}
      {activeTab === 'general' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">MoEYS National Curriculum</span>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full">Cambridge English</span>
            </div>
            <h2 className={`text-2xl font-black text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'កម្មវិធីសិក្សាចំណេះទូទៅ (Primary to Upper Secondary)' : 'General Education Pathway Overview'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Primary School 1-6 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg">
                  1-6
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">Primary Level</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'បឋមសិក្សា (ថ្នាក់ទី ១ ដល់ទី ៦)' : 'Primary School (Grades 1 to 6)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Focuses on literacy, math foundations, ethics, and early English and ICT exposure for young learners.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-3 text-xs">
                  <p className="font-bold text-slate-700">Key Subjects Covered:</p>
                  
                  {/* Grade 1 - 3 */}
                  <div className="space-y-1.5 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100">
                    <p className={`font-extrabold text-blue-800 text-[11px] ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      {currentLang === 'kh' ? 'ថ្នាក់ទី ១ – ៣ (Grade 1–3)' : 'Grade 1–3'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {[
                        { en: 'English', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Khmer Language', kh: 'ភាសាខ្មែរ' },
                        { en: 'Mathematics', kh: 'គណិតវិទ្យា' },
                        { en: 'Science', kh: 'វិទ្យាសាស្ត្រ' },
                        { en: 'Social Studies', kh: 'សិក្សាសង្គម' },
                        { en: 'Art', kh: 'សិល្បៈ' },
                        { en: 'Music', kh: 'តន្ត្រី' },
                        { en: 'PE', kh: 'អប់រំកាយ' },
                        { en: 'Computer', kh: 'កុំព្យូទ័រ' },
                        { en: 'Life Skills', kh: 'បំណិនជីវិត' }
                      ].map((sub, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? sub.kh : sub.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Grade 4 - 6 */}
                  <div className="space-y-1.5 bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100">
                    <p className={`font-extrabold text-indigo-800 text-[11px] ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      {currentLang === 'kh' ? 'ថ្នាក់ទី ៤ – ៦ (Grade 4–6)' : 'Grade 4–6'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {[
                        { en: 'English', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Khmer Language', kh: 'ភាសាខ្មែរ' },
                        { en: 'Mathematics', kh: 'គណិតវិទ្យា' },
                        { en: 'Science', kh: 'វិទ្យាសាស្ត្រ' },
                        { en: 'Social Studies', kh: 'សិក្សាសង្គម' },
                        { en: 'Computer / ICT', kh: 'កុំព្យូទ័រ / បច្ចេកវិទ្យា' },
                        { en: 'Art', kh: 'សិល្បៈ' },
                        { en: 'Music', kh: 'តន្ត្រី' },
                        { en: 'Physical Education', kh: 'អប់រំកាយ' },
                        { en: 'Health Education', kh: 'អប់រំសុខភាព' },
                        { en: 'Library', kh: 'បណ្ណាល័យ' },
                        { en: 'Life Skills', kh: 'បំណិនជីវិត' }
                      ].map((sub, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? sub.kh : sub.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-2xl text-[11px] text-slate-600 font-semibold text-center">
                Duration: 6 Academic Years (Grades 1-6)
              </div>
            </div>

            {/* Lower Secondary 7-9 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg">
                  7-9
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">Lower Secondary Level</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'អនុវិទ្យាល័យ (ថ្នាក់ទី ៧ ដល់ទី ៩)' : 'Lower Secondary (Grades 7 to 9)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Develops scientific reasoning, critical analysis, STEM projects, and prepares for MoEYS Grade 9 State Exams.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <p className="font-bold text-slate-700">Key Subjects Covered:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {[
                      { en: 'Khmer Language and Literature', kh: 'ភាសាខ្មែរ និងអក្សរសាស្ត្រ' },
                      { en: 'English / Foreign Language', kh: 'ភាសាអង់គ្លេស / ភាសាបរទេស' },
                      { en: 'Mathematics', kh: 'គណិតវិទ្យា' },
                      { en: 'Biology', kh: 'ជីវវិទ្យា' },
                      { en: 'Physics', kh: 'រូបវិទ្យា' },
                      { en: 'Chemistry', kh: 'គីមីវិទ្យា' },
                      { en: 'Earth Science', kh: 'ផែនដីវិទ្យា' },
                      { en: 'History', kh: 'ប្រវត្តិវិទ្យា' },
                      { en: 'Geography', kh: 'ភូមិវិទ្យា' },
                      { en: 'Morality and Civics', kh: 'សីលធម៌ និងពលរដ្ឋវិទ្យា' },
                      { en: 'Home Economics', kh: 'គេហវិទ្យា' },
                      { en: 'Physical Education (PE) and Sports', kh: 'អប់រំកាយ និងកីឡា' },
                      { en: 'Art Education', kh: 'សិល្បៈអប់រំ' },
                      { en: 'Health Education', kh: 'អប់រំសុខភាព' },
                      { en: 'Life Skills', kh: 'បំណិនជីវិត' }
                    ].map((sub, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-700 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? sub.kh : sub.en}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-2xl text-[11px] text-slate-600 font-semibold text-center">
                Duration: 3 Academic Years (Grades 7-9)
              </div>
            </div>

            {/* Upper Secondary 10-12 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-black text-lg">
                  10-12
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600">Upper Secondary Level</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'វិទ្យាល័យ (ថ្នាក់ទី ១០ ដល់ទី ១២)' : 'Upper Secondary (Grades 10 to 12)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Rigorous preparation for National High School Diploma (BacII), IELTS, university scholarships, and technical careers.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <p className="font-bold text-slate-700">Key Subjects Covered:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {[
                      { en: 'Khmer Literature', kh: 'អក្សរសាស្ត្រខ្មែរ' },
                      { en: 'English', kh: 'ភាសាអង់គ្លេស' },
                      { en: 'Mathematics', kh: 'គណិតវិទ្យា' },
                      { en: 'Physics', kh: 'រូបវិទ្យា' },
                      { en: 'Chemistry', kh: 'គីមីវិទ្យា' },
                      { en: 'Biology', kh: 'ជីវវិទ្យា' },
                      { en: 'Earth & Environmental Science', kh: 'ផែនដី និងបរិស្ថានវិទ្យា' },
                      { en: 'History', kh: 'ប្រវត្តិវិទ្យា' },
                      { en: 'Geography', kh: 'ភូមិវិទ្យា' },
                      { en: 'Moral-Civics', kh: 'សីលធម៌-ពលរដ្ឋវិទ្យា' },
                      { en: 'Home Economics', kh: 'គេហវិទ្យា' },
                      { en: 'Health Education', kh: 'អប់រំសុខភាព' },
                      { en: 'Physical Education & Sports', kh: 'អប់រំកាយ និងកីឡា' }
                    ].map((sub, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-700 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? sub.kh : sub.en}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-slate-50 p-3 rounded-2xl text-[11px] text-slate-600 font-semibold text-center">
                Duration: 3 Academic Years (Grades 10-12)
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. TECHNICAL & VOCATIONAL EDUCATION PATHWAY SECTION */}
      {activeTab === 'technical' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">3-Year Technical Vocational Certificate</span>
              <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">Don Bosco Salesian Standard</span>
            </div>
            <h2 className={`text-2xl font-black text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'កម្មវិធីសិក្សាជំនាញបច្ចេកទេស (Technical Classes Years 1-3)' : 'Technical Skill Classes (Years 1 to 3)'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Computer Skill Year 1-3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between col-span-1 md:col-span-3 lg:col-span-1">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Monitor className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">IT Department</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញកុំព្យូទ័រ (Computer Skill Year 1-3)' : 'Computer Skill (Years 1 to 3)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  3-Year professional diploma in computer engineering, accounting software, graphic design, database development, network administration, and CMS web development.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-4 text-xs">
                  {/* Year 1 */}
                  <div className="space-y-1.5 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                    <p className={`font-extrabold text-emerald-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ១ (Year 1)' : 'Year 1'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Basic computer & typing both Khmer and English', kh: 'កុំព្យូទ័របឋម និងការវាយអត្ថបទ ខ្មែរ-អង់គ្លេស' },
                        { en: 'Microsoft Word, Excel, Publisher', kh: 'Microsoft Word, Excel, Publisher' },
                        { en: 'Administrative Office', kh: 'ការងាររដ្ឋបាលការិយាល័យ' },
                        { en: 'Understanding Internet & Social Media', kh: 'ការយល់ដឹងពី Internet & Social Media' },
                        { en: 'Computer Engineer (Components & Hardware/Software Install)', kh: 'វិស្វកម្មកុំព្យូទ័រ (គ្រឿងបន្លាស់ & ដំឡើង Hardware/Software)' },
                        { en: 'Backup, Restore, Clone', kh: 'ការ Backup, Restore, Clone' },
                        { en: 'Desktop and Laptop Troubleshooting', kh: 'ការជួសជុល និងដោះស្រាយបញ្ហា Desktop & Laptop' },
                        { en: 'Printer and Troubleshooting', kh: 'ម៉ាស៊ីនព្រីន និងការដោះស្រាយបញ្ហា' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skills (Communication, Presentation skill and more)', kh: 'ជំនាញទន់ (ទំនាក់ទំនង ការធ្វើបទបង្ហាញ និងផ្សេងៗ)' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 2 */}
                  <div className="space-y-1.5 bg-teal-50/50 p-3 rounded-2xl border border-teal-100">
                    <p className={`font-extrabold text-teal-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ២ (Year 2)' : 'Year 2'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Accounting I (Principles of accounting)', kh: 'គណនេយ្យ I (គោលការណ៍គណនេយ្យ)' },
                        { en: 'Accounting II (QuickBooks)', kh: 'គណនេយ្យ II (កម្មវិធី QuickBooks)' },
                        { en: 'Graphic Design I (Adobe Photoshop, Plug-in, Preset, Additional Software)', kh: 'រចនាក្រាហ្វិក I (Adobe Photoshop, Plug-in, Preset)' },
                        { en: 'Graphic Design II (Adobe Illustrator and CorelDRAW, Real Project)', kh: 'រចនាក្រាហ្វិក II (Adobe Illustrator, CorelDRAW, គម្រោងជាក់ស្តែង)' },
                        { en: 'Database I (MS Access 2016)', kh: 'មូលដ្ឋានទិន្នន័យ I (MS Access 2016)' },
                        { en: 'Database II (VB.net)', kh: 'មូលដ្ឋានទិន្នន័យ II (VB.net)' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skills such as management skill', kh: 'ជំនាញទន់ (ជំនាញគ្រប់គ្រង)' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 3 */}
                  <div className="space-y-1.5 bg-cyan-50/50 p-3 rounded-2xl border border-cyan-100">
                    <p className={`font-extrabold text-cyan-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ៣ (Year 3)' : 'Year 3'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Network Engineer I (Network component, Peer to Peer, Router and Internet, ISP Configuration)', kh: 'វិស្វកម្មបណ្តាញ I (Network components, Peer to Peer, Router & Internet, ISP Config)' },
                        { en: 'Network Engineer II (Windows Server, Fingerprint Attendance, CCTV Camera security)', kh: 'វិស្វកម្មបណ្តាញ II (Windows Server, Fingerprint Attendance, CCTV Camera Security)' },
                        { en: 'Content Management System I (HTML, Blogger and WordPress)', kh: 'ប្រព័ន្ធគ្រប់គ្រងមាតិកា I (HTML, Blogger and WordPress)' },
                        { en: 'Content Management System II (Joomla latest, cPanel and Hosting)', kh: 'ប្រព័ន្ធគ្រប់គ្រងមាតិកា II (Joomla, cPanel and Hosting)' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skills', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-emerald-50 text-emerald-900 p-3 rounded-2xl text-[11px] font-bold text-center">
                Career: IT Technician, Graphic Designer, Network Specialist, Web Administrator, Accountant
              </div>
            </div>

            {/* Electrical Skill Year 1-3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600">Electrical Department</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញអគ្គិសនី (Electrical Skill Year 1-3)' : 'Electrical Skill (Years 1 to 3)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  3-Year practical engineering in house wiring, industrial motor controls, PLC automation, power distribution, and air conditioning systems.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-4 text-xs">
                  {/* Year 1 */}
                  <div className="space-y-1.5 bg-amber-50/50 p-3 rounded-2xl border border-amber-100">
                    <p className={`font-extrabold text-amber-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ១ (Year 1)' : 'Year 1'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Basic of electricity', kh: 'មូលដ្ឋានគ្រឹះអគ្គិសនី' },
                        { en: 'Basic Electrical System', kh: 'ប្រព័ន្ធអគ្គិសនីបឋម' },
                        { en: 'Safety in industry', kh: 'សុវត្ថិភាពក្នុងឧស្សាហកម្ម' },
                        { en: 'Electrical Drawing', kh: 'ការគូរផ្លង់អគ្គិសនី' },
                        { en: 'Auto CAD Level 1', kh: 'Auto CAD កម្រិត ១' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 2 */}
                  <div className="space-y-1.5 bg-orange-50/50 p-3 rounded-2xl border border-orange-100">
                    <p className={`font-extrabold text-orange-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ២ (Year 2)' : 'Year 2'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'PLC Level 1', kh: 'PLC កម្រិត ១' },
                        { en: 'Electricity Production', kh: 'ការផលិតថាមពលអគ្គិសនី' },
                        { en: 'Electricity division and Maintenance', kh: 'ការបែងចែក និងថែទាំអគ្គិសនី' },
                        { en: 'Motor Control', kh: 'ការបញ្ជាម៉ូទ័រអគ្គិសនី' },
                        { en: 'English language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 3 */}
                  <div className="space-y-1.5 bg-yellow-50/50 p-3 rounded-2xl border border-yellow-100">
                    <p className={`font-extrabold text-yellow-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ៣ (Year 3)' : 'Year 3'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'PLC Level 2', kh: 'PLC កម្រិត ២' },
                        { en: 'Industrial Electrical Systems', kh: 'ប្រព័ន្ធអគ្គិសនីឧស្សាហកម្ម' },
                        { en: 'Air conditioning', kh: 'ប្រព័ន្ធម៉ាស៊ីនត្រជាក់' },
                        { en: 'Small Business', kh: 'ការគ្រប់គ្រងអាជីវកម្មតូច' },
                        { en: 'Circuit analysis', kh: 'ការវិភាគសៀគ្វីអគ្គិសនី' },
                        { en: 'Project', kh: 'គម្រោងអនុវត្ត' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft Skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-amber-50 text-amber-900 p-3 rounded-2xl text-[11px] font-bold text-center">
                Career: Industrial Electrician, Electrical Engineer, PLC Specialist, HVAC & Aircon Tech
              </div>
            </div>

            {/* CNC Skill Year 1-3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Cpu className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">Mechanical Department</span>
                  <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'ជំនាញម៉ាស៊ីន CNC (CNC Skill Year 1-3)' : 'CNC Skill (Years 1 to 3)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  3-Year advanced mechanical engineering, CAD/CAM design, G-Code programming, CNC lathe & milling precision machining.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-4 text-xs">
                  {/* Year 1 */}
                  <div className="space-y-1.5 bg-rose-50/50 p-3 rounded-2xl border border-rose-100">
                    <p className={`font-extrabold text-rose-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ១ (Year 1)' : 'Year 1'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Basic Machining & Mechanical Safety', kh: 'មូលដ្ឋានគ្រឹះម៉ាស៊ីន និងសុវត្ថិភាព' },
                        { en: 'Mechanical Drawing & Measurement', kh: 'ការគូរផ្លង់បច្ចេកទេស និងការវាស់វែង' },
                        { en: 'Auto CAD Level 1', kh: 'Auto CAD កម្រិត ១' },
                        { en: 'Manual Lathe & Milling Machine Operation', kh: 'ការប្រើប្រាស់ម៉ាស៊ីនក្រឡឹង និងខួងដៃ' },
                        { en: 'Metal Fitting & Bench Work', kh: 'ការងារគ្រឿងចក្របឋម' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 2 */}
                  <div className="space-y-1.5 bg-pink-50/50 p-3 rounded-2xl border border-pink-100">
                    <p className={`font-extrabold text-pink-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ២ (Year 2)' : 'Year 2'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'CNC Lathe & Milling Machine Operation', kh: 'ការបញ្ជាម៉ាស៊ីន CNC ក្រឡឹង និងខួង' },
                        { en: 'G-Code & M-Code Programming', kh: 'ការសរសេរកម្មវិធី G-Code & M-Code' },
                        { en: 'CAD/CAM Design (SolidWorks / MasterCAM)', kh: 'ការរចនា CAD/CAM (SolidWorks / MasterCAM)' },
                        { en: 'Material Technology & Metallurgy', kh: 'បច្ចេកវិទ្យាសម្ភារៈ' },
                        { en: 'Precision Measurement & Quality Control', kh: 'ការវាស់វែងច្បាស់លាស់' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-pink-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Year 3 */}
                  <div className="space-y-1.5 bg-red-50/50 p-3 rounded-2xl border border-red-100">
                    <p className={`font-extrabold text-red-800 text-xs flex items-center gap-1.5 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      {currentLang === 'kh' ? 'ឆ្នាំទី ៣ (Year 3)' : 'Year 3'}
                    </p>
                    <div className="space-y-1 pl-1">
                      {[
                        { en: 'Advanced Multi-Axis CNC Machining', kh: 'ការបញ្ជាម៉ាស៊ីន CNC កម្រិតខ្ពស់' },
                        { en: 'Industrial Machinery Maintenance', kh: 'ការថែទាំម៉ាស៊ីនឧស្សាហកម្ម' },
                        { en: 'Small Business & Workshop Management', kh: 'ការគ្រប់គ្រងរោងជាង និងអាជីវកម្ម' },
                        { en: 'Practical Industrial Project', kh: 'គម្រោងអនុវត្តឧស្សាហកម្ម' },
                        { en: 'English Language', kh: 'ភាសាអង់គ្លេស' },
                        { en: 'Soft skill', kh: 'ជំនាញទន់' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                          <span className={currentLang === 'kh' ? 'font-khmer' : ''}>{currentLang === 'kh' ? item.kh : item.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 bg-rose-50 text-rose-900 p-3 rounded-2xl text-[11px] font-bold text-center">
                Career: CNC Machinist, CAD/CAM Programmer, Mechanical Technician, Precision Engineer
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Student Accommodation & Boarding Facilities (Boys & Girls) */}
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-950 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>🏠</span>
                <span>Campus Living & Boarding</span>
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold">
                Boys & Girls Accommodations
              </span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-black text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' 
                ? 'អន្តេវាសិកដ្ឋាន និងកន្លែងស្នាក់នៅសម្រាប់សិស្សប្រុស និងសិស្សស្រី' 
                : 'Student Accommodation & Boarding Houses (Boys & Girls)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {currentLang === 'kh'
                ? 'សាលាដុនបូស្កូប៉ោយប៉ែត មានផ្តល់ជូននូវកន្លែងស្នាក់នៅ (អន្តេវាសិកដ្ឋាន) ស្របតាមស្តង់ដារ សុវត្ថិភាពខ្ពស់ ដាច់ដោយឡែកពីគ្នាសម្រាប់សិស្សប្រុស និងសិស្សស្រី ដែលមកពីខេត្តឆ្ងាយៗ ឬគ្រួសារខ្វះខាត។'
                : 'Don Bosco Educational Pathway provides safe, structured, and nurturing on-campus boarding facilities with dedicated separate accommodation houses for boys/young men and girls/young women from poor rural areas.'}
            </p>
          </div>

          <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-2xl text-xs space-y-1 shrink-0 shadow-lg border border-amber-300">
            <div className="flex items-center gap-1.5 font-black text-sm">
              <DollarSign className="w-4 h-4" />
              <span>
                {currentLang === 'kh' ? 'ថ្លៃស្នាក់នៅពេញមួយឆ្នាំ៖ $360 USD' : 'Full Year Boarding: $360 USD'}
              </span>
            </div>
            <p className="text-[11px] font-bold text-slate-900">
              {currentLang === 'kh' ? '($90 / ត្រីមាស) រួមបញ្ចូលអាហារ ៣ពេល & សុវត្ថិភាព ២៤/៧' : '($90/Term) Includes Housing & 3 Meals Daily'}
            </p>
          </div>
        </div>

        {/* Boarding House Cards: Boys vs Girls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Boys / Young Men Accommodation */}
          <div className="bg-slate-800/80 border border-blue-500/30 hover:border-blue-500 p-6 rounded-3xl space-y-4 transition group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-xl shadow-lg">
                  👦
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black text-blue-400 tracking-wider">Male Campus Residence</span>
                  <h3 className={`text-lg font-bold text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'អន្តេវាសិកដ្ឋានសិស្សប្រុស (Boys Boarding House)' : "Boys & Young Men's Accommodation"}
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded-lg border border-blue-400/30">
                Male Dormitory
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {currentLang === 'kh'
                ? 'បរិយាកាសរស់នៅប្រកបដោយវិន័យ ភាពជាបងប្អូន និងការថែទាំពីលោកឪពុក និងលោកគ្រូដុនបូស្កូ។ បំពាក់ដោយបន្ទប់គេងស្អាតបាត ម៉ោងសិក្សាស្រាវជ្រាវ និងទីលានកីឡា។'
                : 'Safe, fraternal living environment supervised by Salesian fathers and brothers. Features clean dormitory beds, evening study halls, sports grounds, and moral mentoring.'}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-700/80 text-xs text-slate-300">
              <p className="font-bold text-blue-300 text-[11px] uppercase tracking-wider">Included Amenities & Values:</p>
              {[
                currentLang === 'kh' ? 'បន្ទប់គេងដាច់ដោយឡែក សុវត្ថិភាព និងអនាម័យ' : 'Spacious, clean dorm beds with personal lockers',
                currentLang === 'kh' ? 'ម៉ោងសិក្សាស្វ័យសិក្សា និងរំលឹកមេរៀនពេលល្ងាច' : 'Supervised evening study hall & homework tutoring',
                currentLang === 'kh' ? 'ទីលានកីឡាបាល់ទាត់ បាល់បោះ និងការហាត់ប្រាណ' : 'Access to football field, basketball court & sports',
                currentLang === 'kh' ? 'ការបណ្តុះបណ្តាលស្មារតីបងប្អូន និងសីលធម៌រស់នៅ' : 'Salesian fraternal spirit, discipline & leadership training'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Girls / Young Women Accommodation */}
          <div className="bg-slate-800/80 border border-rose-500/30 hover:border-rose-500 p-6 rounded-3xl space-y-4 transition group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-black text-xl shadow-lg">
                  👧
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black text-rose-400 tracking-wider">Female Campus Residence</span>
                  <h3 className={`text-lg font-bold text-white ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? 'អន្តេវាសិកដ្ឋានសិស្សស្រី (Girls Boarding House)' : "Girls & Young Women's Accommodation"}
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-[10px] font-bold rounded-lg border border-rose-400/30">
                Female Dormitory
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {currentLang === 'kh'
                ? 'កន្លែងស្នាក់នៅប្រកបដោយសុវត្ថិភាពខ្ពស់បំផុត គ្រប់គ្រងដោយអ្នកម្តាយ និងអ្នកមើលថែស្ត្រី។ ផ្តល់ការគាំទ្រផ្នែកការសិក្សា សុខភាព សុវត្ថិភាព និងបំណិនជីវិតសម្រាប់ក្មេងស្រី។'
                : 'Secure, protected dormitory compound managed by Salesian sisters and dedicated female house mothers. Fosters academic growth, personal safety, hygiene, and women empowerment.'}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-700/80 text-xs text-slate-300">
              <p className="font-bold text-rose-300 text-[11px] uppercase tracking-wider">Included Amenities & Values:</p>
              {[
                currentLang === 'kh' ? 'អគារស្នាក់នៅដាច់ដោយឡែក និងសុវត្ថិភាព ២៤/៧' : 'Strict 24/7 access control & secure female compound',
                currentLang === 'kh' ? 'ការបណ្តុះបណ្តាលបំណិនជីវិត និងអនាម័យស្ត្រី' : 'Life-skills workshops, tailoring & hygiene guidance',
                currentLang === 'kh' ? 'អាហារូបត្ថម្ភអាហារ ៣ពេលប្រចាំថ្ងៃ' : 'Nutritious balanced 3 meals daily in dining hall',
                currentLang === 'kh' ? 'ការលើកកម្ពស់ការអប់រំបច្ចេកទេសសម្រាប់ស្ត្រី' : 'Empowerment for girls in STEM & Technical Education'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Facilities Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-center text-xs">
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl space-y-1">
            <span className="text-lg">🍲</span>
            <p className="font-bold text-slate-200">3 Meals Daily</p>
            <p className="text-[10px] text-slate-400">Nutritious Dining Hall</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl space-y-1">
            <span className="text-lg">🛡️</span>
            <p className="font-bold text-slate-200">24/7 Security</p>
            <p className="text-[10px] text-slate-400">Gated Safe Campus</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl space-y-1">
            <span className="text-lg">📚</span>
            <p className="font-bold text-slate-200">Study Halls</p>
            <p className="text-[10px] text-slate-400">Supervised Evening Review</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl space-y-1">
            <span className="text-lg">⚽</span>
            <p className="font-bold text-slate-200">Sports & Health</p>
            <p className="text-[10px] text-slate-400">Playgrounds & Fitness</p>
          </div>
        </div>
      </div>

      {/* Special Dual Program Advantages */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className={`text-2xl font-bold text-slate-900 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'លក្ខណៈពិសេសនៃសាលាដុនបូស្កូ ប៉ោយប៉ែត' : 'Why Choose Don Bosco Technical School Poipet?'}
          </h2>
          <p className="text-xs text-slate-500">
            Bridging general education with high-demand vocational technical careers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <Cpu className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-slate-800">Modern Technical Workshops</h4>
            <p className="text-slate-500 text-[11px]">Real industrial CNC machines, electrical test benches, and computer labs.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <Globe className="w-6 h-6 text-indigo-600" />
            <h4 className="font-bold text-slate-800">Bilingual & Technical English</h4>
            <p className="text-slate-500 text-[11px]">All technical students receive specialized English training for multinational jobs.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <Calculator className="w-6 h-6 text-emerald-600" />
            <h4 className="font-bold text-slate-800">99%+ Job Placement</h4>
            <p className="text-slate-500 text-[11px]">Direct partnerships with factories, companies, and IT firms across Cambodia.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <Award className="w-6 h-6 text-amber-600" />
            <h4 className="font-bold text-slate-800">Salesian Character Building</h4>
            <p className="text-slate-500 text-[11px]">Education of the heart, instilling discipline, honesty, and community leadership.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

