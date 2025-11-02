import { ComplexQuestion, Achievement, DailyChallengeTask, Skill, LetterInfo, NumberInfo, KidQuizQuestion, GrammarTopic, IdiomCategory, LeaderboardEntry, KidSong, PronunciationLesson, WordOfTheDay, PronunciationQuizQuestion } from './types';

export const LOCALIZATION_STRINGS: Record<string, Record<string, string>> = {
  en: {
    appName: "LingoAI",
    adultMode: "Adult Mode",
    kidMode: "Kid Mode",
    chooseMode: "Choose Your Learning Mode",
    placementTest: "Placement Test",
    placementIntro: "This comprehensive test will assess your grammar, reading, and listening skills to create the perfect learning plan for you.",
    startTest: "Take the Test",
    submit: "Submit",
    next: "Next",
    dashboard: "Dashboard",
    welcome: "Welcome",
    yourLevel: "Your Level",
    points: "Points",
    xp: "XP",
    level: "Level",
    learningPlan: "Your Learning Plan",
    reading: "Reading",
    writing: "Writing",
    listening: "Listening",
    speaking: "Speaking",
    achievements: "Achievements",
    favorites: "Favorites",
    settings: "Settings",
    readingDesc: "Improve your comprehension with interactive stories.",
    writingDesc: "Practice writing and get instant feedback from AI.",
    listeningDesc: "Enhance your listening skills with audio exercises.",
    speakingDesc: "Talk with our AI and build your confidence.",
    start: "Start",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    conversationWithAI: "Voice Conversation with AI",
    typeYourMessage: "Type your message...",
    send: "Send",
    storyTime: "Story Time",
    clickWordToTranslate: "Click on any word to translate it.",
    translation: "Translation",
    close: "Close",
    writeAboutTopic: "Write a short paragraph about your favorite holiday.",
    checkWriting: "Check Writing",
    feedback: "AI Feedback",
    correctedText: "Corrected Text",
    comingSoon: "Coming Soon!",
    listeningFeature: "This feature is under development. Stay tuned for exciting listening exercises!",
    selectAnswer: "Please select an answer",
    finalScore: "Your Final Score",
    levelSetTo: "Your level has been set to",
    continue: "Continue",
    hello: "Hello",
    dailyStreak: "Daily Streak",
    days: "days",
    listeningExercises: "Listening Exercises",
    listenAndType: "Listen to the sentence and type what you hear.",
    playAudio: "Play Audio",
    checkAnswer: "Check Answer",
    correct: "Correct!",
    incorrect: "Not quite. The correct answer was:",
    nextExercise: "Next Exercise",
    micPermission: "Microphone permission is needed to start a conversation.",
    startConversation: "Start Conversation",
    stopConversation: "Stop Conversation",
    you: "You",
    ai: "AI",
    startAsBeginner: "I'm new to English",
    startBeginnerDesc: "Start with the basics and build your foundation.",
    findMyLevel: "Find my level",
    findMyLevelDesc: "Take a short test to personalize your learning plan.",
    welcomeToTest: "Welcome!",
    readingSection: "Section: Reading Comprehension",
    grammarSection: "Section: Grammar",
    listeningSection: "Section: Listening & Spelling",
    typeYourAnswer: "Type your answer here...",
    readPassage: "Read the passage below and answer the question.",
    dailyChallenge: "Today's Challenge",
    challengeCompleted: "All challenges completed for today! Great job!",
    getNewTopics: "Get New Topics",
    generateStory: "Generate New Story",
    storyPromptPlaceholder: "e.g., a cat exploring Mars",
    generating: "Generating...",
    chooseScenario: "Choose a Scenario",
    freestyle: "Freestyle Conversation",
    scenario_coffee: "Order a coffee",
    scenario_directions: "Ask for directions",
    scenario_interview: "Job interview practice",
    myAchievements: "My Achievements",
    goal: "Goal",
    achievement_streakStarter_name: "Consistent Learner",
    achievement_pointCollector_name: "XP Collector",
    achievement_explorer_name: "Word Explorer",
    achievement_writingPro_name: "Aspiring Author",
    achievement_talkative_name: "Confident Speaker",
    achievement_streakStarter_desc: "Maintain a daily streak for 5 days.",
    achievement_pointCollector_desc: "Earn a total of 1000 XP.",
    achievement_explorer_desc: "Translate 25 different words in stories.",
    achievement_writingPro_desc: "Get feedback on 10 writing exercises.",
    achievement_talkative_desc: "Speak with the AI for 10 minutes.",
    challenge_Reading_desc: "Translate {goal} words in a story.",
    challenge_Writing_desc: "Check {goal} piece of writing.",
    challenge_Speaking_desc: "Talk with the AI for {goal} minute(s).",
    challenge_Listening_desc: "Complete {goal} listening exercises.",
    challenge_General_desc: "Earn {goal} XP from any activity.",
    completed: "Completed",
    reward: "Reward",
    welcomeMessage: "Welcome / مرحبًا",
    chooseLanguage: "Choose your language",
    learnLetters: "Learn Letters",
    learnNumbers: "Learn Numbers",
    back: "Back",
    tapLetter: "Tap a letter to learn!",
    tapNumber: "Tap a number to learn!",
    letters: "Letters",
    numbers: "Numbers",
    whatDoYouWantToLearn: "What do you want to learn today?",
    myFavorites: "My Favorites",
    noFavorites: "You haven't saved any words yet. Save words from stories to see them here!",
    flashcards: "Flashcards Mode",
    list: "List Mode",
    flip: "Flip",
    savedOn: "Saved on",
    delete: "Delete",
    saveToFavorites: "Save to Favorites",
    hearPronunciation: "Hear Pronunciation",
    weeklyGoal: "Weekly Goal",
    claimReward: "Claim Reward",
    weeklyGoalDesc: "Earn {goal} XP this week to get a bonus!",
    dailyBonus: "Daily Login Bonus!",
    dailyBonusDesc: "Thanks for learning with us today! Here's a small reward to get you started.",
    claim: "Claim",
    levelUp: "Level Up!",
    levelUpDesc: "Congratulations! You've reached Level {level}!",
    wordCount: "Word Count",
    learningPath: "Learning Path",
    quizTime: "Quiz Time!",
    coloringGame: "Coloring Game",
    pickAColor: "Pick a color!",
    quizIntro: "Let's check what you've learned!",
    whichIs: "Which one is the",
    greatJob: "Great job!",
    tryAgain: "Try again!",
    
    // Core Learning Sections
    grammar: "Grammar",
    pronunciation: "Pronunciation",
    idioms: "Idioms & Slang",
    leaderboard: "Leaderboard",
    exploreMore: "Explore More",
    grammarHub: "Grammar Hub",
    grammarHubDesc: "Master English grammar with lessons and quizzes.",
    pronunciationLab: "Pronunciation Lab",
    pronunciationLabDesc: "Improve your accent with AI-powered feedback.",
    idiomsDictionary: "Idioms Dictionary",
    idiomsDictionaryDesc: "Learn common slang and expressions.",
    leaderboards: "Leaderboards",
    leaderboardsDesc: "See how you rank against other learners.",
    selectTopic: "Select a Topic",
    explanation: "Explanation",
    quiz: "Quiz",
    tapToPractice: "Tap a sound to practice!",
    howToPronounce: "How to Pronounce",
    practice: "Practice",
    record: "Tap to Record",
    recording: "Recording...",
    analyzing: "Analyzing...",
    yourScore: "Your Score",
    feedbackOnPronunciation: "Feedback",
    trySaying: "Try saying the word:",
    searchIdioms: "Search idioms...",
    noResults: "No results found.",
    daily: "Daily",
    weekly: "Weekly",
    allTime: "All Time",
    rank: "Rank",
    player: "Player",
    profile: "Profile",
    appSettings: "App Settings",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    interfaceLanguage: "Interface Language",
    songsAndRhymes: "Songs & Rhymes",
    singAlong: "Sing Along!",
    
    // Grammar Topics
    grammar_tenses_title: "Present Tenses",
    grammar_tenses_explanation: "The Present Simple is used for habits and facts (I play). The Present Continuous is for actions happening now (I am playing).",
    grammar_articles_title: "Articles (A, An, The)",
    grammar_articles_explanation: "'A' and 'an' are for general, singular nouns (a cat, an apple). 'The' is for specific nouns (the cat we saw yesterday).",

    // Kid Songs
    song_twinkle_title: "Twinkle, Twinkle, Little Star",
    song_mary_lamb_title: "Mary Had a Little Lamb",

    // New Pronunciation Lab
    letterSounds: "Letter Sounds",
    digraphsBlends: "Digraphs & Blends",
    pronunciationRules: "Pronunciation Rules",
    practiceThisWord: "Practice This Word",
    translate: "Translate",
    mouthShape: "Mouth Shape",
    slow: "Slow",
    normal: "Normal",
    addToPractice: "Add to Practice List",
    practiceList: "My Practice List",
    noPracticeWords: "Words you add for practice will appear here.",
    learningAccent: "Learning Accent",
    usAccent: "American",
    ukAccent: "British",
    minimalPairs: "Minimal Pairs",
    vowelFamilies: "Vowel Families",
    pronunciationQuiz: "Pronunciation Quiz",
    listenToTheSound: "Listen to the sound",

    // Word of the Day
    wordOfTheDay: "Word of the Day",
    
    // Reading Quiz
    testYourUnderstanding: "Test Your Understanding",
    readingQuiz: "Reading Quiz",
    
    // Kid's Word Matching Game
    wordMatchingGame: "Word Matching",
    matchTheWord: "Match the word to the picture!",
    playAgain: "Play Again",

    // Idiom Categories
    idiom_cat_restaurant_title: "In a Restaurant",
    idiom_cat_travel_title: "Travel & Airport",
    idiom_cat_hotel_title: "At the Hotel",
    idiom_cat_shopping_title: "Shopping",
    idiom_cat_business_title: "Business & Work",
    idiom_cat_health_title: "Health & Hospital",
    idiom_cat_social_title: "Socializing",
    idiom_cat_feelings_title: "Feelings & Emotions",
    idiom_cat_money_title: "Money",
    idiom_cat_time_title: "Time",
    idiom_cat_weather_title: "Weather",
    idiom_cat_sports_title: "Sports",
    idiom_cat_education_title: "Education",
    idiom_cat_technology_title: "Technology",
    idiom_cat_food_title: "Food",

    // Restaurant Idioms
    "A bite to eat": "A quick meal or snack.",
    "A bite to eat_ex": "Let's grab a bite to eat before the movie.",
    "My treat": "I will pay the bill.",
    "My treat_ex": "Don't worry about the check, it's my treat.",
    "Doggy bag": "A bag to take home leftover food.",
    "Doggy bag_ex": "Could I get a doggy bag for this, please?",
    "Table for two": "A reservation for two people.",
    "Table for two_ex": "Hi, we have a reservation for a table for two.",
    "The usual": "The thing I usually order.",
    "The usual_ex": "I'll just have the usual, thanks.",

    // Travel Idioms
    "Hit the road": "To start a journey.",
    "Hit the road_ex": "We should hit the road early to avoid traffic.",
    "Travel light": "To travel with very little luggage.",
    "Travel light_ex": "I always try to travel light, so I only take one small bag.",
    "Off the beaten track": "A place that is not well-known or popular with tourists.",
    "Off the beaten track_ex": "We found a beautiful beach off the beaten track.",
    "Red-eye flight": "A flight that departs late at night and arrives early in the morning.",
    "Red-eye flight_ex": "I took a red-eye flight to New York and I'm so tired.",
    "Live out of a suitcase": "To live in several places for a short time, with only the belongings in your suitcase.",
    "Live out of a suitcase_ex": "As a consultant, I'm always on the move, living out of a suitcase.",

    // Business Idioms
    "On the same page": "To be in agreement or have the same understanding.",
    "On the same page_ex": "Before we continue, let's make sure we are all on the same page.",
    "Think outside the box": "To think creatively and unconventionally.",
    "Think outside the box_ex": "To solve this problem, we need to think outside the box.",
    "Get the ball rolling": "To start a project or process.",
    "Get the ball rolling_ex": "Let's get the ball rolling on this new marketing campaign.",
    "Cut corners": "To do something in the cheapest or easiest way, often sacrificing quality.",
    "Cut corners_ex": "The company went bankrupt because they were always cutting corners on safety.",
    "Back to the drawing board": "To start over again after a plan or idea has failed.",
    "Back to the drawing board_ex": "Our proposal was rejected, so it's back to the drawing board.",
    
    // Health Idioms
    "Under the weather": "Feeling slightly ill.",
    "Under the weather_ex": "I'm feeling a bit under the weather today, so I'm staying home.",
    "A clean bill of health": "A report stating that someone is healthy.",
    "A clean bill of health_ex": "After my check-up, the doctor gave me a clean bill of health.",
    "On the mend": "Recovering or getting better.",
    "On the mend_ex": "She was very sick, but she's on the mend now.",
    "Get a check-up": "To have a medical examination.",
    "Get a check-up_ex": "You should get a check-up at least once a year.",
    "A splitting headache": "A very severe headache.",
    "A splitting headache_ex": "I woke up with a splitting headache this morning.",

    // Socializing Idioms
    "Break the ice": "To initiate conversation in a social setting.",
    "Break the ice_ex": "He told a joke to break the ice at the party.",
    "Get along with": "To have a good, friendly relationship with someone.",
    "Get along with_ex": "I get along with all of my colleagues.",
    "Catch up": "To talk to someone you haven't seen in a while to find out their news.",
    "Catch up_ex": "Let's meet for coffee and catch up soon.",
    "Hang out": "To spend time relaxing or socializing informally.",
    "Hang out_ex": "We usually hang out at the park on weekends.",
    "A social butterfly": "A person who is very social and enjoys meeting new people.",
    "A social butterfly_ex": "My sister is a real social butterfly; she knows everyone in town.",
    
    // Hotel Idioms
    "Check in": "To register your arrival at a hotel.",
    "Check in_ex": "We need to check in before 3 PM.",
    "Check out": "To leave and pay for your stay at a hotel.",
    "Check out_ex": "We have to check out of the room by 11 AM.",
    "Room service": "Service that provides food and drink to guests in their rooms.",
    "Room service_ex": "Let's just order room service tonight.",
    "A single room": "A hotel room for one person.",
    "A single room_ex": "I'd like to book a single room for two nights.",
    "A double room": "A hotel room for two people, usually with one large bed.",
    "A double room_ex": "They shared a double room with a view of the sea.",

    // Shopping Idioms
    "Window shopping": "Looking at goods in store windows without buying anything.",
    "Window shopping_ex": "We spent the afternoon just window shopping.",
    "Shop till you drop": "To shop for a very long time.",
    "Shop till you drop_ex": "She loves the sales and is ready to shop till you drop.",
    "A rip-off": "Something that is overpriced.",
    "A rip-off_ex": "The tickets were a complete rip-off.",
    "Bargain hunting": "Searching for goods at low prices.",
    "Bargain hunting_ex": "I love bargain hunting at flea markets.",
    "Fit like a glove": "To fit perfectly.",
    "Fit like a glove_ex": "This new jacket fits like a glove.",

    // Feelings Idioms
    "On cloud nine": "Extremely happy.",
    "On cloud nine_ex": "He was on cloud nine after winning the lottery.",
    "Down in the dumps": "Feeling sad or depressed.",
    "Down in the dumps_ex": "She's been a bit down in the dumps since she lost her job.",
    "Butterflies in my stomach": "Feeling nervous.",
    "Butterflies in my stomach_ex": "I always get butterflies in my stomach before a presentation.",
    "Scared to death": "Very frightened.",
    "Scared to death_ex": "I was scared to death when I heard that noise.",
    "Head over heels": "Deeply in love.",
    "Head over heels_ex": "They are head over heels for each other.",

    // Money Idioms
    "Cost an arm and a leg": "To be very expensive.",
    "Cost an arm and a leg_ex": "That new car must have cost an arm and a leg.",
    "Make ends meet": "To have just enough money to pay for the things you need.",
    "Make ends meet_ex": "It's hard to make ends meet on such a small salary.",
    "Bread and butter": "A person's main source of income.",
    "Bread and butter_ex": "Teaching is my bread and butter.",
    "Save for a rainy day": "To save money for a time when it might be needed unexpectedly.",
    "Save for a rainy day_ex": "I always put some money aside to save for a rainy day.",
    "Cash cow": "A product or business that generates a steady return of profits.",
    "Cash cow_ex": "Their new app has become a real cash cow.",

    // Time Idioms
    "Once in a blue moon": "Very rarely.",
    "Once in a blue moon_ex": "I only see my old friends once in a blue moon.",
    "Beat the clock": "To finish something before the deadline.",
    "Beat the clock_ex": "We worked hard to beat the clock and submit the project on time.",
    "In the nick of time": "At the very last moment.",
    "In the nick of time_ex": "The ambulance arrived in the nick of time.",
    "Kill time": "To do something to occupy yourself while waiting.",
    "Kill time_ex": "I read a magazine to kill time while I was waiting.",
    "Time flies": "Time passes very quickly.",
    "Time flies_ex": "Time flies when you're having fun.",

    // Weather Idioms
    "Raining cats and dogs": "Raining very heavily.",
    "Raining cats and dogs_ex": "Don't forget your umbrella, it's raining cats and dogs outside.",
    "A storm in a teacup": "A lot of fuss about something unimportant.",
    "A storm in a teacup_ex": "Their argument was just a storm in a teacup.",
    "Calm before the storm": "A period of peace before a time of trouble.",
    "Calm before the storm_ex": "The quiet office felt like the calm before the storm of the big deadline.",
    "Come rain or shine": "Whatever happens.",
    "Come rain or shine_ex": "I'll be at the game, come rain or shine.",
    "Every cloud has a silver lining": "There is something good in every bad situation.",
    "Every cloud has a silver lining_ex": "I was sad to lose my job, but every cloud has a silver lining, and now I can travel.",
    
    // Sports Idioms
    "The ball is in your court": "It is your turn to make a move or decision.",
    "The ball is in your court_ex": "I've done all I can, now the ball is in your court.",
    "A long shot": "Something that has a very low probability of happening.",
    "A long shot_ex": "Winning the championship is a long shot, but we'll try.",
    "Get a head start": "To start before everyone else.",
    "Get a head start_ex": "Let's wake up early to get a head start on our trip.",
    "Neck and neck": "Level with each other and equally likely to win.",
    "Neck and neck_ex": "The two runners were neck and neck in the final lap.",
    "Throw in the towel": "To give up or admit defeat.",
    "Throw in the towel_ex": "After hours of trying, he finally threw in the towel.",

    // Education Idioms
    "Learn by heart": "To memorize something perfectly.",
    "Learn by heart_ex": "I have to learn this poem by heart for the test.",
    "Pass with flying colors": "To pass an exam with a very high score.",
    "Pass with flying colors_ex": "She passed her final exams with flying colors.",
    "Hit the books": "To study hard.",
    "Hit the books_ex": "I need to hit the books this weekend for my exam on Monday.",
    "School of hard knocks": "Learning from difficult life experiences.",
    "School of hard knocks_ex": "He didn't go to college, but he graduated from the school of hard knocks.",
    "Teacher's pet": "A student who is favored by the teacher.",
    "Teacher's pet_ex": "He's the teacher's pet because he always does his homework.",

    // Technology Idioms
    "On the same wavelength": "To think in a similar way and understand each other well.",
    "On the same wavelength_ex": "My colleague and I are always on the same wavelength.",
    "Pull the plug": "To stop or end a project.",
    "Pull the plug_ex": "They had to pull the plug on the new software due to budget cuts.",
    "Bells and whistles": "Extra, often unnecessary, features.",
    "Bells and whistles_ex": "I want a simple phone, without all the bells and whistles.",
    "A well-oiled machine": "Something that functions very well.",
    "A well-oiled machine_ex": "Our team works together like a well-oiled machine.",
    "Get your wires crossed": "To have a misunderstanding.",
    "Get your wires crossed_ex": "I think we got our wires crossed; I was waiting at a different cafe.",

    // Food Idioms
    "Piece of cake": "Something very easy to do.",
    "Piece of cake_ex": "The exam was a piece of cake.",
    "Spill the beans": "To reveal a secret.",
    "Spill the beans_ex": "Come on, spill the beans! What's the surprise?",
    "A hot potato": "A controversial or difficult issue.",
    "A hot potato_ex": "The topic of a new tax is a political hot potato.",
    "Full of beans": "To have a lot of energy.",
    "Full of beans_ex": "The children are always full of beans after their nap.",
    "Apple of my eye": "A person who is cherished above all others.",
    "Apple of my eye_ex": "His youngest daughter is the apple of his eye.",

    // Settings
    "changeLanguage": "Change Language",
    "resetApp": "Reset App",
    "resetAppConfirm": "Are you sure? This will delete all your progress.",
  },
  ar: {
    appName: "LingoAI",
    adultMode: "وضع البالغين",
    kidMode: "وضع الأطفال",
    chooseMode: "اختر وضع التعلم الخاص بك",
    placementTest: "اختبار تحديد المستوى",
    placementIntro: "سيقوم هذا الاختبار الشامل بتقييم مهاراتك في القواعد والقراءة والاستماع لإنشاء الخطة التعليمية المثالية لك.",
    startTest: "ابدأ الاختبار",
    submit: "إرسال",
    next: "التالي",
    dashboard: "الرئيسية",
    welcome: "أهلاً بك",
    yourLevel: "مستواك",
    points: "نقاط",
    xp: "خبرة",
    level: "المستوى",
    learningPlan: "خطتك التعليمية",
    reading: "القراءة",
    writing: "الكتابة",
    listening: "الاستماع",
    speaking: "المحادثة",
    achievements: "الإنجازات",
    favorites: "المفضلة",
    settings: "الإعدادات",
    readingDesc: "حسّن فهمك مع القصص التفاعلية.",
    writingDesc: "تمرن على الكتابة واحصل على تقييم فوري من الذكاء الاصطناعي.",
    listeningDesc: "عزز مهارات الاستماع لديك بتمارين صوتية.",
    speakingDesc: "تحدث مع الذكاء الاصطناعي وابنِ ثقتك بنفسك.",
    start: "ابدأ",
    beginner: "مبتدئ",
    intermediate: "متوسط",
    advanced: "متقدم",
    conversationWithAI: "محادثة صوتية مع الذكاء الاصطناعي",
    typeYourMessage: "اكتب رسالتك...",
    send: "إرسال",
    storyTime: "وقت القصة",
    clickWordToTranslate: "انقر على أي كلمة لترجمتها.",
    translation: "الترجمة",
    close: "إغلاق",
    writeAboutTopic: "اكتب فقرة قصيرة عن عطلتك المفضلة.",
    checkWriting: "تحقق من الكتابة",
    feedback: "تقييم الذكاء الاصطناعي",
    correctedText: "النص المصحح",
    comingSoon: "قريباً!",
    listeningFeature: "هذه الميزة قيد التطوير. ترقبوا تمارين استماع شيقة!",
    selectAnswer: "الرجاء تحديد إجابة",
    finalScore: "نتيجتك النهائية",
    levelSetTo: "تم تحديد مستواك إلى",
    continue: "متابعة",
    hello: "مرحباً",
    dailyStreak: "الحماس اليومي",
    days: "أيام",
    listeningExercises: "تمارين الاستماع",
    listenAndType: "استمع إلى الجملة واكتب ما تسمعه.",
    playAudio: "تشغيل الصوت",
    checkAnswer: "تحقق من الإجابة",
    correct: "صحيح!",
    incorrect: "ليس تماماً. الإجابة الصحيحة كانت:",
    nextExercise: "التمرين التالي",
    micPermission: "تحتاج إلى إذن استخدام الميكروفون لبدء المحادثة.",
    startConversation: "ابدأ المحادثة",
    stopConversation: "أوقف المحادثة",
    you: "أنت",
    ai: "الذكاء الاصطناعي",
    startAsBeginner: "أنا مبتدئ في اللغة الإنجليزية",
    startBeginnerDesc: "ابدأ بالأساسيات وقم ببناء قاعدتك.",
    findMyLevel: "اكتشف مستواي",
    findMyLevelDesc: "أجرِ اختبارًا قصيرًا لتخصيص خطتك التعليمية.",
    welcomeToTest: "أهلاً بك!",
    readingSection: "قسم: فهم المقروء",
    grammarSection: "قسم: القواعد",
    listeningSection: "قسم: الاستماع والإملاء",
    typeYourAnswer: "اكتب إجابتك هنا...",
    readPassage: "اقرأ المقطع أدناه وأجب عن السؤال.",
    dailyChallenge: "تحدي اليوم",
    challengeCompleted: "لقد أكملت جميع تحديات اليوم! عمل رائع!",
    getNewTopics: "مواضيع جديدة",
    generateStory: "أنشئ قصة جديدة",
    storyPromptPlaceholder: "مثال: قطة تستكشف المريخ",
    generating: "جاري الإنشاء...",
    chooseScenario: "اختر سيناريو",
    freestyle: "محادثة حرة",
    scenario_coffee: "اطلب قهوة",
    scenario_directions: "اسأل عن الاتجاهات",
    scenario_interview: "تدريب على مقابلة عمل",
    myAchievements: "إنجازاتي",
    goal: "الهدف",
    achievement_streakStarter_name: "المتعلم المثابر",
    achievement_pointCollector_name: "جامع الخبرة",
    achievement_explorer_name: "مستكشف الكلمات",
    achievement_writingPro_name: "المؤلف الطموح",
    achievement_talkative_name: "المتحدث الواثق",
    achievement_streakStarter_desc: "حافظ على حماس يومي لمدة 5 أيام.",
    achievement_pointCollector_desc: "اجمع ما مجموعه 1000 نقطة خبرة.",
    achievement_explorer_desc: "ترجم 25 كلمة مختلفة في القصص.",
    achievement_writingPro_desc: "احصل على تقييم لـ 10 تمارين كتابية.",
    achievement_talkative_desc: "تحدث مع الذكاء الاصطناعي لمدة 10 دقائق.",
    challenge_Reading_desc: "ترجم {goal} كلمات في قصة.",
    challenge_Writing_desc: "تحقق من {goal} قطعة كتابية.",
    challenge_Speaking_desc: "تحدث مع الذكاء الاصطناعي لمدة {goal} دقيقة.",
    challenge_Listening_desc: "أكمل {goal} تمارين استماع.",
    challenge_General_desc: "اجمع {goal} نقطة خبرة من أي نشاط.",
    completed: "مكتمل",
    reward: "مكافأة",
    welcomeMessage: "مرحبًا / Welcome",
    chooseLanguage: "اختر لغتك",
    learnLetters: "تعلم الحروف",
    learnNumbers: "تعلم الأرقام",
    back: "رجوع",
    tapLetter: "اضغط على حرف لتتعلمه!",
    tapNumber: "اضغط على رقم لتتعلمه!",
    letters: "الحروف",
    numbers: "الأرقام",
    whatDoYouWantToLearn: "ماذا تريد أن تتعلم اليوم؟",
    myFavorites: "مفضلتي",
    noFavorites: "لم تقم بحفظ أي كلمات بعد. احفظ الكلمات من القصص لرؤيتها هنا!",
    flashcards: "وضع البطاقات",
    list: "وضع القائمة",
    flip: "اقلب",
    savedOn: "حُفظ في",
    delete: "حذف",
    saveToFavorites: "حفظ إلى المفضلة",
    hearPronunciation: "اسمع النطق",
    weeklyGoal: "الهدف الأسبوعي",
    claimReward: "احصل على المكافأة",
    weeklyGoalDesc: "اجمع {goal} نقطة خبرة هذا الأسبوع لتحصل على مكافأة!",
    dailyBonus: "مكافأة الدخول اليومي!",
    dailyBonusDesc: "شكرًا لتعلمك معنا اليوم! إليك مكافأة صغيرة لتبدأ بها.",
    claim: "احصل عليها",
    levelUp: "ترقية المستوى!",
    levelUpDesc: "تهانينا! لقد وصلت إلى المستوى {level}!",
    wordCount: "عدد الكلمات",
    learningPath: "مسار التعلم",
    quizTime: "وقت الاختبار!",
    coloringGame: "لعبة التلوين",
    pickAColor: "اختر لونًا!",
    quizIntro: "هيا نختبر ما تعلمته!",
    whichIs: "أي واحدة هي",
    greatJob: "عمل رائع!",
    tryAgain: "حاول مرة أخرى!",
    
    // Core Learning Sections
    grammar: "القواعد",
    pronunciation: "النطق",
    idioms: "المصطلحات",
    leaderboard: "لوحة الصدارة",
    exploreMore: "استكشف المزيد",
    grammarHub: "مركز القواعد",
    grammarHubDesc: "أتقن قواعد اللغة الإنجليزية مع الدروس والاختبارات.",
    pronunciationLab: "مختبر النطق",
    pronunciationLabDesc: "حسّن لهجتك بتقييم من الذكاء الاصطناعي.",
    idiomsDictionary: "قاموس المصطلحات",
    idiomsDictionaryDesc: "تعلم العبارات العامية والاصطلاحية الشائعة.",
    leaderboards: "لوحات الصدارة",
    leaderboardsDesc: "شاهد ترتيبك بين المتعلمين الآخرين.",
    selectTopic: "اختر موضوعًا",
    explanation: "الشرح",
    quiz: "اختبار",
    tapToPractice: "اضغط على صوت للتمرن!",
    howToPronounce: "كيفية النطق",
    practice: "تمرن",
    record: "انقر للتسجيل",
    recording: "جاري التسجيل...",
    analyzing: "جاري التحليل...",
    yourScore: "نتيجتك",
    feedbackOnPronunciation: "التقييم",
    trySaying: "حاول نطق الكلمة:",
    searchIdioms: "ابحث عن مصطلحات...",
    noResults: "لم يتم العثور على نتائج.",
    daily: "يومي",
    weekly: "أسبوعي",
    allTime: "الإجمالي",
    rank: "الترتيب",
    player: "اللاعب",
    profile: "الملف الشخصي",
    appSettings: "إعدادات التطبيق",
    darkMode: "الوضع الداكن",
    lightMode: "الوضع الفاتح",
    interfaceLanguage: "لغة الواجهة",
    songsAndRhymes: "أغاني وأناشيد",
    singAlong: "غنِّ معنا!",
    
    // Grammar Topics
    grammar_tenses_title: "الأزمنة الحاضرة",
    grammar_tenses_explanation: "يستخدم المضارع البسيط للعادات والحقائق (I play). يستخدم المضارع المستمر للأفعال التي تحدث الآن (I am playing).",
    grammar_articles_title: "أدوات التعريف (A, An, The)",
    grammar_articles_explanation: "تستخدم 'A' و 'an' للأسماء العامة والمفردة (a cat, an apple). تستخدم 'The' للأسماء المحددة (the cat we saw yesterday).",

    // Kid Songs
    song_twinkle_title: "توينكل، توينكل، يا نجمة",
    song_mary_lamb_title: "كان عند ماري حمل صغير",
    
    // New Pronunciation Lab
    letterSounds: "أصوات الحروف",
    digraphsBlends: "الحروف المركبة",
    pronunciationRules: "قواعد النطق",
    practiceThisWord: "تمرن على هذه الكلمة",
    translate: "ترجمة",
    mouthShape: "شكل الفم",
    slow: "بطيء",
    normal: "عادي",
    addToPractice: "أضف للتدريب",
    practiceList: "قائمة التدريب",
    noPracticeWords: "الكلمات التي تضيفها للتدريب ستظهر هنا.",
    learningAccent: "اللهجة",
    usAccent: "الأمريكية",
    ukAccent: "البريطانية",
    minimalPairs: "الأصوات المتشابهة",
    vowelFamilies: "عائلات الحروف المتحركة",
    pronunciationQuiz: "اختبار النطق",
    listenToTheSound: "استمع إلى الصوت",

    // Word of the Day
    wordOfTheDay: "كلمة اليوم",

    // Reading Quiz
    testYourUnderstanding: "اختبر فهمك",
    readingQuiz: "اختبار القراءة",
    
    // Kid's Word Matching Game
    wordMatchingGame: "لعبة المطابقة",
    matchTheWord: "طابق الكلمة بالصورة!",
    playAgain: "العب مرة أخرى",

    // Idiom Categories
    idiom_cat_restaurant_title: "في المطعم",
    idiom_cat_travel_title: "السفر والمطار",
    idiom_cat_hotel_title: "في الفندق",
    idiom_cat_shopping_title: "التسوق",
    idiom_cat_business_title: "العمل والأعمال",
    idiom_cat_health_title: "الصحة والمستشفى",
    idiom_cat_social_title: "التواصل الاجتماعي",
    idiom_cat_feelings_title: "المشاعر والأحاسيس",
    idiom_cat_money_title: "المال",
    idiom_cat_time_title: "الوقت",
    idiom_cat_weather_title: "الطقس",
    idiom_cat_sports_title: "الرياضة",
    idiom_cat_education_title: "التعليم",
    idiom_cat_technology_title: "التكنولوجيا",
    idiom_cat_food_title: "الطعام",

    // Restaurant Idioms
    "A bite to eat": "وجبة سريعة أو خفيفة.",
    "A bite to eat_ex": "دعنا نأخذ وجبة سريعة قبل الفيلم.",
    "My treat": "أنا سأدفع الفاتورة.",
    "My treat_ex": "لا تقلق بشأن الحساب، إنه على حسابي.",
    "Doggy bag": "كيس لأخذ الطعام المتبقي إلى المنزل.",
    "Doggy bag_ex": "هل يمكنني الحصول على كيس للطعام المتبقي، من فضلك؟",
    "Table for two": "حجز لشخصين.",
    "Table for two_ex": "مرحباً، لدينا حجز طاولة لشخصين.",
    "The usual": "الشيء الذي أطلبه عادة.",
    "The usual_ex": "سآخذ الطلب المعتاد، شكرًا.",

    // Travel Idioms
    "Hit the road": "بدء رحلة.",
    "Hit the road_ex": "يجب أن نبدأ رحلتنا مبكراً لتجنب الزحام.",
    "Travel light": "السفر بأمتعة قليلة جداً.",
    "Travel light_ex": "أحاول دائماً السفر بأمتعة خفيفة، لذلك آخذ حقيبة صغيرة واحدة فقط.",
    "Off the beaten track": "مكان غير معروف جيداً أو لا يحظى بشعبية بين السياح.",
    "Off the beaten track_ex": "وجدنا شاطئاً جميلاً بعيداً عن الأماكن السياحية المعتادة.",
    "Red-eye flight": "رحلة جوية تغادر في وقت متأخر من الليل وتصل في الصباح الباكر.",
    "Red-eye flight_ex": "أخذت رحلة ليلية إلى نيويورك وأنا متعب جداً.",
    "Live out of a suitcase": "العيش في عدة أماكن لفترة قصيرة، مع الممتلكات الموجودة في حقيبتك فقط.",
    "Live out of a suitcase_ex": "كمستشار، أنا دائمًا في حالة تنقل، أعيش من حقيبتي.",

    // Business Idioms
    "On the same page": "أن تكون متفقاً أو لديك نفس الفهم.",
    "On the same page_ex": "قبل أن نكمل، دعونا نتأكد من أننا جميعاً على نفس الصفحة.",
    "Think outside the box": "التفكير بطريقة إبداعية وغير تقليدية.",
    "Think outside the box_ex": "لحل هذه المشكلة، نحتاج إلى التفكير خارج الصندوق.",
    "Get the ball rolling": "بدء مشروع أو عملية.",
    "Get the ball rolling_ex": "دعونا نبدأ العمل على هذه الحملة التسويقية الجديدة.",
    "Cut corners": "القيام بشيء بأرخص أو أسهل طريقة، غالباً على حساب الجودة.",
    "Cut corners_ex": "أفلست الشركة لأنهم كانوا دائمًا يختصرون في إجراءات السلامة.",
    "Back to the drawing board": "البدء من جديد بعد فشل خطة أو فكرة.",
    "Back to the drawing board_ex": "تم رفض اقتراحنا، لذا حان الوقت للعودة إلى نقطة البداية.",
    
    // Health Idioms
    "Under the weather": "الشعور بالمرض قليلاً.",
    "Under the weather_ex": "أشعر ببعض التوعك اليوم، لذلك سأبقى في المنزل.",
    "A clean bill of health": "تقرير يفيد بأن شخصاً ما يتمتع بصحة جيدة.",
    "A clean bill of health_ex": "بعد الفحص، أعطاني الطبيب شهادة صحية كاملة.",
    "On the mend": "في طور الشفاء أو التحسن.",
    "On the mend_ex": "كانت مريضة جداً، لكنها تتحسن الآن.",
    "Get a check-up": "إجراء فحص طبي.",
    "Get a check-up_ex": "يجب أن تجري فحصاً طبياً مرة واحدة في السنة على الأقل.",
    "A splitting headache": "صداع شديد جداً.",
    "A splitting headache_ex": "استيقظت هذا الصباح وأنا أعاني من صداع رهيب.",

    // Socializing Idioms
    "Break the ice": "بدء محادثة في بيئة اجتماعية.",
    "Break the ice_ex": "ألقى نكتة لكسر الجليد في الحفلة.",
    "Get along with": "أن تكون لديك علاقة جيدة وودية مع شخص ما.",
    "Get along with_ex": "أنا على وفاق مع جميع زملائي.",
    "Catch up": "التحدث مع شخص لم تره منذ فترة لمعرفة أخباره.",
    "Catch up_ex": "دعنا نلتقي لتناول القهوة ونتحدث قريباً.",
    "Hang out": "قضاء الوقت في الاسترخاء أو التواصل الاجتماعي بشكل غير رسمي.",
    "Hang out_ex": "عادة ما نقضي وقتاً في الحديقة في عطلات نهاية الأسبوع.",
    "A social butterfly": "شخص اجتماعي جداً ويستمتع بلقاء أناس جدد.",
    "A social butterfly_ex": "أختي فراشة اجتماعية حقيقية؛ إنها تعرف كل شخص في المدينة.",
    
    // Hotel Idioms
    "Check in": "تسجيل الوصول في الفندق.",
    "Check in_ex": "يجب أن نسجل وصولنا قبل الساعة 3 مساءً.",
    "Check out": "المغادرة ودفع فاتورة الإقامة في الفندق.",
    "Check out_ex": "علينا أن نغادر الغرفة بحلول الساعة 11 صباحًا.",
    "Room service": "خدمة توفر الطعام والشراب للنزلاء في غرفهم.",
    "Room service_ex": "دعنا نطلب خدمة الغرف الليلة.",
    "A single room": "غرفة فندقية لشخص واحد.",
    "A single room_ex": "أود حجز غرفة مفردة لليلتين.",
    "A double room": "غرفة فندقية لشخصين، عادة بسرير واحد كبير.",
    "A double room_ex": "تشاركا في غرفة مزدوجة تطل على البحر.",

    // Shopping Idioms
    "Window shopping": "النظر إلى البضائع في نوافذ المتاجر دون شراء أي شيء.",
    "Window shopping_ex": "قضينا فترة ما بعد الظهر في مشاهدة الواجهات فقط.",
    "Shop till you drop": "التسوق لفترة طويلة جدًا.",
    "Shop till you drop_ex": "إنها تحب التخفيضات ومستعدة للتسوق حتى الإرهاق.",
    "A rip-off": "شيء باهظ الثمن.",
    "A rip-off_ex": "كانت التذاكر باهظة الثمن بشكل مبالغ فيه.",
    "Bargain hunting": "البحث عن سلع بأسعار منخفضة.",
    "Bargain hunting_ex": "أحب البحث عن الصفقات في أسواق السلع المستعملة.",
    "Fit like a glove": "أن يناسب تمامًا.",
    "Fit like a glove_ex": "هذه السترة الجديدة تناسبني تمامًا.",

    // Feelings Idioms
    "On cloud nine": "سعيد للغاية.",
    "On cloud nine_ex": "كان في قمة السعادة بعد فوزه باليانصيب.",
    "Down in the dumps": "الشعور بالحزن أو الاكتئاب.",
    "Down in the dumps_ex": "كانت حزينة بعض الشيء منذ أن فقدت وظيفتها.",
    "Butterflies in my stomach": "الشعور بالتوتر.",
    "Butterflies in my stomach_ex": "دائماً ما أشعر بالتوتر قبل تقديم عرض تقديمي.",
    "Scared to death": "خائف جدا.",
    "Scared to death_ex": "شعرت بالخوف الشديد عندما سمعت تلك الضوضاء.",
    "Head over heels": "مغرم بشدة.",
    "Head over heels_ex": "إنهما مغرمان ببعضهما البعض.",

    // Money Idioms
    "Cost an arm and a leg": "أن يكون مكلفًا للغاية.",
    "Cost an arm and a leg_ex": "لا بد أن تلك السيارة الجديدة كلفت ثروة.",
    "Make ends meet": "أن يكون لديك ما يكفي من المال لدفع ثمن ما تحتاجه.",
    "Make ends meet_ex": "من الصعب تغطية النفقات بهذا الراتب الضئيل.",
    "Bread and butter": "المصدر الرئيسي لدخل الشخص.",
    "Bread and butter_ex": "التدريس هو مصدر رزقي.",
    "Save for a rainy day": "توفير المال لوقت قد تكون فيه حاجة غير متوقعة.",
    "Save for a rainy day_ex": "دائماً ما أضع بعض المال جانباً لوقت الشدة.",
    "Cash cow": "منتج أو عمل يدر أرباحًا ثابتة.",
    "Cash cow_ex": "أصبح تطبيقهم الجديد مصدر دخل كبير.",

    // Time Idioms
    "Once in a blue moon": "نادرا جدا.",
    "Once in a blue moon_ex": "أرى أصدقائي القدامى نادرًا جدًا.",
    "Beat the clock": "إنهاء شيء ما قبل الموعد النهائي.",
    "Beat the clock_ex": "عملنا بجد لإنهاء المشروع في الوقت المحدد.",
    "In the nick of time": "في آخر لحظة.",
    "In the nick of time_ex": "وصلت سيارة الإسعاف في آخر لحظة.",
    "Kill time": "القيام بشيء ما لشغل نفسك أثناء الانتظار.",
    "Kill time_ex": "قرأت مجلة لتمضية الوقت أثناء الانتظار.",
    "Time flies": "الوقت يمر بسرعة كبيرة.",
    "Time flies_ex": "الوقت يطير عندما تستمتع.",

    // Weather Idioms
    "Raining cats and dogs": "تمطر بغزارة شديدة.",
    "Raining cats and dogs_ex": "لا تنس مظلتك، إنها تمطر بغزارة في الخارج.",
    "A storm in a teacup": "الكثير من الضجة حول شيء غير مهم.",
    "A storm in a teacup_ex": "كان خلافهم مجرد زوبعة في فنجان.",
    "Calm before the storm": "فترة هدوء قبل وقت عصيب.",
    "Calm before the storm_ex": "كان المكتب الهادئ يبدو كالهدوء الذي يسبق العاصفة قبل الموعد النهائي الكبير.",
    "Come rain or shine": "مهما حدث.",
    "Come rain or shine_ex": "سأكون في المباراة، مهما كانت الظروف.",
    "Every cloud has a silver lining": "هناك جانب إيجابي في كل موقف سيء.",
    "Every cloud has a silver lining_ex": "كنت حزينًا لفقدان وظيفتي، لكن لكل شدة فرج، والآن يمكنني السفر.",
    
    // Sports Idioms
    "The ball is in your court": "حان دورك لاتخاذ خطوة أو قرار.",
    "The ball is in your court_ex": "لقد فعلت كل ما بوسعي، الآن الكرة في ملعبك.",
    "A long shot": "شيء احتمالية حدوثه منخفضة جدًا.",
    "A long shot_ex": "الفوز بالبطولة أمر بعيد المنال، لكننا سنحاول.",
    "Get a head start": "أن تبدأ قبل أي شخص آخر.",
    "Get a head start_ex": "دعنا نستيقظ مبكرًا لنبدأ رحلتنا قبل الجميع.",
    "Neck and neck": "متساويان مع بعضهما البعض ومن المرجح أن يفوذا بنفس القدر.",
    "Neck and neck_ex": "كان العداءان متساويين في اللفة الأخيرة.",
    "Throw in the towel": "الاستسلام أو الاعتراف بالهزيمة.",
    "Throw in the towel_ex": "بعد ساعات من المحاولة، استسلم أخيرًا.",

    // Education Idioms
    "Learn by heart": "حفظ شيء ما بشكل مثالي.",
    "Learn by heart_ex": "يجب أن أحفظ هذه القصيدة عن ظهر قلب للاختبار.",
    "Pass with flying colors": "اجتياز امتحان بدرجة عالية جدًا.",
    "Pass with flying colors_ex": "اجتازت امتحاناتها النهائية بامتياز.",
    "Hit the books": "الدراسة بجد.",
    "Hit the books_ex": "أحتاج إلى المذاكرة بجد في نهاية هذا الأسبوع من أجل امتحاني يوم الاثنين.",
    "School of hard knocks": "التعلم من تجارب الحياة الصعبة.",
    "School of hard knocks_ex": "لم يذهب إلى الجامعة، لكنه تخرج من مدرسة الحياة.",
    "Teacher's pet": "الطالب المفضل لدى المعلم.",
    "Teacher's pet_ex": "إنه المفضل لدى المعلم لأنه دائمًا ما يقوم بواجبه.",

    // Technology Idioms
    "On the same wavelength": "التفكير بطريقة مماثلة وفهم بعضنا البعض جيدًا.",
    "On the same wavelength_ex": "أنا وزميلي دائمًا على نفس الموجة.",
    "Pull the plug": "إيقاف أو إنهاء مشروع.",
    "Pull the plug_ex": "اضطروا إلى إيقاف البرنامج الجديد بسبب تخفيض الميزانية.",
    "Bells and whistles": "ميزات إضافية، غالبًا ما تكون غير ضرورية.",
    "Bells and whistles_ex": "أريد هاتفًا بسيطًا، بدون كل هذه الإضافات.",
    "A well-oiled machine": "شيء يعمل بشكل جيد للغاية.",
    "A well-oiled machine_ex": "يعمل فريقنا معًا كآلة جيدة التزييت.",
    "Get your wires crossed": "أن يكون هناك سوء فهم.",
    "Get your wires crossed_ex": "أعتقد أننا أسأنا الفهم؛ كنت أنتظر في مقهى مختلف.",

    // Food Idioms
    "Piece of cake": "شيء سهل جدا للقيام به.",
    "Piece of cake_ex": "كان الامتحان سهلاً للغاية.",
    "Spill the beans": "الكشف عن سر.",
    "Spill the beans_ex": "هيا، اكشف السر! ما هي المفاجأة؟",
    "A hot potato": "قضية مثيرة للجدل أو صعبة.",
    "A hot potato_ex": "موضوع الضريبة الجديدة هو قضية سياسية شائكة.",
    "Full of beans": "أن يكون لديك الكثير من الطاقة.",
    "Full of beans_ex": "الأطفال دائمًا مفعمون بالطاقة بعد قيلولتهم.",
    "Apple of my eye": "الشخص العزيز على قلبي أكثر من أي شخص آخر.",
    "Apple of my eye_ex": "ابنته الصغرى هي قرة عينه.",

    // Settings
    "changeLanguage": "تغيير اللغة",
    "resetApp": "إعادة تعيين التطبيق",
    "resetAppConfirm": "هل أنت متأكد؟ سيؤدي هذا إلى حذف كل تقدمك.",
  },
};


