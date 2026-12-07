import { ArrowRight, BookOpen, CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  ANIMAL_SPECIFIC_VOCAB,
  ANIMALS,
  SENTENCE_STARTERS,
  VOCABULARY_BANK,
} from '../../data/labData';
import { PlanData, SupportMode, VocabItem } from '../../types';
import { AnimalArtwork } from '../AnimalArtwork';
import { ArabicNote } from '../ArabicNote';

interface Mission5PlanProps {
  plan: PlanData;
  selectedAnimalId: string;
  arabicSupport: boolean;
  supportMode: SupportMode;
  onUpdatePlan: (updates: Partial<PlanData>) => void;
  onToggleVocab: (word: string) => void;
  onTransferToWriting: () => void;
}

type PlanFieldKey =
  | 'topicSentence'
  | 'appearance'
  | 'habitat'
  | 'food'
  | 'behaviour'
  | 'specialFact'
  | 'feeling';

const VOCAB_CATEGORIES: Array<{
  id: VocabItem['category'];
  label: string;
  arabic: string;
  targetField: PlanFieldKey;
  targetLabel: string;
}> = [
  {
    id: 'appearance',
    label: 'Appearance',
    arabic: 'الشكل',
    targetField: 'appearance',
    targetLabel: 'Appearance',
  },
  {
    id: 'behaviour',
    label: 'Behaviour',
    arabic: 'السلوك',
    targetField: 'behaviour',
    targetLabel: 'Behaviour',
  },
  {
    id: 'habitat',
    label: 'Habitat',
    arabic: 'الموطن',
    targetField: 'habitat',
    targetLabel: 'Habitat',
  },
  {
    id: 'food',
    label: 'Food',
    arabic: 'الغذاء',
    targetField: 'food',
    targetLabel: 'Food',
  },
  {
    id: 'linking',
    label: 'Linking Words',
    arabic: 'كلمات الربط',
    targetField: 'specialFact',
    targetLabel: 'Special Fact',
  },
];

