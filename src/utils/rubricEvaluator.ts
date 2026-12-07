import { CoachSuggestion, RubricCriterionResult, RubricEvaluation } from '../types';

const DESCRIPTIVE_ADJECTIVES = [
  'beautiful',
  'small',
  'large',
  'big',
  'tiny',
  'tall',
  'strong',
  'colourful',
  'colorful',
  'soft',
  'smooth',
  'fluffy',
  'grey',
  'gray',
  'brown',
  'white',
  'black',
  'golden',
  'green',
  'blue',
  'orange',
  'yellow',
  'spotted',
  'striped',
  'long',
  'short',
  'bright',
  'shiny',
  'hard',
  'sharp',
  'playful',
  'friendly',
  'fast',
  'quick',
  'quickly',
  'slow',
  'slowly',
  'clever',
  'smart',
  'intelligent',
  'quiet',
  'active',
  'gentle',
  'peaceful',
  'brave',
  'graceful',
  'loyal',
  'amazing',
  'wonderful',
  'special',
  'cute',
  'interesting',
  'rare',
  'wild',
  'calm',
  'happy',
  'kind',
  'powerful',
  'heavy',
  'light',
];

const LINKING_WORDS = [
  'also',
  'in addition',
  'for example',
  'amazingly',
  'however',
  'because',
  'finally',
  'that is why',
  'moreover',
  'surprisingly',
  'another',
];

const HABITAT_TERMS = [
  'live',
  'lives',
  'ocean',
  'sea',
  'forest',
  'desert',
  'farm',
  'jungle',
  'river',
  'mountain',
  'mountains',
  'beach',
  'beaches',
  'home',
  'homes',
  'house',
  'water',
  'oman',
  'trees',
  'grassland',
  'savannah',
  'wild',
];

const FOOD_TERMS = [
  'eat',
  'eats',
  'food',
  'fish',
  'plant',
  'plants',
  'grass',
  'insect',
  'insects',
  'fruit',
  'fruits',
  'leaf',
  'leaves',
  'meat',
  'seed',
  'seeds',
  'milk',
  'carrot',
  'carrots',
  'apple',
  'apples',
  'hay',
  'shrubs',
];

const APPEARANCE_TERMS = [
  'has',
  'have',
  'body',
  'bodies',
  'fur',
  'coat',
  'shell',
  'tail',
  'ears',
  'eyes',
  'legs',
  'wings',
  'horns',
  'nose',
  'flippers',
  'feathers',
  'mane',
  'paws',
  'colour',
  'color',
  'looks',
  'look',
  'neck',
  'trunk',
  'skin',
];

const BEHAVIOUR_TERMS = [
  'swim',
  'swims',
  'run',
  'runs',
  'jump',
  'jumps',
  'fly',
  'flies',
  'climb',
  'climbs',
  'play',
  'plays',
  'sleep',
  'sleeps',
  'walk',
  'walks',
  'hunt',
  'hunts',
  'move',
  'moves',
  'can',
  'often',
  'sing',
  'sings',
  'protect',
  'protects',
];

const COMMON_SPELLING_WATCH: Record<string, string> = {
  becuase: 'because',
  becouse: 'because',
  favorit: 'favourite',
  favrite: 'favourite',
  animel: 'animal',
  anmial: 'animal',
  freindly: 'friendly',
  beutiful: 'beautiful',
  beatiful: 'beautiful',
  oceon: 'ocean',
  desrt: 'desert',
  colurful: 'colourful',
  diferent: 'different',
  intresting: 'interesting',
  playfull: 'playful',
  dolfin: 'dolphin',
  turtel: 'turtle',
  elefant: 'elephant',
};

function levelLabelFromScore(score: 1 | 2 | 3 | 4): RubricCriterionResult['levelLabel'] {
  if (score === 4) return 'Excellent';
  if (score === 3) return 'Good';
  if (score === 2) return 'Developing';
  return 'Needs Support';
}

