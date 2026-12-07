import { useCallback, useEffect, useState } from 'react';
import { ANIMALS, CHECKLIST_ITEMS, ORDER_CHALLENGES } from '../data/labData';
import { AppView, LabState, PlanData, SentenceRole, SupportMode } from '../types';
import { countWords, splitSentences } from '../utils/rubricEvaluator';

const STORAGE_KEY = 'my_favourite_animal_lab_g6_v1';

function buildInitialOrders(): Record<string, string[]> {
  const orders: Record<string, string[]> = {};
  for (const ch of ORDER_CHALLENGES) {
    orders[ch.id] = [...ch.initialShuffleIds];
  }
  return orders;
}

export function createInitialState(): LabState {
  return {
    currentView: 'home',
    arabicSupport: false,
    supportMode: 'standard',
    soundMuted: false,
    completedMissions: {},
    selectedAnimalId: '',
    customAnimalName: '',
    mission2: {
      tagged: {},
      discoveredQualities: [],
      comparisonChoice: null,
      exploredHotspots: [],
      exploredOceanItems: [],
      oceanQuizSolved: {},
      mysteryUnlocked: [],
    },
    mission3: {},
    mission4: {
      orders: buildInitialOrders(),
      solved: {},
    },
    plan: {
      animal: '',
      topicSentence: '',
      appearance: '',
      habitat: '',
      food: '',
      behaviour: '',
      specialFact: '',
      feeling: '',
      selectedVocab: [],
    },
    draft: '',
    firstDraftSnapshot: '',
    revisionCount: 0,
    checklist: {},
    studentName: '',
    completedAt: null,
    lastSavedAt: null,
  };
}

function loadSavedState(): LabState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<LabState>;
    const initial = createInitialState();
    return {
      ...initial,
      ...parsed,
      mission2: {
        ...initial.mission2,
        ...(parsed.mission2 || {}),
        exploredHotspots: Array.isArray(parsed.mission2?.exploredHotspots)
          ? parsed.mission2.exploredHotspots
          : [],
        exploredOceanItems: Array.isArray(parsed.mission2?.exploredOceanItems)
          ? parsed.mission2.exploredOceanItems
          : [],
        oceanQuizSolved: { ...(parsed.mission2?.oceanQuizSolved || {}) },
        mysteryUnlocked: Array.isArray(parsed.mission2?.mysteryUnlocked)
          ? parsed.mission2.mysteryUnlocked
          : [],
      },
      mission3: { ...initial.mission3, ...(parsed.mission3 || {}) },
      mission4: {
        orders: { ...initial.mission4.orders, ...(parsed.mission4?.orders || {}) },
        solved: { ...(parsed.mission4?.solved || {}) },
      },
      plan: { ...initial.plan, ...(parsed.plan || {}) },
      completedMissions: { ...(parsed.completedMissions || {}) },
      checklist: { ...(parsed.checklist || {}) },
      soundMuted: Boolean(parsed.soundMuted),
      completedAt: parsed.completedAt || null,
    };
  } catch {
    return createInitialState();
  }
}

function computeDraftComplete(draft: string): boolean {
  const sentences = splitSentences(draft);
  const words = countWords(draft);
  return sentences.length >= 4 && words >= 25;
}

function computeReviewComplete(checklist: Record<string, boolean>, draft: string): boolean {
  const checkedCount = CHECKLIST_ITEMS.filter((item) => Boolean(checklist[item.id])).length;
  return checkedCount >= 8 && computeDraftComplete(draft);
}

function computePlanComplete(plan: PlanData): boolean {
  const filledFields = [
    plan.animal,
    plan.topicSentence,
    plan.appearance,
    plan.habitat,
    plan.food,
    plan.behaviour,
    plan.feeling,
  ].filter((v) => v.trim().length > 0).length;
  return filledFields >= 5;
}

function maybeStampCompletedAt(nextState: LabState): LabState {
  const allSeven = [1, 2, 3, 4, 5, 6, 7].every((n) => Boolean(nextState.completedMissions[n]));
  const eligible =
    allSeven &&
    computeDraftComplete(nextState.draft) &&
    computeReviewComplete(nextState.checklist, nextState.draft);

  if (eligible && !nextState.completedAt) {
    return { ...nextState, completedAt: new Date().toISOString() };
  }
  return nextState;
}

