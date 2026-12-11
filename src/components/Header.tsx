import React from 'react';
import { Compass, Plus } from 'lucide-react';

export type AppRoute =
  | 'welcome'
  | 'sessions'
  | 'questionnaire'
  | 'consent'
  | 'report'
  | 'history'
  | 'unlock';

interface HeaderProps {
  currentRoute: AppRoute;
  hasActiveRecord: boolean;
  onNavigate: (route: AppRoute) => void;
  onStartNew: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  hasActiveRecord,
  onNavigate,
  onStartNew,
}) => {
  const navItems: { id: AppRoute; label: string; disabled?: boolean }[] = [
    { id: 'welcome', label: 'Ana Sayfa' },
    { id: 'sessions', label: 'Oturumlar', disabled: !hasActiveRecord },
    { id: 'report', label: 'Raporlar', disabled: !hasActiveRecord },
    { id: 'history', label: 'Geçmiş Kayıtlar' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-lg px-1"
        >
          <span className="w-8 h-8 rounded-lg bg-violet-700 text-white flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-stone-900">
            Kendimi Keşfediyorum
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          {navItems.map((item) => {
            const active = currentRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1.5 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm ${
                  active
                    ? 'text-violet-800 border-violet-700'
                    : item.disabled
                      ? 'text-stone-300 border-transparent cursor-not-allowed'
                      : 'border-transparent hover:text-stone-900 hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="md:hidden min-h-[44px] px-3 text-xs font-semibold text-stone-700 hover:text-stone-900 whitespace-nowrap shrink-0 rounded-lg border border-stone-200 bg-white"
          >
            Kayıtlar
          </button>
          <button
            type="button"
            onClick={onStartNew}
            className="min-h-[44px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 active:scale-[0.99] transition-all rounded-xl flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Keşif</span>
          </button>
        </div>
      </div>
    </header>
  );
};
