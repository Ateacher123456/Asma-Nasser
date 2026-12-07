import {
  AnimalOption,
  ChecklistItem,
  DetectiveQuestion,
  DolphinHotspot,
  GoodParagraphQuality,
  MissionMeta,
  ModelSentence,
  MysteryChallenge,
  OceanDiscoveryItem,
  OceanQuizQuestion,
  ParagraphOrderChallenge,
  VocabItem,
} from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_animal_lab_1796145287122.jpg';

export const MISSIONS: MissionMeta[] = [
  {
    number: 1,
    view: 'mission-1',
    title: 'Meet the Mission',
    arabicTitle: 'تعرّف على المهمة',
    stage: 'Discover',
    shortDesc: 'Learn what a descriptive paragraph does and choose your favourite animal.',
    estimatedMinutes: '3 min',
    badgeName: 'Animal Chooser',
  },
  {
    number: 2,
    view: 'mission-2',
    title: 'Discover the Paragraph',
    arabicTitle: 'اكتشف بنية الفقرة',
    stage: 'Analyze',
    shortDesc: 'Explore a real model paragraph and spot its three main parts.',
    estimatedMinutes: '5 min',
    badgeName: 'Structure Explorer',
  },
  {
    number: 3,
    view: 'mission-3',
    title: 'Sentence Detective',
    arabicTitle: 'محقّق الجُمل',
    stage: 'Practice',
    shortDesc: 'Classify sentences into topic, supporting details, and closing sentences.',
    estimatedMinutes: '5 min',
    badgeName: 'Sentence Detective',
  },
  {
    number: 4,
    view: 'mission-4',
    title: 'Build the Paragraph',
    arabicTitle: 'رتّب الفقرة',
    stage: 'Organize',
    shortDesc: 'Put mixed sentences into a clear, logical paragraph order.',
    estimatedMinutes: '5 min',
    badgeName: 'Paragraph Architect',
  },
  {
    number: 5,
    view: 'mission-5',
    title: 'Plan My Animal',
    arabicTitle: 'خطّط لحيوانك المفضل',
    stage: 'Plan',
    shortDesc: 'Brainstorm descriptive words and organize ideas before writing.',
    estimatedMinutes: '6 min',
    badgeName: 'Idea Planner',
  },
  {
    number: 6,
    view: 'mission-6',
    title: 'Write My Paragraph',
    arabicTitle: 'اكتب فقرتك',
    stage: 'Draft',
    shortDesc: 'Write your own original 5–7 sentence descriptive paragraph.',
    estimatedMinutes: '8 min',
    badgeName: 'Young Author',
  },
  {
    number: 7,
    view: 'mission-7',
    title: 'Improve & Celebrate',
    arabicTitle: 'راجع واحتفل',
    stage: 'Review & Revise',
    shortDesc: 'Check your writing with a rubric and checklist, revise, and earn your certificate.',
    estimatedMinutes: '5 min',
    badgeName: 'Writing Explorer',
  },
];

export const ANIMALS: AnimalOption[] = [
  {
    id: 'dolphin',
    name: 'Dolphin',
    arabicName: 'الدلفين',
    habitatHint: 'Ocean & Sea of Oman',
    shortDesc: 'Playful and clever sea animal',
    imagePath: '/src/assets/images/animal_dolphin_1796145289024.jpg',
    accentBg: 'bg-sky-50',
  },
  {
    id: 'cat',
    name: 'Cat',
    arabicName: 'القطة',
    habitatHint: 'Homes & gardens',
    shortDesc: 'Soft, curious, and friendly pet',
    imagePath: '/src/assets/images/animal_cat_1796145347787.jpg',
    accentBg: 'bg-amber-50',
  },
  {
    id: 'turtle',
    name: 'Sea Turtle',
    arabicName: 'السلحفاة البحرية',
    habitatHint: 'Ocean & sandy beaches',
    shortDesc: 'Gentle swimmer with a strong shell',
    imagePath: '/src/assets/images/animal_turtle_1796145345958.jpg',
    accentBg: 'bg-teal-50',
  },
  {
    id: 'horse',
    name: 'Horse',
    arabicName: 'الحصان',
    habitatHint: 'Farms & open fields',
    shortDesc: 'Fast, strong, and graceful runner',
    imagePath: '/src/assets/images/animal_horse_1796145344891.jpg',
    accentBg: 'bg-emerald-50',
  },
  {
    id: 'oryx',
    name: 'Arabian Oryx',
    arabicName: 'المها العربية',
    habitatHint: 'Desert & reserves in Oman',
    shortDesc: 'White desert animal with long horns',
    imagePath: '/src/assets/images/animal_oryx_1796145345829.jpg',
    accentBg: 'bg-orange-50',
  },
  {
    id: 'dog',
    name: 'Dog',
    arabicName: 'الكلب',
    habitatHint: 'Homes & farms',
    shortDesc: 'Loyal, active, and friendly helper',
    accentBg: 'bg-stone-100',
  },
  {
    id: 'lion',
    name: 'Lion',
    arabicName: 'الأسد',
    habitatHint: 'Grasslands & savannah',
    shortDesc: 'Brave wild cat with a golden mane',
    accentBg: 'bg-amber-50',
  },
  {
    id: 'bird',
    name: 'Bird',
    arabicName: 'الطائر',
    habitatHint: 'Trees, coasts & sky',
    shortDesc: 'Colourful flyer with light wings',
    accentBg: 'bg-sky-50',
  },
  {
    id: 'other',
    name: 'Another Animal',
    arabicName: 'حيوان آخر',
    habitatHint: 'Your own choice!',
    shortDesc: 'Type any animal you love',
    accentBg: 'bg-slate-100',
  },
];

export const DESCRIPTIVE_INGREDIENTS = [
  {
    id: 'appearance',
    title: 'Appearance',
    arabic: 'الشكل والمظهر',
    question: 'What does it look like? (colour, size, body parts)',
    example: 'It has a smooth grey body and a long nose.',
  },
  {
    id: 'habitat',
    title: 'Habitat',
    arabic: 'الموطن / أين يعيش',
    question: 'Where does it live?',
    example: 'It lives in the warm ocean.',
  },
  {
    id: 'food',
    title: 'Food',
    arabic: 'الغذاء / ماذا يأكل',
    question: 'What does it eat?',
    example: 'It eats small fish and sea plants.',
  },
  {
    id: 'behaviour',
    title: 'Behaviour',
    arabic: 'السلوك والحركة',
    question: 'What does it do? How does it move?',
    example: 'It swims quickly and jumps out of the water.',
  },
  {
    id: 'special',
    title: 'Special Features',
    arabic: 'الصفات المميزة',
    question: 'What makes it interesting or special?',
    example: 'It can communicate with clicking sounds.',
  },
];

