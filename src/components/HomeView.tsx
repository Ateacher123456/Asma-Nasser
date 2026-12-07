import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Languages,
  RotateCcw,
  Star,
} from 'lucide-react';
import { HERO_IMAGE_PATH, LEARNING_OBJECTIVES, MISSIONS } from '../data/labData';
import { AppView } from '../types';
import { ResilientImage } from './AnimalArtwork';
import { ArabicNote } from './ArabicNote';

interface HomeViewProps {
  completedMissions: Record<number, boolean>;
  completedCount: number;
  hasAnyProgress: boolean;
  nextRecommendedView: AppView;
  activeAnimalName: string;
  arabicSupport: boolean;
  onToggleArabic: () => void;
  onNavigate: (view: AppView) => void;
  onRequestReset: () => void;
}

export function HomeView({
  completedMissions,
  completedCount,
  hasAnyProgress,
  nextRecommendedView,
  activeAnimalName,
  arabicSupport,
  onToggleArabic,
  onNavigate,
  onRequestReset,
}: HomeViewProps) {
  const progressPercent = Math.round((completedCount / 7) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero Split Section */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-teal-700">
              Grade 6 English Writing Lab · 25–35 minutes · 7 Guided Missions
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              My Favourite Animal Lab 🐾
            </h1>

            <p className="mt-3 font-display text-lg font-medium text-teal-800 sm:text-xl">
              Let&apos;s discover, plan, write, and improve!
            </p>
            <ArabicNote
              show={arabicSupport}
              text="مختبر حيواني المفضل: لنكتشف ونخطط ونكتب ونطوّر فقرتنا الوصفية معاً!"
              className="mt-1.5"
            />

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Step by step, you will learn how great descriptive paragraphs work, organize ideas
              clearly, choose vivid English vocabulary, and write an original paragraph about an
              animal you love.
            </p>
            <ArabicNote
              show={arabicSupport}
              text="خطوة بخطوة، ستتعلّم كيف تكتب فقرة وصفية منظمة وجميلة عن حيوانك المفضل باللغة الإنجليزية."
              className="mt-2"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(hasAnyProgress ? nextRecommendedView : 'mission-1')}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-teal-700 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <span>{hasAnyProgress ? 'Continue Learning' : 'Start Learning'}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {hasAnyProgress && (
              <button
                type="button"
                onClick={() => onNavigate('mission-1')}
                className="inline-flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Review from Mission 1
              </button>
            )}

            <button
              type="button"
              onClick={onToggleArabic}
              aria-pressed={arabicSupport}
              className={`inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                arabicSupport
                  ? 'border-teal-600 bg-teal-50 text-teal-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>{arabicSupport ? 'Arabic Support: On' : 'Arabic Support'}</span>
            </button>
          </div>
        </div>

        {/* Hero Artwork */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5">
          <div className="aspect-16/10 h-full w-full lg:aspect-auto">
            <ResilientImage
              src={HERO_IMAGE_PATH}
              alt="Wildlife illustration showing a dolphin leaping from turquoise waves, an Arabian oryx by palm trees, a green sea turtle, and a falcon soaring in sunlight"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Progress Strip (always informative, shows live saved progress) */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Your Learning Progress
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              <span className="font-semibold text-slate-900 tabular-nums">
                {completedCount} of 7
              </span>{' '}
              missions completed
              {activeAnimalName ? (
                <>
                  {' · '}Chosen animal:{' '}
                  <span className="font-semibold text-teal-800">{activeAnimalName}</span>
                </>
              ) : (
                ' · Progress saves automatically in your browser'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 tabular-nums">
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>
                {completedCount} / 7 Stars ({progressPercent}%)
              </span>
            </div>

            {hasAnyProgress && (
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Progress</span>
              </button>
            )}
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall mission completion progress"
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      {/* Student-Friendly Learning Objectives */}
      <section className="mt-10">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            What You Will Learn
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Follow the writing process: Discover → Analyze → Organize → Plan → Draft → Review → Revise
          </p>
          <ArabicNote
            show={arabicSupport}
            text="الأهداف التعليمية: ستتعرف على أجزاء الفقرة، وتنظم الجمل، وتخطط لحيوانك المفضل، ثم تكتب فقرتك وتراجعها."
            className="mt-1"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_OBJECTIVES.map((obj, index) => (
            <div
              key={obj.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-semibold text-teal-700 tabular-nums">
                Goal 0{index + 1}
              </p>
              <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
                {obj.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{obj.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7-Mission Learning Journey Map */}
      <section className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Your 7-Mission Learning Journey
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any mission to start or revisit it at any time. Complete all 7 missions to earn
              your Writing Explorer Certificate.
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اختر أي مهمة للبدء أو المراجعة. أكمل المهام السبع لتحصل على شهادة مستكشف الكتابة."
              className="mt-1"
            />
          </div>

          <button
            type="button"
            onClick={() => onNavigate('celebration')}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>View Certificate</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((mission) => {
            const isDone = Boolean(completedMissions[mission.number]);
            const isNext = nextRecommendedView === mission.view;
            return (
              <button
                key={mission.number}
                type="button"
                onClick={() => onNavigate(mission.view)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  isNext
                    ? 'border-teal-600 bg-teal-50/40 hover:bg-teal-50/70'
                    : isDone
                      ? 'border-emerald-200 bg-white hover:border-emerald-300'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-teal-800 tabular-nums">
                      Mission {mission.number} · {mission.stage} · {mission.estimatedMinutes}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Done
                      </span>
                    ) : isNext ? (
                      <span className="font-semibold text-teal-700">Up next</span>
                    ) : (
                      <Circle className="h-4 w-4 text-slate-300" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-teal-800">
                    {mission.title}
                  </h3>
                  <ArabicNote show={arabicSupport} text={mission.arabicTitle} className="mt-0.5" />

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mission.shortDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-teal-700">
                  <span>{isDone ? `Badge: ${mission.badgeName}` : 'Open Mission'}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
