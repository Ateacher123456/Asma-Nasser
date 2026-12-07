import { CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { DETECTIVE_QUESTIONS } from '../../data/labData';
import { Mission3Answer, SentenceRole, SupportMode } from '../../types';
import { ArabicNote } from '../ArabicNote';

interface Mission3DetectiveProps {
  answers: Record<string, Mission3Answer>;
  arabicSupport: boolean;
  supportMode: SupportMode;
  onRecordAnswer: (questionId: string, selected: SentenceRole, isCorrect: boolean) => void;
}

const ROLE_OPTIONS: Array<{
  role: SentenceRole;
  label: string;
  arabic: string;
  desc: string;
  colorClasses: string;
  selectedClasses: string;
}> = [
  {
    role: 'topic',
    label: 'Topic Sentence',
    arabic: 'جملة الموضوع',
    desc: 'Introduces the animal & main idea',
    colorClasses: 'border-sky-200 bg-sky-50/50 text-sky-950 hover:border-sky-400',
    selectedClasses: 'border-sky-600 bg-sky-600 text-white',
  },
  {
    role: 'detail',
    label: 'Supporting Detail',
    arabic: 'تفصيل داعم',
    desc: 'Describes appearance, habitat, food, or behaviour',
    colorClasses: 'border-emerald-200 bg-emerald-50/50 text-emerald-950 hover:border-emerald-400',
    selectedClasses: 'border-emerald-600 bg-emerald-600 text-white',
  },
  {
    role: 'closing',
    label: 'Closing Sentence',
    arabic: 'الجملة الختامية',
    desc: 'Ends with a final thought or feeling',
    colorClasses: 'border-amber-200 bg-amber-50/50 text-amber-950 hover:border-amber-400',
    selectedClasses: 'border-amber-600 bg-amber-600 text-white',
  },
];

export function Mission3Detective({
  answers,
  arabicSupport,
  supportMode,
  onRecordAnswer,
}: Mission3DetectiveProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastWrongRole, setLastWrongRole] = useState<SentenceRole | null>(null);
  const [revealedAnswerId, setRevealedAnswerId] = useState<string | null>(null);

  const question = DETECTIVE_QUESTIONS[currentIndex];
  const record = answers[question.id] || { attempts: 0, solved: false };
  const solvedCount = DETECTIVE_QUESTIONS.filter((q) => answers[q.id]?.solved).length;
  const isMissionComplete = solvedCount >= 8;

  const handleChoose = (role: SentenceRole) => {
    if (record.solved) return;
    const isCorrect = role === question.correctRole;
    onRecordAnswer(question.id, role, isCorrect);
    if (isCorrect) {
      setLastWrongRole(null);
      setRevealedAnswerId(null);
    } else {
      setLastWrongRole(role);
    }
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
    setLastWrongRole(null);
    setRevealedAnswerId(null);
  };

  const showHint2 = record.attempts >= 2 && !record.solved;
  const showHint1 = (record.attempts === 1 || supportMode === 'guided') && !record.solved;

  return (
    <div className="space-y-6">
      {/* Progress & Question Navigator */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Classify Each Sentence
            </h2>
            <p className="text-sm text-slate-600">
              Read each clue carefully and decide whether it is a Topic Sentence, Supporting
              Detail, or Closing Sentence. Solve at least 8 of 10 to complete this mission.
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اقرأ كل جملة بعناية وحدّد نوعها: جملة موضوع، أم تفصيل داعم، أم جملة ختامية."
              className="mt-1"
            />
          </div>
          <div className="text-right">
            <p className="font-display text-lg font-bold text-teal-800 tabular-nums">
              {solvedCount} / {DETECTIVE_QUESTIONS.length} Solved
            </p>
            <p className="text-xs text-slate-500">
              {isMissionComplete ? 'Mission goal reached!' : `${Math.max(0, 8 - solvedCount)} more to earn badge`}
            </p>
          </div>
        </div>

        {/* Question Dot/Number Selector */}
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Detective questions">
          {DETECTIVE_QUESTIONS.map((q, idx) => {
            const qSolved = Boolean(answers[q.id]?.solved);
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => goToIndex(idx)}
                className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                  isCurrent
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : qSolved
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Detective Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span className="tabular-nums">
            Case {currentIndex + 1} of {DETECTIVE_QUESTIONS.length} · Animal: {question.animal}
          </span>
          {record.solved && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Solved
            </span>
          )}
        </div>

        {/* Sentence Prompt */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-xs font-semibold text-slate-500">Detective Sentence:</p>
          <p className="mt-2 font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
            &ldquo;{question.sentence}&rdquo;
          </p>
        </div>

        {/* Multiple-Choice Buttons */}
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {ROLE_OPTIONS.map((opt) => {
            const isCorrectSolved = record.solved && opt.role === question.correctRole;
            const isRecentWrong = !record.solved && lastWrongRole === opt.role;

            return (
              <button
                key={opt.role}
                type="button"
                disabled={record.solved}
                onClick={() => handleChoose(opt.role)}
                className={`flex min-h-24 flex-col justify-between rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-default ${
                  isCorrectSolved
                    ? opt.selectedClasses
                    : isRecentWrong
                      ? 'border-rose-300 bg-rose-50/70 text-rose-950'
                      : opt.colorClasses
                }`}
              >
                <div>
                  <p className="font-display text-base font-bold">{opt.label}</p>
                  {arabicSupport && (
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`font-arabic mt-0.5 text-xs ${
                        isCorrectSolved ? 'text-white/90' : 'text-slate-600'
                      }`}
                    >
                      {opt.arabic}
                    </p>
                  )}
                </div>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isCorrectSolved ? 'text-white/90' : 'text-slate-600'
                  }`}
                >
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Formative Feedback Area (Hint-first before answer reveal!) */}
        {record.solved ? (
          <div
            role="status"
            className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div className="flex-1">
                <p className="font-display text-base font-bold">
                  Excellent detective work!
                </p>
                <p className="mt-1 text-sm leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          </div>
        ) : (
          (record.attempts > 0 || supportMode === 'guided') && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="flex-1">
                  <p className="text-sm font-bold">
                    {record.attempts === 0
                      ? 'Extra Help Clue:'
                      : 'Not quite yet — use this hint and try again!'}
                  </p>
                  {showHint1 && <p className="mt-1 text-sm leading-relaxed">{question.hint1}</p>}
                  {showHint2 && (
                    <p className="mt-1.5 text-sm font-medium leading-relaxed">{question.hint2}</p>
                  )}
                  <ArabicNote show={arabicSupport} text={question.arabicHint} className="mt-1.5" />

                  {record.attempts >= 2 && revealedAnswerId !== question.id && (
                    <button
                      type="button"
                      onClick={() => setRevealedAnswerId(question.id)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Need the answer explained? Show explanation
                    </button>
                  )}

                  {revealedAnswerId === question.id && (
                    <p className="mt-2 rounded-lg border border-amber-200 bg-white p-3 text-sm text-slate-800">
                      <strong className="font-semibold text-teal-800">Answer:</strong>{' '}
                      {ROLE_OPTIONS.find((r) => r.role === question.correctRole)?.label}.{' '}
                      {question.explanation} Now click the matching button above to record it!
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        )}

        {/* Previous / Next Question Controls */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => goToIndex(currentIndex - 1)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous Case
          </button>

          <button
            type="button"
            disabled={currentIndex === DETECTIVE_QUESTIONS.length - 1}
            onClick={() => goToIndex(currentIndex + 1)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-40"
          >
            Next Case
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {isMissionComplete && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
          <p className="font-display text-base font-bold">
            Mission 3 Complete! You earned the Sentence Detective badge.
          </p>
          <p className="mt-1">
            You solved {solvedCount} of {DETECTIVE_QUESTIONS.length} cases. You can finish any
            remaining cases for extra practice or move on to Mission 4 to build full paragraphs!
          </p>
        </div>
      )}
    </div>
  );
}
