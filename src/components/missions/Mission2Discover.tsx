import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DOLPHIN_MODEL_SENTENCES,
  GOOD_PARAGRAPH_QUALITIES,
  WEAK_EXAMPLE_TEXT,
} from '../../data/labData';
import { Mission2State, SentenceRole, SupportMode } from '../../types';
import { AnimalArtwork } from '../AnimalArtwork';
import { ArabicNote } from '../ArabicNote';
import { Dolphin3DExplorer } from '../explorers/Dolphin3DExplorer';
import { MysteryDiscoveryBox } from '../explorers/MysteryDiscoveryBox';
import { OceanDiscoveryScene } from '../explorers/OceanDiscoveryScene';

interface Mission2DiscoverProps {
  mission2: Mission2State;
  savedVocab: string[];
  arabicSupport: boolean;
  supportMode: SupportMode;
  soundMuted: boolean;
  onTagSentence: (sentenceId: number, role: SentenceRole) => void;
  onToggleQuality: (qualityId: string) => void;
  onSelectComparison: (choice: 'a' | 'b') => void;
  onExploreHotspot: (hotspotId: string) => void;
  onExploreOceanItem: (itemId: string) => void;
  onSolveOceanQuiz: (questionId: string) => void;
  onUnlockMystery: (challengeId: string) => void;
  onToggleVocab: (word: string) => void;
  onToggleMute: () => void;
  onCompleteMission: () => void;
}

const ROLE_META: Record<
  SentenceRole,
  { label: string; arabic: string; bg: string; border: string; text: string; activeBtn: string }
> = {
  topic: {
    label: 'Topic Sentence',
    arabic: 'جملة الموضوع',
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    text: 'text-sky-900',
    activeBtn: 'border-sky-600 bg-sky-600 text-white',
  },
  detail: {
    label: 'Supporting Detail',
    arabic: 'تفصيل داعم',
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    text: 'text-emerald-900',
    activeBtn: 'border-emerald-600 bg-emerald-600 text-white',
  },
  closing: {
    label: 'Closing Sentence',
    arabic: 'الجملة الختامية',
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    text: 'text-amber-900',
    activeBtn: 'border-amber-600 bg-amber-600 text-white',
  },
};