export const DOLPHIN_MODEL_SENTENCES: ModelSentence[] = [
  {
    id: 1,
    text: 'My favourite animal is the dolphin.',
    role: 'topic',
    correctFeedback:
      'Great work! This is the Topic Sentence because it comes first and clearly tells the reader which animal the paragraph is about.',
    wrongHints: {
      topic: '',
      detail:
        'Look closely at the beginning of the paragraph. Does this sentence give a small detail, or does it introduce the main animal?',
      closing:
        'A closing sentence comes at the very end of a paragraph. This sentence opens the paragraph and introduces the animal.',
    },
    arabicHint: 'تأتي هذه الجملة في البداية وتخبرنا عن الحيوان الذي تتحدث عنه الفقرة.',
  },
  {
    id: 2,
    text: 'Dolphins are intelligent and friendly sea animals.',
    role: 'detail',
    detailCategory: 'Special qualities',
    correctFeedback:
      'Spot on! This is a Supporting Detail. It uses descriptive words ("intelligent", "friendly") to tell us what dolphins are like.',
    wrongHints: {
      topic:
        'The first sentence already introduced the dolphin. This sentence adds extra descriptive information about it.',
      detail: '',
      closing:
        'This sentence is near the start and describes the dolphin’s qualities—it does not finish the paragraph.',
    },
    arabicHint: 'تصف هذه الجملة صفات الدلفين (ذكي وودود)، فهي تفصيل داعم.',
  },
  {
    id: 3,
    text: 'They have smooth grey bodies and long noses.',
    role: 'detail',
    detailCategory: 'Appearance',
    correctFeedback:
      'Well done! This is a Supporting Detail about appearance—it helps the reader picture the dolphin’s body and colour.',
    wrongHints: {
      topic:
        'This sentence focuses on one specific detail (how dolphins look) rather than introducing the whole paragraph.',
      detail: '',
      closing:
        'This sentence describes the dolphin’s body. A closing sentence wraps up the paragraph with a final feeling or thought.',
    },
    arabicHint: 'تصف هذه الجملة شكل الدلفين ولونه، لذلك هي تفصيل داعم.',
  },
  {
    id: 4,
    text: 'They live in the ocean and eat fish.',
    role: 'detail',
    detailCategory: 'Habitat & Food',
    correctFeedback:
      'Nice job! This Supporting Detail tells the reader two helpful facts: where dolphins live (habitat) and what they eat (food).',
    wrongHints: {
      topic:
        'This gives facts about habitat and food, so it supports the main idea rather than introducing it.',
      detail: '',
      closing:
        'Notice that this sentence gives facts about living and eating, not a final opinion at the end.',
    },
    arabicHint: 'تذكر هذه الجملة مكان العيش والغذاء، وهذه تفاصيل داعمة.',
  },
  {
    id: 5,
    text: 'Dolphins swim quickly and often jump out of the water.',
    role: 'detail',
    detailCategory: 'Behaviour',
    correctFeedback:
      'Excellent! This Supporting Detail describes behaviour—it tells us how dolphins move and what they do.',
    wrongHints: {
      topic:
        'This sentence explains how dolphins move, which is a detail supporting the main idea.',
      detail: '',
      closing:
        'There is still one sentence after this! This sentence describes dolphin movement, not the final thought.',
    },
    arabicHint: 'تصف هذه الجملة حركة الدلفين وسلوكه (السباحة والقفز).',
  },
  {
    id: 6,
    text: 'I love dolphins because they are playful and beautiful.',
    role: 'closing',
    correctFeedback:
      'Yes! This is the Closing Sentence. It ends the paragraph smoothly and shares the writer’s final feeling about dolphins.',
    wrongHints: {
      topic:
        'This sentence comes at the very end to finish the paragraph, not at the start to introduce it.',
      detail:
        'Notice how this sentence starts with "I love dolphins because..." and wraps up the whole paragraph with a final thought.',
      closing: '',
    },
    arabicHint: 'تأتي في نهاية الفقرة وتعبر عن شعور الكاتب ورأيه الختامي.',
  },
];

export const GOOD_PARAGRAPH_QUALITIES: GoodParagraphQuality[] = [
  {
    id: 'one-topic',
    title: 'It has one clear topic.',
    arabicTitle: 'تركّز على موضوع واحد واضح.',
    evidence: 'Every sentence talks only about dolphins—nothing off-topic!',
    highlightSentenceIds: [1],
  },
  {
    id: 'relevant-details',
    title: 'It includes several relevant details.',
    arabicTitle: 'تحتوي على عدة تفاصيل مناسبة.',
    evidence: 'It covers appearance, habitat, food, and behaviour across 4 rich detail sentences.',
    highlightSentenceIds: [2, 3, 4, 5],
  },
  {
    id: 'connected',
    title: 'The sentences are connected.',
    arabicTitle: 'الجمل مترابطة ومنظمة.',
    evidence: 'It uses "Dolphins" and "They" smoothly and moves logically from introduction to ending.',
    highlightSentenceIds: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'closing',
    title: 'It has a closing sentence.',
    arabicTitle: 'تحتوي على جملة ختامية.',
    evidence: '"I love dolphins because they are playful and beautiful." gives a clear, warm ending.',
    highlightSentenceIds: [6],
  },
  {
    id: 'descriptive-words',
    title: 'It uses descriptive words.',
    arabicTitle: 'تستخدم كلمات وصفية جميلة.',
    evidence: 'Words like "intelligent", "friendly", "smooth", "grey", "long", "quickly", "playful", and "beautiful" paint a picture.',
    highlightSentenceIds: [2, 3, 5, 6],
  },
];

export const WEAK_EXAMPLE_TEXT =
  'Dolphins are nice. They are grey. My friend has a red bicycle. They swim.';

