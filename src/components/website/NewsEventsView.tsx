import React, { useState } from 'react';
import { Calendar, Tag, AlertTriangle, Image as ImageIcon, Award, Sparkles, X, ChevronLeft, ChevronRight, Heart, MessageCircle, Share2, Send } from 'lucide-react';
import { Language, Announcement } from '../../types';
import { translations } from '../../translations/translations';
import { getKhmerFullDate } from '../../utils/khmerDate';

// Import images from src/assets/gallery
import g0907 from '../../assets/gallery/IMG_0907.jpg';
import g0911 from '../../assets/gallery/IMG_0911.jpg';
import g0913 from '../../assets/gallery/IMG_0913.jpg';
import g0914 from '../../assets/gallery/IMG_0914.jpg';
import g0918 from '../../assets/gallery/IMG_0918.jpg';
import gPhoto1 from '../../assets/gallery/photo_2026-02-01_19-53-36.jpg';
import gPhoto2 from '../../assets/gallery/photo_2026-04-06_13-36-14.jpg';
import gPhoto3 from '../../assets/gallery/photo_2026-04-06_13-36-24.jpg';
import gPhoto4 from '../../assets/gallery/photo_38_2025-06-16_15-55-47.jpg';
import gPhoto5 from '../../assets/gallery/photo_44_2025-06-16_15-55-47.jpg';

interface SocialState {
  likes: number;
  comments: { user: string, text: string }[];
  isLiked: boolean;
  showComments: boolean;
  newComment: string;
}

interface NewsEventsViewProps {
  currentLang: Language;
  announcements: Announcement[];
}

