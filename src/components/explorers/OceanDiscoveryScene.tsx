import { CheckCircle2, Compass, HelpCircle, Plus, Waves } from 'lucide-react';
import { useState } from 'react';
import { OCEAN_DISCOVERY_ITEMS, OCEAN_QUIZ_QUESTIONS } from '../../data/labData';
import { OceanDiscoveryItem } from '../../types';
import { playDiscoveryTone, playGentleHintTone } from '../../utils/soundEffects';
import { ArabicNote } from '../ArabicNote';

interface OceanDiscoverySceneProps {
  exploredItems: string[];
  quizSolved: Record<string, boolean>;
  savedVocab: string[];
  arabicSupport: boolean;
  soundMuted: boolean;
  onExploreItem: (itemId: string) => void;
  onSolveQuiz: (questionId: string) => void;
  onToggleVocab: (word: string) => void;
}

export function OceanDiscoveryScene({
  exploredItems,
  quizSolved,
  savedVocab,
  arabicSupport,
  soundMuted,
  onExploreItem,
  onSolveQuiz,
  onToggleVocab,
}: OceanDiscoverySceneProps) {
  const [selectedId, setSelectedId] = useState<OceanDiscoveryItem['id']>('ocean');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const activeItem =
    OCEAN_DISCOVERY_ITEMS.find((item) => item.id === selectedId) || OCEAN_DISCOVERY_ITEMS[0];

  const handleSelectElement = (id: OceanDiscoveryItem['id']) => {
    setSelectedId(id);
    onExploreItem(id);
    playDiscoveryTone(soundMuted);
  };

  const currentQuestion = OCEAN_QUIZ_QUESTIONS[quizIndex];
  const isCurrentSolved = Boolean(quizSolved[currentQuestion.id]);
  const quizSolvedCount = OCEAN_QUIZ_QUESTIONS.filter((q) => quizSolved[q.id]).length;

  const handleQuizChoice = (optId: string, isCorrect: boolean) => {
    setSelectedOptionId(optId);
    if (isCorrect) {
      onSolveQuiz(currentQuestion.id);
      playDiscoveryTone(soundMuted);
    } else {
      playGentleHintTone(soundMuted);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-teal-700">
            Interactive Ocean Discovery · {exploredItems.length} / {OCEAN_DISCOVERY_ITEMS.length}{' '}
            underwater clues explored
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Dive Into the Dolphin&apos;s Ocean World
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Click the ocean water, small fish, leaping dolphin, and coral plants below to collect
            real facts and vocabulary for descriptive writing.
          </p>
          <ArabicNote
            show={arabicSupport}
            text="اضغط على البحر والأسماك والدلفين والشعاب المرجانية لتكتشف الموطن والغذاء والسلوك والبيئة البحرية."
            className="mt-1"
          />
        </div>
      </div>

      {/* Interactive Underwater Exploration Canvas */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-sky-200 bg-[#07486B]">
        <svg
          viewBox="0 0 840 360"
          role="img"
          aria-label="Interactive underwater ocean scene with clickable water, fish, dolphin, and coral"
          className="block h-auto w-full select-none"
        >
          <defs>
            <linearGradient id="oceanWaterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1496B7" />
              <stop offset="45%" stopColor="#0A6486" />
              <stop offset="85%" stopColor="#073D5C" />
              <stop offset="100%" stopColor="#052A42" />
            </linearGradient>
            <linearGradient id="sunBeamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sandBedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6C999" />
              <stop offset="100%" stopColor="#C4A06B" />
            </linearGradient>
            <linearGradient id="dolphinBodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4B6B87" />
              <stop offset="60%" stopColor="#7C9CB5" />
              <stop offset="100%" stopColor="#E8F2F8" />
            </linearGradient>
          </defs>

          {/* 1. CLICKABLE OCEAN BACKGROUND */}
          <g
            onClick={() => handleSelectElement('ocean')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Click the Ocean to learn about habitat"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectElement('ocean');
              }
            }}
          >
            <rect width="840" height="360" fill="url(#oceanWaterGrad)" />
            {/* Sunbeams */}
            <polygon points="90,0 180,0 260,300 130,300" fill="url(#sunBeamGrad)" />
            <polygon points="340,0 450,0 530,310 380,310" fill="url(#sunBeamGrad)" />
            <polygon points="600,0 710,0 790,290 660,290" fill="url(#sunBeamGrad)" />

            {/* Surface waves */}
            <path
              d="M0 24 Q70 8 140 24 T280 24 T420 24 T560 24 T700 24 T840 24 L840 0 L0 0 Z"
              fill="#38BDF8"
              opacity="0.32"
            />

            {/* Floating Bubbles */}
            <circle cx="145" cy="95" r="5" fill="#E0F2FE" opacity="0.55" />
            <circle cx="162" cy="70" r="3.5" fill="#E0F2FE" opacity="0.5" />
            <circle cx="468" cy="80" r="4.5" fill="#E0F2FE" opacity="0.55" />
            <circle cx="712" cy="110" r="6" fill="#E0F2FE" opacity="0.45" />
            <circle cx="728" cy="84" r="3.5" fill="#E0F2FE" opacity="0.5" />

            {/* Ocean Hotspot Marker */}
            <g transform="translate(115, 76)">
              <rect
                x="-48"
                y="-17"
                width="96"
                height="32"
                rx="16"
                fill={selectedId === 'ocean' ? '#14B8A6' : '#052236'}
                fillOpacity={selectedId === 'ocean' ? '0.96' : '0.82'}
                stroke={exploredItems.includes('ocean') ? '#34D399' : '#FDE047'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={selectedId === 'ocean' ? '#042F2E' : '#FFFFFF'}
                fontSize="12"
                fontWeight="700"
              >
                The Ocean
              </text>
            </g>
          </g>

          {/* Sandy Ocean Floor */}
          <path
            d="M0 305 Q210 282 420 304 T840 294 L840 360 L0 360 Z"
            fill="url(#sandBedGrad)"
          />

          {/* 2. CLICKABLE CORAL & OCEAN PLANTS */}
          <g
            onClick={() => handleSelectElement('coral')}
            className="cursor-pointer transition-opacity hover:opacity-95"
            role="button"
            tabIndex={0}
            aria-label="Click Coral and Ocean Plants to learn about marine environment"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectElement('coral');
              }
            }}
          >
            {/* Seagrass Left */}
            <path
              d="M68 320 Q56 268 74 226 Q86 270 80 320 Z"
              fill="#0D9488"
            />
            <path
              d="M92 322 Q108 262 94 214 Q82 265 82 322 Z"
              fill="#14B8A6"
            />
            <path
              d="M116 320 Q134 275 124 238 Q112 276 106 320 Z"
              fill="#0F766E"
            />

            {/* Coral Reef Center-Right */}
            <path
              d="M575 316 C565 280 548 265 556 244 C562 230 578 240 582 266 C588 238 604 222 616 238 C625 250 612 278 608 292 C622 268 642 264 646 280 C650 296 632 308 625 316 Z"
              fill="#F97316"
            />
            <path
              d="M658 314 C652 288 666 262 680 264 C692 266 688 292 686 300 C698 278 716 274 720 290 C724 304 708 314 696 318 Z"
              fill="#FB7185"
            />
            {/* Seagrass Right */}
            <path d="M744 316 Q734 258 754 220 Q764 268 756 316 Z" fill="#10B981" />
            <path d="M768 318 Q786 266 774 230 Q762 270 760 318 Z" fill="#059669" />

            {/* Coral Hotspot Marker */}
            <g transform="translate(650, 326)">
              <rect
                x="-70"
                y="-16"
                width="140"
                height="30"
                rx="15"
                fill={selectedId === 'coral' ? '#14B8A6' : '#052236'}
                fillOpacity={selectedId === 'coral' ? '0.96' : '0.86'}
                stroke={exploredItems.includes('coral') ? '#34D399' : '#FDE047'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={selectedId === 'coral' ? '#042F2E' : '#FFFFFF'}
                fontSize="12"
                fontWeight="700"
              >
                Coral &amp; Plants
              </text>
            </g>
          </g>

          {/* 3. CLICKABLE SCHOOL OF SMALL FISH */}
          <g
            onClick={() => handleSelectElement('fish')}
            className="cursor-pointer transition-transform"
            role="button"
            tabIndex={0}
            aria-label="Click Small Fish to learn what dolphins eat"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectElement('fish');
              }
            }}
          >
            {/* Invisible generous hit area */}
            <rect x="570" y="95" width="210" height="125" fill="transparent" />

            {[
              { x: 635, y: 132, s: 1.0, c: '#FBBF24' },
              { x: 695, y: 152, s: 0.92, c: '#38BDF8' },
              { x: 660, y: 178, s: 0.86, c: '#F59E0B' },
              { x: 736, y: 126, s: 0.78, c: '#7DD3FC' },
            ].map((f, idx) => (
              <g key={idx} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
                <ellipse cx="0" cy="0" rx="22" ry="11" fill={f.c} />
                <polygon points="18,0 32,-10 32,10" fill={f.c} />
                <circle cx="-11" cy="-2" r="2.4" fill="#0F172A" />
                <path d="M-2 -8 Q4 0 -2 8" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.55" fill="none" />
              </g>
            ))}

            {/* Fish Hotspot Marker */}
            <g transform="translate(684, 210)">
              <rect
                x="-52"
                y="-15"
                width="104"
                height="30"
                rx="15"
                fill={selectedId === 'fish' ? '#14B8A6' : '#052236'}
                fillOpacity={selectedId === 'fish' ? '0.96' : '0.86'}
                stroke={exploredItems.includes('fish') ? '#34D399' : '#FDE047'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={selectedId === 'fish' ? '#042F2E' : '#FFFFFF'}
                fontSize="12"
                fontWeight="700"
              >
                Small Fish
              </text>
            </g>
          </g>

          {/* 4. CLICKABLE SWIMMING DOLPHIN */}
          <g
            onClick={() => handleSelectElement('dolphin')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Click the Dolphin to learn about its behaviour"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectElement('dolphin');
              }
            }}
          >
            {/* Generous hit area */}
            <rect x="195" y="105" width="320" height="160" fill="transparent" />

            <g transform="translate(355, 178) rotate(-7)">
              {/* Tail Flukes */}
              <path
                d="M-112 18 C-136 8 -150 -14 -158 -6 C-148 16 -140 24 -132 28 C-146 38 -156 54 -146 60 C-132 50 -122 38 -108 30 Z"
                fill="#4B6B87"
              />
              {/* Dorsal Fin */}
              <path
                d="M-12 -32 C-4 -64 -26 -72 -38 -68 C-26 -54 -28 -36 -42 -26 Z"
                fill="#46637D"
              />
              {/* Dolphin Main Streamlined Body */}
              <path
                d="M-114 22 C-85 4 -42 -34 20 -36 C68 -38 98 -18 118 -2 C136 2 152 6 154 14 C155 21 136 24 114 20 C84 30 34 36 -18 32 C-60 28 -86 30 -114 22 Z"
                fill="url(#dolphinBodyGrad)"
              />
              {/* Belly highlight */}
              <path
                d="M-54 24 C-10 34 52 30 106 16 C72 22 10 24 -54 24 Z"
                fill="#F0F8FC"
                opacity="0.85"
              />
              {/* Pectoral Flipper */}
              <path
                d="M28 16 C36 42 18 58 6 58 C12 42 14 28 8 18 Z"
                fill="#4B6B87"
              />
              {/* Eye & Smile */}
              <circle cx="96" cy="-4" r="3.8" fill="#0F172A" />
              <circle cx="97.2" cy="-5.2" r="1.2" fill="#FFFFFF" />
              <path
                d="M110 10 Q130 16 146 13"
                stroke="#29435A"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </g>

            {/* Dolphin Hotspot Marker */}
            <g transform="translate(360, 248)">
              <rect
                x="-58"
                y="-15"
                width="116"
                height="30"
                rx="15"
                fill={selectedId === 'dolphin' ? '#14B8A6' : '#052236'}
                fillOpacity={selectedId === 'dolphin' ? '0.96' : '0.86'}
                stroke={exploredItems.includes('dolphin') ? '#34D399' : '#FDE047'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={selectedId === 'dolphin' ? '#042F2E' : '#FFFFFF'}
                fontSize="12"
                fontWeight="700"
              >
                The Dolphin
              </text>
            </g>
          </g>
        </svg>

        {/* Accessible Scene Element Buttons Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#052A42] px-4 py-2.5">
          <div className="flex flex-wrap gap-1.5">
            {OCEAN_DISCOVERY_ITEMS.map((item) => {
              const active = item.id === activeItem.id;
              const visited = exploredItems.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectElement(item.id)}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-teal-400 text-slate-950'
                      : visited
                        ? 'bg-emerald-900/70 text-emerald-100 hover:bg-emerald-800'
                        : 'bg-white/10 text-sky-100 hover:bg-white/20'
                  }`}
                >
                  {visited && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  <span>
                    {item.title} · {item.category}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-sky-200">
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            Sea of Oman Habitat
          </span>
        </div>
      </div>

      {/* Discovery Information Card */}
      <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/50 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-xs font-bold text-teal-800">{activeItem.category}</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900">{activeItem.title}</h3>
          </div>
          <ArabicNote show={arabicSupport} text={activeItem.arabicTitle} />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeItem.description}</p>
        <ArabicNote show={arabicSupport} text={activeItem.arabicDesc} className="mt-1" />

        <p className="mt-2.5 text-sm font-medium text-teal-950">
          Writing Idea: &ldquo;{activeItem.exampleSentence}&rdquo;
        </p>

        {/* Clickable vocabulary chips to save to Writing Word Bank */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Collect useful words:</span>
          {activeItem.keywords.map((kw) => {
            const saved = savedVocab.includes(kw);
            return (
              <button
                key={kw}
                type="button"
                onClick={() => onToggleVocab(kw)}
                className={`inline-flex min-h-8 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-sky-200 bg-white text-slate-800 hover:border-teal-500'
                }`}
              >
                {saved ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                )}
                <span>{kw}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Ocean Exploration Challenge */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Ocean Explorer Check
            </h3>
          </div>
          <span className="text-xs font-semibold text-teal-800 tabular-nums">
            {quizSolvedCount} / {OCEAN_QUIZ_QUESTIONS.length} answered correctly
          </span>
        </div>

        {/* Question tabs */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {OCEAN_QUIZ_QUESTIONS.map((q, idx) => {
            const solved = Boolean(quizSolved[q.id]);
            const active = idx === quizIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setQuizIndex(idx);
                  setSelectedOptionId(null);
                }}
                className={`inline-flex min-h-8 items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : solved
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <span>Question {idx + 1}</span>
                {solved && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <p className="mt-3 font-display text-base font-bold text-slate-900">
          {currentQuestion.question}
        </p>
        <ArabicNote show={arabicSupport} text={currentQuestion.arabicQuestion} className="mt-0.5" />

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {currentQuestion.options.map((opt) => {
            const isChosen = selectedOptionId === opt.id;
            const showRight = (isCurrentSolved || isChosen) && opt.isCorrect;
            const showWrong = isChosen && !opt.isCorrect;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleQuizChoice(opt.id, opt.isCorrect)}
                className={`min-h-11 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  showRight
                    ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                    : showWrong
                      ? 'border-amber-400 bg-amber-50 text-amber-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        {(isCurrentSolved || selectedOptionId) && (
          <div
            role="status"
            className={`mt-3 rounded-lg border p-3.5 text-sm ${
              isCurrentSolved
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            {isCurrentSolved ? (
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold">{currentQuestion.explanation}</p>
                  <ArabicNote
                    show={arabicSupport}
                    text={currentQuestion.arabicExplanation}
                    className="mt-1"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p>
                  Not quite! Click the ocean scene above to check the clue, then try another answer.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