export const DETECTIVE_QUESTIONS: DetectiveQuestion[] = [
  {
    id: 'q1',
    animal: 'Elephant',
    sentence: 'My favourite animal is the elephant.',
    correctRole: 'topic',
    explanation:
      'This is a Topic Sentence because it introduces the main animal and tells the reader what the whole paragraph will describe.',
    hint1: 'Ask yourself: Does this sentence introduce the animal for the first time, or describe one small fact?',
    hint2: 'Phrases like "My favourite animal is..." usually open a paragraph as the Topic Sentence.',
    arabicHint: 'فكّر: هل هذه الجملة تقدّم الحيوان في بداية الفقرة؟',
  },
  {
    id: 'q2',
    animal: 'Elephant',
    sentence: 'The elephant has a large body and big ears.',
    correctRole: 'detail',
    explanation:
      'This is a Supporting Detail because it describes the elephant’s appearance (its body size and ears).',
    hint1: 'Look at what information this sentence gives: it describes what the elephant looks like.',
    hint2: 'Sentences about body parts, colour, or size are Supporting Details.',
    arabicHint: 'تصف هذه الجملة شكل الفيل وحجمه، فما نوعها؟',
  },
  {
    id: 'q3',
    animal: 'Elephant',
    sentence: 'Elephants live in groups.',
    correctRole: 'detail',
    explanation:
      'This is a Supporting Detail because it tells us a fact about how elephants live and behave.',
    hint1: 'Does this sentence wrap up the paragraph with a feeling, or give a fact about elephants?',
    hint2: 'Facts about how an animal lives or acts are Supporting Details.',
    arabicHint: 'هذه الجملة تعطي معلومة عن طريقة عيش الفيلة.',
  },
  {
    id: 'q4',
    animal: 'Elephant',
    sentence: 'They eat plants and fruits.',
    correctRole: 'detail',
    explanation:
      'This is a Supporting Detail because it tells the reader about the elephant’s food.',
    hint1: 'Notice the word "They"—this sentence comes in the middle and tells us what elephants eat.',
    hint2: 'Information about an animal’s food is always a Supporting Detail.',
    arabicHint: 'تخبرنا هذه الجملة عن طعام الفيل.',
  },
  {
    id: 'q5',
    animal: 'Elephant',
    sentence: 'I think elephants are amazing animals.',
    correctRole: 'closing',
    explanation:
      'This is a Closing Sentence because it shares a final thought and opinion that finishes the paragraph.',
    hint1: 'Look at the starter "I think..."—does this sound like a fact in the middle or a final opinion at the end?',
    hint2: 'A sentence giving your final feeling or opinion ("amazing animals") works best as a Closing Sentence.',
    arabicHint: 'تبدأ بعبارة "أعتقد أن..." وتعبّر عن رأي ختامي للفقرة.',
  },
  {
    id: 'q6',
    animal: 'Arabian Oryx',
    sentence: 'The Arabian oryx is a special animal that lives in Oman.',
    correctRole: 'topic',
    explanation:
      'This is a Topic Sentence because it names the animal and introduces the big idea for the paragraph.',
    hint1: 'Look at the full name "The Arabian oryx" and the big idea "a special animal". Where would this fit best?',
    hint2: 'It introduces the animal to the reader without giving small details yet, so it is a Topic Sentence.',
    arabicHint: 'تعرّف القارئ بالحيوان والفكرة الرئيسية للفقرة.',
  },
  {
    id: 'q7',
    animal: 'Camel',
    sentence: 'Camels can walk for many kilometres across the hot desert.',
    correctRole: 'detail',
    explanation:
      'This is a Supporting Detail because it describes a special ability and behaviour of camels in their habitat.',
    hint1: 'This sentence gives a specific fact about what camels can do in the desert.',
    hint2: 'Facts about movement, abilities, and habitat are Supporting Details.',
    arabicHint: 'تصف قدرة الجمل على المشي في الصحراء، فهي معلومة تفصيلية.',
  },
  {
    id: 'q8',
    animal: 'Cat',
    sentence: 'That is why cats are my favourite pets in the world.',
    correctRole: 'closing',
    explanation:
      'This is a Closing Sentence! The words "That is why..." signal that the writer is wrapping up all the reasons they shared.',
    hint1: 'Pay attention to the signal words "That is why..."—would you write that at the start or at the end?',
    hint2: '"That is why..." sums up the paragraph, which makes it a Closing Sentence.',
    arabicHint: 'عبارة "لهذا السبب" تدل على ختام الفقرة.',
  },
  {
    id: 'q9',
    animal: 'Sea Turtle',
    sentence: 'Sea turtles have a hard green shell and strong flippers.',
    correctRole: 'detail',
    explanation:
      'This is a Supporting Detail because it describes what sea turtles look like using clear descriptive words.',
    hint1: 'What does this sentence help you imagine? A hard shell and strong flippers!',
    hint2: 'Details about appearance (shell, flippers, colour) are Supporting Details.',
    arabicHint: 'تصف القوقعة والزعانف، أي مظهر السلحفاة.',
  },
  {
    id: 'q10',
    animal: 'Horse',
    sentence: 'I love Arabian horses because they are fast, loyal, and brave.',
    correctRole: 'closing',
    explanation:
      'This is a Closing Sentence because it expresses the writer’s final feeling and summarizes why the animal is special.',
    hint1: 'Notice how it starts with "I love..." and brings together three qualities at the end.',
    hint2: 'Sharing your final feeling ("I love... because...") is a classic Closing Sentence.',
    arabicHint: 'تعبر عن مشاعر الكاتب وتلخص سبب حبه للحيوان في النهاية.',
  },
];

