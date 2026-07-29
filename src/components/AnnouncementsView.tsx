import React, { useState } from 'react';
import { Megaphone, Plus, Calendar, AlertTriangle, Tag, Trash2 } from 'lucide-react';
import { Announcement, Language } from '../types';
import { translations } from '../translations/translations';
import { getKhmerFullDate } from '../utils/khmerDate';

interface AnnouncementsViewProps {
  announcements: Announcement[];
  currentLang: Language;
  userRole?: 'guest' | 'teacher' | 'manager';
  onAddAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  onDeleteAnnouncement?: (id: string) => void;
}

export const AnnouncementsView: React.FC<AnnouncementsViewProps> = ({
  announcements,
  currentLang,
  userRole = 'manager',
  onAddAnnouncement,
  onDeleteAnnouncement
}) => {
  const t = translations[currentLang];

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    titleEn: '',
    titleKh: '',
    contentEn: '',
    contentKh: '',
    category: 'General' as 'General' | 'Exam' | 'Holiday' | 'Event',
    date: new Date().toISOString().slice(0, 10),
    authorEn: 'School Administration',
    authorKh: 'គណៈគ្រប់គ្រងសាលា',
    isUrgent: false
  });

  const filteredAnnouncements = announcements.filter(a => {
    if (selectedCategory === 'All') return true;
    return a.category === selectedCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAnnouncement(formData);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.announcements.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.announcements.subtitle}</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.announcements.addAnnouncement}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'General', 'Exam', 'Holiday', 'Event'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat === 'All' ? t.common.all : cat}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((a) => {
          const khmerDate = getKhmerFullDate(a.date, a.dateKh);
          return (
            <div
              key={a.id}
              className={`p-6 rounded-3xl border transition-all space-y-3 ${
                a.isUrgent
                  ? 'bg-rose-50/40 border-rose-200 ring-1 ring-rose-200'
                  : 'bg-white border-slate-100 shadow-xs'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {a.isUrgent && (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 bg-rose-600 text-white font-bold text-[10px] rounded-full uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" />
                      {t.announcements.urgent}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-bold text-[11px] rounded-full">
                    {a.category}
                  </span>
                </div>

                {currentLang === 'kh' ? (
                  <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl px-3 py-1.5 text-xs text-amber-950 font-khmer space-y-0.5 text-right sm:text-left">
                    <div className="flex items-center gap-1.5 font-bold text-amber-900">
                      <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{khmerDate.lunarLine}</span>
                    </div>
                    <div className="text-[11px] text-amber-800/90 font-medium">
                      {khmerDate.solarLine}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{a.date}</span>
                  </div>
                )}
              </div>

              <div>
                <h3 className={`text-base font-bold text-slate-800 mb-1 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? a.titleKh : a.titleEn}
                </h3>
                <p className={`text-xs text-slate-600 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? a.contentKh : a.contentEn}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>{t.announcements.postedBy}: {currentLang === 'kh' ? a.authorKh : a.authorEn}</span>
                {userRole === 'manager' && onDeleteAnnouncement && (
                  <button
                    onClick={() => onDeleteAnnouncement(a.id)}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-rose-600 hover:bg-rose-50 rounded-lg transition font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{currentLang === 'kh' ? 'លុបប្រកាស' : 'Delete Post'}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Announcement Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.announcements.addAnnouncement}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Title (English) *</label>
                <input
                  type="text"
                  required
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  placeholder="Parent-Teacher Conference Notice"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Title (Khmer) *</label>
                <input
                  type="text"
                  required
                  value={formData.titleKh}
                  onChange={(e) => setFormData({ ...formData, titleKh: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-khmer"
                  placeholder="ការអញ្ជើញចូលរួមប្រជុំអាណាព្យាបាលសិស្ស"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Content (English) *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.contentEn}
                  onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Content (Khmer) *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.contentKh}
                  onChange={(e) => setFormData({ ...formData, contentKh: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-khmer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.announcements.category}</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="General">General</option>
                    <option value="Exam">Exam</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Event">Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{currentLang === 'kh' ? 'កាលបរិច្ឆេទ' : 'Date'}</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer inline-flex">
                  <input
                    type="checkbox"
                    checked={formData.isUrgent}
                    onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
                    className="w-4 h-4 text-rose-600 rounded border-slate-300"
                  />
                  <span className="font-bold text-rose-600">{t.announcements.urgent}</span>
                </label>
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