export function Mission5Plan({
  plan,
  selectedAnimalId,
  arabicSupport,
  supportMode,
  onUpdatePlan,
  onToggleVocab,
  onTransferToWriting,
}: Mission5PlanProps) {
  const [activeVocabTab, setActiveVocabTab] = useState<VocabItem['category']>('appearance');
  const [focusedField, setFocusedField] = useState<PlanFieldKey>('appearance');
  const [showStarters, setShowStarters] = useState(supportMode === 'guided');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  // Resolve current animal ID from plan.animal or selectedAnimalId
  const matchedAnimal =
    ANIMALS.find(
      (a) => a.id !== 'other' && a.name.toLowerCase() === plan.animal.trim().toLowerCase()
    ) ||
    ANIMALS.find((a) => a.id === selectedAnimalId && a.id !== 'other') ||
    null;

  const activeAnimalId = matchedAnimal ? matchedAnimal.id : 'other';
  const displayAnimalName = plan.animal.trim() || matchedAnimal?.name || 'Your Favourite Animal';

  // Combine animal-tailored vocabulary first (for the active tab), then general vocabulary without duplicates
  const animalVocabForTab = (ANIMAL_SPECIFIC_VOCAB[activeAnimalId] || []).filter(
    (v) => v.category === activeVocabTab
  );
  const generalVocabForTab = VOCABULARY_BANK.filter(
    (v) =>
      v.category === activeVocabTab &&
      !animalVocabForTab.some((av) => av.word.toLowerCase() === v.word.toLowerCase())
  );

  const filledCoreCount = [
    plan.animal,
    plan.topicSentence,
    plan.appearance,
    plan.habitat,
    plan.food,
    plan.behaviour,
    plan.feeling,
  ].filter((v) => v.trim().length > 0).length;

  const handleVocabClick = (item: VocabItem) => {
    onToggleVocab(item.word);
    const catMeta = VOCAB_CATEGORIES.find((c) => c.id === item.category);
    const targetField = catMeta ? catMeta.targetField : focusedField;
    const targetLabel = catMeta ? catMeta.targetLabel : 'your plan';
    const currentText = plan[targetField] || '';
    if (!currentText.toLowerCase().includes(item.word.toLowerCase())) {
      const separator = currentText.trim().length === 0 ? '' : ', ';
      onUpdatePlan({ [targetField]: `${currentText.trim()}${separator}${item.word}` });
      setAddedNotice(`Added "${item.word}" to ${targetLabel}!`);
    } else {
      setAddedNotice(`"${item.word}" is already in your ${targetLabel} notes.`);
    }
  };

  const handleInsertStarter = (field: PlanFieldKey, text: string) => {
    const current = plan[field] || '';
    if (!current.trim()) {
      onUpdatePlan({ [field]: text });
    } else if (!current.toLowerCase().startsWith(text.trim().toLowerCase())) {
      onUpdatePlan({ [field]: `${text}${current}` });
    }
    setFocusedField(field);
  };

  return (
    <div className="space-y-6">
      {/* Intro & Plan Readiness */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Plan Before You Write
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Good writers organize their ideas first! Select your animal, fill in your notes below,
              and click vocabulary cards to add strong words into the matching plan box.
            </p>
            <ArabicNote
              show={arabicSupport}
              text="الكاتب الماهر يخطط قبل الكتابة! اختر حيوانك واملأ الجدول بأفكارك واضغط على البطاقات لإضافة كلمات وصفية إلى الخانة المناسبة."
              className="mt-1"
            />
          </div>

          <div className="text-right">
            <p className="font-display text-base font-bold text-teal-800 tabular-nums">
              {filledCoreCount} / 7 Plan Boxes Ready
            </p>
            <p className="text-xs text-slate-500">
              {filledCoreCount >= 5 ? 'Ready to transfer to Mission 6!' : 'Fill at least 5 boxes'}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Planning Organizer */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          {/* MY ANIMAL */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="plan-animal" className="font-display text-sm font-bold text-slate-900">
                My Animal
              </label>
              <ArabicNote show={arabicSupport} text="حيواني المفضل" />
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {ANIMALS.filter((a) => a.id !== 'other').map((a) => {
                const active =
                  plan.animal.trim().toLowerCase() === a.name.toLowerCase() ||
                  (!plan.animal.trim() && selectedAnimalId === a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() =>
                      onUpdatePlan({
                        animal: a.name,
                        topicSentence:
                          !plan.topicSentence.trim() ||
                          plan.topicSentence.startsWith('My favourite animal is')
                            ? `My favourite animal is the ${a.name.toLowerCase()}.`
                            : plan.topicSentence,
                      })
                    }
                    className={`min-h-8 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {a.name}
                  </button>
                );
              })}
            </div>

            <input
              id="plan-animal"
              type="text"
              value={plan.animal}
              onChange={(e) => onUpdatePlan({ animal: e.target.value })}
              placeholder="Or type any animal you choose..."
              className="mt-2.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>

          {/* TOPIC SENTENCE */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label
                htmlFor="plan-topic"
                className="font-display text-sm font-bold text-sky-950"
              >
                Topic Sentence (Blue · Main Idea)
              </label>
              <ArabicNote show={arabicSupport} text="جملة الموضوع" />
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Example pattern: &ldquo;My favourite animal is _______.&rdquo;
            </p>
            <input
              id="plan-topic"
              type="text"
              value={plan.topicSentence}
              onFocus={() => setFocusedField('topicSentence')}
              onChange={(e) => onUpdatePlan({ topicSentence: e.target.value })}
              placeholder={`My favourite animal is the ${(plan.animal || 'dolphin').toLowerCase()}.`}
              className="mt-2 min-h-11 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
          </div>

          {/* SUPPORTING DETAILS GROUP */}
          <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-4">
            <p className="font-display text-sm font-bold text-emerald-950">
              Supporting Details (Green · Describe Your Animal)
            </p>

            {/* Appearance */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="plan-appearance" className="text-sm font-semibold text-slate-900">
                  Appearance
                </label>
                <ArabicNote show={arabicSupport} text="الشكل واللون والحجم" />
              </div>
              <p className="text-xs text-slate-600">
                What colour is it? Big or small? Does it have special body parts?
              </p>
              <textarea
                id="plan-appearance"
                rows={2}
                value={plan.appearance}
                onFocus={() => setFocusedField('appearance')}
                onChange={(e) => onUpdatePlan({ appearance: e.target.value })}
                placeholder="e.g., smooth grey body, bright eyes, long horns..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>

            {/* Habitat & Food */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="plan-habitat" className="text-sm font-semibold text-slate-900">
                    Habitat
                  </label>
                  <ArabicNote show={arabicSupport} text="أين يعيش؟" />
                </div>
                <p className="text-xs text-slate-600">Where does it live?</p>
                <input
                  id="plan-habitat"
                  type="text"
                  value={plan.habitat}
                  onFocus={() => setFocusedField('habitat')}
                  onChange={(e) => onUpdatePlan({ habitat: e.target.value })}
                  placeholder="e.g., warm ocean, desert, homes..."
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="plan-food" className="text-sm font-semibold text-slate-900">
                    Food
                  </label>
                  <ArabicNote show={arabicSupport} text="ماذا يأكل؟" />
                </div>
                <p className="text-xs text-slate-600">What does it eat?</p>
                <input
                  id="plan-food"
                  type="text"
                  value={plan.food}
                  onFocus={() => setFocusedField('food')}
                  onChange={(e) => onUpdatePlan({ food: e.target.value })}
                  placeholder="e.g., fish, grass, fruits, plants..."
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Behaviour */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="plan-behaviour" className="text-sm font-semibold text-slate-900">
                  Behaviour
                </label>
                <ArabicNote show={arabicSupport} text="ماذا يفعل وكيف يتحرك؟" />
              </div>
              <p className="text-xs text-slate-600">What does it do? How does it move?</p>
              <input
                id="plan-behaviour"
                type="text"
                value={plan.behaviour}
                onFocus={() => setFocusedField('behaviour')}
                onChange={(e) => onUpdatePlan({ behaviour: e.target.value })}
                placeholder="e.g., swims fast, jumps playfully, travels in herds..."
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>

            {/* Special Fact */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="plan-fact" className="text-sm font-semibold text-slate-900">
                  Special Fact{' '}
                  {supportMode === 'challenge' && (
                    <span className="text-xs font-medium text-teal-700">· Challenge Goal</span>
                  )}
                </label>
                <ArabicNote show={arabicSupport} text="حقيقة مميزة أو مثيرة" />
              </div>
              <p className="text-xs text-slate-600">What makes it interesting or surprising?</p>
              <input
                id="plan-fact"
                type="text"
                value={plan.specialFact}
                onFocus={() => setFocusedField('specialFact')}
                onChange={(e) => onUpdatePlan({ specialFact: e.target.value })}
                placeholder="e.g., can live for days without water, sleeps with one eye open..."
                className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          {/* MY FEELING / CLOSING */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="plan-feeling" className="font-display text-sm font-bold text-amber-950">
                My Feeling (Orange · Closing Idea)
              </label>
              <ArabicNote show={arabicSupport} text="لماذا أحب هذا الحيوان؟" />
            </div>
            <p className="mt-0.5 text-xs text-slate-600">Why do you like or admire this animal?</p>
            <input
              id="plan-feeling"
              type="text"
              value={plan.feeling}
              onFocus={() => setFocusedField('feeling')}
              onChange={(e) => onUpdatePlan({ feeling: e.target.value })}
              placeholder="e.g., I love it because it is playful, clever, and gentle."
              className="mt-2 min-h-11 w-full rounded-lg border border-amber-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Transfer Plan to Writing Action Bar */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/60 p-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-sm font-bold text-teal-950">
                Ready to write your paragraph?
              </p>
              <p className="mt-0.5 text-xs text-teal-900">
                Transfer your planning notes into Mission 6 (existing writing is never overwritten).
              </p>
            </div>
            <button
              type="button"
              onClick={onTransferToWriting}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              <span>Transfer Plan to Writing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Right: Live Selected Animal Visual, Tailored Vocabulary Bank & Optional Starters */}
        <aside className="space-y-5 lg:col-span-5">
          {/* Dynamic Animal Preview Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="aspect-16/10 bg-slate-100">
              <AnimalArtwork
                key={activeAnimalId}
                animalId={activeAnimalId}
                alt={`${displayAnimalName} illustration`}
              />
            </div>
            <div className="p-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-base font-bold text-slate-900">
                  {displayAnimalName}
                </p>
                {matchedAnimal && (
                  <ArabicNote show={arabicSupport} text={matchedAnimal.arabicName} />
                )}
              </div>
              <p className="mt-1 text-xs text-slate-600">
                {matchedAnimal
                  ? `${matchedAnimal.shortDesc} · ${matchedAnimal.habitatHint}`
                  : 'Use vivid words below to help your reader picture your chosen animal!'}
              </p>
            </div>
          </div>

          {/* Vocabulary Bank (with Animal-Specific Suggestions!) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-slate-900">
                Clickable Vocabulary Bank
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Click any word card to add it directly to the matching planning box.
            </p>

            {/* Category Tabs */}
            <div className="mt-3 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
              {VOCAB_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveVocabTab(cat.id);
                    setAddedNotice(null);
                  }}
                  className={`min-h-8 shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeVocabTab === cat.id
                      ? 'bg-white font-semibold text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {addedNotice && (
              <p
                role="status"
                className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900"
              >
                {addedNotice}
              </p>
            )}

            {/* Tailored Animal-Specific Suggestions */}
            {animalVocabForTab.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-teal-800">
                  Suggested for {displayAnimalName}:
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {animalVocabForTab.map((item) => {
                    const isSelected = plan.selectedVocab.includes(item.word);
                    return (
                      <button
                        key={`animal-${item.word}`}
                        type="button"
                        onClick={() => handleVocabClick(item)}
                        className={`flex min-h-11 items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                          isSelected
                            ? 'border-teal-600 bg-teal-50 text-teal-900'
                            : 'border-teal-200 bg-teal-50/40 text-teal-950 hover:border-teal-500 hover:bg-teal-50'
                        }`}
                      >
                        <div className="pr-1">
                          <span className="block leading-tight">{item.word}</span>
                          {arabicSupport && (
                            <span
                              dir="rtl"
                              lang="ar"
                              className="font-arabic block text-[11px] font-normal text-teal-800"
                            >
                              {item.arabic}
                            </span>
                          )}
                        </div>
                        {isSelected ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* General Grade 6 Vocabulary Words */}
            <div className="mt-4">
              {animalVocabForTab.length > 0 && (
                <p className="mb-2 text-xs font-semibold text-slate-500">More Useful Words:</p>
              )}
              <div className="grid grid-cols-2 gap-2">
                {generalVocabForTab.map((item) => {
                  const isSelected = plan.selectedVocab.includes(item.word);
                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => handleVocabClick(item)}
                      className={`flex min-h-11 items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900'
                          : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-teal-400 hover:bg-white'
                      }`}
                    >
                      <div className="pr-1">
                        <span className="block leading-tight">{item.word}</span>
                        {arabicSupport && (
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic block text-[11px] font-normal text-teal-800"
                          >
                            {item.arabic}
                          </span>
                        )}
                      </div>
                      {isSelected ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {plan.selectedVocab.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-slate-600">
                  Saved Words ({plan.selectedVocab.length}):{' '}
                  <span className="font-normal text-teal-800">
                    {plan.selectedVocab.join(' · ')}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Optional Sentence Starters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Optional Sentence Starters
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowStarters((prev) => !prev)}
                className="text-xs font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
              >
                {showStarters ? 'Hide' : 'Show'}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Use these only if you want help starting an idea—you can also write completely in your
              own words.
            </p>

            {showStarters && (
              <div className="mt-3 space-y-1.5">
                {SENTENCE_STARTERS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleInsertStarter(st.field, st.text)}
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
            )}
          </div>

          {filledCoreCount >= 5 && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
              <p className="font-display font-bold">Mission 5 Complete! Idea Planner Badge Earned</p>
              <p className="mt-1 text-xs leading-relaxed">
                Click &ldquo;Transfer Plan to Writing&rdquo; to bring your ideas straight into
                Mission 6.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