export const ORDER_CHALLENGES: ParagraphOrderChallenge[] = [
  {
    id: 'turtle-order',
    title: 'Challenge 1: The Green Sea Turtle',
    animalId: 'turtle',
    animalName: 'Green Sea Turtle',
    arabicTitle: 'التحدي الأول: السلحفاة البحرية الخضراء',
    difficulty: 'core',
    sentences: [
      {
        id: 't1',
        text: 'My favourite sea animal is the green sea turtle.',
        role: 'topic',
        orderReason: 'Starts the paragraph by clearly naming the animal.',
      },
      {
        id: 't2',
        text: 'It has a hard green-and-brown shell and four strong flippers.',
        role: 'detail',
        orderReason: 'Describes appearance first so the reader can picture it.',
      },
      {
        id: 't3',
        text: 'Green sea turtles live in warm oceans and visit beaches in Oman.',
        role: 'detail',
        orderReason: 'Explains the turtle’s habitat.',
      },
      {
        id: 't4',
        text: 'They eat sea grass and ocean plants.',
        role: 'detail',
        orderReason: 'Gives a clear detail about food.',
      },
      {
        id: 't5',
        text: 'They can swim long distances gracefully under the water.',
        role: 'detail',
        orderReason: 'Describes behaviour and movement.',
      },
      {
        id: 't6',
        text: 'I admire sea turtles because they are peaceful and gentle creatures.',
        role: 'closing',
        orderReason: 'Ends the paragraph with a personal closing thought.',
      },
    ],
    initialShuffleIds: ['t4', 't1', 't6', 't2', 't5', 't3'],
    whyItWorks:
      'This paragraph flows smoothly! It starts with a clear Topic Sentence, then groups the Supporting Details logically (Appearance → Habitat → Food → Behaviour), and finishes with a warm Closing Sentence.',
    arabicWhyItWorks:
      'تبدأ الفقرة بجملة موضوع واضحة، ثم تفاصيل مرتبة (الشكل ← الموطن ← الغذاء ← السلوك)، وتنتهي بجملة ختامية جميلة.',
  },
  {
    id: 'oryx-order',
    title: 'Challenge 2: The Arabian Oryx',
    animalId: 'oryx',
    animalName: 'Arabian Oryx',
    arabicTitle: 'التحدي الثاني: المها العربية',
    difficulty: 'core',
    sentences: [
      {
        id: 'o1',
        text: 'The Arabian oryx is one of my favourite animals in Oman.',
        role: 'topic',
        orderReason: 'Introduces the Arabian oryx as the main topic.',
      },
      {
        id: 'o2',
        text: 'It has a bright white coat and two very long straight horns.',
        role: 'detail',
        orderReason: 'Helps readers visualize its unique appearance.',
      },
      {
        id: 'o3',
        text: 'This strong animal lives in the dry desert.',
        role: 'detail',
        orderReason: 'Describes where the oryx lives (habitat).',
      },
      {
        id: 'o4',
        text: 'It eats desert grass, leaves, and small shrubs.',
        role: 'detail',
        orderReason: 'Shares what it eats (food).',
      },
      {
        id: 'o5',
        text: 'Amazingly, the Arabian oryx can survive for days without drinking water.',
        role: 'detail',
        orderReason: 'Adds an exciting special fact before the ending.',
      },
      {
        id: 'o6',
        text: 'I am proud of the Arabian oryx because it is rare and beautiful.',
        role: 'closing',
        orderReason: 'Wraps up the paragraph with the writer’s final feeling.',
      },
    ],
    initialShuffleIds: ['o3', 'o6', 'o1', 'o5', 'o2', 'o4'],
    whyItWorks:
      'Notice how every sentence builds on the one before it: Topic Sentence → Appearance → Habitat → Food → Special Fact → Closing Sentence.',
    arabicWhyItWorks:
      'كل جملة تبني على التي قبلها بترتيب منطقي: جملة الموضوع ثم الشكل والموطن والغذاء وحقيقة مميزة وأخيراً الخاتمة.',
  },
  {
    id: 'horse-order',
    title: 'Bonus Challenge: The Arabian Horse',
    animalId: 'horse',
    animalName: 'Arabian Horse',
    arabicTitle: 'تحدّي إضافي: الحصان العربي',
    difficulty: 'challenge',
    sentences: [
      {
        id: 'h1',
        text: 'My favourite animal is the Arabian horse.',
        role: 'topic',
        orderReason: 'Clearly introduces the animal right at the start.',
      },
      {
        id: 'h2',
        text: 'It has a shiny brown coat, strong legs, and a long flowing tail.',
        role: 'detail',
        orderReason: 'Paints a picture of the horse’s appearance.',
      },
      {
        id: 'h3',
        text: 'Arabian horses often live on farms and eat grass, hay, and apples.',
        role: 'detail',
        orderReason: 'Combines habitat and food neatly in one sentence.',
      },
      {
        id: 'h4',
        text: 'They can run very fast and love spending time with people.',
        role: 'detail',
        orderReason: 'Describes movement and friendly behaviour.',
      },
      {
        id: 'h5',
        text: 'I like Arabian horses because they are smart, brave, and graceful.',
        role: 'closing',
        orderReason: 'Ends with a strong closing opinion.',
      },
    ],
    initialShuffleIds: ['h5', 'h2', 'h4', 'h1', 'h3'],
    whyItWorks:
      'Even in a 5-sentence paragraph, the structure stays crystal clear: Topic Sentence first, three focused Supporting Details in the middle, and a Closing Sentence at the end.',
    arabicWhyItWorks:
      'حتى في فقرة من 5 جمل، الترتيب واضح جداً: جملة الموضوع، ثم ثلاث تفاصيل داعمة، ثم جملة ختامية.',
  },
];

export const VOCABULARY_BANK: VocabItem[] = [
  { word: 'beautiful', arabic: 'جميل', category: 'appearance' },
  { word: 'small', arabic: 'صغير', category: 'appearance' },
  { word: 'large', arabic: 'كبير', category: 'appearance' },
  { word: 'strong', arabic: 'قوي', category: 'appearance' },
  { word: 'colourful', arabic: 'ملوّن', category: 'appearance' },
  { word: 'soft', arabic: 'ناعم', category: 'appearance' },
  { word: 'smooth', arabic: 'أملس', category: 'appearance' },
  { word: 'grey', arabic: 'رمادي', category: 'appearance' },
  { word: 'brown', arabic: 'بني', category: 'appearance' },
  { word: 'white', arabic: 'أبيض', category: 'appearance' },
  { word: 'long', arabic: 'طويل', category: 'appearance' },
  { word: 'short', arabic: 'قصير', category: 'appearance' },
  { word: 'bright', arabic: 'لامع / ساطع', category: 'appearance' },
  { word: 'fluffy', arabic: 'رقيق الفرو', category: 'appearance' },
  { word: 'playful', arabic: 'مرح / لعوب', category: 'behaviour' },
  { word: 'friendly', arabic: 'ودود', category: 'behaviour' },
  { word: 'fast', arabic: 'سريع', category: 'behaviour' },
  { word: 'slow', arabic: 'بطيء', category: 'behaviour' },
  { word: 'clever', arabic: 'ذكي', category: 'behaviour' },
  { word: 'quiet', arabic: 'هادئ', category: 'behaviour' },
  { word: 'active', arabic: 'نشيط', category: 'behaviour' },
  { word: 'gentle', arabic: 'لطيف', category: 'behaviour' },
  { word: 'brave', arabic: 'شجاع', category: 'behaviour' },
  { word: 'graceful', arabic: 'رشيق', category: 'behaviour' },
  { word: 'forest', arabic: 'الغابة', category: 'habitat' },
  { word: 'ocean', arabic: 'المحيط', category: 'habitat' },
  { word: 'desert', arabic: 'الصحراء', category: 'habitat' },
  { word: 'farm', arabic: 'المزرعة', category: 'habitat' },
  { word: 'jungle', arabic: 'الأدغال', category: 'habitat' },
  { word: 'river', arabic: 'النهر', category: 'habitat' },
  { word: 'mountains', arabic: 'الجبال', category: 'habitat' },
  { word: 'warm sea', arabic: 'البحر الدافئ', category: 'habitat' },
  { word: 'homes', arabic: 'المنازل', category: 'habitat' },
  { word: 'fish', arabic: 'السمك', category: 'food' },
  { word: 'plants', arabic: 'النباتات', category: 'food' },
  { word: 'grass', arabic: 'العشب', category: 'food' },
  { word: 'insects', arabic: 'الحشرات', category: 'food' },
  { word: 'fruits', arabic: 'الفواكه', category: 'food' },
  { word: 'leaves', arabic: 'أوراق الشجر', category: 'food' },
  { word: 'meat', arabic: 'اللحوم', category: 'food' },
  { word: 'seeds', arabic: 'البذور', category: 'food' },
  { word: 'Also,', arabic: 'أيضاً،', category: 'linking' },
  { word: 'In addition,', arabic: 'بالإضافة إلى ذلك،', category: 'linking' },
  { word: 'For example,', arabic: 'على سبيل المثال،', category: 'linking' },
  { word: 'Amazingly,', arabic: 'ومن المدهش أن،', category: 'linking' },
  { word: 'because', arabic: 'لأن', category: 'linking' },
  { word: 'That is why', arabic: 'لهذا السبب', category: 'linking' },
];