export function Mission2Discover({
  mission2,
  savedVocab,
  arabicSupport,
  supportMode,
  soundMuted,
  onTagSentence,
  onToggleQuality,
  onSelectComparison,
  onExploreHotspot,
  onExploreOceanItem,
  onSolveOceanQuiz,
  onUnlockMystery,
  onToggleVocab,
  onToggleMute,
  onCompleteMission,
}: Mission2DiscoverProps) {
  const [selectedTool, setSelectedTool] = useState<SentenceRole>('topic');
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    sentenceId: number;
    message: string;
    arabicHint?: string;
  } | null>(null);
  const [activeQualityHighlight, setActiveQualityHighlight] = useState<number[]>([]);

  const correctTaggedCount = DOLPHIN_MODEL_SENTENCES.filter(
    (s) => mission2.tagged[s.id] === s.role
  ).length;

  useEffect(() => {
    if (
      correctTaggedCount === DOLPHIN_MODEL_SENTENCES.length &&
      mission2.discoveredQualities.length >= 3
    ) {
      onCompleteMission();
    }
  }, [correctTaggedCount, mission2.discoveredQualities.length, onCompleteMission]);

  const handleSentenceClick = (sentenceId: number) => {
    const sentence = DOLPHIN_MODEL_SENTENCES.find((s) => s.id === sentenceId);
    if (!sentence) return;

    if (selectedTool === sentence.role) {
      onTagSentence(sentenceId, selectedTool);
      setFeedback({
        isCorrect: true,
        sentenceId,
        message: sentence.correctFeedback,
        arabicHint: sentence.arabicHint,
      });
    } else {
      setFeedback({
        isCorrect: false,
        sentenceId,
        message: sentence.wrongHints[selectedTool],
        arabicHint: sentence.arabicHint,
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Interactive 3D Dolphin Explorer */}
      <Dolphin3DExplorer
        exploredHotspots={mission2.exploredHotspots}
        savedVocab={savedVocab}
        arabicSupport={arabicSupport}
        soundMuted={soundMuted}
        onExploreHotspot={onExploreHotspot}
        onToggleVocab={onToggleVocab}
        onToggleMute={onToggleMute}
      />

      {/* Interactive Underwater Ocean Discovery Scene */}
      <OceanDiscoveryScene
        exploredItems={mission2.exploredOceanItems}
        quizSolved={mission2.oceanQuizSolved}
        savedVocab={savedVocab}
        arabicSupport={arabicSupport}
        soundMuted={soundMuted}
        onExploreItem={onExploreOceanItem}
        onSolveQuiz={onSolveOceanQuiz}
        onToggleVocab={onToggleVocab}
      />

      {/* Mystery Discovery Box Challenge */}
      <MysteryDiscoveryBox
        unlockedIds={mission2.mysteryUnlocked}
        savedVocab={savedVocab}
        arabicSupport={arabicSupport}
        soundMuted={soundMuted}
        onUnlockMystery={onUnlockMystery}
        onToggleVocab={onToggleVocab}
        onToggleMute={onToggleMute}
      />

      {/* Step 1: Learn the 3 Parts */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900">
          1. Three Parts of a Descriptive Paragraph
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Every strong descriptive paragraph uses three building blocks with clear colour codes:
        </p>
        <ArabicNote
          show={arabicSupport}
          text="تتكوّن الفقرة الوصفية الجيدة من ثلاثة أجزاء رئيسية:"
          className="mt-1"
        />

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="text-xs font-semibold text-sky-800">Part 1 · Blue</p>
            <h3 className="mt-1 font-display text-lg font-bold text-sky-950">Topic Sentence</h3>
            <ArabicNote show={arabicSupport} text="جملة الموضوع" className="mt-0.5" />
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Introduces the animal and the main idea right at the beginning.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
            <p className="text-xs font-semibold text-emerald-800">Part 2 · Green</p>
            <h3 className="mt-1 font-display text-lg font-bold text-emerald-950">
              Supporting Details
            </h3>
            <ArabicNote show={arabicSupport} text="التفاصيل الداعمة" className="mt-0.5" />
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Describe appearance, colour, size, habitat, food, behaviour, and special features.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <p className="text-xs font-semibold text-amber-800">Part 3 · Orange</p>
            <h3 className="mt-1 font-display text-lg font-bold text-amber-950">Closing Sentence</h3>
            <ArabicNote show={arabicSupport} text="الجملة الختامية" className="mt-0.5" />
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Ends the paragraph smoothly and shares a final thought or feeling.
            </p>
          </div>
        </div>
      </section>

      {/* Step 2: Interactive Model Analysis */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Interactive Model Analysis: The Dolphin
              </h2>
              <span className="text-sm font-semibold text-teal-800 tabular-nums">
                {correctTaggedCount} / {DOLPHIN_MODEL_SENTENCES.length} sentences identified
              </span>
            </div>

            <p className="mt-1 text-sm text-slate-600">
              Step A: Pick a colour label below. Step B: Click the sentence in the paragraph that
              matches that part!
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اختر نوع الجملة (أزرق / أخضر / برتقالي)، ثم اضغط على الجملة المناسبة داخل الفقرة لتحليلها."
              className="mt-1"
            />

            {/* Role Selector Tools */}
            <div
              role="group"
              aria-label="Select paragraph part to highlight"
              className="mt-5 flex flex-wrap gap-2"
            >
              {(['topic', 'detail', 'closing'] as SentenceRole[]).map((role) => {
                const meta = ROLE_META[role];
                const isActive = selectedTool === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedTool(role)}
                    aria-pressed={isActive}
                    className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? meta.activeBtn
                        : `${meta.border} ${meta.bg} ${meta.text} hover:opacity-90`
                    }`}
                  >
                    {meta.label}
                    {arabicSupport ? ` (${meta.arabic})` : ''}
                  </button>
                );
              })}
            </div>

            {/* Interactive Sentences */}
            <div className="mt-5 space-y-2.5">
              {DOLPHIN_MODEL_SENTENCES.map((sentence) => {
                const identifiedRole = mission2.tagged[sentence.id];
                const isSolved = identifiedRole === sentence.role;
                const roleStyle = isSolved ? ROLE_META[sentence.role] : null;
                const isHighlightedByQuality = activeQualityHighlight.includes(sentence.id);

                return (
                  <button
                    key={sentence.id}
                    type="button"
                    onClick={() => handleSentenceClick(sentence.id)}
                    className={`flex w-full flex-col gap-1.5 rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:flex-row sm:items-center sm:justify-between ${
                      isSolved && roleStyle
                        ? `${roleStyle.border} ${roleStyle.bg}`
                        : 'border-slate-200 bg-slate-50/70 hover:border-teal-400 hover:bg-white'
                    } ${isHighlightedByQuality ? 'ring-2 ring-teal-500' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-xs font-semibold text-slate-400 tabular-nums">
                        0{sentence.id}
                      </span>
                      <span className="text-base leading-relaxed text-slate-900">
                        {sentence.text}
                      </span>
                    </div>

                    <div className="shrink-0 pl-7 sm:pl-3">
                      {isSolved && roleStyle ? (
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${roleStyle.text}`}
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {roleStyle.label}
                          {sentence.detailCategory ? ` · ${sentence.detailCategory}` : ''}
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                          Click to classify
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Immediate Explanatory Feedback Box */}
            {feedback && (
              <div
                role="status"
                className={`mt-4 rounded-xl border p-4 ${
                  feedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  )}
                  <div>
                    <p className="text-sm font-semibold">
                      {feedback.isCorrect ? 'Well spotted!' : 'Think again — here is a clue:'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{feedback.message}</p>
                    {feedback.arabicHint && (
                      <ArabicNote show={arabicSupport} text={feedback.arabicHint} className="mt-1.5" />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Model Dolphin Illustration & Quick Hint Card */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="aspect-4/3">
                <AnimalArtwork
                  animalId="dolphin"
                  alt="Dolphin leaping gracefully out of turquoise ocean water"
                />
              </div>
              <div className="bg-white p-4">
                <p className="font-display text-sm font-bold text-slate-900">Model Animal: Dolphin</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Notice how the writer helps you see, imagine, and care about dolphins in just 6
                  clear sentences.
                </p>
              </div>
            </div>

            {supportMode === 'guided' && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-sky-950">
                <p className="font-semibold">Extra Help Tip</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed">
                  <li>Sentence 1 introduces the animal (Topic Sentence).</li>
                  <li>Sentences 2–5 give facts and descriptions (Supporting Details).</li>
                  <li>Sentence 6 shares the writer&apos;s final feeling (Closing Sentence).</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Step 3: Compare Strong vs Weak Example */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900">
          3. Spot the Difference: Which Paragraph Is Stronger?
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Compare Paragraph A and Paragraph B. Click the paragraph that is clearer, better
          organized, and more descriptive.
        </p>
        <ArabicNote
          show={arabicSupport}
          text="قارن بين الفقرتين، واختر الفقرة الأقوى والأكثر تنظيماً ووصفاً."
          className="mt-1"
        />

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectComparison('a')}
            className={`rounded-xl border p-5 text-left transition-colors ${
              mission2.comparisonChoice === 'a'
                ? 'border-amber-400 bg-amber-50/60'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
            }`}
          >
            <p className="text-xs font-semibold text-slate-500">Paragraph A</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{WEAK_EXAMPLE_TEXT}</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectComparison('b')}
            className={`rounded-xl border p-5 text-left transition-colors ${
              mission2.comparisonChoice === 'b'
                ? 'border-emerald-500 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
            }`}
          >
            <p className="text-xs font-semibold text-slate-500">Paragraph B</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              {DOLPHIN_MODEL_SENTENCES.map((s) => s.text).join(' ')}
            </p>
          </button>
        </div>

        {mission2.comparisonChoice && (
          <div
            className={`mt-4 rounded-xl border p-4 text-sm ${
              mission2.comparisonChoice === 'b'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            {mission2.comparisonChoice === 'b' ? (
              <>
                <p className="font-semibold">
                  Great eye! Paragraph B is much stronger than Paragraph A.
                </p>
                <p className="mt-1 leading-relaxed">
                  Paragraph A has an off-topic sentence (&ldquo;My friend has a red bicycle&rdquo;),
                  uses very weak details, and has no closing sentence. Paragraph B stays on topic,
                  uses vivid descriptive words, and has a clear beginning, middle, and ending.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold">Look closely at Paragraph A!</p>
                <p className="mt-1 leading-relaxed">
                  Notice two problems in Paragraph A: it talks about a red bicycle (off-topic!) and
                  it stops suddenly without a closing sentence. Try clicking Paragraph B to compare!
                </p>
              </>
            )}
          </div>
        )}
      </section>

      {/* Step 4: What Makes This Paragraph Good? */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              4. What Makes This Paragraph Good?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click each quality below to discover the proof inside our Dolphin model paragraph!
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اضغط على كل ميزة لاكتشاف سر قوة فقرة الدلفين النموذجية."
              className="mt-1"
            />
          </div>
          <span className="text-sm font-semibold text-teal-800 tabular-nums">
            {mission2.discoveredQualities.length} / {GOOD_PARAGRAPH_QUALITIES.length} discovered
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GOOD_PARAGRAPH_QUALITIES.map((q) => {
            const discovered = mission2.discoveredQualities.includes(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onToggleQuality(q.id);
                  setActiveQualityHighlight(q.highlightSentenceIds);
                }}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                  discovered
                    ? 'border-teal-300 bg-teal-50/50'
                    : 'border-slate-200 bg-white hover:border-teal-400'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900">{q.title}</span>
                    {discovered ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </div>
                  <ArabicNote show={arabicSupport} text={q.arabicTitle} className="mt-1" />
                </div>

                {discovered ? (
                  <p className="mt-3 border-t border-teal-200/70 pt-2.5 text-xs leading-relaxed text-teal-950">
                    {q.evidence}
                  </p>
                ) : (
                  <p className="mt-3 text-xs font-medium text-teal-700">Tap to see evidence →</p>
                )}
              </button>
            );
          })}
        </div>

        {correctTaggedCount === DOLPHIN_MODEL_SENTENCES.length &&
          mission2.discoveredQualities.length >= 3 && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
              <p className="font-semibold">
                Mission 2 Complete! You earned the Structure Explorer badge.
              </p>
              <p className="mt-1">
                You can now recognize a Topic Sentence, Supporting Details, and a Closing Sentence.
                Ready to test your detective skills in Mission 3?
              </p>
            </div>
          )}
      </section>
    </div>
  );
}