export const NewsEventsView: React.FC<NewsEventsViewProps> = ({
  currentLang,
  announcements
}) => {
  const t = translations[currentLang];
  const [selectedImgIndex, setSelectedImgIndex] = useState<number | null>(null);
  
  // Social interactions state
  const [socialStats, setSocialStats] = useState<Record<string, SocialState>>(() => {
    const initial: Record<string, SocialState> = {};
    announcements.forEach((a, i) => {
      initial[a.id] = {
        likes: 12 + i * 3,
        comments: [],
        isLiked: false,
        showComments: false,
        newComment: ''
      };
    });
    return initial;
  });

  const getSocialState = (id: string) => {
    return socialStats[id] || { likes: 0, comments: [], isLiked: false, showComments: false, newComment: '' };
  };

  const handleLike = (id: string) => {
    setSocialStats(prev => {
      const current = getSocialState(id);
      return {
        ...prev,
        [id]: {
          ...current,
          isLiked: !current.isLiked,
          likes: current.isLiked ? current.likes - 1 : current.likes + 1
        }
      };
    });
  };

  const toggleComments = (id: string) => {
    setSocialStats(prev => {
      const current = getSocialState(id);
      return {
        ...prev,
        [id]: {
          ...current,
          showComments: !current.showComments
        }
      };
    });
  };

  const handleCommentChange = (id: string, val: string) => {
    setSocialStats(prev => {
      const current = getSocialState(id);
      return {
        ...prev,
        [id]: {
          ...current,
          newComment: val
        }
      };
    });
  };

  const submitComment = (id: string) => {
    setSocialStats(prev => {
      const current = getSocialState(id);
      if (!current.newComment.trim()) return prev;
      return {
        ...prev,
        [id]: {
          ...current,
          comments: [...current.comments, { user: currentLang === 'kh' ? 'អ្នកទស្សនា' : 'Guest User', text: current.newComment }],
          newComment: ''
        }
      };
    });
  };

  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator.share({
        title,
        url: window.location.href
      }).catch(console.error);
    } else {
      alert(currentLang === 'kh' ? 'តំណភ្ជាប់ត្រូវបានចម្លង!' : 'Link copied to clipboard!');
    }
  };

  const galleryImages = [
    { titleEn: "Don Bosco Poipet Campus Activity", titleKh: "សកម្មភាពក្នុងសាលាដុនបូស្កូប៉ោយប៉ែត", url: g0907 },
    { titleEn: "Student Workshop & Training", titleKh: "ការហ្វឹកហាត់ និងការសិក្សាអនុវត្តជាក់ស្តែង", url: g0911 },
    { titleEn: "Academic Classroom & Learning", titleKh: "សកម្មភាពសិក្សាក្នុងថ្នាក់រៀន", url: g0913 },
    { titleEn: "Vocational & Technical Training", titleKh: "ការបណ្តុះបណ្តាលជំនាញបច្ចេកទេស", url: g0914 },
    { titleEn: "Student Assembly & Ceremonies", titleKh: "ពិធីជួបជុំ និងសកម្មភាពសិស្សានុសិស្ស", url: g0918 },
    { titleEn: "Campus Life & Cultural Event", titleKh: "កម្មវិធីវប្បធម៌ និងជីវិតសិស្សក្នុងសាលា", url: gPhoto1 },
    { titleEn: "Student Collaboration & Group Work", titleKh: "ការធ្វើការងារជាក្រុមរបស់សិស្ស", url: gPhoto2 },
    { titleEn: "Outdoor School Activities", titleKh: "សកម្មភាពក្រៅថ្នាក់រៀន", url: gPhoto3 },
    { titleEn: "Don Bosco Student Celebration", titleKh: "ពិធីអបអរសាទររបស់សិស្សដុនបូស្កូ", url: gPhoto4 },
    { titleEn: "Youth Community & Solidarity", titleKh: "សាមគ្គីភាព និងសហគមន៍យុវជន", url: gPhoto5 },
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-12 space-y-3 shadow-xl">
        <span className="px-3 py-1 bg-white/20 text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">
          School News & Events
        </span>
        <h1 className={`text-3xl sm:text-4xl font-black ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍សាលារៀន' : 'Latest News, Notices & Events'}
        </h1>
        <p className={`text-xs sm:text-sm text-blue-100 max-w-2xl leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          Stay updated with school announcements, upcoming exam schedules, parent-teacher meetings, and student achievements.
        </p>
      </div>

      {/* Announcements Stream */}
      <div className="space-y-4">
        <h2 className={`text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
          {currentLang === 'kh' ? 'សេចក្តីប្រកាសព័ត៌មានផ្លូវការ' : 'Official School Announcements'}
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {announcements.map((a) => {
            const khmerDate = getKhmerFullDate(a.date, a.dateKh);
            return (
              <div
                key={a.id}
                className={`p-4 sm:p-6 -mx-4 sm:mx-0 border-y sm:border sm:rounded-3xl transition space-y-3 ${
                  a.isUrgent
                    ? 'bg-rose-50/50 border-rose-200 ring-1 ring-rose-200'
                    : 'bg-white border-slate-200 sm:border-slate-100 shadow-sm sm:shadow-xs'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* User profile picture placeholder */}
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                        {currentLang === 'kh' ? a.authorKh : a.authorEn}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span>{a.date}</span>
                        <span>•</span>
                        <span className="font-medium text-blue-600">{a.category}</span>
                        {a.isUrgent && (
                          <span className="flex items-center gap-0.5 text-rose-600 font-bold uppercase tracking-wider">
                            <AlertTriangle className="w-3 h-3" />
                            Urgent
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className={`text-base font-bold text-slate-800 mb-1 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? a.titleKh : a.titleEn}
                  </h3>
                  <p className={`text-[13px] text-slate-700 leading-relaxed ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                    {currentLang === 'kh' ? a.contentKh : a.contentEn}
                  </p>
                </div>
                
                {/* Social Actions */}
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleLike(a.id)}
                      className={`flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${getSocialState(a.id).isLiked ? 'text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      <Heart className={`w-4 h-4 ${getSocialState(a.id).isLiked ? 'fill-rose-600' : ''}`} />
                      <span>{getSocialState(a.id).likes}</span>
                    </button>
                    <button 
                      onClick={() => toggleComments(a.id)}
                      className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{getSocialState(a.id).comments.length}</span>
                    </button>
                  </div>
                  <button 
                    onClick={() => handleShare(currentLang === 'kh' ? a.titleKh : a.titleEn)}
                    className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{currentLang === 'kh' ? 'ចែករំលែក' : 'Share'}</span>
                  </button>
                </div>

                {/* Comments Section */}
                {getSocialState(a.id).showComments && (
                  <div className="pt-3 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    {getSocialState(a.id).comments.map((comment, i) => (
                      <div key={i} className="flex gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold text-slate-500">{comment.user.charAt(0)}</span>
                        </div>
                        <div className="bg-slate-50 rounded-2xl rounded-tl-none px-3 py-2 text-[13px]">
                          <span className="font-bold text-slate-800 block text-xs">{comment.user}</span>
                          <span className="text-slate-700">{comment.text}</span>
                        </div>
                      </div>
                    ))}
                    
                    <div className="flex gap-2 pt-1">
                      <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-[10px] font-bold text-blue-700">Me</span>
                      </div>
                      <div className="flex-1 flex gap-2">
                        <input 
                          type="text" 
                          value={getSocialState(a.id).newComment}
                          onChange={(e) => handleCommentChange(a.id, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') submitComment(a.id);
                          }}
                          placeholder={currentLang === 'kh' ? 'សរសេរមតិ...' : 'Write a comment...'}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                        <button 
                          onClick={() => submitComment(a.id)}
                          disabled={!getSocialState(a.id).newComment.trim()}
                          className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors shrink-0"
                        >
                          <Send className="w-3.5 h-3.5 ml-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Campus Photo Gallery */}
      <div className="bg-white px-0 sm:px-8 py-6 sm:py-8 sm:rounded-3xl border-y sm:border border-slate-100 sm:shadow-xs space-y-4 sm:space-y-6 -mx-4 sm:mx-0">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 sm:pb-4 px-4 sm:px-0 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-blue-600" />
            <h2 className={`text-lg sm:text-xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'រូបភាពសកម្មភាពសាលារៀន (Campus Life Gallery)' : 'Campus Life Gallery'}
            </h2>
          </div>
          <span className="text-[10px] sm:text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full">
            {galleryImages.length} {currentLang === 'kh' ? 'រូបភាព' : 'Photos'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 sm:gap-4 px-1 sm:px-0">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImgIndex(idx)}
              className={`group relative ${idx === 0 && galleryImages.length % 2 !== 0 ? 'col-span-2 aspect-video' : 'aspect-square'} sm:aspect-4/3 sm:rounded-2xl overflow-hidden cursor-pointer bg-slate-100`}
            >
              <img
                src={img.url}
                alt={currentLang === 'kh' ? img.titleKh : img.titleEn}
                className="w-full h-full object-cover group-hover:scale-108 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 sm:p-3 flex flex-col justify-end">
                <p className={`text-white text-[10px] sm:text-xs font-bold leading-snug line-clamp-2 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                  {currentLang === 'kh' ? img.titleKh : img.titleEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImgIndex !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <button
            onClick={() => setSelectedImgIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition z-10"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setSelectedImgIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryImages.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => setSelectedImgIndex((prev) => (prev !== null && prev < galleryImages.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-3 p-2">
            <img
              src={galleryImages[selectedImgIndex].url}
              alt={currentLang === 'kh' ? galleryImages[selectedImgIndex].titleKh : galleryImages[selectedImgIndex].titleEn}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="text-center text-white space-y-1 max-w-lg">
              <p className={`font-extrabold text-base ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
                {currentLang === 'kh' ? galleryImages[selectedImgIndex].titleKh : galleryImages[selectedImgIndex].titleEn}
              </p>
              <p className="text-xs text-slate-300 font-mono">
                {selectedImgIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
