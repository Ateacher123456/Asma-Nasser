import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  HelpCircle,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  ANIMAL_SPECIFIC_VOCAB,
  ANIMALS,
  SENTENCE_STARTERS,
  VOCABULARY_BANK,
  WRITING_COACH_PROMPTS,
} from '../../data/labData';
import { PlanData, SupportMode } from '../../types';
import {
  analyzeDraftForCoach,
  countWords,
  evaluateParagraph,
  splitSentences,
} from '../../utils/rubricEvaluator';
import { ArabicNote } from '../ArabicNote';

interface Mission6WriteProps {
  plan: PlanData;
  draft: string;
  activeAnimalName: string;
  selectedAnimalId: string;
  arabicSupport: boolean;
  supportMode: SupportMode;
  transferNotice: 'inserted' | 'preserved' | null;
  onDismissTransferNotice: () => void;
  onUpdateDraft: (nextDraft: string) => void;
  onGoToPlan: () => void;
}

type SideTab = 'plan' | 'vocab' | 'coach' | 'starters';

export function Mission6Write({
  plan,
  draft,
  activeAnimalName,
  selectedAnimalId,
  arabicSupport,
  supportMode,
  transferNotice,
  onDismissTransferNotice,
  onUpdateDraft,
  onGoToPlan,
}: Mission6WriteProps) {
  const [sideTab, setSideTab] = useState<SideTab>('plan');
  const [activeCoachId, setActiveCoachId] = useState<string>(WRITING_COACH_PROMPTS[0].id);
  const [coachCheckedCount, setCoachCheckedCount] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const wordCount = countWords(draft);
  const sentences = splitSentences(draft);
  const sentenceCount = sentences.length;
  const liveEval = evaluateParagraph(draft, activeAnimalName);
  const coachSuggestions = analyzeDraftForCoach(draft, activeAnimalName);

  const resolvedAnimalId =
    ANIMALS.find(
      (a) => a.id !== 'other' && a.name.toLowerCase() === activeAnimalName.trim().toLowerCase()
    )?.id || selectedAnimalId;
  const tailoredVocab = ANIMAL_SPECIFIC_VOCAB[resolvedAnimalId] || [];

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      const spacer = draft.length > 0 && !draft.endsWith(' ') && !draft.endsWith('\n') ? ' ' : '';
      onUpdateDraft(`${draft}${spacer}${snippet}`);
      return;
    }

    const start = el.selectionStart ?? draft.length;
    const end = el.selectionEnd ?? draft.length;
    const before = draft.slice(0, start);
    const after = draft.slice(end);
    const needsLeadingSpace =
      before.length > 0 && !before.endsWith(' ') && !before.endsWith('\n');
    const insertion = `${needsLeadingSpace ? ' ' : ''}${snippet}`;
    const nextValue = `${before}${insertion}${after}`;
    onUpdateDraft(nextValue);

    requestAnimationFrame(() => {
      el.focus();
      const cursor = before.length + insertion.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const activeCoach =
    WRITING_COACH_PROMPTS.find((c) => c.id === activeCoachId) || WRITING_COACH_PROMPTS[0];

  const hasPlanNotes = Boolean(
    plan.topicSentence ||
      plan.appearance ||
      plan.habitat ||
      plan.food ||
      plan.behaviour ||
      plan.feeling
  );

  const goalItems = [
    {
      label: '1. Start with a topic sentence',
      done: sentenceCount >= 1 && liveEval.criteria[1].score >= 2,
    },
    {
      label: '2. Write at least 3 supporting details',
      done: sentenceCount >= 4,
    },
    {
      label: '3. Use descriptive vocabulary',
      done: liveEval.descriptiveWordsFound.length >= 2,
    },
    {
      label: '4. End with a closing sentence',
      done: sentenceCount >= 5 && liveEval.criteria[1].score >= 3,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Plan Transfer Notice Banner */}
      {transferNotice && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-300 bg-teal-50 px-4 py-3 text-sm text-teal-950"
        >
          <p className="font-medium">
            {transferNotice === 'inserted'
              ? 'Your planning notes from Mission 5 have been transferred into your writing box! Polish them into smooth, complete sentences in your own words.'
              : 'Your existing paragraph was kept safe. Use the "My Plan" panel on the right to click and insert any note into your draft.'}
          </p>
          <button
            type="button"
            onClick={onDismissTransferNotice}
            className="text-xs font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Writing Goals Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Write Your Own Descriptive Paragraph
              {activeAnimalName ? ` About the ${activeAnimalName}` : ''}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Turn your ideas from Mission 5 into full sentences. Aim for{' '}
              <strong className="font-semibold text-slate-900">5–7 sentences</strong>. Your writing
              saves automatically as you type.
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اكتب فقرتك الوصفية بنفسك (من 5 إلى 7 جمل). استخدم خطتك وبنك الكلمات والمرشد عند الحاجة. يتم الحفظ تلقائياً."
              className="mt-1"
            />
          </div>

          <div className="flex items-center gap-4 text-sm tabular-nums">
            <div>
              <p className="text-xs text-slate-500">Words</p>
              <p className="font-display text-lg font-bold text-slate-900">{wordCount}</p>
            </div>
            <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-500">Sentences (Goal: 5–7)</p>
              <p
                className={`font-display text-lg font-bold ${
                  sentenceCount >= 5 ? 'text-emerald-700' : 'text-teal-800'
                }`}
              >
                {sentenceCount}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Key Writing Reminders */}
        <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {goalItems.map((g) => (
            <div
              key={g.label}
              className={`flex items-center gap-2 text-xs font-medium ${
                g.done ? 'text-emerald-800' : 'text-slate-600'
              }`}
            >
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${g.done ? 'text-emerald-600' : 'text-slate-300'}`}
                aria-hidden="true"
              />
              <span>{g.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Two-Zone Writing Studio */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Text Editor */}
        <section className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="paragraph-editor"
                className="font-display text-base font-bold text-slate-900"
              >
                My Descriptive Paragraph
              </label>
              <span className="text-xs text-slate-500">Saved automatically in this browser</span>
            </div>

            <textarea
              ref={textareaRef}
              id="paragraph-editor"
              rows={11}
              value={draft}
              onChange={(e) => onUpdateDraft(e.target.value)}
              placeholder={`Start with your topic sentence, for example: My favourite animal is the ${(
                activeAnimalName || 'dolphin'
              ).toLowerCase()}. Then describe its appearance, habitat, food, behaviour, and end with your closing thought...`}
              className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50/40 p-4 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                Tip: Put a full stop (.) at the end of each sentence and start the next sentence
                with a capital letter.
              </span>
              {liveEval.descriptiveWordsFound.length > 0 && (
                <span className="font-medium text-teal-800">
                  Descriptive words spotted: {liveEval.descriptiveWordsFound.slice(0, 6).join(', ')}
                </span>
              )}
            </div>
          </div>

          {/* Challenge Mission Box for Ready Learners */}
          <div
            className={`rounded-2xl border p-5 ${
              liveEval.challengeAchieved
                ? 'border-emerald-300 bg-emerald-50/70'
                : supportMode === 'challenge'
                  ? 'border-teal-300 bg-teal-50/60'
                  : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Optional Challenge Mission: Level Up Your Paragraph
                </h3>
              </div>
              {liveEval.challengeAchieved && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Challenge Achieved!
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Ready for an extra challenge? Write <strong>6 or more sentences</strong>, include at
              least <strong>4 descriptive words</strong>, add a surprising fact, and connect ideas
              with a linking word such as <em>Also,</em>, <em>For example,</em>, or{' '}
              <em>In addition,</em>.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-slate-700 tabular-nums">
              <span>Sentences: {sentenceCount} / 6+</span>
              <span>Descriptive words: {liveEval.descriptiveWordsFound.length} / 4+</span>
              <span>Linking words: {liveEval.linkingWordsFound.length} / 1+</span>
            </div>
          </div>
        </section>

        {/* Right: Reference & Scaffolding Support Deck */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          {/* Support Tabs */}
          <div
            role="tablist"
            aria-label="Writing support tools"
            className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {(
              [
                { id: 'plan', label: 'My Plan', icon: ClipboardList },
                { id: 'coach', label: 'Ask Coach', icon: Compass },
                { id: 'vocab', label: 'Word Bank', icon: BookOpen },
                { id: 'starters', label: 'Starters', icon: HelpCircle },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = sideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSideTab(tab.id)}
                  className={`flex min-h-9 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab 1: Student's Plan */}
          {sideTab === 'plan' && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Your Notes from Mission 5
                </h3>
                <button
                  type="button"
                  onClick={onGoToPlan}
                  className="text-xs font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
                >
                  Edit Plan
                </button>
              </div>

              {hasPlanNotes ? (
                <dl className="space-y-2.5 text-xs">
                  {[
                    { label: 'Animal', value: plan.animal },
                    { label: 'Topic Idea', value: plan.topicSentence },
                    { label: 'Appearance', value: plan.appearance },
                    { label: 'Habitat', value: plan.habitat },
                    { label: 'Food', value: plan.food },
                    { label: 'Behaviour', value: plan.behaviour },
                    { label: 'Special Fact', value: plan.specialFact },
                    { label: 'My Feeling', value: plan.feeling },
                  ]
                    .filter((item) => item.value.trim().length > 0)
                    .map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                      >
                        <div>
                          <dt className="font-semibold text-slate-500">{item.label}</dt>
                          <dd className="mt-0.5 text-sm text-slate-900">{item.value}</dd>
                        </div>
                        <button
                          type="button"
                          onClick={() => insertSnippet(item.value.trim())}
                          title={`Insert ${item.label} note at cursor`}
                          className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-teal-200 bg-white px-2 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-50"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                </dl>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  <p>You have not filled in your Mission 5 plan yet.</p>
                  <button
                    type="button"
                    onClick={onGoToPlan}
                    className="mt-2 font-semibold text-teal-700 underline underline-offset-2"
                  >
                    Go to Mission 5 to plan your ideas first →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Live Supportive Writing Coach (Never writes or replaces student text!) */}
          {sideTab === 'coach' && (
            <div className="mt-4 space-y-4">
              {/* Live Feedback on Student's Current Draft (1–2 specific suggestions at a time) */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-bold text-teal-950">
                      Live Feedback on Your Writing
                    </p>
                    <p className="text-[11px] text-teal-800">
                      Your coach gives 1–2 gentle tips without rewriting your work.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCoachCheckedCount((c) => c + 1)}
                    className="inline-flex min-h-8 items-center gap-1 rounded-md border border-teal-300 bg-white px-2.5 py-1 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    <span>Check Draft</span>
                  </button>
                </div>

                <div key={coachCheckedCount} className="mt-3 space-y-2.5">
                  {coachSuggestions.map((tip) => (
                    <div
                      key={tip.id}
                      className={`rounded-lg border p-3 ${
                        tip.category === 'praise'
                          ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
                          : tip.category === 'offtopic'
                            ? 'border-amber-300 bg-amber-50 text-amber-950'
                            : 'border-slate-200 bg-white text-slate-900'
                      }`}
                    >
                      <p className="text-xs font-bold">{tip.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{tip.message}</p>
                      <ArabicNote
                        show={arabicSupport}
                        text={tip.arabicMessage}
                        className="mt-1 text-xs"
                      />

                      {tip.starterHint && (
                        <p className="mt-2 text-xs text-slate-700">
                          <span className="font-semibold text-slate-900">Try starting with:</span>{' '}
                          <em>&ldquo;{tip.starterHint}&rdquo;</em>
                        </p>
                      )}

                      {tip.suggestedWords && tip.suggestedWords.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {tip.suggestedWords.map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() => insertSnippet(w)}
                              className="rounded-md border border-teal-200 bg-teal-50/60 px-2 py-0.5 text-[11px] font-semibold text-teal-900 hover:bg-teal-100"
                            >
                              + {w}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Guiding Questions Reference */}
              <div>
                <p className="text-xs font-semibold text-slate-600">
                  Or ask a specific writing question:
                </p>

                <div className="mt-2 space-y-1.5">
                  {WRITING_COACH_PROMPTS.map((item) => {
                    const active = item.id === activeCoachId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveCoachId(item.id)}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'border-teal-600 bg-teal-50 text-teal-950'
                            : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {item.label}
                        {arabicSupport && (
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic mt-0.5 block font-normal text-teal-800"
                          >
                            {item.arabicLabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-bold text-teal-900">Think About This:</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800">
                    {activeCoach.question}
                  </p>
                  <ArabicNote show={arabicSupport} text={activeCoach.arabicTip} className="mt-1.5" />

                  <p className="mt-3 text-xs font-semibold text-slate-600">
                    Useful words (click to add):
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeCoach.words.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => insertSnippet(w)}
                        className="rounded-md border border-teal-200 bg-white px-2.5 py-1 text-xs font-medium text-teal-900 hover:bg-teal-100"
                      >
                        + {w}
                      </button>
                    ))}
                  </div>

                  <p className="mt-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Idea frame:</span>{' '}
                    <em>{activeCoach.starter}</em>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Word Bank */}
          {sideTab === 'vocab' && (
            <div className="mt-4 space-y-3">
              <p className="text-xs text-slate-600">
                Click any word to insert it into your paragraph at your cursor.
              </p>

              {plan.selectedVocab.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-teal-800">Your Saved Plan Words:</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {plan.selectedVocab.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => insertSnippet(w)}
                        className="rounded-md border border-teal-300 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                      >
                        + {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tailoredVocab.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-emerald-800">
                    Great Words for {activeAnimalName || 'Your Animal'}:
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {tailoredVocab.map((item) => (
                      <button
                        key={`t-${item.word}`}
                        type="button"
                        onClick={() => insertSnippet(item.word)}
                        className="rounded-md border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-xs font-medium text-emerald-950 hover:bg-emerald-100"
                      >
                        + {item.word}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                {(['appearance', 'behaviour', 'habitat', 'food', 'linking'] as const).map((cat) => (
                  <div key={cat}>
                    <p className="text-xs font-semibold capitalize text-slate-500">{cat}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {VOCABULARY_BANK.filter((v) => v.category === cat).map((item) => (
                        <button
                          key={item.word}
                          type="button"
                          onClick={() => insertSnippet(item.word)}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 hover:border-teal-400 hover:bg-white"
                        >
                          {item.word}
                          {arabicSupport ? ` (${item.arabic})` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Optional Sentence Starters */}
          {sideTab === 'starters' && (
            <div className="mt-4 space-y-2.5">
              <p className="text-xs leading-relaxed text-slate-600">
                Optional! Click a starter to place it in your editor, then finish the sentence with
                your own ideas.
              </p>

              <div className="space-y-1.5">
                {SENTENCE_STARTERS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => insertSnippet(st.text)}
                    className="flex min-h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-800 transition-colors hover:border-teal-400 hover:bg-teal-50/40"
                  >
                    <span>&ldquo;{st.text}...&rdquo;</span>
                    {arabicSupport && (
                      <span dir="rtl" lang="ar" className="font-arabic text-teal-800">
                        {st.arabic}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
