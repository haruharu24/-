import React, { useState } from 'react';
import { LogIn, UserPlus, Loader2, AlertTriangle, ChevronLeft, Users } from 'lucide-react';

interface AuthFlowProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (email: string, password: string) => Promise<void>;
}

type Step = 'choice' | 'login' | 'register';

export const AuthFlow: React.FC<AuthFlowProps> = ({ onLogin, onRegister }) => {
  const [step, setStep] = useState<Step>('choice');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      if (step === 'login') await onLogin(email, password);
      else if (step === 'register') await onRegister(email, password);
    } catch (e) {
      setError(e instanceof Error ? e.message : '操作に失敗しました');
    } finally {
      setBusy(false);
    }
  };

  if (step === 'choice') {
    return (
      <div className="space-y-4">
        <div className="bg-white dark:bg-slate-800 rounded-[32px] p-6 border border-slate-100 dark:border-slate-700 shadow-sm text-center space-y-2">
          <div className="w-14 h-14 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
            <Users size={28} />
          </div>
          <p className="font-black text-slate-800 dark:text-slate-100 text-lg">家族と共有するには</p>
          <p className="text-xs text-slate-500 dark:text-slate-500 font-bold leading-relaxed">
            アカウントを作成またはログインして、世帯を作成・参加しましょう
          </p>
        </div>

        <button
          type="button"
          onClick={() => setStep('register')}
          className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[24px] font-black text-base flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <UserPlus size={20} /> 新規登録する
        </button>
        <button
          type="button"
          onClick={() => setStep('login')}
          className="w-full py-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-[24px] font-black text-base flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <LogIn size={20} /> 既にアカウントをお持ちの方はこちら
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => { setStep('choice'); setError(null); }}
        className="flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-500"
      >
        <ChevronLeft size={16} /> 戻る
      </button>

      <div className="bg-white dark:bg-slate-800 rounded-[32px] p-6 border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="font-black text-slate-800 dark:text-slate-100 text-lg">
          {step === 'login' ? 'ログイン' : 'アカウントを作成'}
        </h3>

        <div className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="メールアドレス"
            className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-blue-100 dark:ring-blue-500/20"
          />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="パスワード(8文字以上)"
            className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-blue-100 dark:ring-blue-500/20"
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
          disabled={busy || !email || !password}
          onClick={submit}
          aria-label={step === 'login' ? 'ログインする' : 'アカウントを作成する'}
          className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-all"
        >
          {busy ? <Loader2 size={18} className="animate-spin" /> : step === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
          {step === 'login' ? 'ログイン' : 'アカウント作成'}
        </button>
      </div>
    </div>
  );
};
