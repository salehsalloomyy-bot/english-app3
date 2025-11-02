import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './hooks/useAppContext';
import LanguageSelector from './components/LanguageSelector';
import ModeSelector from './components/ModeSelector';
import PlacementTest from './components/PlacementTest';
import Dashboard from './components/Dashboard';
import ReadingView from './components/ReadingView';
import WritingView from './components/WritingView';
import ListeningView from './components/ListeningView';
import SpeakingView from './components/SpeakingView';
import AchievementsView from './components/AchievementsView';
import FavoritesView from './components/FavoritesView';
import KidAppLayout from './components/kid/KidAppLayout';
import Icon from './components/common/Icon';
import { ActiveView } from './types';
import { LEVEL_THRESHOLDS } from './constants';
import GrammarView from './components/GrammarView';
import PronunciationView from './components/PronunciationView';
import IdiomsView from './components/IdiomsView';
import LeaderboardView from './components/LeaderboardView';
import SettingsView from './components/SettingsView';

const Header: React.FC = () => {
    const { theme, strings, xp, level, streak, setActiveView } = useAppContext();
    
    const currentLevelXP = LEVEL_THRESHOLDS[level - 1] || 0;
    const nextLevelXP = LEVEL_THRESHOLDS[level] || currentLevelXP;
    const xpForNextLevel = nextLevelXP - currentLevelXP;
    const xpProgress = xp - currentLevelXP;
    const progressPercentage = xpForNextLevel > 0 ? (xpProgress / xpForNextLevel) * 100 : 100;

    return (
        <header className="flex items-center justify-between p-4 bg-card-light dark:bg-card-dark shadow-md">
            <button onClick={() => setActiveView('dashboard')} className="bg-transparent border-none p-0 cursor-pointer text-left">
                <h1 className={`text-2xl font-bold text-primary dark:text-primary-dark`}>
                    {strings.appName}
                </h1>
            </button>
            <div className="flex items-center gap-4">
                 <div className="hidden sm:flex items-center gap-2 font-semibold">
                    <span className="text-lg text-yellow-500">{strings.level} {level}</span>
                    <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                        <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%`}}></div>
                    </div>
                 </div>
                 <div className="hidden sm:flex items-center gap-1 font-semibold text-lg text-orange-500">
                    <span>{streak}</span>
                    <svg className={`w-5 h-5 fill-current`} viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2.25c.34-.002.668.125.92.35l.13.115 4.935 4.19a.75.75 0 01-.88 1.201l-.12-.08-1.005-.85V14.25a.75.75 0 01-1.5 0V9.81l-1.5 1.272a.75.75 0 01-1.003-1.114l.083-.094 3-3.5a.75.75 0 01.555-.224zm-2.006 17.61a1 1 0 01.883-1.461c2.348-1.072 3.82-3.1 3.82-5.4a4.5 4.5 0 00-9 0c0 2.3 1.472 4.328 3.82 5.4a1 1 0 01.477.425l.08.136z" clipRule="evenodd"></path></svg>
                 </div>
                <button onClick={() => setActiveView('Settings')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <Icon name="settings" className="w-6 h-6" />
                </button>
            </div>
        </header>
    );
};


const BottomNav: React.FC = () => {
    const { activeView, setActiveView, strings, userMode } = useAppContext();

    const navItems: { view: ActiveView; icon: React.ComponentProps<typeof Icon>['name'] }[] = [
        { view: 'dashboard', icon: 'dashboard' },
        { view: 'Grammar', icon: 'grammar' },
        { view: 'Pronunciation', icon: 'mouth' },
        { view: 'Favorites', icon: 'bookmark' },
        { view: 'Achievements', icon: 'trophy' },
    ];
    
    const kidModeClass = userMode === 'kid' ? 'text-primary-kid' : 'text-primary dark:text-primary-dark';

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-card-light dark:bg-card-dark shadow-lg md:relative md:shadow-none md:w-20 lg:w-56 md:h-full z-10">
            <div className="flex justify-around md:flex-col md:justify-start md:p-4 md:space-y-2">
                {navItems.map(item => (
                    <button
                        key={item.view}
                        onClick={() => setActiveView(item.view)}
                        className={`flex flex-col md:flex-row items-center p-2 md:p-3 rounded-lg transition-colors w-full text-left 
                        ${activeView === item.view 
                            ? `bg-primary-light text-primary dark:text-primary-dark dark:bg-gray-700 ${userMode === 'kid' ? 'bg-yellow-100 text-primary-kid' : ''}`
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
                    >
                        <Icon name={item.icon} className={`w-7 h-7 md:mr-4 ${activeView === item.view ? kidModeClass : ''}`} />
                        <span className="text-xs md:text-base hidden lg:block">{strings[item.view.toLowerCase()]}</span>
                    </button>
                ))}
            </div>
        </nav>
    );
};

const MainContent: React.FC = () => {
    const { activeView } = useAppContext();
    
    const renderView = () => {
        switch(activeView) {
            case 'dashboard': return <Dashboard />;
            // FIX: Added cases for skill views to re-enable navigation.
            case 'Reading': return <ReadingView />;
            case 'Writing': return <WritingView />;
            case 'Listening': return <ListeningView />;
            case 'Speaking': return <SpeakingView />;
            case 'Achievements': return <AchievementsView />;
            case 'Favorites': return <FavoritesView />;
            case 'Grammar': return <GrammarView />;
            case 'Pronunciation': return <PronunciationView />;
            case 'Idioms': return <IdiomsView />;
            case 'Leaderboard': return <LeaderboardView />;
            case 'Settings': return <SettingsView />;
            // For simplicity, skill views are removed from main nav but can be launched from dashboard
            // If we want to deep-link, we'd need a more robust router.
            default: return <Dashboard />;
        }
    }

    return (
         <main className="flex-1 overflow-y-auto">
            {renderView()}
        </main>
    );
}

const DailyLoginModal: React.FC = () => {
    const { strings, claimDailyBonus } = useAppContext();
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-8 text-center shadow-xl w-full max-w-sm">
                <h2 className="text-2xl font-bold text-primary dark:text-primary-dark mb-2">{strings.dailyBonus}</h2>
                <p className="mb-4">{strings.dailyBonusDesc}</p>
                <button onClick={claimDailyBonus} className="w-full bg-primary dark:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg hover:opacity-90">
                    {strings.claim} (+25 {strings.xp})
                </button>
            </div>
        </div>
    );
};

const AppLayout: React.FC = () => {
    const adultModeClasses = "bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark";
    return (
        <div className={`flex flex-col h-screen ${adultModeClasses}`}>
            <Header />
            <div className="flex flex-1 overflow-hidden md:flex-row flex-col-reverse relative">
                <BottomNav />
                <MainContent />
            </div>
        </div>
    );
};


const AppContent: React.FC = () => {
    const { userMode, userLevel, showDailyBonus, langSetupDone } = useAppContext();

    if (!langSetupDone) {
        return <LanguageSelector />;
    }

    if (!userMode) {
        return <ModeSelector />;
    }
    
    if (userMode === 'kid') {
        return <KidAppLayout />;
    }

    if (!userLevel) {
        return <PlacementTest />;
    }

    return (
        <>
            {showDailyBonus && <DailyLoginModal />}
            <AppLayout />
        </>
    );
}

const App: React.FC = () => {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;