export const COMPLEX_PLACEMENT_QUESTIONS: ComplexQuestion[] = [
  // Grammar
  { type: 'grammar', question: "I ___ a student.", options: ["is", "are", "am", "be"], correct: 2, points: 10, },
  { type: 'grammar', question: "She ___ to the store every morning.", options: ["go", "goes", "is going", "went"], correct: 1, points: 10, },
  // Listening & Spelling
  { type: 'listening_spelling', question: "Listen and type the word you hear.", audioText: "beautiful", correct: "beautiful", points: 15, },
  { type: 'listening_spelling', question: "Listen and type the sentence you hear.", audioText: "The sun is shining brightly today.", correct: "The sun is shining brightly today.", points: 15, },
  // Reading
  { type: 'reading', passage: "Maria loves to read books. Every weekend, she goes to the library to borrow new ones. Her favorite genre is fantasy because she enjoys stories about magic and dragons. The library is her favorite place in the city.", question: "Where does Maria go every weekend?", options: ["To the park", "To the cinema", "To the library", "To her friend's house"], correct: 2, points: 20, },
  // Advanced Grammar
  { type: 'grammar', question: "By the time we arrived, the movie ___ already started.", options: ["has", "had", "have", "was"], correct: 1, points: 20, },
  // Advanced Reading
  { type: 'reading', passage: "The phenomenon of bioluminescence, the emission of light by living organisms, is a subject of profound scientific interest. It occurs across a wide range of species, from fungi to fish, and serves various purposes, including communication, camouflage, and predation. Researchers are studying its underlying chemical reactions to develop new technologies.", question: "What is the primary purpose of bioluminescence mentioned in the text?", options: ["Generating electricity", "Technological development", "Communication and survival", "Scientific research only"], correct: 2, points: 30, },
];

