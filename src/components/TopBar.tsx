import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../types';

interface TopBarProps {
  currentView: AppView;
  hasAnyProgress: boolean;
  nextRecommendedView: AppView;
  onNavigate: (view: AppView) => void;
}

export function TopBar({
  currentView,
  hasAnyProgress,
  nextRecommendedView,
  onNavigate,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; view: AppView }> = [
    { label: 'Home', view: 'home' },
    { label: 'Model', view: 'mission-2' },
    { label: 'Planner', view: 'mission-5' },
    { label: 'Writing', view: 'mission-6' },
    { label: 'Certificate', view: 'celebration' },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          My Favourite Animal Lab 🐾
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'border-b-2 border-teal-600 font-semibold text-teal-800'
                    : 'border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav(hasAnyProgress ? nextRecommendedView : 'mission-1')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:inline-flex"
          >
            {hasAnyProgress ? 'Continue Learning' : 'Start Learning'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-50 font-semibold text-teal-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav(hasAnyProgress ? nextRecommendedView : 'mission-1')}
              className="mt-2 min-h-11 rounded-lg bg-teal-700 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-800"
            >
              {hasAnyProgress ? 'Continue Learning' : 'Start Learning'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
