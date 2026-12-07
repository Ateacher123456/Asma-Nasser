import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { DragEvent, useState } from 'react';
import { ORDER_CHALLENGES } from '../../data/labData';
import { Mission4State, SentenceRole, SupportMode } from '../../types';
import { AnimalArtwork } from '../AnimalArtwork';
import { ArabicNote } from '../ArabicNote';

interface Mission4BuildProps {
  mission4: Mission4State;
  arabicSupport: boolean;
  supportMode: SupportMode;
  onUpdateOrder: (challengeId: string, newOrder: string[]) => void;
  onMarkSolved: (challengeId: string) => void;
}

const ROLE_STYLES: Record<SentenceRole, { label: string; badge: string; box: string }> = {
  topic: {
    label: 'Topic Sentence',
    badge: 'text-sky-800',
    box: 'border-sky-300 bg-sky-50/70',
  },
  detail: {
    label: 'Supporting Detail',
    badge: 'text-emerald-800',
    box: 'border-emerald-300 bg-emerald-50/70',
  },
  closing: {
    label: 'Closing Sentence',
    badge: 'text-amber-800',
    box: 'border-amber-300 bg-amber-50/70',
  },
};

export function Mission4Build({
  mission4,
  arabicSupport,
  supportMode,
  onUpdateOrder,
  onMarkSolved,
}: Mission4BuildProps) {
  const [activeChallengeId, setActiveChallengeId] = useState(ORDER_CHALLENGES[0].id);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    matchedIndices: number[];
  } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const challenge =
    ORDER_CHALLENGES.find((c) => c.id === activeChallengeId) || ORDER_CHALLENGES[0];
  const currentIds = mission4.orders[challenge.id] || challenge.initialShuffleIds;
  const isSolved = Boolean(mission4.solved[challenge.id]);

  const sentenceById = Object.fromEntries(challenge.sentences.map((s) => [s.id, s]));

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= currentIds.length || fromIndex === toIndex) return;
    const next = [...currentIds];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onUpdateOrder(challenge.id, next);
    setFeedback(null);
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;
    const fromIdx = currentIds.indexOf(draggedId);
    const toIdx = currentIds.indexOf(targetId);
    if (fromIdx !== -1 && toIdx !== -1) {
      moveItem(fromIdx, toIdx);
    }
    setDraggedId(null);
  };

  const checkOrder = () => {
    const expectedIds = challenge.sentences.map((s) => s.id);
    const matchedIndices: number[] = [];

    currentIds.forEach((id, idx) => {
      if (id === expectedIds[idx]) {
        matchedIndices.push(idx);
      }
    });

    if (matchedIndices.length === expectedIds.length) {
      onMarkSolved(challenge.id);
      setFeedback({
        correct: true,
        message: 'Fantastic! Every sentence is in a clear, logical order.',
        matchedIndices,
      });
      return;
    }

    // Specific formative feedback
    const firstIsTopic = currentIds[0] === expectedIds[0];
    const lastIsClosing = currentIds[currentIds.length - 1] === expectedIds[expectedIds.length - 1];

    let message = `You have ${matchedIndices.length} of ${expectedIds.length} sentences in the best spot! `;
    if (!firstIsTopic) {
      message += 'Start by moving the Topic Sentence (which introduces the animal) to position 1.';
    } else if (!lastIsClosing) {
      message +=
        'Your opening is great! Now find the Closing Sentence (with a final feeling or opinion) and move it to the last spot.';
    } else {
      message +=
        'Your Topic Sentence and Closing Sentence are in the right places! Now check the middle details: try Appearance → Habitat → Food → Behaviour/Special Fact.';
    }

    setFeedback({
      correct: false,
      message,
      matchedIndices,
    });
  };

  const resetChallenge = () => {
    onUpdateOrder(challenge.id, [...challenge.initialShuffleIds]);
    setFeedback(null);
  };

  const coreSolvedCount = ['turtle-order', 'oryx-order'].filter((id) => mission4.solved[id]).length;

  return (
    <div className="space-y-6">
      {/* Challenge Selector Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Organize Mixed Sentences into a Logical Paragraph
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Drag sentences or use the Up / Down arrows to put them in order. Complete Challenges 1
              and 2 to finish this mission (plus a Bonus Challenge!).
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اسحب الجمل أو استخدم الأسهم لترتيب الفقرة ترتيباً منطقياً من البداية إلى الخاتمة."
              className="mt-1"
            />
          </div>

          <p className="font-display text-base font-bold text-teal-800 tabular-nums">
            {coreSolvedCount} / 2 Core Challenges Solved
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {ORDER_CHALLENGES.map((ch) => {
            const active = ch.id === challenge.id;
            const solved = Boolean(mission4.solved[ch.id]);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveChallengeId(ch.id);
                  setFeedback(null);
                  setShowHint(false);
                }}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : solved
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span>{ch.title}</span>
                {solved && <CheckCircle2 className="h-4 w-4" aria-label="Solved" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">{challenge.title}</h3>
              <ArabicNote show={arabicSupport} text={challenge.arabicTitle} className="mt-0.5" />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showHint ? 'Hide Order Guide' : 'Order Guide'}</span>
              </button>

              {!isSolved && (
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Shuffle</span>
                </button>
              )}
            </div>
          </div>

          {(showHint || supportMode === 'guided') && (
            <div className="mb-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-sky-950">
              <p className="font-semibold">Logical Order Formula:</p>
              <p className="mt-1">
                1. Topic Sentence (names the animal) → 2. Appearance (what it looks like) → 3.
                Habitat (where it lives) → 4. Food (what it eats) → 5. Behaviour / Special Fact →
                Last: Closing Sentence (final feeling).
              </p>
            </div>
          )}

          {/* Sentence Ordering List */}
          <div className="space-y-2.5">
            {currentIds.map((id, idx) => {
              const item = sentenceById[id];
              if (!item) return null;
              const isMatchedInFeedback = feedback?.matchedIndices.includes(idx);
              const solvedStyle = isSolved ? ROLE_STYLES[item.role] : null;

              return (
                <div
                  key={id}
                  draggable={!isSolved}
                  onDragStart={(e) => handleDragStart(e, id)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, id)}
                  className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center ${
                    isSolved && solvedStyle
                      ? solvedStyle.box
                      : isMatchedInFeedback
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-slate-200 bg-slate-50/60 hover:border-teal-400'
                  } ${!isSolved ? 'cursor-grab active:cursor-grabbing' : ''}`}
                >
                  <div className="flex flex-1 items-start gap-3">
                    {!isSolved && (
                      <GripVertical
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-slate-700 border border-slate-200 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                        {item.text}
                      </p>
                      {isSolved && solvedStyle && (
                        <p className={`mt-1 text-xs font-semibold ${solvedStyle.badge}`}>
                          {solvedStyle.label} · {item.orderReason}
                        </p>
                      )}
                    </div>
                  </div>

                  {!isSolved && (
                    <div className="flex shrink-0 items-center justify-end gap-1.5 pl-10 sm:pl-0">
                      <label className="sr-only" htmlFor={`pos-${id}`}>
                        Choose position for sentence
                      </label>
                      <select
                        id={`pos-${id}`}
                        value={idx}
                        onChange={(e) => moveItem(idx, Number(e.target.value))}
                        className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700"
                      >
                        {currentIds.map((_, posIdx) => (
                          <option key={posIdx} value={posIdx}>
                            Pos {posIdx + 1}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, idx - 1)}
                        aria-label={`Move sentence ${idx + 1} up`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        disabled={idx === currentIds.length - 1}
                        onClick={() => moveItem(idx, idx + 1)}
                        aria-label={`Move sentence ${idx + 1} down`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Check Order CTA */}
          {!isSolved && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={checkOrder}
                className="min-h-11 rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Check My Order
              </button>
            </div>
          )}

          {/* Feedback Message */}
          {feedback && !isSolved && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
            >
              <p className="font-semibold">Keep building — you are close!</p>
              <p className="mt-1 leading-relaxed">{feedback.message}</p>
            </div>
          )}

          {/* Solved Explanation & Full Assembled Paragraph */}
          {isSolved && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-emerald-900">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                <h4 className="font-display text-base font-bold">
                  Why This Order Works
                </h4>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-emerald-950">
                {challenge.whyItWorks}
              </p>
              <ArabicNote show={arabicSupport} text={challenge.arabicWhyItWorks} className="mt-1.5" />

              <div className="mt-4 rounded-lg border border-emerald-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500">Complete Paragraph:</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {challenge.sentences.map((s) => (
                    <span
                      key={s.id}
                      className={
                        s.role === 'topic'
                          ? 'bg-sky-100/80 text-sky-950'
                          : s.role === 'closing'
                            ? 'bg-amber-100/80 text-amber-950'
                            : 'bg-emerald-50 text-slate-900'
                      }
                    >
                      {s.text}{' '}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Side Visual & Progress */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="aspect-4/3 bg-slate-100">
              <AnimalArtwork
                animalId={challenge.animalId}
                alt={`${challenge.animalName} illustration`}
              />
            </div>
            <div className="p-4">
              <p className="font-display text-base font-bold text-slate-900">
                {challenge.animalName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Notice how reading the sentences in order lets the reader picture this animal step
                by step.
              </p>
            </div>
          </div>

          {coreSolvedCount === 2 && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
              <p className="font-display text-base font-bold">
                Mission 4 Complete!
              </p>
              <p className="mt-1 leading-relaxed">
                You earned the Paragraph Architect badge! Try the Bonus Challenge or move to Mission
                5 to plan your own animal paragraph.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