export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 4000, 8000, 16000, 32000]; // XP needed for each level

export const READING_STORY = "Once upon a time, in a small village nestled in a lush green valley, lived a curious young fox named Finn. Finn loved to explore the forest. One sunny morning, he found a mysterious, ancient map. It showed a path to a legendary hidden waterfall. Excited, Finn decided to embark on an adventure. The journey was long and challenging, but he was brave and clever. He finally reached the magnificent waterfall and discovered a treasure of sparkling wisdom crystals.";

export const LISTENING_EXERCISES: Record<string, string[]> = {
    beginner: ["The cat is on the mat.", "I have a red car.", "She is reading a book.", "He plays football every day.", "My name is Alex."],
    intermediate: ["The train will arrive at the station in ten minutes.", "She has been working on this project since last month.", "If you study hard, you will pass the exam.", "I would like to order a pizza with extra cheese.", "They are planning a trip to the mountains for their vacation."],
    advanced: ["Despite the inclement weather, the event proceeded as scheduled.", "The intricate tapestry of historical events led to the current political climate.", "He was lauded by critics for his profound and eloquent performance.", "The philanthropist's generous donation was instrumental in the hospital's expansion.", "Navigating the bureaucratic labyrinth required both patience and perseverance."],
};

export const ACHIEVEMENTS_DATA: Achievement[] = [
    { id: 'streakStarter', nameKey: 'achievement_streakStarter_name', descriptionKey: 'achievement_streakStarter_desc', goal: 5, icon: 'star' },
    { id: 'pointCollector', nameKey: 'achievement_pointCollector_name', descriptionKey: 'achievement_pointCollector_desc', goal: 1000, icon: 'star' },
    { id: 'explorer', nameKey: 'achievement_explorer_name', descriptionKey: 'achievement_explorer_desc', goal: 25, icon: 'language' },
    { id: 'writingPro', nameKey: 'achievement_writingPro_name', descriptionKey: 'achievement_writingPro_desc', goal: 10, icon: 'writing' },
    { id: 'talkative', nameKey: 'achievement_talkative_name', descriptionKey: 'achievement_talkative_desc', goal: 10, icon: 'speaking' },
];

