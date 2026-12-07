import { CheckCircle2, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { ANIMALS, DESCRIPTIVE_INGREDIENTS } from '../../data/labData';
import { SupportMode } from '../../types';
import { AnimalArtwork } from '../AnimalArtwork';
import { ArabicNote } from '../ArabicNote';

interface Mission1MeetProps {
  selectedAnimalId: string;
  customAnimalName: string;
  arabicSupport: boolean;
  supportMode: SupportMode;
  onSelectAnimal: (animalId: string, customName?: string) => void;
}

export function Mission1Meet({
  selectedAnimalId,
  customAnimalName,
  arabicSupport,
  supportMode,
  onSelectAnimal,
}: Mission1MeetProps) {
  const [activeIngredientId, setActiveIngredientId] = useState<string>(
    DESCRIPTIVE_INGREDIENTS[0].id
  );
  const [customDraft, setCustomDraft] = useState(customAnimalName);

  const activeIngredient =
    DESCRIPTIVE_INGREDIENTS.find((i) => i.id === activeIngredientId) ||
    DESCRIPTIVE_INGREDIENTS[0];

  const selectedOption = ANIMALS.find((a) => a.id === selectedAnimalId);
  const chosenLabel =
    selectedAnimalId === 'other' ? customAnimalName.trim() : selectedOption?.name || '';

  return (
    <div className="space-y-8">
      {/* Mission Introduction Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Your mission is to write a descriptive paragraph about your favourite animal.
            </h2>
            <ArabicNote
              show={arabicSupport}
              text="مهمتك هي كتابة فقرة وصفية عن حيوانك المفضل."
              className="mt-1.5"
            />

            <p className="mt-4 text-base leading-relaxed text-slate-700">
              A descriptive paragraph helps readers imagine an animal. We can describe its{' '}
              <strong className="font-semibold text-slate-900">
                appearance, habitat, food, behaviour, and special features
              </strong>
              .
            </p>
            <ArabicNote
              show={arabicSupport}
              text="الفقرة الوصفية تساعد القارئ على تخيّل الحيوان من خلال وصف شكله، وموطنه، وغذائه، وسلوكه، وصفاته المميزة."
              className="mt-2"
            />
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-teal-200 bg-teal-50/60 p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-900">
              <HelpCircle className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Big Guiding Question</span>
            </div>
            <p className="mt-2 font-display text-lg font-semibold text-slate-900">
              &ldquo;What is your favourite animal, and what makes it special?&rdquo;
            </p>
            <ArabicNote
              show={arabicSupport}
              text="ما هو حيوانك المفضل، وما الذي يجعله مميزاً؟"
              className="mt-1.5"
            />
          </div>
        </div>

        {/* Interactive 5 Descriptive Ingredients Explorer */}
        <div className="mt-8 border-t border-slate-200 pt-6">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Tap each ingredient to see what writers describe:
          </h3>
          <ArabicNote
            show={arabicSupport}
            text="اضغط على كل عنصر لترى ماذا نكتب عند وصف الحيوان:"
            className="mt-1"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {DESCRIPTIVE_INGREDIENTS.map((item) => {
              const active = item.id === activeIngredientId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIngredientId(item.id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-base font-bold text-slate-900">
                {activeIngredient.title}
              </p>
              <ArabicNote show={arabicSupport} text={activeIngredient.arabic} />
            </div>
            <p className="mt-1.5 text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Ask yourself:</span>{' '}
              {activeIngredient.question}
            </p>
            <p className="mt-2 text-sm text-teal-900">
              <span className="font-semibold">Example sentence:</span> &ldquo;
              {activeIngredient.example}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Warm-Up: Choose Your Animal */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-teal-700">Warm-Up Activity</p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              What animal would you choose?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pick one animal below. Your choice is saved automatically for your paragraph plan in
              Mission 5 (and you can always change it later).
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اختر حيواناً واحداً من الأسفل. سيتم حفظ اختيارك تلقائياً لمهمة التخطيط لاحقاً."
              className="mt-1"
            />
          </div>

          {chosenLabel && (
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <span>Selected: {chosenLabel}</span>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ANIMALS.map((animal) => {
            const isSelected = selectedAnimalId === animal.id;
            return (
              <button
                key={animal.id}
                type="button"
                onClick={() => {
                  if (animal.id === 'other') {
                    onSelectAnimal('other', customDraft);
                  } else {
                    onSelectAnimal(animal.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`group overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-slate-100">
                  <AnimalArtwork
                    animalId={animal.id}
                    alt={`${animal.name} illustration`}
                    className="transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {animal.name}
                    </h3>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                        <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        Chosen
                      </span>
                    )}
                  </div>
                  <ArabicNote show={arabicSupport} text={animal.arabicName} className="mt-0.5" />
                  <p className="mt-1 text-xs text-slate-500">{animal.habitatHint}</p>
                  <p className="mt-1.5 text-sm text-slate-700">{animal.shortDesc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedAnimalId === 'other' && (
          <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/50 p-5">
            <label
              htmlFor="custom-animal-input"
              className="block text-sm font-semibold text-slate-900"
            >
              Type the name of your favourite animal in English:
            </label>
            <ArabicNote
              show={arabicSupport}
              text="اكتب اسم حيوانك المفضل باللغة الإنجليزية (مثال: Camel, Panda, Falcon):"
              className="mt-1"
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                id="custom-animal-input"
                type="text"
                value={customDraft}
                onChange={(e) => {
                  setCustomDraft(e.target.value);
                  onSelectAnimal('other', e.target.value);
                }}
                placeholder="For example: Camel, Falcon, Rabbit, Panda..."
                className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>
        )}

        {chosenLabel && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm font-semibold text-emerald-900">
              Awesome choice! You chose the {chosenLabel}.
            </p>
            <p className="mt-1 text-sm text-emerald-800">
              {supportMode === 'challenge'
                ? `Challenge thought: As you go through the next missions, think about one surprising fact about the ${chosenLabel} that most readers might not know!`
                : `We saved "${chosenLabel}" for your planning sheet in Mission 5. Next, let's discover how a strong descriptive paragraph is built!`}
            </p>
            <ArabicNote
              show={arabicSupport}
              text="اختيار رائع! تم حفظ اختيارك، والآن أنت جاهز للانتقال إلى المهمة الثانية."
              className="mt-1.5"
            />
          </div>
        )}
      </section>
    </div>
  );
}
