import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { StoredAuth } from '../utils/auth';
import { Household, HouseholdMember } from '../utils/household';
import { SubscriptionInfo } from '../utils/subscription';
import { AuthFlow } from './AuthFlow';
import { AccountPanel } from './AccountPanel';
import { AccountSettingsView } from './AccountSettingsView';

type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

interface AccountViewProps {
  auth: StoredAuth | null;
  households: Household[];
  activeHouseholdId: string | null;
  members: HouseholdMember[];
  syncStatus: SyncStatus;
  syncError: string | null;
  subscription: SubscriptionInfo | null;
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (email: string, password: string) => Promise<void>;
  onLogout: () => void;
  onCreateHousehold: (name: string) => Promise<void>;
  onJoinHousehold: (code: string) => Promise<void>;
  onSelectHousehold: (id: string) => void;
  onLeaveHousehold: () => Promise<void>;
  onUpdateMemberRole: (userId: string, role: 'editor' | 'viewer') => Promise<void>;
  onTransferOwnership: (userId: string) => Promise<void>;
  onDeleteAccount: (password: string) => Promise<void>;
  onPurchase: () => Promise<void>;
  onRestorePurchases: () => Promise<void>;
  onClose: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  auth,
  households,
  activeHouseholdId,
  members,
  syncStatus,
  syncError,
  subscription,
  onLogin,
  onRegister,
  onLogout,
  onCreateHousehold,
  onJoinHousehold,
  onSelectHousehold,
  onLeaveHousehold,
  onUpdateMemberRole,
  onTransferOwnership,
  onDeleteAccount,
  onPurchase,
  onRestorePurchases,
  onClose,
}) => {
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="account-view-title" className="fixed inset-0 z-50 bg-slate-50 dark:bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
      <div className="bg-white dark:bg-slate-800 px-4 py-3 flex items-center justify-between shadow-sm border-b border-slate-200 dark:border-slate-700 safe-top">
        <button onClick={onClose} aria-label="戻る" className="p-2 -ml-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <h2 id="account-view-title" className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-tight">家族と共有</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-32">
        <div className="max-w-md mx-auto">
          {auth ? (
            <AccountPanel
              auth={auth}
              households={households}
              activeHouseholdId={activeHouseholdId}
              members={members}
              syncStatus={syncStatus}
              syncError={syncError}
              subscription={subscription}
              onLogout={onLogout}
              onCreateHousehold={onCreateHousehold}
              onJoinHousehold={onJoinHousehold}
              onSelectHousehold={onSelectHousehold}
              onLeaveHousehold={onLeaveHousehold}
              onUpdateMemberRole={onUpdateMemberRole}
              onTransferOwnership={onTransferOwnership}
              onPurchase={onPurchase}
              onRestorePurchases={onRestorePurchases}
              onOpenAccountSettings={() => setShowAccountSettings(true)}
            />
          ) : (
            <AuthFlow onLogin={onLogin} onRegister={onRegister} />
          )}
        </div>
      </div>

      {auth && showAccountSettings && (
        <AccountSettingsView
          email={auth.user.email}
          onDeleteAccount={onDeleteAccount}
          onClose={() => setShowAccountSettings(false)}
        />
      )}
    </div>
  );
};