export const SPEAKING_SCENARIOS = [
    { key: 'coffee', nameKey: 'scenario_coffee', prompt: `You are a friendly barista in a coffee shop. The user will try to order a coffee. Help them, ask them questions like "What size?" or "Anything else?". Keep your sentences short and simple.` },
    { key: 'directions', nameKey: 'scenario_directions', prompt: `You are a helpful stranger on a city street. The user is lost and will ask for directions to a place like a library or a station. Give them simple, clear directions. Use phrases like "Go straight," "Turn left," etc.` },
    { key: 'interview', nameKey: 'scenario_interview', prompt: `You are a hiring manager conducting a friendly job interview. Ask the user simple questions like "Tell me about yourself," "Why do you want this job?," and "What are your strengths?". Be encouraging.` },
];

export const DAILY_CHALLENGE_TEMPLATES: Omit<DailyChallengeTask, 'isCompleted' | 'currentProgress'>[] = [
    { type: 'Reading', descriptionKey: 'challenge_Reading_desc', goal: 3, points: 20 },
    { type: 'Writing', descriptionKey: 'challenge_Writing_desc', goal: 1, points: 30 },
    { type: 'Speaking', descriptionKey: 'challenge_Speaking_desc', goal: 1, points: 50 },
    { type: 'Listening', descriptionKey: 'challenge_Listening_desc', goal: 2, points: 20 },
    { type: 'General', descriptionKey: 'challenge_General_desc', goal: 50, points: 40 },
];