export const SENTENCE_STARTERS = [
  {
    id: 'st1',
    field: 'topicSentence' as const,
    text: 'My favourite animal is ',
    arabic: 'حيواني المفضل هو...',
  },
  {
    id: 'st2',
    field: 'appearance' as const,
    text: 'It is ',
    arabic: 'إنه يكون...',
  },
  {
    id: 'st3',
    field: 'appearance' as const,
    text: 'It has ',
    arabic: 'لديه...',
  },
  {
    id: 'st4',
    field: 'habitat' as const,
    text: 'It lives in ',
    arabic: 'يعيش في...',
  },
  {
    id: 'st5',
    field: 'food' as const,
    text: 'It eats ',
    arabic: 'يأكل...',
  },
  {
    id: 'st6',
    field: 'behaviour' as const,
    text: 'It can ',
    arabic: 'يستطيع أن...',
  },
  {
    id: 'st7',
    field: 'feeling' as const,
    text: 'I like it because ',
    arabic: 'أحبه لأنه...',
  },
];

export const WRITING_COACH_PROMPTS = [
  {
    id: 'start',
    label: 'How do I start my paragraph?',
    arabicLabel: 'كيف أبدأ فقرتي؟',
    question:
      'What is the name of your favourite animal? Tell your reader clearly in your very first sentence.',
    words: ['favourite', 'special', 'amazing', 'animal'],
    starter: 'My favourite animal is the ___.',
    arabicTip: 'ابدأ بجملة واضحة تذكر اسم حيوانك المفضل.',
  },
  {
    id: 'appearance',
    label: 'How can I describe what it looks like?',
    arabicLabel: 'كيف أصف شكله؟',
    question:
      'Close your eyes and picture your animal! What colour is it? Is it big or small? What special body parts does it have?',
    words: ['soft', 'smooth', 'large', 'small', 'colourful', 'strong', 'long'],
    starter: 'It has ___ and ___.',
    arabicTip: 'اذكر اللون والحجم وأجزاء الجسم المميزة.',
  },
  {
    id: 'habitat-food',
    label: 'How do I add habitat or food?',
    arabicLabel: 'كيف أضيف الموطن أو الغذاء؟',
    question:
      'Where does your animal live? Can you use words like ocean, forest, farm, desert, or homes? What food helps it stay strong?',
    words: ['ocean', 'desert', 'forest', 'farm', 'fish', 'plants', 'grass', 'fruits'],
    starter: 'It lives in the ___ and eats ___.',
    arabicTip: 'اذكر أين يعيش الحيوان وماذا يأكل.',
  },
  {
    id: 'behaviour',
    label: 'How do I describe what it does?',
    arabicLabel: 'كيف أصف سلوكه وحركته؟',
    question:
      'How does your animal move? What fun or interesting things does it do every day?',
    words: ['quickly', 'playful', 'friendly', 'climb', 'swim', 'run', 'jump', 'fly'],
    starter: 'It can ___ very well and often ___.',
    arabicTip: 'اذكر كيف يتحرك الحيوان وماذا يفعل.',
  },
  {
    id: 'closing',
    label: 'How do I write a closing sentence?',
    arabicLabel: 'كيف أكتب الجملة الختامية؟',
    question:
      'Why do you love or admire this animal? End with one warm sentence sharing your feeling!',
    words: ['wonderful', 'playful', 'beautiful', 'clever', 'amazing', 'because'],
    starter: 'I love ___ because they are ___ and ___.',
    arabicTip: 'اختم الفقرة برأيك وشعورك تجاه الحيوان مع ذكر السبب.',
  },
  {
    id: 'upgrade',
    label: 'Challenge: How do I make it even better?',
    arabicLabel: 'تحدّي: كيف أجعل فقرتي أقوى؟',
    question:
      'Can you connect two ideas with a linking word like "Also," or "For example," and add one surprising fact?',
    words: ['Also,', 'For example,', 'In addition,', 'Amazingly,'],
    starter: 'Amazingly, it can ___.',
    arabicTip: 'استخدم كلمات ربط وأضف حقيقة مدهشة عن الحيوان.',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'c1',
    group: 'content',
    label: 'I wrote about one animal.',
    arabicLabel: 'كتبت عن حيوان واحد فقط.',
  },
  {
    id: 'c2',
    group: 'content',
    label: 'I included relevant details.',
    arabicLabel: 'أضفت تفاصيل مناسبة ومرتبطة بالموضوع.',
  },
  {
    id: 'c3',
    group: 'content',
    label: 'I described its appearance.',
    arabicLabel: 'وصفت شكل الحيوان ومظهره.',
  },
  {
    id: 'c4',
    group: 'content',
    label: 'I included information about where it lives or what it eats.',
    arabicLabel: 'ذكرت أين يعيش الحيوان أو ماذا يأكل.',
  },
  {
    id: 'o1',
    group: 'organization',
    label: 'I started with a topic sentence.',
    arabicLabel: 'بدأت الفقرة بجملة موضوع واضحة.',
  },
  {
    id: 'o2',
    group: 'organization',
    label: 'My supporting details are organized.',
    arabicLabel: 'رتّبت التفاصيل الداعمة بشكل منطقي.',
  },
  {
    id: 'o3',
    group: 'organization',
    label: 'I wrote a closing sentence.',
    arabicLabel: 'كتبت جملة ختامية للفقرة.',
  },
  {
    id: 'l1',
    group: 'language',
    label: 'I used descriptive words.',
    arabicLabel: 'استخدمت كلمات وصفية مناسبة.',
  },
  {
    id: 'l2',
    group: 'language',
    label: 'I checked spelling.',
    arabicLabel: 'راجعت الإملاء.',
  },
  {
    id: 'l3',
    group: 'language',
    label: 'I checked capital letters.',
    arabicLabel: 'راجعت الحروف الكبيرة في بداية الجمل.',
  },
  {
    id: 'l4',
    group: 'language',
    label: 'I checked punctuation.',
    arabicLabel: 'راجعت علامات الترقيم (النقطة وغيرها).',
  },
  {
    id: 'l5',
    group: 'language',
    label: 'I checked my sentences.',
    arabicLabel: 'قرأت جملي وتأكدت أنها واضحة وكاملة.',
  },
];

