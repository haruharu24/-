import React, { useState } from 'react';
import { ChevronLeft, Send, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { submitContactForm } from '../utils/contact';

interface ContactFormViewProps {
  onClose: () => void;
}

export const ContactFormView: React.FC<ContactFormViewProps> = ({ onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    setBusy(true);
    setError(null);
    try {
      await submitContactForm({ name, email, message });
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : '送信に失敗しました。もう一度お試しください。');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="contact-form-title" className="fixed inset-0 z-50 bg-slate-50 dark:bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
      <div className="bg-white dark:bg-slate-800 px-4 py-3 flex items-center justify-between shadow-sm border-b border-slate-200 dark:border-slate-700 safe-top">
        <button onClick={onClose} aria-label="戻る" className="p-2 -ml-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <h2 id="contact-form-title" className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-tight">お問い合わせ</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-32">
        <div className="max-w-md mx-auto space-y-4">
          {sent ? (
            <div className="bg-white dark:bg-slate-800 rounded-[32px] p-8 border border-slate-100 dark:border-slate-700 shadow-sm text-center space-y-3">
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} />
              </div>
              <p className="font-black text-slate-800 dark:text-slate-100 text-lg">送信しました</p>
              <p className="text-xs text-slate-500 dark:text-slate-500 font-bold leading-relaxed">
                お問い合わせありがとうございます。内容を確認のうえ、必要に応じてご連絡いたします。
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-[32px] p-6 border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-1">お名前</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-emerald-100 dark:ring-emerald-500/20"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-1">メールアドレス</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-emerald-100 dark:ring-emerald-500/20"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-1">お問い合わせ内容</label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="ご意見・不具合報告など、お気軽にお書きください"
                  className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 outline-none focus:ring-2 ring-emerald-100 dark:ring-emerald-500/20 resize-none"
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 text-red-600">
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                  <p className="text-xs font-bold">{error}</p>
                </div>
              )}

              <button
                type="button"
                disabled={busy || !name || !email || !message}
                onClick={handleSubmit}
                className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-all"
              >
                {busy ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                送信する
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