export function splitSentences(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  return cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function evaluateParagraph(text: string, animalName: string): RubricEvaluation {
  const trimmed = text.trim();
  const sentences = splitSentences(trimmed);
  const words = trimmed
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;
  const sentenceCount = sentences.length;
  const lowerText = trimmed.toLowerCase();
  const normalizedAnimal = animalName.trim().toLowerCase();

  const mentionsAnimal =
    normalizedAnimal.length > 0 &&
    (lowerText.includes(normalizedAnimal) ||
      normalizedAnimal.split(/\s+/).some((part) => part.length > 2 && lowerText.includes(part)));

  const hasAppearance = APPEARANCE_TERMS.some((t) => words.includes(t));
  const hasHabitat = HABITAT_TERMS.some((t) => words.includes(t));
  const hasFood = FOOD_TERMS.some((t) => words.includes(t));
  const hasBehaviour = BEHAVIOUR_TERMS.some((t) => words.includes(t));
  const detailCategoriesCount = [hasAppearance, hasHabitat, hasFood, hasBehaviour].filter(Boolean).length;

  const descriptiveWordsFound = Array.from(
    new Set(words.filter((w) => DESCRIPTIVE_ADJECTIVES.includes(w)))
  );

  const linkingWordsFound = LINKING_WORDS.filter((lw) => {
    const regex = new RegExp(`\\b${lw.replace(/\s+/g, '\\s+')}\\b`, 'i');
    return regex.test(lowerText);
  });

  // 1. CONTENT (1–4)
  let contentScore: 1 | 2 | 3 | 4 = 1;
  let contentObs = '';
  let contentSug: string | undefined;

  if (wordCount < 15 || sentenceCount < 2) {
    contentScore = 1;
    contentObs = 'You have made a start! Let us add more ideas about your animal.';
    contentSug = 'Add details about what your animal looks like, where it lives, and what it eats.';
  } else if (detailCategoriesCount >= 3 && sentenceCount >= 5 && (mentionsAnimal || !normalizedAnimal)) {
    contentScore = 4;
    contentObs = `Rich, clear details! You shared great facts about ${animalName || 'your animal'}, including appearance, living habits, and behaviour.`;
  } else if (detailCategoriesCount >= 2 && sentenceCount >= 4) {
    contentScore = 3;
    contentObs = 'Good information! Your reader can clearly imagine your animal.';
    const missingBits: string[] = [];
    if (!hasAppearance) missingBits.push('appearance');
    if (!hasHabitat) missingBits.push('where it lives');
    if (!hasFood) missingBits.push('what it eats');
    if (!hasBehaviour) missingBits.push('what it does');
    if (missingBits.length > 0) {
      contentSug = `Try adding one sentence about ${missingBits[0]} to make your paragraph even stronger.`;
    }
  } else {
    contentScore = 2;
    contentObs = 'You included some good ideas, and you can build on them.';
    contentSug = 'Add 1–2 more supporting details (for example: its colour, habitat, or favourite food).';
  }

  // 2. ORGANIZATION (1–4)
  const firstSentence = (sentences[0] || '').toLowerCase();
  const lastSentence = (sentences[sentences.length - 1] || '').toLowerCase();

  const looksLikeTopic =
    sentenceCount >= 1 &&
    (firstSentence.includes('favourite') ||
      firstSentence.includes('favorite') ||
      firstSentence.includes('animal') ||
      (normalizedAnimal.length > 0 &&
        normalizedAnimal.split(/\s+/).some((p) => p.length > 2 && firstSentence.includes(p))));

  const looksLikeClosing =
    sentenceCount >= 3 &&
    (/\b(love|like|think|admire|proud|wonderful|amazing|best|favourite|favorite|that is why|because|special)\b/i.test(
      lastSentence
    ) ||
      lastSentence.startsWith('i '));

  let orgScore: 1 | 2 | 3 | 4 = 1;
  let orgObs = '';
  let orgSug: string | undefined;

  if (sentenceCount < 2) {
    orgScore = 1;
    orgObs = 'A descriptive paragraph needs a beginning, middle details, and an ending.';
    orgSug = 'Write a topic sentence first, then 3+ detail sentences, and finish with a closing sentence.';
  } else if (looksLikeTopic && looksLikeClosing && sentenceCount >= 5) {
    orgScore = 4;
    orgObs = 'Well-organized structure! You started with a clear topic sentence, gave supporting details, and ended with a closing thought.';
  } else if (looksLikeTopic && sentenceCount >= 4) {
    orgScore = 3;
    orgObs = 'Your paragraph starts clearly and flows well through your ideas.';
    if (!looksLikeClosing) {
      orgSug = 'Add a clear closing sentence at the end (e.g., "I love ___ because...").';
    }
  } else {
    orgScore = 2;
    orgObs = 'Your ideas are coming together, and clear paragraph parts will help them shine.';
    if (!looksLikeTopic) {
      orgSug = 'Begin with a clear topic sentence that introduces your animal (e.g., "My favourite animal is...").';
    } else {
      orgSug = 'Add one more detail sentence in the middle and a closing sentence at the end.';
    }
  }

  // 3. VOCABULARY (1–4)
  let vocabScore: 1 | 2 | 3 | 4 = 1;
  let vocabObs = '';
  let vocabSug: string | undefined;

  if (descriptiveWordsFound.length >= 4) {
    vocabScore = 4;
    vocabObs = `Great descriptive vocabulary! You used vivid words like ${descriptiveWordsFound
      .slice(0, 4)
      .map((w) => `"${w}"`)
      .join(', ')}.`;
  } else if (descriptiveWordsFound.length >= 2) {
    vocabScore = 3;
    vocabObs = `Nice word choices! You used descriptive words such as ${descriptiveWordsFound
      .map((w) => `"${w}"`)
      .join(' and ')}.`;
    vocabSug = 'Try adding 1–2 more describing words (like "smooth", "gentle", "strong", or "playful") from the Word Bank.';
  } else if (descriptiveWordsFound.length === 1) {
    vocabScore = 2;
    vocabObs = `You used "${descriptiveWordsFound[0]}", which helps your reader imagine your animal.`;
    vocabSug = 'Use the Word Bank to add 2 more adjectives about colour, size, or personality.';
  } else {
    vocabScore = 1;
    vocabObs = 'Descriptive words help your reader see your animal clearly.';
    vocabSug = 'Add adjectives such as "soft", "large", "friendly", "fast", or "colourful".';
  }

  // 4. LANGUAGE ACCURACY (1–4)
  let capitalizedStarts = 0;
  let endsWithPunctuation = 0;
  for (const s of sentences) {
    if (/^[A-Z]/.test(s)) capitalizedStarts++;
    if (/[.!?]$/.test(s)) endsWithPunctuation++;
  }

  const spellingMatches: Array<{ found: string; suggestion: string }> = [];
  for (const w of words) {
    if (COMMON_SPELLING_WATCH[w] && !spellingMatches.some((m) => m.found === w)) {
      spellingMatches.push({ found: w, suggestion: COMMON_SPELLING_WATCH[w] });
    }
  }

  const capRatio = sentenceCount > 0 ? capitalizedStarts / sentenceCount : 0;
  const punctRatio = sentenceCount > 0 ? endsWithPunctuation / sentenceCount : 0;
  const hasLowercaseI = /\bi\b/.test(trimmed);

  let accScore: 1 | 2 | 3 | 4 = 1;
  let accObs = '';
  let accSug: string | undefined;

  if (sentenceCount === 0 || wordCount < 10) {
    accScore = 1;
    accObs = 'Write a few full sentences so we can check capitals and punctuation together.';
    accSug = 'Remember: every sentence begins with a capital letter and ends with a full stop (.).';
  } else if (capRatio >= 0.9 && punctRatio >= 0.9 && spellingMatches.length === 0 && !hasLowercaseI) {
    accScore = 4;
    accObs = 'Clean, accurate writing! Your sentences start with capital letters and end with proper punctuation.';
  } else if (capRatio >= 0.7 && punctRatio >= 0.7 && spellingMatches.length <= 1) {
    accScore = 3;
    accObs = 'Your sentences are easy to understand with mostly accurate capitals and punctuation.';
    if (spellingMatches.length > 0) {
      accSug = `Check the spelling of "${spellingMatches[0].found}" (did you mean "${spellingMatches[0].suggestion}"?).`;
    } else if (hasLowercaseI) {
      accSug = 'Remember to write the word "I" with a capital letter.';
    } else if (capRatio < 1) {
      accSug = 'Check that every new sentence begins with a capital letter.';
    } else if (punctRatio < 1) {
      accSug = 'Make sure every sentence ends with a full stop (.) or exclamation mark (!).';
    }
  } else {
    accScore = 2;
    accObs = 'Your ideas are understandable! A quick check of capitals and full stops will polish your paragraph.';
    if (punctRatio < 0.7) {
      accSug = 'Put a full stop (.) at the end of each complete thought.';
    } else if (capRatio < 0.7) {
      accSug = 'Start each sentence with a capital letter (A, B, C...).';
    } else if (spellingMatches.length > 0) {
      accSug = `Check spelling on "${spellingMatches[0].found}" → "${spellingMatches[0].suggestion}".`;
    }
  }

  const criteria: RubricCriterionResult[] = [
    {
      key: 'content',
      title: 'Content',
      arabicTitle: 'المحتوى والأفكار',
      score: contentScore,
      levelLabel: levelLabelFromScore(contentScore),
      observation: contentObs,
      suggestion: contentSug,
    },
    {
      key: 'organization',
      title: 'Organization',
      arabicTitle: 'تنظيم الفقرة',
      score: orgScore,
      levelLabel: levelLabelFromScore(orgScore),
      observation: orgObs,
      suggestion: orgSug,
    },
    {
      key: 'vocabulary',
      title: 'Vocabulary',
      arabicTitle: 'المفردات الوصفية',
      score: vocabScore,
      levelLabel: levelLabelFromScore(vocabScore),
      observation: vocabObs,
      suggestion: vocabSug,
    },
    {
      key: 'accuracy',
      title: 'Language Accuracy',
      arabicTitle: 'دقة اللغة والترقيم',
      score: accScore,
      levelLabel: levelLabelFromScore(accScore),
      observation: accObs,
      suggestion: accSug,
    },
  ];

  // Prioritize Content & Organization first, then Vocabulary & Accuracy (max 2 improvements)
  const prioritizedImprovements: string[] = [];
  for (const c of criteria) {
    if (c.suggestion && prioritizedImprovements.length < 2) {
      prioritizedImprovements.push(c.suggestion);
    }
  }

  const strongest = [...criteria].sort((a, b) => b.score - a.score)[0];
  const strengthSummary =
    wordCount < 10
      ? 'You have started your writing lab journey—keep going one sentence at a time!'
      : strongest.observation;

  const actionableTip =
    prioritizedImprovements[0] ||
    'Your paragraph is already strong! For an extra challenge, try adding a linking word like "Also," or "For example," to connect two ideas smoothly.';

  const overallScore = Number(
    ((contentScore + orgScore + vocabScore + accScore) / 4).toFixed(1)
  );

  const challengeAchieved =
    sentenceCount >= 6 &&
    descriptiveWordsFound.length >= 4 &&
    linkingWordsFound.length >= 1 &&
    contentScore >= 3 &&
    orgScore >= 3;

  return {
    criteria,
    overallScore,
    strengthSummary,
    improvements: prioritizedImprovements,
    actionableTip,
    wordCount,
    sentenceCount,
    descriptiveWordsFound,
    linkingWordsFound,
    challengeAchieved,
  };
}

const SYNONYM_SUGGESTIONS: Record<string, string[]> = {
  nice: ['friendly', 'gentle', 'wonderful', 'graceful'],
  good: ['amazing', 'clever', 'helpful', 'special'],
  big: ['large', 'strong', 'powerful', 'tall'],
  small: ['tiny', 'light', 'delicate', 'short'],
  fast: ['quick', 'swift', 'graceful', 'active'],
  cute: ['adorable', 'soft', 'playful', 'friendly'],
  beautiful: ['colourful', 'bright', 'graceful', 'shiny'],
  pretty: ['beautiful', 'bright', 'colourful', 'lovely'],
  smart: ['clever', 'intelligent', 'curious', 'quick'],
  cool: ['amazing', 'interesting', 'special', 'rare'],
  great: ['wonderful', 'amazing', 'impressive', 'strong'],
  happy: ['playful', 'lively', 'friendly', 'cheerful'],
};

const OFF_TOPIC_SIGNALS = [
  'bicycle',
  'bike',
  'football',
  'soccer',
  'homework',
  'playstation',
  'minecraft',
  'video game',
  'television',
  'tv',
  'pizza',
  'burger',
  'chocolate',
  'smartphone',
  'car',
  'bus',
  'classroom',
  'math',
  'science exam',
];

const ANIMAL_RELATED_CHECK_TERMS = [
  ...APPEARANCE_TERMS,
  ...HABITAT_TERMS,
  ...FOOD_TERMS,
  ...BEHAVIOUR_TERMS,
  ...DESCRIPTIVE_ADJECTIVES,
  'animal',
  'animals',
  'creature',
  'creatures',
  'pet',
  'pets',
  'wildlife',
  'species',
  'it',
  'its',
  'they',
  'their',
  'them',
  'favourite',
  'favorite',
  'love',
  'like',
  'admire',
  'proud',
];

/**
 * Provides 1-2 supportive, age-appropriate coaching tips based on the student's live draft.
 * Never writes or replaces the student's paragraph.
 */
export function analyzeDraftForCoach(draft: string, animalName: string): CoachSuggestion[] {
  const trimmed = draft.trim();
  const displayAnimal = animalName.trim() || 'your animal';
  const lowerAnimal = animalName.trim().toLowerCase();
  const animalTokens = lowerAnimal.split(/\s+/).filter((t) => t.length > 2);

  if (!trimmed) {
    return [
      {
        id: 'coach-start',
        category: 'topic',
        title: 'Ready to Begin? Start with Your Topic Sentence!',
        message: `Tell your reader right away which animal you chose. Try introducing the ${displayAnimal} in your very first sentence.`,
        arabicMessage: 'ابدأ بجملة موضوع واضحة تذكر فيها اسم حيوانك المفضل.',
        starterHint: `My favourite animal is the ${displayAnimal.toLowerCase()}.`,
        suggestedWords: ['favourite', 'special', 'amazing'],
      },
    ];
  }

  const sentences = splitSentences(trimmed);
  const words = trimmed
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const suggestions: CoachSuggestion[] = [];

  // 1. Check for Topic Sentence
  const firstSentence = (sentences[0] || '').toLowerCase();
  const hasTopic =
    firstSentence.includes('favourite') ||
    firstSentence.includes('favorite') ||
    firstSentence.includes('animal') ||
    animalTokens.some((tok) => firstSentence.includes(tok));

  if (!hasTopic) {
    suggestions.push({
      id: 'coach-topic',
      category: 'topic',
      title: 'Add a Clear Topic Sentence',
      message: `Your first sentence should tell the reader clearly that your paragraph is about the ${displayAnimal}. Could you start by naming your animal?`,
      arabicMessage: 'أضف جملة موضوع في البداية لتخبر القارئ أي حيوان تصفه.',
      starterHint: `My favourite animal is the ${displayAnimal.toLowerCase()}.`,
      suggestedWords: ['favourite', 'special', 'animal'],
    });
  }

  // 2. Check for Unrelated / Off-topic Sentence
  const offTopicSentence = sentences.find((sentence, idx) => {
    if (idx === 0 && sentences.length === 1) return false;
    const lower = sentence.toLowerCase();
    const hitsOffTopicSignal = OFF_TOPIC_SIGNALS.some((sig) =>
      new RegExp(`\\b${sig}\\b`, 'i').test(lower)
    );
    const mentionsAnimal = animalTokens.some((tok) => lower.includes(tok));
    if (hitsOffTopicSignal && !mentionsAnimal) {
      return true;
    }
    // Also flag a longer sentence with zero animal/descriptive connection when draft has 3+ sentences
    if (sentences.length >= 3 && lower.split(/\s+/).length >= 4 && !mentionsAnimal) {
      const sentenceWords = lower
        .replace(/[^a-z\s'-]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
      const hasAnyAnimalConnection = sentenceWords.some((w) =>
        ANIMAL_RELATED_CHECK_TERMS.includes(w)
      );
      if (!hasAnyAnimalConnection) return true;
    }
    return false;
  });

  if (offTopicSentence) {
    const snippet =
      offTopicSentence.length > 68 ? `${offTopicSentence.slice(0, 65)}...` : offTopicSentence;
    suggestions.push({
      id: 'coach-offtopic',
      category: 'offtopic',
      title: 'Check If Every Sentence Stays on Topic',
      message: `Look closely at this sentence: "${snippet}" — does it describe the ${displayAnimal}? Every sentence in your paragraph should stay focused on one animal.`,
      arabicMessage: 'تأكد أن كل جملة في فقرتك تتحدث عن حيوانك المفضل فقط ولا تخرج عن الموضوع.',
    });
  }

  // 3. Check for Missing Supporting Details (Appearance, Habitat, Food, Behaviour)
  const hasAppearance = APPEARANCE_TERMS.some((t) => words.includes(t));
  const hasHabitat = HABITAT_TERMS.some((t) => words.includes(t));
  const hasFood = FOOD_TERMS.some((t) => words.includes(t));
  const hasBehaviour = BEHAVIOUR_TERMS.some((t) => words.includes(t));

  const missingAreas: Array<{
    name: string;
    question: string;
    arabic: string;
    starter: string;
    words: string[];
  }> = [];

  if (!hasAppearance) {
    missingAreas.push({
      name: 'appearance',
      question: `What does the ${displayAnimal} look like? Describe its colour, size, or body parts.`,
      arabic: 'صِف شكل حيوانك ولونه وحجمه أو أجزاء جسمه.',
      starter: 'It has ___ and ___.',
      words: ['smooth', 'soft', 'strong', 'colourful', 'long'],
    });
  }
  if (!hasHabitat) {
    missingAreas.push({
      name: 'habitat',
      question: `Where does the ${displayAnimal} live? Tell your reader about its home or habitat.`,
      arabic: 'اذكر أين يعيش حيوانك المفضل.',
      starter: 'It lives in the ___.',
      words: ['ocean', 'desert', 'forest', 'farm', 'homes'],
    });
  }
  if (!hasFood) {
    missingAreas.push({
      name: 'food',
      question: `What does the ${displayAnimal} eat to stay healthy and strong?`,
      arabic: 'اذكر ماذا يأكل حيوانك.',
      starter: 'It eats ___ and ___.',
      words: ['fish', 'grass', 'plants', 'fruits', 'leaves'],
    });
  }
  if (!hasBehaviour) {
    missingAreas.push({
      name: 'behaviour',
      question: `How does the ${displayAnimal} move or act? Share something fun it does!`,
      arabic: 'صِف كيف يتحرك الحيوان أو ماذا يفعل.',
      starter: 'It can ___ quickly and often ___.',
      words: ['swim', 'run', 'jump', 'playful', 'friendly'],
    });
  }

  if (missingAreas.length > 0) {
    const nextArea = missingAreas[0];
    suggestions.push({
      id: `coach-detail-${nextArea.name}`,
      category: 'details',
      title: `Add a Detail About ${nextArea.name.charAt(0).toUpperCase() + nextArea.name.slice(1)}`,
      message: nextArea.question,
      arabicMessage: nextArea.arabic,
      starterHint: nextArea.starter,
      suggestedWords: nextArea.words,
    });
  }

  // 4. Check for Repeated Descriptive Words / Overused Words
  const wordCounts: Record<string, number> = {};
  for (const w of words) {
    if (DESCRIPTIVE_ADJECTIVES.includes(w) || SYNONYM_SUGGESTIONS[w]) {
      wordCounts[w] = (wordCounts[w] || 0) + 1;
    }
  }
  const repeatedEntry = Object.entries(wordCounts).find(
    ([word, count]) => count >= 2 || (SYNONYM_SUGGESTIONS[word] && ['nice', 'good', 'cool'].includes(word) && count >= 1)
  );

  if (repeatedEntry) {
    const [word, count] = repeatedEntry;
    const alts = SYNONYM_SUGGESTIONS[word] || ['graceful', 'gentle', 'clever', 'amazing'];
    suggestions.push({
      id: `coach-vocab-${word}`,
      category: 'vocabulary',
      title: count >= 2 ? `Try a Fresh Word Instead of Repeating "${word}"` : `Upgrade the Word "${word}"`,
      message:
        count >= 2
          ? `You used "${word}" ${count} times! Writers keep paragraphs exciting by trying different describing words. Could you swap one for a word below?`
          : `You used "${word}". Can you paint an even clearer picture with a stronger descriptive word?`,
      arabicMessage: `حاول تنويع الكلمات الوصفية بدلاً من تكرار كلمة "${word}" لجعل فقرتك أجمل.`,
      suggestedWords: alts.slice(0, 4),
    });
  }

  // 5. Check for Closing Sentence (when student has written at least 3 sentences)
  const lastSentence = (sentences[sentences.length - 1] || '').toLowerCase();
  const hasClosing =
    sentences.length >= 3 &&
    (/\b(love|like|think|admire|proud|wonderful|amazing|best|favourite|favorite|that is why|because|special)\b/i.test(
      lastSentence
    ) ||
      lastSentence.startsWith('i '));

  if (sentences.length >= 3 && !hasClosing) {
    suggestions.push({
      id: 'coach-closing',
      category: 'closing',
      title: 'Wrap Up with a Closing Sentence',
      message: `Why do you love or admire the ${displayAnimal}? End your paragraph with one warm sentence sharing your final feeling.`,
      arabicMessage: 'اختم فقرتك بجملة تعبر عن مشاعرك ورأيك في هذا الحيوان.',
      starterHint: `I love the ${displayAnimal.toLowerCase()} because it is ___ and ___.`,
      suggestedWords: ['because', 'That is why', 'wonderful', 'amazing'],
    });
  }

  // Return 1 or 2 focused suggestions at a time so Grade 6 students are never overwhelmed
  if (suggestions.length > 0) {
    return suggestions.slice(0, 2);
  }

  // Everything core looks great — give warm praise + 1 gentle stretch idea
  return [
    {
      id: 'coach-praise',
      category: 'praise',
      title: 'Strong Paragraph Structure!',
      message: `Great work! Your paragraph introduces the ${displayAnimal}, shares vivid supporting details, and ends with a clear closing thought. Want an extra sparkle? Try adding a linking word like "Also," or "Amazingly,"!`,
      arabicMessage: 'عمل رائع! فقرتك منظمة وواضحة. يمكنك إضافة كلمة ربط مثل Also أو Amazingly لرفع مستواها أكثر.',
      starterHint: 'Amazingly, it can ___.',
      suggestedWords: ['Also,', 'For example,', 'Amazingly,'],
    },
  ];
}