export const LEARNING_OBJECTIVES = [
  {
    title: 'Understand Paragraph Parts',
    detail: 'Identify topic sentences, supporting details, and closing sentences.',
  },
  {
    title: 'Organize Ideas Logically',
    detail: 'Arrange sentences in an order that helps readers imagine your animal.',
  },
  {
    title: 'Plan with Descriptive Words',
    detail: 'Brainstorm appearance, habitat, food, behaviour, and vocabulary before writing.',
  },
  {
    title: 'Write, Review & Improve',
    detail: 'Draft your own paragraph and polish it using a Grade 6 writing checklist.',
  },
];

export const DOLPHIN_3D_HOTSPOTS: DolphinHotspot[] = [
  {
    id: 'fin',
    label: 'Fin',
    arabicLabel: 'الزعنفة الظهرية',
    vocabWord: 'strong fin',
    exampleSentence: 'The dolphin has a strong curved fin on its back.',
    description:
      'The dorsal fin helps the dolphin keep its balance and steer smoothly while swimming fast.',
    arabicDesc: 'تساعد الزعنفة الدلفين على التوازن وتوجيه حركته أثناء السباحة.',
    position: [-0.08, 0.72, 0.0],
    cameraOffset: [0.6, 1.4, 2.7],
  },
  {
    id: 'tail',
    label: 'Tail',
    arabicLabel: 'الذيل القوي',
    vocabWord: 'powerful tail',
    exampleSentence: 'The dolphin uses its powerful tail to swim quickly and leap high.',
    description:
      'Unlike fish, dolphins move their flat, wide tail flukes up and down to power forward through the ocean.',
    arabicDesc: 'يحرك الدلفين ذيله المسطّح لأعلى ولأسفل ليسبح بسرعة ويقفز عالياً.',
    position: [-1.88, -0.04, 0.0],
    cameraOffset: [-2.8, 0.85, 2.5],
  },
  {
    id: 'eye',
    label: 'Eye',
    arabicLabel: 'العين الذكية',
    vocabWord: 'bright eyes',
    exampleSentence: 'The dolphin has bright, clever eyes to see clearly underwater.',
    description:
      'Its eyes sit on each side of its head, helping the dolphin spot fish, friends, and sunlight above the waves.',
    arabicDesc: 'يمتلك الدلفين عينين لامعتين تساعدانه على الرؤية بوضوح تحت الماء.',
    position: [1.14, 0.14, 0.25],
    cameraOffset: [2.1, 0.55, 2.1],
  },
  {
    id: 'smooth-body',
    label: 'Smooth body',
    arabicLabel: 'الجسم الأملس',
    vocabWord: 'smooth grey body',
    exampleSentence: 'The dolphin has a smooth grey body.',
    description:
      'Its sleek grey back and soft light belly help the dolphin glide quietly and quickly through ocean waves.',
    arabicDesc: 'جسمه الأملس الرمادي يساعده على الانزلاق بسهولة وسرعة في مياه البحر.',
    position: [0.22, 0.14, 0.36],
    cameraOffset: [0.8, 0.5, 3.0],
  },
  {
    id: 'nose',
    label: 'Nose',
    arabicLabel: 'الأنف الطويل',
    vocabWord: 'long nose',
    exampleSentence: 'The dolphin has a long, smooth nose to catch fish.',
    description:
      'The dolphin’s long nose (called a rostrum) helps it catch tasty fish and gently nudge playful friends.',
    arabicDesc: 'يساعده أنفه الطويل والأملس على اصطياد الأسماك واستكشاف ما حوله.',
    position: [1.72, -0.02, 0.0],
    cameraOffset: [2.75, 0.45, 2.0],
  },
];

export const OCEAN_DISCOVERY_ITEMS: OceanDiscoveryItem[] = [
  {
    id: 'ocean',
    title: 'The Ocean',
    arabicTitle: 'المحيط والبحر',
    category: 'Habitat',
    description:
      'Dolphins live in warm oceans and open blue seas, including the Sea of Oman. They travel near sunny coasts and deep waves.',
    arabicDesc: 'تعيش الدلافين في المحيطات والبحار الدافئة مثل بحر عُمان.',
    exampleSentence: 'Dolphins live in the warm blue ocean.',
    keywords: ['warm ocean', 'sea', 'blue water'],
  },
  {
    id: 'fish',
    title: 'Small Fish',
    arabicTitle: 'الأسماك الصغيرة',
    category: 'Food',
    description:
      'Dolphins eat small fish and squid. They are clever hunters that often work together in groups to find food.',
    arabicDesc: 'تأكل الدلافين الأسماك الصغيرة والحبار، وتصطاد غالباً في مجموعات.',
    exampleSentence: 'They eat small fish and squid in the sea.',
    keywords: ['small fish', 'squid', 'hunt together'],
  },
  {
    id: 'dolphin',
    title: 'The Dolphin',
    arabicTitle: 'سلوك الدلفين',
    category: 'Behaviour',
    description:
      'Dolphins are playful, active, and friendly sea animals. They swim very quickly, jump out of the waves, and talk with clicking sounds.',
    arabicDesc: 'الدلافين حيوانات بحرية مرحة وودودة، تسبح بسرعة وتقفز فوق الأمواج.',
    exampleSentence: 'Dolphins swim quickly and often jump playfully out of the water.',
    keywords: ['playful', 'swim quickly', 'jump'],
  },
  {
    id: 'coral',
    title: 'Ocean Plants & Coral',
    arabicTitle: 'الشعاب المرجانية والنباتات البحرية',
    category: 'Marine Environment',
    description:
      'Colourful coral reefs and swaying sea plants keep the marine environment healthy and give small fish safe places to live.',
    arabicDesc: 'الشعاب المرجانية والنباتات البحرية تحافظ على صحة البيئة البحرية وتؤوي الأسماك.',
    exampleSentence: 'Colourful coral and sea plants make the ocean a rich home for marine life.',
    keywords: ['coral reef', 'sea plants', 'marine environment'],
  },
];

