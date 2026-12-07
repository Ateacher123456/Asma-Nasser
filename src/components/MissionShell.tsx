import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Languages,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ReactNode } from 'react';
import { MISSIONS } from '../data/labData';
import { AppView, SupportMode } from '../types';
import { ArabicNote } from './ArabicNote';

interface MissionShellProps {
  missionNumber: number;
  completedMissions: Record<number, boolean>;
  completedCount: number;
  arabicSupport: boolean;
  supportMode: SupportMode;
  onToggleArabic: () => void;
  onChangeSupportMode: (mode: SupportMode) => void;
  onNavigate: (view: AppView) => void;
  onRequestReset: () => void;
  children: ReactNode;
  nextLabel?: string;
  nextView?: AppView;
}

export function MissionShell({
  missionNumber,
  completedMissions,
  completedCount,
  arabicSupport,
  supportMode,
  onToggleArabic,
  onChangeSupportMode,
  onNavigate,
  onRequestReset,
  children,
  nextLabel,
  nextView,
}: MissionShellProps) {
  const mission = MISSIONS.find((m) => m.number === missionNumber) || MISSIONS[0];
  const prevView: AppView =
    missionNumber === 1 ? 'home' : (`mission-${missionNumber - 1}` as AppView);
  const resolvedNextView: AppView =
    nextView || (missionNumber === 7 ? 'celebration' : (`mission-${missionNumber + 1}` as AppView));
  const resolvedNextLabel =
    nextLabel ||
    (missionNumber === 7
      ? 'Finish & View Certificate'
      : `Next: Mission ${missionNumber + 1}`);
  const isCurrentComplete = Boolean(completedMissions[missionNumber]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Compact Mission Stepper & Learning Tools Toolbar */}
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5">
        {/* 7-step mission map bar */}
        <div
          aria-label="Mission progress map"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {MISSIONS.map((m) => {
            const done = Boolean(completedMissions[m.number]);
            const active = m.number === missionNumber;
            return (
              <button
                key={m.number}
                type="button"
                onClick={() => onNavigate(m.view)}
                className={`flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  active
                    ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900'
                    : done
                      ? 'border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="tabular-nums">{m.number}.</span>
                <span>{m.title}</span>
                {done && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                    aria-label="Completed"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Workspace Support Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-800 tabular-nums">
              Mission {mission.number} of 7
            </span>
            <span aria-hidden="true">·</span>
            <span>Stage: {mission.stage}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium text-amber-700 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
              {completedCount} / 7 Stars
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Differentiation Support Level Selector */}
            <div
              role="group"
              aria-label="Learning support level"
              className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'guided', label: 'Extra Help' },
                  { id: 'standard', label: 'Standard' },
                  { id: 'challenge', label: 'Challenge' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeSupportMode(opt.id)}
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    supportMode === opt.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Optional Arabic Support Toggle */}
            <button
              type="button"
              onClick={onToggleArabic}
              aria-pressed={arabicSupport}
              className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                arabicSupport
                  ? 'border-teal-600 bg-teal-50 text-teal-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>{arabicSupport ? 'Arabic Help: On' : 'Arabic Help'}</span>
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mission Heading */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Mission {mission.number} · {mission.stage} · {mission.estimatedMinutes}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {mission.title}
          </h1>
          <ArabicNote show={arabicSupport} text={mission.arabicTitle} className="mt-1" />
        </div>

        {isCurrentComplete && (
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <span>Mission Completed · Badge: {mission.badgeName}</span>
          </div>
        )}
      </div>

      {/* Mission Body */}
      <main className="animate-gentle-pop">{children}</main>

      {/* Bottom Mission Navigation */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={() => onNavigate(prevView)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{missionNumber === 1 ? 'Back to Home' : `Mission ${missionNumber - 1}`}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(resolvedNextView)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
        >
          <span>{resolvedNextLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
