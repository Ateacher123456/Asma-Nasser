import {
  Award,
  CheckCircle2,
  Download,
  Edit3,
  Lock,
  Printer,
  RotateCcw,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { MISSIONS } from '../data/labData';
import { AppView } from '../types';
import { generateCertificatePdf } from '../utils/certificatePdf';
import { evaluateParagraph } from '../utils/rubricEvaluator';
import { AnimalArtwork } from './AnimalArtwork';
import { ArabicNote } from './ArabicNote';

interface CelebrationViewProps {
  completedMissions: Record<number, boolean>;
  completedCount: number;
  progressPercent: number;
  isParagraphComplete: boolean;
  isFinalReviewComplete: boolean;
  isCertificateUnlocked: boolean;
  completedAt: string | null;
  selectedAnimalId: string;
  activeAnimalName: string;
  draft: string;
  studentName: string;
  arabicSupport: boolean;
  onChangeStudentName: (name: string) => void;
  onNavigate: (view: AppView) => void;
  onRequestReset: () => void;
}

export function CelebrationView({
  completedMissions,
  completedCount,
  progressPercent,
  isParagraphComplete,
  isFinalReviewComplete,
  isCertificateUnlocked,
  completedAt,
  selectedAnimalId,
  activeAnimalName,
  draft,
  studentName,
  arabicSupport,
  onChangeStudentName,
  onNavigate,
  onRequestReset,
}: CelebrationViewProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  const evaluation = evaluateParagraph(draft, activeAnimalName);
  const trimmedName = studentName.trim();
  const isValidFullName =
    trimmedName.length >= 2 && trimmedName.toLowerCase() !== 'writing explorer';

  const completedDateLabel = completedAt
    ? new Date(completedAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

  const handleGeneratePdf = () => {
    if (!isCertificateUnlocked) return;
    if (!isValidFullName) {
      setNameError('Please enter your full name above before generating your PDF certificate.');
      setPdfSuccess(false);
      return;
    }
    setNameError(null);
    const ok = generateCertificatePdf({
      studentName: trimmedName,
      animalName: activeAnimalName || 'Favourite Animal',
      completedDateLabel,
      completedMissionsCount: completedCount,
      rubricScore: evaluation.overallScore,
      wordCount: evaluation.wordCount,
      sentenceCount: evaluation.sentenceCount,
      challengeAchieved: evaluation.challengeAchieved,
    });
    if (ok) {
      setPdfSuccess(true);
    }
  };

  const handlePrint = () => {
    if (!isCertificateUnlocked) return;
    if (!isValidFullName) {
      setNameError('Please enter your full name above before printing your certificate.');
      return;
    }
    setNameError(null);
    window.print();
  };

  // === LOCKED CERTIFICATE VIEW (Before all 7 missions, paragraph, and final review are complete) ===
  if (!isCertificateUnlocked) {
    const firstIncompleteMission =
      MISSIONS.find((m) => !completedMissions[m.number]) || MISSIONS[6];

    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-600">
                <Lock className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-teal-700 tabular-nums">
                  Certificate Locked · {completedCount} of 7 Missions Completed ({progressPercent}%)
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Your Writing Explorer Certificate
                </h1>
                <p className="mt-2 max-w-xl text-base font-medium leading-relaxed text-slate-700">
                  Complete all seven missions and your final paragraph to unlock your certificate.
                </p>
                <ArabicNote
                  show={arabicSupport}
                  text="أكمل المهام السبع وفقرتك النهائية والمراجعة لفتح شهادتك وتحميلها بصيغة PDF."
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-amber-900">Stars Earned</p>
                <p className="font-display text-lg font-bold text-amber-950 tabular-nums">
                  {completedCount} / 7
                </p>
              </div>
            </div>
          </div>

          {/* Accurate Progress Bar */}
          <div className="mt-6">
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-600 tabular-nums">
              <span>Progress toward unlocking certificate</span>
              <span>{progressPercent}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Certificate unlock progress"
              className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Unlock Requirements Summary */}
          <div className="mt-6 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
            <div
              className={`rounded-xl border p-4 ${
                completedCount === 7
                  ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">1. All 7 Missions</p>
                {completedCount === 7 ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 text-xs tabular-nums">
                {completedCount} / 7 missions finished
              </p>
            </div>

            <div
              className={`rounded-xl border p-4 ${
                isParagraphComplete
                  ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">2. Original Paragraph</p>
                {isParagraphComplete ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 text-xs">
                {isParagraphComplete
                  ? 'Descriptive paragraph drafted!'
                  : 'Write at least 4 sentences (25+ words) in Mission 6'}
              </p>
            </div>

            <div
              className={`rounded-xl border p-4 ${
                isFinalReviewComplete
                  ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">3. Final Review</p>
                {isFinalReviewComplete ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 text-xs">
                {isFinalReviewComplete
                  ? 'Self-review checklist completed!'
                  : 'Complete your review checklist in Mission 7'}
              </p>
            </div>
          </div>

          {/* Mission-by-Mission Quick Links */}
          <div className="mt-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              Your 7-Mission Checklist
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {MISSIONS.map((m) => {
                const done = Boolean(completedMissions[m.number]);
                return (
                  <button
                    key={m.number}
                    type="button"
                    onClick={() => onNavigate(m.view)}
                    className={`flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      done
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-teal-50/40'
                    }`}
                  >
                    <span className="truncate">
                      {m.number}. {m.title}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" />
                    ) : (
                      <span className="shrink-0 text-[11px] font-semibold text-teal-700">
                        Go →
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Back to Home
            </button>

            <button
              type="button"
              onClick={() => onNavigate(firstIncompleteMission.view)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              <span>
                Continue Mission {firstIncompleteMission.number}: {firstIncompleteMission.title}
              </span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // === UNLOCKED CERTIFICATE & CELEBRATION VIEW ===
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Celebration Header */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-teal-700">
              My Favourite Animal Lab · 7 of 7 Missions Completed (100%)
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Congratulations, Writing Explorer!
            </h1>
            <ArabicNote
              show={arabicSupport}
              text="مبارك لك! لقد أكملت جميع المهام السبع وكتبت فقرتك الوصفية بنجاح، وأصبحت شهادتك جاهزة للتحميل."
              className="mt-1.5"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <Star className="h-6 w-6 fill-amber-400 text-amber-500" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-amber-900">Stars Earned</p>
              <p className="font-display text-xl font-bold text-amber-950 tabular-nums">
                {completedCount} / 7
              </p>
            </div>
          </div>
        </div>

        {/* Completed Missions Grid */}
        <div className="mt-6 grid gap-2.5 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {MISSIONS.map((m) => (
            <button
              key={m.number}
              type="button"
              onClick={() => onNavigate(m.view)}
              className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 text-left text-xs font-semibold text-emerald-950 transition-colors hover:bg-emerald-50"
            >
              <span className="truncate">
                {m.number}. {m.title}
              </span>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" />
            </button>
          ))}
        </div>
      </section>

      {/* Final Paragraph & Featured Animal Summary */}
      <section className="no-print mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Your Final Paragraph
              {activeAnimalName ? `: ${activeAnimalName}` : ''}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('mission-7')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              Revise Paragraph
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-900">
              {draft.trim()}
            </p>
            <p className="mt-3 text-xs text-slate-500 tabular-nums">
              {evaluation.sentenceCount} sentences · {evaluation.wordCount} words
              {evaluation.challengeAchieved ? ' · Challenge Mission Achieved!' : ''}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-bold text-emerald-900">Your Writing Strengths</p>
              <p className="mt-1 text-sm leading-relaxed text-emerald-950">
                {evaluation.strengthSummary}
              </p>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <p className="text-xs font-bold text-sky-900">One Tip for Next Time</p>
              <p className="mt-1 text-sm leading-relaxed text-sky-950">
                {evaluation.actionableTip}
              </p>
            </div>
          </div>
        </div>

        {/* Chosen Animal Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5">
          <div className="aspect-4/3 bg-slate-100">
            <AnimalArtwork
              animalId={selectedAnimalId || 'dolphin'}
              alt={`${activeAnimalName || 'Favourite animal'} illustration`}
            />
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold text-teal-700">Featured Animal</p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              {activeAnimalName || 'My Favourite Animal'}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Rubric score:{' '}
              <strong className="tabular-nums">{evaluation.overallScore.toFixed(1)} / 4.0</strong>.
              Completed on <strong className="text-slate-900">{completedDateLabel}</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Unlocked Certificate Name Input, Live Preview & Real PDF Download */}
      <section className="mt-8">
        <div className="no-print mb-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-md flex-1">
              <label
                htmlFor="certificate-name"
                className="block font-display text-base font-bold text-slate-900"
              >
                Enter your full name
              </label>
              <p className="mt-0.5 text-xs text-slate-600">
                Your name appears live on your certificate and stays only in your browser.
              </p>
              <ArabicNote
                show={arabicSupport}
                text="اكتب اسمك الكامل ليظهر مباشرة على الشهادة قبل تحميل ملف PDF."
                className="mt-0.5"
              />
              <input
                id="certificate-name"
                type="text"
                value={studentName}
                onChange={(e) => {
                  onChangeStudentName(e.target.value);
                  setNameError(null);
                  setPdfSuccess(false);
                }}
                placeholder="Enter your full name"
                className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleGeneratePdf}
                disabled={!isValidFullName}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173a5c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Generate My PDF Certificate</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                disabled={!isValidFullName}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print Certificate</span>
              </button>
            </div>
          </div>

          {!isValidFullName && !nameError && (
            <p className="mt-3 text-xs font-medium text-amber-800">
              Type your full name above to enable PDF download and printing.
            </p>
          )}
          {nameError && (
            <p role="alert" className="mt-3 text-xs font-semibold text-rose-700">
              {nameError}
            </p>
          )}
          {pdfSuccess && (
            <p role="status" className="mt-3 text-xs font-semibold text-emerald-700">
              Your A4 landscape PDF certificate has been downloaded!
            </p>
          )}
        </div>

        {/* Live Navy, Teal & Gold Certificate Preview */}
        <div className="print-certificate relative overflow-hidden rounded-2xl border-[6px] border-[#0F2942] bg-[#FCFDFE] p-3 sm:p-5">
          <div className="relative rounded-xl border-2 border-[#C59326] p-6 text-center sm:p-10">
            <div className="pointer-events-none absolute inset-2 rounded-lg border border-teal-700/35" />

            {/* Decorative Animal Paw Corner Accents */}
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 h-8 w-8 text-teal-700/20"
            >
              <ellipse cx="24" cy="30" rx="10" ry="8" fill="currentColor" />
              <circle cx="13" cy="19" r="4" fill="currentColor" />
              <circle cx="20" cy="13" r="4.2" fill="currentColor" />
              <circle cx="28" cy="13" r="4.2" fill="currentColor" />
              <circle cx="35" cy="19" r="4" fill="currentColor" />
            </svg>
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 h-8 w-8 text-teal-700/20"
            >
              <ellipse cx="24" cy="30" rx="10" ry="8" fill="currentColor" />
              <circle cx="13" cy="19" r="4" fill="currentColor" />
              <circle cx="20" cy="13" r="4.2" fill="currentColor" />
              <circle cx="28" cy="13" r="4.2" fill="currentColor" />
              <circle cx="35" cy="19" r="4" fill="currentColor" />
            </svg>

            {/* Top Ribbon */}
            <div className="mx-auto inline-flex items-center gap-2 rounded-md bg-[#0F2942] px-5 py-1.5 text-xs font-bold tracking-widest text-white">
              <span>MY FAVOURITE ANIMAL LAB</span>
            </div>

            <div className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C59326] bg-amber-50 text-[#C59326]">
              <Award className="h-7 w-7" aria-hidden="true" />
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              Certificate of Achievement
            </h2>

            <p className="mt-1.5 text-xs font-bold tracking-wider text-teal-700 uppercase">
              Grade 6 English Writing Achievement
            </p>

            <div className="mx-auto my-4 h-0.5 w-28 bg-[#C59326]" />

            <p className="text-sm italic text-slate-600">This certificate is proudly presented to</p>

            <p
              className={`mt-2 font-display text-2xl font-bold sm:text-4xl ${
                isValidFullName ? 'text-[#0F2942]' : 'text-slate-400'
              }`}
            >
              {isValidFullName ? trimmedName : 'Your Full Name Here'}
            </p>
            <div className="mx-auto mt-2 h-px w-64 max-w-full bg-teal-700/50" />

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Awarded for successfully completing all seven writing missions in{' '}
              <strong className="font-semibold text-[#0F2942]">My Favourite Animal Lab</strong> and
              writing an original descriptive paragraph about the{' '}
              <strong className="font-semibold text-teal-800">
                {activeAnimalName || 'chosen animal'}
              </strong>
              .
            </p>

            {/* Achievement Summary Strip */}
            <div className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-4 rounded-xl border border-teal-200 bg-teal-50/50 p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="font-display text-base font-bold text-[#0F2942] tabular-nums">
                  {completedCount} / 7 Missions &amp; Stars
                </p>
                <p className="mt-0.5 font-medium text-teal-800">All Lab Missions Completed</p>
              </div>
              <div className="sm:border-x sm:border-teal-200/80 sm:px-3">
                <p className="font-display text-base font-bold text-[#0F2942]">
                  {activeAnimalName || 'Favourite Animal'}
                </p>
                <p className="mt-0.5 font-medium text-teal-800 tabular-nums">
                  Rubric Score: {evaluation.overallScore.toFixed(1)} / 4.0 · {evaluation.wordCount}{' '}
                  Words
                </p>
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#0F2942]">
                  {completedDateLabel}
                </p>
                <p className="mt-0.5 font-medium text-teal-800">Date Completed</p>
              </div>
            </div>

            <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-between gap-4 pt-3 text-xs text-slate-500">
              <div className="text-left">
                <p className="font-display font-semibold text-teal-800">My Favourite Animal Lab</p>
                <p>Grade 6 English Writing Program</p>
              </div>
              <div className="text-right">
                <p className="font-display font-semibold text-[#0F2942]">
                  {evaluation.challengeAchieved
                    ? 'Honours Writing Explorer'
                    : 'Certified Writing Explorer'}
                </p>
                <p>{evaluation.sentenceCount} Sentences · Descriptive Paragraph</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Actions */}
      <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="min-h-11 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Back to Home
        </button>

        <button
          type="button"
          onClick={onRequestReset}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Start Again</span>
        </button>
      </div>
    </div>
  );
}