export const OCEAN_QUIZ_QUESTIONS: OceanQuizQuestion[] = [
  {
    id: 'oq1',
    question: 'Where does the dolphin live?',
    arabicQuestion: 'أين يعيش الدلفين؟',
    options: [
      { id: 'a', text: 'In the dry sandy desert', isCorrect: false },
      { id: 'b', text: 'In the warm ocean and seas', isCorrect: true },
      { id: 'c', text: 'High up in forest trees', isCorrect: false },
    ],
    explanation:
      'Correct! Dolphins are sea animals whose habitat is the warm ocean—including the Sea of Oman.',
    arabicExplanation: 'أحسنت! الدلافين حيوانات بحرية تعيش في المحيطات والبحار الدافئة مثل بحر عُمان.',
  },
  {
    id: 'oq2',
    question: 'What do dolphins mostly eat?',
    arabicQuestion: 'ماذا تأكل الدلافين غالباً؟',
    options: [
      { id: 'a', text: 'Small fish and squid', isCorrect: true },
      { id: 'b', text: 'Desert grass and leaves', isCorrect: false },
      { id: 'c', text: 'Apples and seeds', isCorrect: false },
    ],
    explanation:
      'Great job! Dolphins eat small fish and squid, and they often swim in groups to catch them.',
    arabicExplanation: 'ممتاز! تتغذى الدلافين على الأسماك الصغيرة والحبار.',
  },
  {
    id: 'oq3',
    question: 'Which sentence best describes a dolphin’s behaviour?',
    arabicQuestion: 'أي جملة تصف سلوك الدلفين بشكل أفضل؟',
    options: [
      { id: 'a', text: 'It walks slowly across open farms.', isCorrect: false },
      { id: 'b', text: 'It climbs tall mountains at night.', isCorrect: false },
      { id: 'c', text: 'It swims quickly and jumps playfully out of the water.', isCorrect: true },
    ],
    explanation:
      'Spot on! Behaviour describes how an animal moves and acts—swimming quickly and jumping playfully.',
    arabicExplanation: 'صحيح تماماً! السلوك يصف حركة الحيوان وأفعاله مثل السباحة السريعة والقفز.',
  },
];

export const MYSTERY_CHALLENGES: MysteryChallenge[] = [
  {
    id: 'chest-word',
    title: 'Treasure 1: Unlock a Vivid Word',
    prompt:
      'Which describing word paints the clearest picture of how a dolphin or horse moves?',
    arabicPrompt: 'أي كلمة وصفية ترسم أفضل صورة لحركة الدلفين أو الحصان؟',
    options: [
      { id: 'a', text: 'nice', isCorrect: false },
      { id: 'b', text: 'graceful', isCorrect: true },
      { id: 'c', text: 'thing', isCorrect: false },
    ],
    hint: 'Choose a specific descriptive adjective instead of a very general word like "nice".',
    rewardType: 'Descriptive Word',
    rewardTitle: 'graceful',
    rewardDetail:
      'Use "graceful" to describe an animal that moves smoothly and beautifully! Example: "The dolphin is a graceful swimmer."',
    rewardArabic: 'رشيق / أنيق الحركة — استخدمها لوصف الحيوان الذي يتحرك بجمال وسلاسة.',
    vocabToSave: 'graceful',
  },
  {
    id: 'chest-starter',
    title: 'Treasure 2: Unlock a Star Sentence Starter',
    prompt:
      'Which phrase works best to introduce an exciting special fact inside your paragraph?',
    arabicPrompt: 'أي عبارة مناسبة لتقديم حقيقة مدهشة داخل فقرتك؟',
    options: [
      { id: 'a', text: 'Amazingly, it can...', isCorrect: true },
      { id: 'b', text: 'Goodbye forever...', isCorrect: false },
      { id: 'c', text: 'My friend’s bike...', isCorrect: false },
    ],
    hint: 'Look for a linking word that signals something surprising and interesting!',
    rewardType: 'Sentence Starter',
    rewardTitle: 'Amazingly, it can ___!',
    rewardDetail:
      'Starting a detail sentence with "Amazingly," grabs your reader’s attention and earns extra vocabulary points.',
    rewardArabic: 'ومن المدهش أنه يستطيع... — عبارة رائعة لتقديم حقيقة مميزة عن حيوانك.',
    vocabToSave: 'Amazingly,',
  },
  {
    id: 'chest-fact',
    title: 'Treasure 3: Unlock a Surprising Animal Fact',
    prompt: 'What is the job of the last sentence in a descriptive paragraph?',
    arabicPrompt: 'ما وظيفة الجملة الأخيرة في الفقرة الوصفية؟',
    options: [
      { id: 'a', text: 'To start a completely different animal', isCorrect: false },
      { id: 'b', text: 'To share a final feeling or closing thought', isCorrect: true },
      { id: 'c', text: 'To list random numbers', isCorrect: false },
    ],
    hint: 'Remember the Orange block: Closing Sentences wrap up your paragraph with a warm final thought.',
    rewardType: 'Animal Fact',
    rewardTitle: 'Dolphins Sleep with One Eye Open!',
    rewardDetail:
      'Dolphins rest only half of their brain at a time so they can keep swimming safely and come up for air!',
    rewardArabic: 'حقيقة مدهشة: تنام الدلافين بنصف دماغها فقط وعين واحدة مفتوحة لتبقى آمنة أثناء السباحة!',
  },
];