export const LETTERS_DATA: LetterInfo[] = [
    { letter: 'A', word: 'Apple', imageKey: 'apple' }, { letter: 'B', word: 'Ball', imageKey: 'ball' },
    { letter: 'C', word: 'Cat', imageKey: 'cat' }, { letter: 'D', word: 'Dog', imageKey: 'dog' },
    { letter: 'E', word: 'Elephant', imageKey: 'elephant' }, { letter: 'F', word: 'Fish', imageKey: 'fish' },
    { letter: 'G', word: 'Goat', imageKey: 'goat' }, { letter: 'H', word: 'Hat', imageKey: 'hat' },
    { letter: 'I', word: 'Igloo', imageKey: 'igloo' }, { letter: 'J', word: 'Juice', imageKey: 'juice' },
    { letter: 'K', word: 'Kite', imageKey: 'kite' }, { letter: 'L', word: 'Lion', imageKey: 'lion' },
    { letter: 'M', word: 'Moon', imageKey: 'moon' }, { letter: 'N', word: 'Nose', imageKey: 'nose' },
    { letter: 'O', word: 'Octopus', imageKey: 'octopus' }, { letter: 'P', word: 'Pencil', imageKey: 'pencil' },
    { letter: 'Q', word: 'Queen', imageKey: 'queen' }, { letter: 'R', word: 'Robot', imageKey: 'robot' },
    { letter: 'S', word: 'Sun', imageKey: 'sun' }, { letter: 'T', word: 'Tree', imageKey: 'tree' },
    { letter: 'U', word: 'Umbrella', imageKey: 'umbrella' }, { letter: 'V', word: 'Volcano', imageKey: 'volcano' },
    { letter: 'W', word: 'Watch', imageKey: 'watch' }, { letter: 'X', word: 'Xylophone', imageKey: 'xylophone' },
    { letter: 'Y', word: 'Yoyo', imageKey: 'yoyo' }, { letter: 'Z', word: 'Zebra', imageKey: 'zebra' },
];

