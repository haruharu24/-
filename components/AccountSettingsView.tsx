import React, { useState } from 'react';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { DeleteAccountModal } from './DeleteAccountModal';

interface AccountSettingsViewProps {
  email: string;
  onDeleteAccount: (password: string) => Promise<void>;
  onClose: () => void;
}

export const AccountSettingsView: React.FC<AccountSettingsViewProps> = ({ email, onDeleteAccount, onClose }) => {
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="account-settings-title" className="fixed inset-0 z-[60] bg-slate-50 dark:bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
      <div className="bg-white dark:bg-slate-800 px-4 py-3 flex items-center justify-between shadow-sm border-b border-slate-200 dark:border-slate-700 safe-top">
        <button onClick={onClose} aria-label="戻る" className="p-2 -ml-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <h2 id="account-settings-title" className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-tight">アカウント設定</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-32">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-[32px] p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-1">ログイン中のアカウント</p>
            <p className="font-black text-slate-800 dark:text-slate-100">{email}</p>
          </div>

          <button
            onClick={() => setShowDeleteAccount(true)}
            className="w-full py-4 bg-white dark:bg-slate-800 border border-red-100 dark:border-red-500/20 text-red-600 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Trash2 size={16} /> アカウントを削除
          </button>
        </div>
      </div>

      {showDeleteAccount && (
        <DeleteAccountModal
          onConfirm={onDeleteAccount}
          onClose={() => setShowDeleteAccount(false)}
        />
      )}
    </div>
  );
};
