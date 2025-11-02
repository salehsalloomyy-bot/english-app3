import React from 'react';

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type UserMode = 'adult' | 'kid';
export type UserLevel = 'beginner' | 'intermediate' | 'advanced';
export type Skill = 'Reading' | 'Writing' | 'Listening' | 'Speaking';
// FIX: Added Skill types to ActiveView to allow navigation to skill-specific views.
export type ActiveView = 'dashboard' | 'Grammar' | 'Pronunciation' | 'Achievements' | 'Favorites' | 'Settings' | 'Idioms' | 'Leaderboard' | 'Reading' | 'Writing' | 'Listening' | 'Speaking';
export type KidActiveView = 'dashboard' | 'letters' | 'numbers' | 'quiz' | 'coloring' | 'songs' | 'word-matching';

export interface Question {
    question: string;
    options: string[];
    correct: number;
}

export interface ComplexQuestion {
    type: 'grammar' | 'reading' | 'listening_spelling';
    question: string;
    options?: string[];
    correct: number | string;
    passage?: string;
    audioText?: string;
    points: number;
}

// --- New Types for Gamification and Dynamic Content ---

export type AchievementID = 'streakStarter' | 'pointCollector' | 'explorer' | 'writingPro' | 'talkative';

export interface Achievement {
    id: AchievementID;
    nameKey: string;
    descriptionKey: string;
    goal: number;
    icon: React.ComponentProps<typeof import('./components/common/Icon').default>['name'];
}

export type AchievementsProgress = Record<AchievementID, number>;

export interface DailyChallengeTask {
    type: Skill | 'General';
    descriptionKey: string;
    isCompleted: boolean;
    goal: number;
    points: number;
    currentProgress: number;
}

export interface DailyChallengeState {
    date: string; // YYYY-MM-DD
    tasks: DailyChallengeTask[];
}

export interface FavoriteWord {
    word: string;
    translation: string;
    dateAdded: string;
}

export interface WeeklyGoal {
    startDate: string; // YYYY-MM-DD
    goal: number;
    current: number;
    claimed: boolean;
}

// --- New Types for Core Learning Modules ---

export interface GrammarTopic {
    id: string;
    titleKey: string;
    explanationKey: string;
    quiz: Question[];
}

export interface PronunciationExample {
    word: string;
    sentence: string;
}

export interface PronunciationRule {
    condition: string;
    pronunciation: string;
    examples: PronunciationExample[];
}

export interface PronunciationLesson {
    id: string;
    title: string;
    type: 'letter' | 'digraph' | 'rule' | 'minimal_pair' | 'vowel_family';
    rules: PronunciationRule[];
    mouthShapeKey?: string;
}

export interface PronunciationQuizQuestion {
    type: 'multiple_choice_text' | 'multiple_choice_sound' | 'match_sound_to_word';
    question: string;
    options: string[];
    correctAnswer: string;
    audioText?: string;
}

export interface Idiom {
    termKey: string;
    meaningKey: string;
    exampleKey: string;
}

export interface IdiomCategory {
    id: string;
    titleKey: string;
    icon: React.ComponentProps<typeof import('./components/common/Icon').default>['name'];
    idioms: Idiom[];
}

export interface LeaderboardEntry {
    rank: number;
    name: string;
    xp: number;
    avatar: string; // simple emoji or identifier
}

export type Accent = 'US' | 'UK';

export interface WordOfTheDay {
    word: string;
    definition: string;
    example: string;
}

export type PracticeWord = PronunciationExample & {
    lessonTitle: string;
}

export interface ReadingQuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

// --- New Types for Kid's Content ---
export interface LetterInfo {
    letter: string;
    word: string;
    imageKey: string;
}

export interface NumberInfo {
    number: number;
    word: string;
    imageKey: string;
}

export interface KidQuizQuestion {
    question: string; // e.g., "Where is the Apple?"
    imageOptions: string[]; // imageKeys
    correctAnswer: string; // imageKey
}

export interface KidSong {
    id: string;
    titleKey: string;
    lyrics: string[];
}

export interface AppContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    theme: Theme;
    toggleTheme: () => void;
    userName: string;
    setUserName: (name: string) => void;
    userMode: UserMode | null;
    setUserMode: (mode: UserMode) => void;
    userLevel: UserLevel | null;
    setUserLevel: (level: UserLevel) => void;
    xp: number;
    level: number;
    addXP: (amount: number, source: Skill | 'General') => void;
    activeView: ActiveView;
    setActiveView: (view: ActiveView) => void;
    strings: Record<string, string>;
    streak: number;

    // Gamification State and Handlers
    achievementsProgress: AchievementsProgress;
    incrementAchievementProgress: (id: AchievementID, amount?: number) => void;
    dailyChallenge: DailyChallengeState;
    completeDailyTask: (taskType: Skill | 'General', progress?: number) => void;
    favorites: FavoriteWord[];
    toggleFavorite: (word: FavoriteWord) => void;
    isFavorite: (word: string) => boolean;
    weeklyGoal: WeeklyGoal;
    claimWeeklyReward: () => void;
    
    // Kid's Mode State
    kidActiveView: KidActiveView;
    setKidActiveView: (view: KidActiveView) => void;

    // Daily Login Bonus
    showDailyBonus: boolean;
    claimDailyBonus: () => void;
    
    // New Pronunciation Features
    accent: Accent;
    setAccent: (accent: Accent) => void;
    practiceList: PracticeWord[];
    togglePracticeWord: (word: PracticeWord) => void;
    isInPracticeList: (word: string) => boolean;

    // App Flow Control
    langSetupDone: boolean;
    returnToLanguageSelect: () => void;
    resetApp: () => void;
}