export const NUMBERS_DATA: NumberInfo[] = [
    { number: 1, word: 'One', imageKey: 'apple' }, { number: 2, word: 'Two', imageKey: 'apple' },
    { number: 3, word: 'Three', imageKey: 'apple' }, { number: 4, word: 'Four', imageKey: 'apple' },
    { number: 5, word: 'Five', imageKey: 'apple' }, { number: 6, word: 'Six', imageKey: 'apple' },
    { number: 7, word: 'Seven', imageKey: 'apple' }, { number: 8, word: 'Eight', imageKey: 'apple' },
    { number: 9, word: 'Nine', imageKey: 'apple' }, { number: 10, word: 'Ten', imageKey: 'apple' },
];

export const KID_QUIZ_DATA: KidQuizQuestion[] = [
    { question: "Apple", imageOptions: ['apple', 'ball', 'cat'], correctAnswer: 'apple' },
    { question: "Cat", imageOptions: ['dog', 'cat', 'fish'], correctAnswer: 'cat' },
    { question: "Sun", imageOptions: ['moon', 'tree', 'sun'], correctAnswer: 'sun' },
];

export const COLORS_DATA = [
    { name: 'Red', hex: '#D9534F' },
    { name: 'Blue', hex: '#428BCA' },
    { name: 'Green', hex: '#5CB85C' },
    { name: 'Yellow', hex: '#F0AD4E' },
    { name: 'Purple', hex: '#9B59B6' },
    { name: 'Orange', hex: '#E67E22' },
];

// --- New Data for Implemented Features ---

export const GRAMMAR_TOPICS: GrammarTopic[] = [
    { 
        id: 'tenses', 
        titleKey: 'grammar_tenses_title', 
        explanationKey: 'grammar_tenses_explanation',
        quiz: [
            { question: "He ___ football every day.", options: ["plays", "is playing", "play"], correct: 0 },
            { question: "Look! She ___ a book.", options: ["reads", "is reading", "read"], correct: 1 },
        ]
    },
    { 
        id: 'articles', 
        titleKey: 'grammar_articles_title', 
        explanationKey: 'grammar_articles_explanation',
        quiz: [
            { question: "I saw ___ amazing movie last night.", options: ["a", "an", "the"], correct: 1 },
            { question: "___ sun is very bright today.", options: ["A", "An", "The"], correct: 2 },
        ]
    },
];

