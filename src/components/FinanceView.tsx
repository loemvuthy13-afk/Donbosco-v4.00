import React, { useState } from 'react';
import { Plus, Receipt, DollarSign, Filter, Eye, CheckCircle2, AlertCircle } from 'lucide-react';
import { FeePayment, Student, Language } from '../types';
import { translations } from '../translations/translations';
import { ReceiptModal } from './ReceiptModal';

interface FinanceViewProps {
  fees: FeePayment[];
  students: Student[];
  currentLang: Language;
  onAddPayment: (payment: Omit<FeePayment, 'id' | 'receiptNo'>) => void;
  openAddPaymentModalTrigger?: boolean;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  fees,
  students,
  currentLang,
  onAddPayment,
  openAddPaymentModalTrigger
}) => {
  const t = translations[currentLang];

  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [selectedReceipt, setSelectedReceipt] = useState<FeePayment | null>(null);
  const [showAddModal, setShowAddModal] = useState(openAddPaymentModalTrigger || false);

  const [formData, setFormData] = useState({
    studentId: students[0]?.id || '',
    termDescription: 'Semester 1 Tuition Fee',
    amountUsd: 450,
    paidAmountUsd: 450,
    paymentMethod: 'ABA Bank' as 'ABA Bank' | 'Wing' | 'Cash' | 'ACLEDA',
    paymentDate: new Date().toISOString().slice(0, 10)
  });

  const filteredFees = fees.filter(f => {
    if (selectedStatusFilter === 'All') return true;
    return f.status === selectedStatusFilter;
  });

  const handleOpenAdd = () => {
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === formData.studentId) || students[0];
    const amountKhr = formData.amountUsd * 4100;
    
    let status: 'Paid' | 'Partial' | 'Unpaid' = 'Unpaid';
    if (formData.paidAmountUsd >= formData.amountUsd) {
      status = 'Paid';
    } else if (formData.paidAmountUsd > 0) {
      status = 'Partial';
    }

    onAddPayment({
      studentId: st.id,
      studentNameEn: st.nameEn,
      studentNameKh: st.nameKh,
      gradeClass: st.gradeClass,
      termDescription: formData.termDescription,
      amountUsd: formData.amountUsd,
      amountKhr,
      paidAmountUsd: formData.paidAmountUsd,
      paymentDate: formData.paymentDate,
      status,
      paymentMethod: formData.paymentMethod
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
            {t.finance.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.finance.subtitle}</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition transform active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.finance.collectPayment}</span>
        </button>
      </div>

      {/* Filter & Metrics Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-800 focus:outline-none"
          >
            <option value="All">{t.common.all} {t.common.status}</option>
            <option value="Paid">{t.finance.paid}</option>
            <option value="Partial">{t.finance.partial}</option>
            <option value="Unpaid">{t.finance.unpaid}</option>
          </select>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="text-slate-500">
            {fees.length} {currentLang === 'kh' ? 'កំណត់ត្រា' : 'Total Receipts'}
          </span>
        </div>
      </div>

      {/* Receipts Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">{t.finance.receiptNo}</th>
                <th className="py-3 px-4">{t.students.fullName}</th>
                <th className="py-3 px-4">{t.students.class}</th>
                <th className="py-3 px-4">{t.finance.termDescription}</th>
                <th className="py-3 px-4">{t.finance.amountUsd}</th>
                <th className="py-3 px-4">{t.common.status}</th>
                <th className="py-3 px-4 text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredFees.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-4 font-mono font-bold text-blue-600">
                    {p.receiptNo}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-800">{p.studentNameEn}</p>
                    <p className="text-[11px] text-slate-500 font-khmer">{p.studentNameKh}</p>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {p.gradeClass}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">
                    {p.termDescription}
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-900">
                    ${p.paidAmountUsd} / ${p.amountUsd}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      p.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
                      p.status === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {p.status === 'Paid' ? t.finance.paid : p.status === 'Partial' ? t.finance.partial : t.finance.unpaid}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedReceipt(p)}
                      className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title={t.common.print}
                    >
                      <Receipt className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collect Payment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
            <h3 className={`text-lg font-bold text-slate-800 ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {t.finance.collectPayment}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.students.title}</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.nameEn} - {s.gradeClass}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.finance.termDescription}</label>
                <input
                  type="text"
                  required
                  value={formData.termDescription}
                  onChange={(e) => setFormData({ ...formData, termDescription: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  placeholder="Semester 1 Tuition Fee"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">{t.finance.amountUsd} *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formData.amountUsd}
                    onChange={(e) => setFormData({ ...formData, amountUsd: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Paid Amount ($ USD) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formData.paidAmountUsd}
                    onChange={(e) => setFormData({ ...formData, paidAmountUsd: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">{t.finance.paymentMethod}</label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="ABA Bank">ABA Bank KHQR</option>
                  <option value="Wing">Wing Bank / Money</option>
                  <option value="ACLEDA">ACLEDA Mobile</option>
                  <option value="Cash">Cash (សាច់ប្រាក់)</option>
                </select>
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

      {/* Official Receipt Modal */}
      {selectedReceipt && (
        <ReceiptModal
          payment={selectedReceipt}
          currentLang={currentLang}
          onClose={() => setSelectedReceipt(null)}
        />
      )}

    </div>
  );
};