export function useLabState() {
  const [state, setState] = useState<LabState>(() => loadSavedState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const setView = useCallback((view: AppView) => {
    setState((prev) => ({ ...prev, currentView: view }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleArabicSupport = useCallback(() => {
    setState((prev) => ({ ...prev, arabicSupport: !prev.arabicSupport }));
  }, []);

  const toggleSoundMuted = useCallback(() => {
    setState((prev) => ({ ...prev, soundMuted: !prev.soundMuted }));
  }, []);

  const setSupportMode = useCallback((mode: SupportMode) => {
    setState((prev) => ({ ...prev, supportMode: mode }));
  }, []);

  const markMissionComplete = useCallback((missionNumber: number) => {
    setState((prev) => {
      if (prev.completedMissions[missionNumber]) return prev;
      return maybeStampCompletedAt({
        ...prev,
        completedMissions: { ...prev.completedMissions, [missionNumber]: true },
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const selectAnimal = useCallback((animalId: string, customName?: string) => {
    setState((prev) => {
      const option = ANIMALS.find((a) => a.id === animalId);
      const resolvedName =
        animalId === 'other'
          ? (customName ?? prev.customAnimalName).trim()
          : option?.name || '';

      const shouldSyncPlanAnimal =
        !prev.plan.animal ||
        prev.plan.animal === prev.customAnimalName ||
        ANIMALS.some((a) => a.name.toLowerCase() === prev.plan.animal.trim().toLowerCase());

      const nextPlan: PlanData = shouldSyncPlanAnimal
        ? {
            ...prev.plan,
            animal: resolvedName,
            topicSentence:
              prev.plan.topicSentence === '' ||
              prev.plan.topicSentence.startsWith('My favourite animal is')
                ? resolvedName
                  ? `My favourite animal is the ${resolvedName.toLowerCase()}.`
                  : ''
                : prev.plan.topicSentence,
          }
        : prev.plan;

      return maybeStampCompletedAt({
        ...prev,
        selectedAnimalId: animalId,
        customAnimalName:
          animalId === 'other' ? (customName ?? prev.customAnimalName) : prev.customAnimalName,
        plan: nextPlan,
        completedMissions: {
          ...prev.completedMissions,
          1: Boolean(resolvedName),
        },
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const tagModelSentence = useCallback((sentenceId: number, role: SentenceRole) => {
    setState((prev) => ({
      ...prev,
      mission2: {
        ...prev.mission2,
        tagged: { ...prev.mission2.tagged, [sentenceId]: role },
      },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const toggleGoodQuality = useCallback((qualityId: string) => {
    setState((prev) => {
      const exists = prev.mission2.discoveredQualities.includes(qualityId);
      const next = exists
        ? prev.mission2.discoveredQualities
        : [...prev.mission2.discoveredQualities, qualityId];
      return {
        ...prev,
        mission2: { ...prev.mission2, discoveredQualities: next },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setComparisonChoice = useCallback((choice: 'a' | 'b') => {
    setState((prev) => ({
      ...prev,
      mission2: { ...prev.mission2, comparisonChoice: choice },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const exploreDolphinHotspot = useCallback((hotspotId: string) => {
    setState((prev) => {
      if (prev.mission2.exploredHotspots.includes(hotspotId)) return prev;
      return {
        ...prev,
        mission2: {
          ...prev.mission2,
          exploredHotspots: [...prev.mission2.exploredHotspots, hotspotId],
        },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const exploreOceanItem = useCallback((itemId: string) => {
    setState((prev) => {
      if (prev.mission2.exploredOceanItems.includes(itemId)) return prev;
      return {
        ...prev,
        mission2: {
          ...prev.mission2,
          exploredOceanItems: [...prev.mission2.exploredOceanItems, itemId],
        },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const solveOceanQuiz = useCallback((questionId: string) => {
    setState((prev) => {
      if (prev.mission2.oceanQuizSolved[questionId]) return prev;
      return {
        ...prev,
        mission2: {
          ...prev.mission2,
          oceanQuizSolved: { ...prev.mission2.oceanQuizSolved, [questionId]: true },
        },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const unlockMysteryChallenge = useCallback((challengeId: string) => {
    setState((prev) => {
      if (prev.mission2.mysteryUnlocked.includes(challengeId)) return prev;
      return {
        ...prev,
        mission2: {
          ...prev.mission2,
          mysteryUnlocked: [...prev.mission2.mysteryUnlocked, challengeId],
        },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const recordDetectiveAnswer = useCallback(
    (questionId: string, selected: SentenceRole, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.mission3[questionId] || { attempts: 0, solved: false };
        const nextAnswer = {
          selected,
          attempts: existing.attempts + 1,
          solved: existing.solved || isCorrect,
        };
        const updatedMission3 = { ...prev.mission3, [questionId]: nextAnswer };
        const solvedCount = Object.values(updatedMission3).filter((a) => a.solved).length;
        return maybeStampCompletedAt({
          ...prev,
          mission3: updatedMission3,
          completedMissions:
            solvedCount >= 8 ? { ...prev.completedMissions, 3: true } : prev.completedMissions,
          lastSavedAt: new Date().toISOString(),
        });
      });
    },
    []
  );

  const updateChallengeOrder = useCallback((challengeId: string, newOrder: string[]) => {
    setState((prev) => ({
      ...prev,
      mission4: {
        ...prev.mission4,
        orders: { ...prev.mission4.orders, [challengeId]: newOrder },
      },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const markChallengeSolved = useCallback((challengeId: string) => {
    setState((prev) => {
      const nextSolved = { ...prev.mission4.solved, [challengeId]: true };
      const coreSolved = Boolean(nextSolved['turtle-order'] && nextSolved['oryx-order']);
      return maybeStampCompletedAt({
        ...prev,
        mission4: { ...prev.mission4, solved: nextSolved },
        completedMissions: coreSolved
          ? { ...prev.completedMissions, 4: true }
          : prev.completedMissions,
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const updatePlan = useCallback((updates: Partial<PlanData>) => {
    setState((prev) => {
      const nextPlan = { ...prev.plan, ...updates };
      // Keep selectedAnimalId synced if animal name matches a known animal
      let nextSelectedAnimalId = prev.selectedAnimalId;
      let nextCustomAnimalName = prev.customAnimalName;
      if (typeof updates.animal === 'string') {
        const matched = ANIMALS.find(
          (a) => a.id !== 'other' && a.name.toLowerCase() === updates.animal!.trim().toLowerCase()
        );
        if (matched) {
          nextSelectedAnimalId = matched.id;
        } else if (updates.animal.trim().length > 0) {
          nextSelectedAnimalId = 'other';
          nextCustomAnimalName = updates.animal.trim();
        }
      }

      const planDone = computePlanComplete(nextPlan);

      return maybeStampCompletedAt({
        ...prev,
        selectedAnimalId: nextSelectedAnimalId,
        customAnimalName: nextCustomAnimalName,
        plan: nextPlan,
        completedMissions: {
          ...prev.completedMissions,
          5: planDone,
        },
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const toggleVocabWord = useCallback((word: string) => {
    setState((prev) => {
      const exists = prev.plan.selectedVocab.includes(word);
      const nextVocab = exists
        ? prev.plan.selectedVocab.filter((w) => w !== word)
        : [...prev.plan.selectedVocab, word];
      return {
        ...prev,
        plan: { ...prev.plan, selectedVocab: nextVocab },
        lastSavedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateDraft = useCallback((nextDraft: string, isRevisionStage = false) => {
    setState((prev) => {
      const wordCount = countWords(nextDraft);
      const shouldSnapshot = !prev.firstDraftSnapshot && wordCount >= 20;
      const didRevise =
        isRevisionStage && prev.draft.trim() !== nextDraft.trim() && prev.draft.trim().length > 0;

      const draftDone = computeDraftComplete(nextDraft);
      const reviewDone = computeReviewComplete(prev.checklist, nextDraft);

      return maybeStampCompletedAt({
        ...prev,
        draft: nextDraft,
        firstDraftSnapshot: shouldSnapshot ? nextDraft : prev.firstDraftSnapshot,
        revisionCount: didRevise ? prev.revisionCount + 1 : prev.revisionCount,
        completedMissions: {
          ...prev.completedMissions,
          6: draftDone,
          7: reviewDone,
        },
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const transferPlanToWriting = useCallback((): 'inserted' | 'preserved' => {
    let outcome: 'inserted' | 'preserved' = 'preserved';
    setState((prev) => {
      const hasExistingDraft = prev.draft.trim().length > 0;
      if (hasExistingDraft) {
        outcome = 'preserved';
        return {
          ...prev,
          currentView: 'mission-6',
          lastSavedAt: new Date().toISOString(),
        };
      }

      // Safely assemble the student's own planned notes as editable starter lines
      const lines: string[] = [];
      const animalLower = prev.plan.animal.trim().toLowerCase() || 'animal';

      const ensurePeriod = (txt: string) => {
        const clean = txt.trim();
        if (!clean) return '';
        return /[.!?]$/.test(clean) ? clean : `${clean}.`;
      };

      if (prev.plan.topicSentence.trim()) {
        lines.push(ensurePeriod(prev.plan.topicSentence));
      } else if (prev.plan.animal.trim()) {
        lines.push(`My favourite animal is the ${animalLower}.`);
      }

      if (prev.plan.appearance.trim()) {
        const raw = prev.plan.appearance.trim();
        lines.push(
          /^it\s|^they\s|^the\s/i.test(raw) ? ensurePeriod(raw) : ensurePeriod(`It has ${raw}`)
        );
      }

      if (prev.plan.habitat.trim()) {
        const raw = prev.plan.habitat.trim();
        lines.push(
          /^it\s|^they\s|^the\s/i.test(raw) ? ensurePeriod(raw) : ensurePeriod(`It lives in ${raw}`)
        );
      }

      if (prev.plan.food.trim()) {
        const raw = prev.plan.food.trim();
        lines.push(
          /^it\s|^they\s|^the\s/i.test(raw) ? ensurePeriod(raw) : ensurePeriod(`It eats ${raw}`)
        );
      }

      if (prev.plan.behaviour.trim()) {
        const raw = prev.plan.behaviour.trim();
        lines.push(
          /^it\s|^they\s|^the\s/i.test(raw) ? ensurePeriod(raw) : ensurePeriod(`It ${raw}`)
        );
      }

      if (prev.plan.specialFact.trim()) {
        lines.push(ensurePeriod(prev.plan.specialFact));
      }

      if (prev.plan.feeling.trim()) {
        const raw = prev.plan.feeling.trim();
        lines.push(
          /^i\s|^that\s/i.test(raw)
            ? ensurePeriod(raw)
            : ensurePeriod(`I love the ${animalLower} because ${raw}`)
        );
      }

      const assembled = lines.join(' ');
      if (!assembled) {
        outcome = 'preserved';
        return { ...prev, currentView: 'mission-6' };
      }

      outcome = 'inserted';
      const draftDone = computeDraftComplete(assembled);
      const reviewDone = computeReviewComplete(prev.checklist, assembled);

      return maybeStampCompletedAt({
        ...prev,
        currentView: 'mission-6',
        draft: assembled,
        completedMissions: {
          ...prev.completedMissions,
          6: draftDone,
          7: reviewDone,
        },
        lastSavedAt: new Date().toISOString(),
      });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    return outcome;
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setState((prev) => {
      const nextChecklist = { ...prev.checklist, [itemId]: !prev.checklist[itemId] };
      const reviewDone = computeReviewComplete(nextChecklist, prev.draft);
      return maybeStampCompletedAt({
        ...prev,
        checklist: nextChecklist,
        completedMissions: {
          ...prev.completedMissions,
          7: reviewDone,
        },
        lastSavedAt: new Date().toISOString(),
      });
    });
  }, []);

  const setStudentName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, studentName: name }));
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const completedCount = [1, 2, 3, 4, 5, 6, 7].filter((n) => Boolean(state.completedMissions[n])).length;
  const progressPercent = Math.round((completedCount / 7) * 100);

  const isParagraphComplete = computeDraftComplete(state.draft);
  const isFinalReviewComplete = computeReviewComplete(state.checklist, state.draft);
  const isCertificateUnlocked =
    completedCount === 7 && isParagraphComplete && isFinalReviewComplete;

  const hasAnyProgress =
    completedCount > 0 ||
    state.selectedAnimalId !== '' ||
    Object.keys(state.mission2.tagged).length > 0 ||
    state.mission2.exploredHotspots.length > 0 ||
    state.mission2.exploredOceanItems.length > 0 ||
    Object.keys(state.mission3).length > 0 ||
    state.draft.trim().length > 0;

  const nextRecommendedView: AppView = (() => {
    for (let i = 1; i <= 7; i++) {
      if (!state.completedMissions[i]) {
        return `mission-${i}` as AppView;
      }
    }
    return isCertificateUnlocked ? 'celebration' : 'mission-7';
  })();

  const activeAnimalName =
    state.plan.animal.trim() ||
    (state.selectedAnimalId === 'other'
      ? state.customAnimalName.trim()
      : ANIMALS.find((a) => a.id === state.selectedAnimalId)?.name || '');

  return {
    state,
    completedCount,
    progressPercent,
    isParagraphComplete,
    isFinalReviewComplete,
    isCertificateUnlocked,
    hasAnyProgress,
    nextRecommendedView,
    activeAnimalName,
    setView,
    toggleArabicSupport,
    toggleSoundMuted,
    setSupportMode,
    markMissionComplete,
    selectAnimal,
    tagModelSentence,
    toggleGoodQuality,
    setComparisonChoice,
    exploreDolphinHotspot,
    exploreOceanItem,
    solveOceanQuiz,
    unlockMysteryChallenge,
    recordDetectiveAnswer,
    updateChallengeOrder,
    markChallengeSolved,
    updatePlan,
    toggleVocabWord,
    updateDraft,
    transferPlanToWriting,
    toggleChecklistItem,
    setStudentName,
    resetProgress,
  };
}