export const PRONUNCIATION_LESSONS: PronunciationLesson[] = [
    // Letters
    {
        id: 'c', title: 'Letter C', type: 'letter', mouthShapeKey: 'k', rules: [
            { condition: "Pronounced /s/ before 'e', 'i', or 'y'.", pronunciation: "/s/", examples: [{ word: 'city', sentence: 'New York is a big city.' }, { word: 'cent', sentence: 'A penny is worth one cent.' }] },
            { condition: "Pronounced /k/ in most other cases.", pronunciation: "/k/", examples: [{ word: 'cat', sentence: 'The cat is sleeping.' }, { word: 'car', sentence: 'She drives a red car.' }] }
        ]
    },
    {
        id: 'g', title: 'Letter G', type: 'letter', mouthShapeKey: 'g', rules: [
            { condition: "Pronounced /dʒ/ before 'e', 'i', or 'y'.", pronunciation: "/dʒ/", examples: [{ word: 'giant', sentence: 'A giant is a very large person.' }, { word: 'gym', sentence: 'I go to the gym to exercise.' }] },
            { condition: "Pronounced /g/ in most other cases.", pronunciation: "/g/", examples: [{ word: 'go', sentence: 'We should go now.' }, { word: 'game', sentence: 'Let\'s play a game.' }] }
        ]
    },
    {
        id: 's', title: 'Letter S', type: 'letter', mouthShapeKey: 's', rules: [
            { condition: "Usually pronounced /s/.", pronunciation: "/s/", examples: [{ word: 'see', sentence: 'I can see the sun.' }, { word: 'bus', sentence: 'The bus is late.' }] },
            { condition: "Pronounced /z/ in some words, like between vowels.", pronunciation: "/z/", examples: [{ word: 'rose', sentence: 'The rose is beautiful.' }, { word: 'his', sentence: 'This is his book.' }] }
        ]
    },
    // Digraphs
    {
        id: 'ch', title: 'Digraph CH', type: 'digraph', mouthShapeKey: 'ch', rules: [
             { condition: "Usually pronounced /tʃ/.", pronunciation: "/tʃ/", examples: [{ word: 'chair', sentence: 'Please sit on the chair.' }, { word: 'cheese', sentence: 'I like to eat cheese.' }] },
             { condition: "Pronounced /k/ in words of Greek origin.", pronunciation: "/k/", examples: [{ word: 'school', sentence: 'The children are at school.' }, { word: 'chaos', sentence: 'The room was in chaos.' }] },
        ]
    },
    {
        id: 'sh', title: 'Digraph SH', type: 'digraph', mouthShapeKey: 'sh', rules: [
             { condition: "Pronounced /ʃ/.", pronunciation: "/ʃ/", examples: [{ word: 'ship', sentence: 'The ship is in the harbor.' }, { word: 'fish', sentence: 'I like to eat fish.' }] },
        ]
    },
    {
        id: 'th', title: 'Digraph TH', type: 'digraph', mouthShapeKey: 'th', rules: [
             { condition: "Voiceless /θ/.", pronunciation: "/θ/", examples: [{ word: 'think', sentence: 'I think, therefore I am.' }, { word: 'three', sentence: 'There are three cars.' }] },
             { condition: "Voiced /ð/.", pronunciation: "/ð/", examples: [{ word: 'this', sentence: 'This is my house.' }, { word: 'that', sentence: 'Look at that.' }] },
        ]
    },
    {
        id: 'kn', title: 'Digraph KN', type: 'digraph', mouthShapeKey: 'n', rules: [
             { condition: "The 'k' is silent, pronounced /n/.", pronunciation: "/n/", examples: [{ word: 'know', sentence: 'I know the answer.' }, { word: 'knife', sentence: 'Be careful with that knife.' }] },
        ]
    },
     {
        id: 'wr', title: 'Digraph WR', type: 'digraph', mouthShapeKey: 'r', rules: [
             { condition: "The 'w' is silent, pronounced /r/.", pronunciation: "/r/", examples: [{ word: 'write', sentence: 'Please write your name.' }, { word: 'wrong', sentence: 'That answer is wrong.' }] },
        ]
    },
    // Rules
    {
        id: 'silent-e', title: 'Silent E Rule', type: 'rule', rules: [
             { condition: "A silent 'e' at the end of a word makes the vowel before it have a 'long' sound.", pronunciation: "Changes vowel sound", examples: [{ word: 'cap', sentence: 'He wears a baseball cap.' }, { word: 'cape', sentence: 'The superhero wears a cape.' }, { word: 'hop', sentence: 'Rabbits like to hop.' }, { word: 'hope', sentence: 'I hope you have a great day.' }] },
        ]
    },
     {
        id: 'silent-b', title: 'Silent B Rule', type: 'rule', rules: [
             { condition: "The 'b' is often silent after 'm'.", pronunciation: "B is silent", examples: [{ word: 'comb', sentence: 'I need to comb my hair.' }, { word: 'thumb', sentence: 'He hurt his thumb.' }] },
        ]
    },
    // Minimal Pairs
    {
        id: 'p-vs-b', title: 'P /p/ vs B /b/', type: 'minimal_pair', rules: [
            { condition: "Practice distinguishing the voiceless /p/ from the voiced /b/.", pronunciation: "/p/ vs /b/", examples: [{ word: 'pig', sentence: 'The pig is pink.' }, { word: 'big', sentence: 'That is a big house.' }, { word: 'pack', sentence: 'I need to pack my bag.' }, { word: 'back', sentence: 'Please come back.' }] }
        ]
    },
    // Vowel Families
    {
        id: 'vowel-a', title: 'Short vs Long A', type: 'vowel_family', rules: [
            { condition: "Short 'a' sound /æ/.", pronunciation: "/æ/", examples: [{ word: 'cat', sentence: 'The cat is on the mat.' }, { word: 'hat', sentence: 'She wears a nice hat.' }] },
            { condition: "Long 'a' sound /eɪ/, often with a silent 'e' or 'ai'.", pronunciation: "/eɪ/", examples: [{ word: 'cake', sentence: 'Let\'s eat the cake.' }, { word: 'rain', sentence: 'The rain is falling.' }] },
        ]
    },
];

export const PRONUNCIATION_QUIZ_DATA: PronunciationQuizQuestion[] = [
    { type: 'multiple_choice_text', question: "Which word has a 'soft' C sound (/s/)?", options: ['Cat', 'Cycle', 'Cold'], correctAnswer: 'Cycle' },
    { type: 'multiple_choice_text', question: "In which word is the 'k' silent?", options: ['Kite', 'Book', 'Know'], correctAnswer: 'Know' },
    { type: 'multiple_choice_sound', question: "Listen to the word. Which sound does 'th' make?", audioText: 'this', options: ['/θ/ (as in think)', '/ð/ (as in this)'], correctAnswer: '/ð/ (as in this)' },
    { type: 'multiple_choice_sound', question: "Listen to the word. Which word did you hear?", audioText: 'pig', options: ['pig', 'big'], correctAnswer: 'pig' },
    { type: 'match_sound_to_word', question: "Which word contains the /ʃ/ sound (as in 'shoe')?", options: ['Chair', 'Ship', 'This'], correctAnswer: 'Ship', audioText: '/ʃ/'},
    { type: 'match_sound_to_word', question: "Which word contains the /æ/ sound (as in 'cat')?", options: ['Cake', 'Car', 'Cap'], correctAnswer: 'Cap', audioText: '/æ/'}
];

