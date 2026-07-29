import React from 'react';
import { Printer, CheckCircle2, ShieldCheck, Download, X } from 'lucide-react';
import { FeePayment, Language } from '../types';
import { translations } from '../translations/translations';

interface ReceiptModalProps {
  payment: FeePayment;
  currentLang: Language;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  payment,
  currentLang,
  onClose
}) => {
  const t = translations[currentLang];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200 border border-slate-100 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Official Header */}
        <div className="text-center space-y-1 border-b border-slate-200 pb-4">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest font-khmer">
            ព្រះរាជាណាចក្រកម្ពុជា ជាតិ សាសនា ព្រះមហាក្សត្រ
          </p>
          <h2 className="text-xl font-extrabold text-blue-900 font-khmer">
            {t.appName}
          </h2>
          <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">
            {t.finance.officialReceipt}
          </p>
          <p className="text-[10px] text-slate-400 font-mono">No: {payment.receiptNo}</p>
        </div>

        {/* Receipt Details Grid */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3 text-xs">
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-slate-400 text-[10px] block">{t.finance.receivedFrom}</span>
              <p className="font-bold text-slate-800 text-sm">{payment.studentNameEn}</p>
              <p className="text-slate-600 font-khmer">{payment.studentNameKh}</p>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] block">{t.students.class}</span>
              <p className="font-bold text-slate-800 text-sm">{payment.gradeClass}</p>
              <p className="text-slate-500">{t.finance.issuedDate}: {payment.paymentDate}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60 flex justify-between items-center">
            <div>
              <span className="text-slate-400 text-[10px] block">{t.finance.termDescription}</span>
              <p className="font-semibold text-slate-800">{payment.termDescription}</p>
            </div>
            <div className="text-right">
              <span className="text-slate-400 text-[10px] block">{t.finance.paymentMethod}</span>
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-md font-bold text-[11px]">
                {payment.paymentMethod || 'Cash'}
              </span>
            </div>
          </div>

        </div>

        {/* Amount Table */}
        <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
          <div className="bg-slate-100 px-4 py-2 font-bold text-slate-700 flex justify-between">
            <span>Description</span>
            <span>Amount</span>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex justify-between items-center font-medium">
              <span>Tuition Fee Total</span>
              <span>${payment.amountUsd}.00 / ៛ {payment.amountKhr.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center font-bold text-emerald-700 pt-2 border-t border-slate-100 text-sm">
              <span>Amount Paid</span>
              <span>${payment.paidAmountUsd}.00 USD</span>
            </div>
            {payment.amountUsd > payment.paidAmountUsd && (
              <div className="flex justify-between items-center text-rose-600 text-xs font-semibold">
                <span>Remaining Balance</span>
                <span>${payment.amountUsd - payment.paidAmountUsd}.00 USD</span>
              </div>
            )}
          </div>
        </div>

        {/* Official Stamp & Signatures */}
        <div className="flex items-end justify-between pt-4 border-t border-slate-200 text-xs">
          <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-[11px]">{t.finance.schoolSeal}</span>
          </div>

          <div className="text-right space-y-8">
            <p className="text-[11px] font-semibold text-slate-500">{t.finance.signature}</p>
            <p className="font-bold text-slate-800 border-t border-slate-300 pt-1">
              Phnom Penh, Cambodia
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-black text-white font-bold rounded-xl text-xs shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>{t.common.print}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
          >
            {t.common.close}
          </button>
        </div>

      </div>
    </div>
  );
};
