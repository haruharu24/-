import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface ScreenHeaderProps {
  title: string;
  subtitle?: React.ReactNode;
  onBack: () => void;
  titleId?: string;
  // Screens layered as an overlay on top of another screen (the vast majority)
  // sit alongside that screen's own <h1> in the DOM, so their own title is an
  // <h2>. A screen reached by fully replacing the current view — nothing else
  // rendered underneath — must supply its own page-level heading instead, or
  // axe's page-has-heading-one check fails. Pass 'h1' for those.
  headingLevel?: 'h1' | 'h2';
}

// Shared header for every full-screen view opened via drill-down navigation:
// back button pinned to the header's left edge, title centered. Used instead
// of each screen re-implementing the same markup so the back button's
// position/behavior can never drift between screens.
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, subtitle, onBack, titleId, headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  return (
    <div className="bg-white dark:bg-slate-800 px-4 py-3 flex items-center justify-between shadow-sm border-b border-slate-200 dark:border-slate-700 safe-top">
      <button onClick={onBack} aria-label="戻る" className="p-2 -ml-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
        <ChevronLeft size={24} />
      </button>
      <div className="flex flex-col items-center">
        <Heading id={titleId} className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-tight">{title}</Heading>
        {subtitle}
      </div>
      <div className="w-10" />
    </div>
  );
};
