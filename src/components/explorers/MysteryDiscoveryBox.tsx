import {
  CheckCircle2,
  Gift,
  Lock,
  Plus,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import { MYSTERY_CHALLENGES } from '../../data/labData';
import { playGentleHintTone, playTreasureUnlockTone } from '../../utils/soundEffects';
import { ArabicNote } from '../ArabicNote';

interface MysteryDiscoveryBoxProps {
  unlockedIds: string[];
  savedVocab: string[];
  arabicSupport: boolean;
  soundMuted: boolean;
  onUnlockMystery: (challengeId: string) => void;
  onToggleVocab: (word: string) => void;
  onToggleMute: () => void;
}

export function MysteryDiscoveryBox({
  unlockedIds,
  savedVocab,
  arabicSupport,
  soundMuted,
  onUnlockMystery,
  onToggleVocab,
  onToggleMute,
}: MysteryDiscoveryBoxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [wrongOptId, setWrongOptId] = useState<string | null>(null);
  const [justUnlockedId, setJustUnlockedId] = useState<string | null>(null);

  const challenge = MYSTERY_CHALLENGES[activeIndex];
  const isUnlocked = unlockedIds.includes(challenge.id);
  const isJustUnlocked = justUnlockedId === challenge.id;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (isUnlocked) return;
    if (isCorrect) {
      setWrongOptId(null);
      setJustUnlockedId(challenge.id);
      onUnlockMystery(challenge.id);
      playTreasureUnlockTone(soundMuted);
    } else {
      setWrongOptId(optionId);
      playGentleHintTone(soundMuted);
    }
  };

  return (
    <section className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Mystery Discovery Box · {unlockedIds.length} / {MYSTERY_CHALLENGES.length} Treasures
            Unlocked
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
            Unlock Writing Treasures
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Solve a quick Grade 6 language clue to open the treasure chest and reveal a strong
            writing word, sentence starter, or surprising animal fact!
          </p>
          <ArabicNote
            show={arabicSupport}
            text="أجب عن سؤال لغوي سريع لفتح صندوق الكنز واكتشاف كلمة وصفية أو بداية جملة أو حقيقة مدهشة تساعدك في الكتابة."
            className="mt-1"
          />
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-pressed={soundMuted}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          {soundMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Muted</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>

      {/* 3 Treasure Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {MYSTERY_CHALLENGES.map((ch, idx) => {
          const unlocked = unlockedIds.includes(ch.id);
          const active = idx === activeIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setWrongOptId(null);
              }}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'border-amber-600 bg-amber-50 text-amber-950'
                  : unlocked
                    ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 hover:bg-emerald-50'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
              }`}
            >
              {unlocked ? (
                <Unlock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              )}
              <span>{ch.title}</span>
            </button>
          );
        })}
      </div>

      {/* Chest + Challenge Split */}
      <div className="mt-5 grid items-center gap-6 md:grid-cols-12">
        {/* Animated SVG Treasure Chest */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50/40 p-5 md:col-span-4">
          <svg
            viewBox="0 0 180 150"
            className="h-32 w-40"
            aria-hidden="true"
          >
            {/* Glow rays when unlocked */}
            {isUnlocked && (
              <g opacity="0.9">
                <polygon points="90,72 48,18 68,14" fill="#FDE047" opacity="0.55" />
                <polygon points="90,72 86,8 102,10" fill="#FEF08A" opacity="0.7" />
                <polygon points="90,72 120,16 138,26" fill="#FDE047" opacity="0.55" />
                <circle cx="90" cy="54" r="14" fill="#FEF9C3" opacity="0.75" />
              </g>
            )}

            {/* Shadow */}
            <ellipse cx="90" cy="134" rx="58" ry="8" fill="#D97706" opacity="0.18" />

            {/* Chest Base */}
            <rect
              x="36"
              y="74"
              width="108"
              height="56"
              rx="8"
              fill="#92400E"
              stroke="#78350F"
              strokeWidth="3"
            />
            {/* Gold straps */}
            <rect x="52" y="74" width="12" height="56" fill="#F59E0B" />
            <rect x="116" y="74" width="12" height="56" fill="#F59E0B" />
            <rect x="36" y="74" width="108" height="9" fill="#D97706" />

            {/* Treasure Lid — pivots open smoothly via CSS transform */}
            <g
              style={{
                transformOrigin: '36px 74px',
                transform: isUnlocked ? 'rotate(-36deg) translateY(-6px)' : 'rotate(0deg)',
                transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <path
                d="M36 74 C36 44 144 44 144 74 Z"
                fill="#B45309"
                stroke="#78350F"
                strokeWidth="3"
              />
              <path d="M52 74 C52 50 64 50 64 74 Z" fill="#F59E0B" />
              <path d="M116 74 C116 50 128 50 128 74 Z" fill="#F59E0B" />
            </g>

            {/* Lock plate */}
            <rect
              x="81"
              y="68"
              width="18"
              height="22"
              rx="4"
              fill={isUnlocked ? '#10B981' : '#FBBF24'}
              stroke="#78350F"
              strokeWidth="2"
            />
            <circle cx="90" cy="79" r="3" fill="#451A03" />
          </svg>

          <p className="mt-2 text-xs font-semibold text-amber-900">
            {isUnlocked ? 'Chest Unlocked!' : 'Locked Treasure Box'}
          </p>
        </div>

        {/* Challenge Prompt or Revealed Treasure */}
        <div className="md:col-span-8">
          {!isUnlocked ? (
            <div>
              <p className="text-xs font-semibold text-slate-500">Quick Language Challenge</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                {challenge.prompt}
              </h3>
              <ArabicNote show={arabicSupport} text={challenge.arabicPrompt} className="mt-1" />

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {challenge.options.map((opt) => {
                  const isWrong = wrongOptId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                      className={`min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                        isWrong
                          ? 'border-amber-400 bg-amber-50 text-amber-950'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-500 hover:bg-white'
                      }`}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {wrongOptId && (
                <p
                  role="status"
                  className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950"
                >
                  Hint: {challenge.hint}
                </p>
              )}
            </div>
          ) : (
            <div
              className={`rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 ${
                isJustUnlocked ? 'animate-gentle-pop' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  Unlocked {challenge.rewardType}
                </span>
                <Gift className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                {challenge.rewardTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {challenge.rewardDetail}
              </p>
              <ArabicNote show={arabicSupport} text={challenge.rewardArabic} className="mt-1.5" />

              {challenge.vocabToSave && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onToggleVocab(challenge.vocabToSave!)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      savedVocab.includes(challenge.vocabToSave)
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-teal-600 bg-white text-teal-900 hover:bg-teal-50'
                    }`}
                  >
                    {savedVocab.includes(challenge.vocabToSave) ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Saved to My Writing Word Bank</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save &ldquo;{challenge.vocabToSave}&rdquo; to My Plan</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
