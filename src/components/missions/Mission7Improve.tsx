import { Award, CheckCircle2, CheckSquare, Edit3, Square, Star } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../../data/labData';
import { RubricCriterionResult } from '../../types';
import { evaluateParagraph } from '../../utils/rubricEvaluator';
import { ArabicNote } from '../ArabicNote';

interface Mission7ImproveProps {
  draft: string;
  revisionCount: number;
  activeAnimalName: string;
  checklist: Record<string, boolean>;
  completedCount: number;
  isCertificateUnlocked: boolean;
  arabicSupport: boolean;
  onToggleChecklist: (itemId: string) => void;
  onUpdateDraft: (nextDraft: string) => void;
  onFinishCelebrate: () => void;
}

function scoreColorClasses(score: RubricCriterionResult['score']) {
  if (score === 4) return 'border-emerald-200 bg-emerald-50/70 text-emerald-950';
  if (score === 3) return 'border-sky-200 bg-sky-50/70 text-sky-950';
  if (score === 2) return 'border-amber-200 bg-amber-50/70 text-amber-950';
  return 'border-slate-200 bg-slate-50 text-slate-900';
}

export function Mission7Improve({
  draft,
  revisionCount,
  activeAnimalName,
  checklist,
  completedCount,
  isCertificateUnlocked,
  arabicSupport,
  onToggleChecklist,
  onUpdateDraft,
  onFinishCelebrate,
}: Mission7ImproveProps) {
  const evaluation = evaluateParagraph(draft, activeAnimalName);
  const checkedCount = CHECKLIST_ITEMS.filter((item) => checklist[item.id]).length;

  const groups: Array<{
    key: 'content' | 'organization' | 'language';
    title: string;
    arabic: string;
  }> = [
    { key: 'content', title: 'Content', arabic: 'المحتوى' },
    { key: 'organization', title: 'Organization', arabic: 'التنظيم' },
    { key: 'language', title: 'Language', arabic: 'اللغة والترقيم' },
  ];

  return (
    <div className="space-y-8">
      {/* Feedback Summary Banner */}
      <section className="rounded-2xl border border-teal-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-teal-700">
              Student-Friendly Feedback Summary · {evaluation.sentenceCount} sentences ·{' '}
              {evaluation.wordCount} words
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Review, Revise &amp; Make Your Writing Shine
            </h2>
            <ArabicNote
              show={arabicSupport}
              text="راجع فقرتك باستخدام قائمة التحقق ومعايير التقييم، وعدّلها لتصبح أفضل!"
              className="mt-1"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5">
            <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-amber-900">Rubric Average</p>
              <p className="font-display text-lg font-bold text-amber-950 tabular-nums">
                {evaluation.overallScore} / 4.0
              </p>
            </div>
          </div>
        </div>

        {/* Strength + 1–2 Focused Next Steps */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="text-xs font-bold text-emerald-900">What You Did Well (Strength)</p>
            <p className="mt-1 text-sm leading-relaxed text-emerald-950">
              {evaluation.strengthSummary}
            </p>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            <p className="text-xs font-bold text-sky-900">Try This Next (Revision Step)</p>
            <p className="mt-1 text-sm leading-relaxed text-sky-950">
              {evaluation.actionableTip}
            </p>
            {evaluation.improvements.length > 1 && (
              <p className="mt-1.5 text-xs leading-relaxed text-sky-900">
                Also: {evaluation.improvements[1]}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Split: Checklist + Live Revision Editor */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Self-Review Checklist */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Self-Review Checklist
            </h3>
            <span className="text-xs font-semibold text-teal-800 tabular-nums">
              {checkedCount} / {CHECKLIST_ITEMS.length} checked
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Check each item carefully as you read your paragraph aloud. If something is missing,
            edit your paragraph on the right!
          </p>

          <div className="mt-5 space-y-5">
            {groups.map((grp) => (
              <div key={grp.key}>
                <div className="mb-2 flex items-baseline justify-between border-b border-slate-100 pb-1.5">
                  <h4 className="font-display text-sm font-bold text-slate-900">{grp.title}</h4>
                  <ArabicNote show={arabicSupport} text={grp.arabic} className="text-xs" />
                </div>

                <div className="space-y-1.5">
                  {CHECKLIST_ITEMS.filter((item) => item.group === grp.key).map((item) => {
                    const checked = Boolean(checklist[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleChecklist(item.id)}
                        className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                          checked
                            ? 'border-emerald-200 bg-emerald-50/50 text-emerald-950'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="flex-1">
                          <span className="block text-sm font-medium leading-snug">
                            {item.label}
                          </span>
                          <ArabicNote
                            show={arabicSupport}
                            text={item.arabicLabel}
                            className="mt-0.5 text-xs"
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Revise-in-Place Editor & Transparent Rubric */}
        <section className="space-y-6 lg:col-span-6">
          {/* Revise Editor */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Edit3 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Revise Your Paragraph
                </h3>
              </div>
              {revisionCount > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Revised!
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Make improvements directly here. Watch your rubric feedback update automatically!
            </p>

            <textarea
              aria-label="Revise your descriptive paragraph"
              rows={8}
              value={draft}
              onChange={(e) => onUpdateDraft(e.target.value)}
              placeholder="Write or revise your paragraph here..."
              className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50/40 p-4 text-base leading-relaxed text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Transparent 4-Level Rubric */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Grade 6 Writing Rubric
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              4 — Excellent · 3 — Good · 2 — Developing · 1 — Needs Support
            </p>

            <div className="mt-4 space-y-3">
              {evaluation.criteria.map((c) => (
                <div
                  key={c.key}
                  className={`rounded-xl border p-4 ${scoreColorClasses(c.score)}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold">{c.title}</p>
                      <ArabicNote show={arabicSupport} text={c.arabicTitle} className="text-xs" />
                    </div>
                    <p className="text-sm font-bold tabular-nums">
                      {c.score} — {c.levelLabel}
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed">{c.observation}</p>
                  {c.suggestion && (
                    <p className="mt-1.5 text-xs font-semibold">Tip: {c.suggestion}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Celebrate CTA */}
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-base font-bold text-teal-950">
                  {isCertificateUnlocked
                    ? 'Your Certificate Is Unlocked!'
                    : 'Almost Ready for Your Certificate'}
                </p>
                <p className="mt-0.5 text-xs text-teal-900">
                  {isCertificateUnlocked
                    ? 'All 7 missions, your final paragraph, and your self-review are complete! Go claim your PDF certificate.'
                    : `Progress: ${completedCount} of 7 missions completed · ${checkedCount} of 8 checklist items ticked. Complete all 7 missions and your final review to unlock your certificate.`}
                </p>
              </div>
              <button
                type="button"
                onClick={onFinishCelebrate}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{isCertificateUnlocked ? 'Claim Certificate' : 'Check Certificate Status'}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
