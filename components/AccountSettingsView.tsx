import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { DeleteAccountModal } from './DeleteAccountModal';
import { ScreenHeader } from './ScreenHeader';

interface AccountSettingsViewProps {
  email: string;
  onDeleteAccount: (password: string) => Promise<void>;
  onClose: () => void;
}

export const AccountSettingsView: React.FC<AccountSettingsViewProps> = ({ email, onDeleteAccount, onClose }) => {
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="account-settings-title" className="fixed inset-0 z-[60] bg-slate-50 dark:bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
      <ScreenHeader title="アカウント設定" onBack={onClose} titleId="account-settings-title" />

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