export const IDIOM_CATEGORIES: IdiomCategory[] = [
    {
        id: 'restaurant', titleKey: 'idiom_cat_restaurant_title', icon: 'restaurant', idioms: [
            { termKey: 'A bite to eat', meaningKey: 'A bite to eat', exampleKey: 'A bite to eat_ex' },
            { termKey: 'My treat', meaningKey: 'My treat', exampleKey: 'My treat_ex' },
            { termKey: 'Doggy bag', meaningKey: 'Doggy bag', exampleKey: 'Doggy bag_ex' },
            { termKey: 'Table for two', meaningKey: 'Table for two', exampleKey: 'Table for two_ex' },
            { termKey: 'The usual', meaningKey: 'The usual', exampleKey: 'The usual_ex' },
        ]
    },
    {
        id: 'travel', titleKey: 'idiom_cat_travel_title', icon: 'travel', idioms: [
            { termKey: 'Hit the road', meaningKey: 'Hit the road', exampleKey: 'Hit the road_ex' },
            { termKey: 'Travel light', meaningKey: 'Travel light', exampleKey: 'Travel light_ex' },
            { termKey: 'Off the beaten track', meaningKey: 'Off the beaten track', exampleKey: 'Off the beaten track_ex' },
            { termKey: 'Red-eye flight', meaningKey: 'Red-eye flight', exampleKey: 'Red-eye flight_ex' },
            { termKey: 'Live out of a suitcase', meaningKey: 'Live out of a suitcase', exampleKey: 'Live out of a suitcase_ex' },
        ]
    },
    {
        id: 'business', titleKey: 'idiom_cat_business_title', icon: 'business', idioms: [
            { termKey: 'On the same page', meaningKey: 'On the same page', exampleKey: 'On the same page_ex' },
            { termKey: 'Think outside the box', meaningKey: 'Think outside the box', exampleKey: 'Think outside the box_ex' },
            { termKey: 'Get the ball rolling', meaningKey: 'Get the ball rolling', exampleKey: 'Get the ball rolling_ex' },
            { termKey: 'Cut corners', meaningKey: 'Cut corners', exampleKey: 'Cut corners_ex' },
            { termKey: 'Back to the drawing board', meaningKey: 'Back to the drawing board', exampleKey: 'Back to the drawing board_ex' },
        ]
    },
    {
        id: 'health', titleKey: 'idiom_cat_health_title', icon: 'health', idioms: [
            { termKey: 'Under the weather', meaningKey: 'Under the weather', exampleKey: 'Under the weather_ex' },
            { termKey: 'A clean bill of health', meaningKey: 'A clean bill of health', exampleKey: 'A clean bill of health_ex' },
            { termKey: 'On the mend', meaningKey: 'On the mend', exampleKey: 'On the mend_ex' },
            { termKey: 'Get a check-up', meaningKey: 'Get a check-up', exampleKey: 'Get a check-up_ex' },
            { termKey: 'A splitting headache', meaningKey: 'A splitting headache', exampleKey: 'A splitting headache_ex' },
        ]
    },
    {
        id: 'social', titleKey: 'idiom_cat_social_title', icon: 'social', idioms: [
            { termKey: 'Break the ice', meaningKey: 'Break the ice', exampleKey: 'Break the ice_ex' },
            { termKey: 'Get along with', meaningKey: 'Get along with', exampleKey: 'Get along with_ex' },
            { termKey: 'Catch up', meaningKey: 'Catch up', exampleKey: 'Catch up_ex' },
            { termKey: 'Hang out', meaningKey: 'Hang out', exampleKey: 'Hang out_ex' },
            { termKey: 'A social butterfly', meaningKey: 'A social butterfly', exampleKey: 'A social butterfly_ex' },
        ]
    },
    { 
        id: 'hotel', titleKey: 'idiom_cat_hotel_title', icon: 'hotel', idioms: [
            { termKey: 'Check in', meaningKey: 'Check in', exampleKey: 'Check in_ex' },
            { termKey: 'Check out', meaningKey: 'Check out', exampleKey: 'Check out_ex' },
            { termKey: 'Room service', meaningKey: 'Room service', exampleKey: 'Room service_ex' },
            { termKey: 'A single room', meaningKey: 'A single room', exampleKey: 'A single room_ex' },
            { termKey: 'A double room', meaningKey: 'A double room', exampleKey: 'A double room_ex' },
        ] 
    },
    { 
        id: 'shopping', titleKey: 'idiom_cat_shopping_title', icon: 'shopping', idioms: [
            { termKey: 'Window shopping', meaningKey: 'Window shopping', exampleKey: 'Window shopping_ex' },
            { termKey: 'Shop till you drop', meaningKey: 'Shop till you drop', exampleKey: 'Shop till you drop_ex' },
            { termKey: 'A rip-off', meaningKey: 'A rip-off', exampleKey: 'A rip-off_ex' },
            { termKey: 'Bargain hunting', meaningKey: 'Bargain hunting', exampleKey: 'Bargain hunting_ex' },
            { termKey: 'Fit like a glove', meaningKey: 'Fit like a glove', exampleKey: 'Fit like a glove_ex' },
        ] 
    },
    { 
        id: 'feelings', titleKey: 'idiom_cat_feelings_title', icon: 'feelings', idioms: [
            { termKey: 'On cloud nine', meaningKey: 'On cloud nine', exampleKey: 'On cloud nine_ex' },
            { termKey: 'Down in the dumps', meaningKey: 'Down in the dumps', exampleKey: 'Down in the dumps_ex' },
            { termKey: 'Butterflies in my stomach', meaningKey: 'Butterflies in my stomach', exampleKey: 'Butterflies in my stomach_ex' },
            { termKey: 'Scared to death', meaningKey: 'Scared to death', exampleKey: 'Scared to death_ex' },
            { termKey: 'Head over heels', meaningKey: 'Head over heels', exampleKey: 'Head over heels_ex' },
        ] 
    },
    { 
        id: 'money', titleKey: 'idiom_cat_money_title', icon: 'money', idioms: [
            { termKey: 'Cost an arm and a leg', meaningKey: 'Cost an arm and a leg', exampleKey: 'Cost an arm and a leg_ex' },
            { termKey: 'Make ends meet', meaningKey: 'Make ends meet', exampleKey: 'Make ends meet_ex' },
            { termKey: 'Bread and butter', meaningKey: 'Bread and butter', exampleKey: 'Bread and butter_ex' },
            { termKey: 'Save for a rainy day', meaningKey: 'Save for a rainy day', exampleKey: 'Save for a rainy day_ex' },
            { termKey: 'Cash cow', meaningKey: 'Cash cow', exampleKey: 'Cash cow_ex' },
        ] 
    },
    { 
        id: 'time', titleKey: 'idiom_cat_time_title', icon: 'time', idioms: [
            { termKey: 'Once in a blue moon', meaningKey: 'Once in a blue moon', exampleKey: 'Once in a blue moon_ex' },
            { termKey: 'Beat the clock', meaningKey: 'Beat the clock', exampleKey: 'Beat the clock_ex' },
            { termKey: 'In the nick of time', meaningKey: 'In the nick of time', exampleKey: 'In the nick of time_ex' },
            { termKey: 'Kill time', meaningKey: 'Kill time', exampleKey: 'Kill time_ex' },
            { termKey: 'Time flies', meaningKey: 'Time flies', exampleKey: 'Time flies_ex' },
        ] 
    },
    { 
        id: 'weather', titleKey: 'idiom_cat_weather_title', icon: 'weather', idioms: [
            { termKey: 'Raining cats and dogs', meaningKey: 'Raining cats and dogs', exampleKey: 'Raining cats and dogs_ex' },
            { termKey: 'A storm in a teacup', meaningKey: 'A storm in a teacup', exampleKey: 'A storm in a teacup_ex' },
            { termKey: 'Calm before the storm', meaningKey: 'Calm before the storm', exampleKey: 'Calm before the storm_ex' },
            { termKey: 'Come rain or shine', meaningKey: 'Come rain or shine', exampleKey: 'Come rain or shine_ex' },
            { termKey: 'Every cloud has a silver lining', meaningKey: 'Every cloud has a silver lining', exampleKey: 'Every cloud has a silver lining_ex' },
        ] 
    },
    { 
        id: 'sports', titleKey: 'idiom_cat_sports_title', icon: 'sports', idioms: [
            { termKey: 'The ball is in your court', meaningKey: 'The ball is in your court', exampleKey: 'The ball is in your court_ex' },
            { termKey: 'A long shot', meaningKey: 'A long shot', exampleKey: 'A long shot_ex' },
            { termKey: 'Get a head start', meaningKey: 'Get a head start', exampleKey: 'Get a head start_ex' },
            { termKey: 'Neck and neck', meaningKey: 'Neck and neck', exampleKey: 'Neck and neck_ex' },
            { termKey: 'Throw in the towel', meaningKey: 'Throw in the towel', exampleKey: 'Throw in the towel_ex' },
        ] 
    },
    { 
        id: 'education', titleKey: 'idiom_cat_education_title', icon: 'education', idioms: [
            { termKey: 'Learn by heart', meaningKey: 'Learn by heart', exampleKey: 'Learn by heart_ex' },
            { termKey: 'Pass with flying colors', meaningKey: 'Pass with flying colors', exampleKey: 'Pass with flying colors_ex' },
            { termKey: 'Hit the books', meaningKey: 'Hit the books', exampleKey: 'Hit the books_ex' },
            { termKey: 'School of hard knocks', meaningKey: 'School of hard knocks', exampleKey: 'School of hard knocks_ex' },
            { termKey: 'Teacher\'s pet', meaningKey: 'Teacher\'s pet', exampleKey: 'Teacher\'s pet_ex' },
        ] 
    },
    { 
        id: 'technology', titleKey: 'idiom_cat_technology_title', icon: 'technology', idioms: [
            { termKey: 'On the same wavelength', meaningKey: 'On the same wavelength', exampleKey: 'On the same wavelength_ex' },
            { termKey: 'Pull the plug', meaningKey: 'Pull the plug', exampleKey: 'Pull the plug_ex' },
            { termKey: 'Bells and whistles', meaningKey: 'Bells and whistles', exampleKey: 'Bells and whistles_ex' },
            { termKey: 'A well-oiled machine', meaningKey: 'A well-oiled machine', exampleKey: 'A well-oiled machine_ex' },
            { termKey: 'Get your wires crossed', meaningKey: 'Get your wires crossed', exampleKey: 'Get your wires crossed_ex' },
        ] 
    },
    { 
        id: 'food', titleKey: 'idiom_cat_food_title', icon: 'food', idioms: [
            { termKey: 'Piece of cake', meaningKey: 'Piece of cake', exampleKey: 'Piece of cake_ex' },
            { termKey: 'Spill the beans', meaningKey: 'Spill the beans', exampleKey: 'Spill the beans_ex' },
            { termKey: 'A hot potato', meaningKey: 'A hot potato', exampleKey: 'A hot potato_ex' },
            { termKey: 'Full of beans', meaningKey: 'Full of beans', exampleKey: 'Full of beans_ex' },
            { termKey: 'Apple of my eye', meaningKey: 'Apple of my eye', exampleKey: 'Apple of my eye_ex' },
        ] 
    },
];

export const LEADERBOARD_DATA: { daily: LeaderboardEntry[], weekly: LeaderboardEntry[], allTime: LeaderboardEntry[] } = {
    daily: [
        { rank: 1, name: 'Alex', xp: 150, avatar: '🚀' },
        { rank: 2, name: 'Maria', xp: 125, avatar: '⭐' },
        { rank: 3, name: 'You', xp: 90, avatar: '🎓' },
    ],
    weekly: [
        { rank: 1, name: 'Maria', xp: 850, avatar: '⭐' },
        { rank: 2, name: 'David', xp: 780, avatar: '💡' },
        { rank: 3, name: 'You', xp: 620, avatar: '🎓' },
    ],
    allTime: [
        { rank: 1, name: 'Chris', xp: 12500, avatar: '🏆' },
        { rank: 2, name: 'Maria', xp: 11200, avatar: '⭐' },
        { rank: 3, name: 'You', xp: 9800, avatar: '🎓' },
    ]
};

export const KID_SONGS_DATA: KidSong[] = [
    { id: 'twinkle', titleKey: 'song_twinkle_title', lyrics: ["Twinkle, twinkle, little star,", "How I wonder what you are!", "Up above the world so high,", "Like a diamond in the sky."] },
    { id: 'mary_lamb', titleKey: 'song_mary_lamb_title', lyrics: ["Mary had a little lamb,", "Little lamb, little lamb,", "Mary had a little lamb,", "Its fleece was white as snow."] },
];

export const WORD_OF_THE_DAY_DATA: Record<string, WordOfTheDay> = {
    // We use a simple date-based key to show a different word each day.
    "0": { word: "Vibrant", definition: "Full of energy and enthusiasm.", example: "The city has a vibrant nightlife." },
    "1": { word: "Curiosity", definition: "A strong desire to know or learn something.", example: "Her curiosity led her to explore the old library." },
    "2": { word: "Serene", definition: "Calm, peaceful, and untroubled.", example: "The lake was serene in the early morning." },
    "3": { word: "Diligent", definition: "Showing care and conscientiousness in one's work.", example: "She was a diligent student, always completing her homework." },
    "4": { word: "Innovate", definition: "Make changes in something established, especially by introducing new methods.", example: "The company's goal is to innovate in the field of technology." },
    "5": { word: "Resilience", definition: "The capacity to recover quickly from difficulties.", example: "The team showed great resilience after losing the first game." },
    "6": { word: "Empathy", definition: "The ability to understand and share the feelings of another.", example: "He felt empathy for the homeless man." },
};

export const MATCHING_GAME_DATA: { word: string; imageKey: string; }[] = [
    { word: 'Apple', imageKey: 'apple' },
    { word: 'Ball', imageKey: 'ball' },
    { word: 'Cat', imageKey: 'cat' },
    { word: 'Sun', imageKey: 'sun' },
    { word: 'Tree', imageKey: 'tree' },
    { word: 'Fish', imageKey: 'fish' },
];