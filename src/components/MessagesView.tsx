import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, Circle, Search, Trash2 } from 'lucide-react';
import { Language, ContactMessage } from '../types';

interface MessagesViewProps {
  currentLang: Language;
  userRole: 'guest' | 'teacher' | 'manager';
}

export const MessagesView: React.FC<MessagesViewProps> = ({ currentLang, userRole }) => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('brightedu_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  const saveMessages = (updated: ContactMessage[]) => {
    setMessages(updated);
    localStorage.setItem('brightedu_messages', JSON.stringify(updated));
  };

  const markAsRead = (id: string) => {
    const updated = messages.map(msg => 
      msg.id === id ? { ...msg, isRead: true } : msg
    );
    saveMessages(updated);
  };

  const deleteMessage = (id: string) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      const updated = messages.filter(msg => msg.id !== id);
      saveMessages(updated);
    }
  };

  const filteredMessages = messages.filter(msg => 
    msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-black text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {currentLang === 'kh' ? 'សារទំនាក់ទំនង' : 'Contact Messages'}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        {filteredMessages.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Mail className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p>No messages found.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`p-6 transition hover:bg-slate-50 ${!msg.isRead ? 'bg-blue-50/30' : ''}`}
                onClick={() => !msg.isRead && markAsRead(msg.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="mt-1">
                      {!msg.isRead ? (
                        <Circle className="w-4 h-4 text-blue-500 fill-blue-500" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-slate-300" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-bold text-slate-800">{msg.name}</span>
                        <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-100 rounded-full">
                          {msg.email}
                        </span>
                        <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-100 rounded-full">
                          {msg.phone}
                        </span>
                        <span className="text-xs text-slate-400 ml-auto">
                          {new Date(msg.date).toLocaleString()}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-2">{msg.subject}</h4>
                      <p className="text-sm text-slate-600 whitespace-pre-wrap">{msg.message}</p>
                    </div>
                  </div>
                  
                  {userRole === 'manager' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMessage(msg.id);
                      }}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