export const ANIMAL_SPECIFIC_VOCAB: Record<string, VocabItem[]> = {
  dolphin: [
    { word: 'smooth grey body', arabic: 'جسم رمادي أملس', category: 'appearance' },
    { word: 'long nose', arabic: 'أنف طويل', category: 'appearance' },
    { word: 'strong fin', arabic: 'زعنفة قوية', category: 'appearance' },
    { word: 'powerful tail', arabic: 'ذيل قوي', category: 'appearance' },
    { word: 'Sea of Oman', arabic: 'بحر عُمان', category: 'habitat' },
    { word: 'warm ocean', arabic: 'المحيط الدافئ', category: 'habitat' },
    { word: 'small fish', arabic: 'الأسماك الصغيرة', category: 'food' },
    { word: 'squid', arabic: 'الحبار', category: 'food' },
    { word: 'jumps high', arabic: 'يقفز عالياً', category: 'behaviour' },
    { word: 'swims quickly', arabic: 'يسبح بسرعة', category: 'behaviour' },
    { word: 'intelligent', arabic: 'ذكي', category: 'behaviour' },
    { word: 'playful', arabic: 'مرح', category: 'behaviour' },
  ],
  oryx: [
    { word: 'bright white coat', arabic: 'فرو أبيض لامع', category: 'appearance' },
    { word: 'long straight horns', arabic: 'قرون طويلة مستقيمة', category: 'appearance' },
    { word: 'dark face markings', arabic: 'علامات داكنة على الوجه', category: 'appearance' },
    { word: 'strong legs', arabic: 'أرجل قوية', category: 'appearance' },
    { word: 'dry desert', arabic: 'الصحراء الجافة', category: 'habitat' },
    { word: 'Oman wildlife reserves', arabic: 'محميات عُمان الطبيعية', category: 'habitat' },
    { word: 'desert grass', arabic: 'عشب الصحراء', category: 'food' },
    { word: 'small shrubs', arabic: 'الشجيرات الصغيرة', category: 'food' },
    { word: 'survives without water', arabic: 'يتحمل العطش لأيام', category: 'behaviour' },
    { word: 'travels in herds', arabic: 'يتنقل في قطعان', category: 'behaviour' },
    { word: 'rare', arabic: 'نادر', category: 'behaviour' },
    { word: 'graceful', arabic: 'رشيق', category: 'behaviour' },
  ],
  turtle: [
    { word: 'hard green shell', arabic: 'قوقعة خضراء صلبة', category: 'appearance' },
    { word: 'strong flippers', arabic: 'زعانف قوية', category: 'appearance' },
    { word: 'patterned shell', arabic: 'قوقعة منقوشة', category: 'appearance' },
    { word: 'warm oceans', arabic: 'المحيطات الدافئة', category: 'habitat' },
    { word: 'sandy beaches in Oman', arabic: 'الشواطئ الرملية في عُمان', category: 'habitat' },
    { word: 'sea grass', arabic: 'أعشاب البحر', category: 'food' },
    { word: 'ocean plants', arabic: 'نباتات المحيط', category: 'food' },
    { word: 'swims gracefully', arabic: 'تسبح برشاقة', category: 'behaviour' },
    { word: 'peaceful', arabic: 'مسالمة', category: 'behaviour' },
    { word: 'gentle', arabic: 'لطيفة', category: 'behaviour' },
  ],
  cat: [
    { word: 'soft fur', arabic: 'فرو ناعم', category: 'appearance' },
    { word: 'bright eyes', arabic: 'عيون لامعة', category: 'appearance' },
    { word: 'long tail', arabic: 'ذيل طويل', category: 'appearance' },
    { word: 'small paws', arabic: 'كفوف صغيرة', category: 'appearance' },
    { word: 'homes and gardens', arabic: 'المنازل والحدائق', category: 'habitat' },
    { word: 'fish', arabic: 'السمك', category: 'food' },
    { word: 'cat food', arabic: 'طعام القطط', category: 'food' },
    { word: 'climbs quietly', arabic: 'تتسلق بهدوء', category: 'behaviour' },
    { word: 'playful', arabic: 'مرحة', category: 'behaviour' },
    { word: 'curious', arabic: 'فضولية', category: 'behaviour' },
  ],
  horse: [
    { word: 'shiny brown coat', arabic: 'شعر بني لامع', category: 'appearance' },
    { word: 'long flowing tail', arabic: 'ذيل طويل منساب', category: 'appearance' },
    { word: 'strong legs', arabic: 'أرجل قوية', category: 'appearance' },
    { word: 'farms and open fields', arabic: 'المزارع والحقول المفتوحة', category: 'habitat' },
    { word: 'grass and hay', arabic: 'العشب والقش', category: 'food' },
    { word: 'apples and carrots', arabic: 'التفاح والجزر', category: 'food' },
    { word: 'runs very fast', arabic: 'يركض بسرعة كبيرة', category: 'behaviour' },
    { word: 'loyal', arabic: 'وفيّ', category: 'behaviour' },
    { word: 'brave', arabic: 'شجاع', category: 'behaviour' },
    { word: 'graceful', arabic: 'رشيق', category: 'behaviour' },
  ],
  dog: [
    { word: 'fluffy coat', arabic: 'فرو كثيف', category: 'appearance' },
    { word: 'wagging tail', arabic: 'ذيل متحرك', category: 'appearance' },
    { word: 'homes and farms', arabic: 'المنازل والمزارع', category: 'habitat' },
    { word: 'meat and dog food', arabic: 'اللحم وطعام الكلاب', category: 'food' },
    { word: 'loyal', arabic: 'وفيّ', category: 'behaviour' },
    { word: 'active', arabic: 'نشيط', category: 'behaviour' },
    { word: 'protects families', arabic: 'يحمي العائلة', category: 'behaviour' },
  ],
  lion: [
    { word: 'golden mane', arabic: 'لبدة ذهبية', category: 'appearance' },
    { word: 'powerful paws', arabic: 'مخالب قوية', category: 'appearance' },
    { word: 'grasslands and savannah', arabic: 'السهول والسافانا', category: 'habitat' },
    { word: 'meat', arabic: 'اللحوم', category: 'food' },
    { word: 'brave', arabic: 'شجاع', category: 'behaviour' },
    { word: 'lives in prides', arabic: 'يعيش في مجموعات', category: 'behaviour' },
    { word: 'loud roar', arabic: 'زئير قوي', category: 'behaviour' },
  ],
  bird: [
    { word: 'colourful feathers', arabic: 'ريش ملوّن', category: 'appearance' },
    { word: 'light wings', arabic: 'أجنحة خفيفة', category: 'appearance' },
    { word: 'sharp beak', arabic: 'منقار حاد', category: 'appearance' },
    { word: 'trees and coasts', arabic: 'الأشجار والسواحل', category: 'habitat' },
    { word: 'seeds and fruits', arabic: 'البذور والفواكه', category: 'food' },
    { word: 'flies high', arabic: 'يطير عالياً', category: 'behaviour' },
    { word: 'sings sweetly', arabic: 'يغرّد بعذوبة', category: 'behaviour' },
  ],
};
