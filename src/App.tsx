import { useState } from 'react';
import { CelebrationView } from './components/CelebrationView';
import { HomeView } from './components/HomeView';
import { MissionShell } from './components/MissionShell';
import { ResetModal } from './components/ResetModal';
import { TopBar } from './components/TopBar';
import { Mission1Meet } from './components/missions/Mission1Meet';
import { Mission2Discover } from './components/missions/Mission2Discover';
import { Mission3Detective } from './components/missions/Mission3Detective';
import { Mission4Build } from './components/missions/Mission4Build';
import { Mission5Plan } from './components/missions/Mission5Plan';
import { Mission6Write } from './components/missions/Mission6Write';
import { Mission7Improve } from './components/missions/Mission7Improve';
import { useLabState } from './hooks/useLabState';

export default function App() {
  const {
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
  } = useLabState();

  const [resetOpen, setResetOpen] = useState(false);
  const [transferNotice, setTransferNotice] = useState<'inserted' | 'preserved' | null>(null);

  const handleConfirmReset = () => {
    resetProgress();
    setTransferNotice(null);
    setResetOpen(false);
  };

  const handleTransferPlanToWriting = () => {
    const outcome = transferPlanToWriting();
    setTransferNotice(outcome);
  };

  const renderContent = () => {
    if (state.currentView === 'home') {
      return (
        <HomeView
          completedMissions={state.completedMissions}
          completedCount={completedCount}
          hasAnyProgress={hasAnyProgress}
          nextRecommendedView={nextRecommendedView}
          activeAnimalName={activeAnimalName}
          arabicSupport={state.arabicSupport}
          onToggleArabic={toggleArabicSupport}
          onNavigate={setView}
          onRequestReset={() => setResetOpen(true)}
        />
      );
    }

    if (state.currentView === 'celebration') {
      return (
        <CelebrationView
          completedMissions={state.completedMissions}
          completedCount={completedCount}
          progressPercent={progressPercent}
          isParagraphComplete={isParagraphComplete}
          isFinalReviewComplete={isFinalReviewComplete}
          isCertificateUnlocked={isCertificateUnlocked}
          completedAt={state.completedAt}
          selectedAnimalId={state.selectedAnimalId}
          activeAnimalName={activeAnimalName}
          draft={state.draft}
          studentName={state.studentName}
          arabicSupport={state.arabicSupport}
          onChangeStudentName={setStudentName}
          onNavigate={setView}
          onRequestReset={() => setResetOpen(true)}
        />
      );
    }

    const missionNumber = Number(state.currentView.replace('mission-', ''));

    return (
      <MissionShell
        missionNumber={missionNumber}
        completedMissions={state.completedMissions}
        completedCount={completedCount}
        arabicSupport={state.arabicSupport}
        supportMode={state.supportMode}
        onToggleArabic={toggleArabicSupport}
        onChangeSupportMode={setSupportMode}
        onNavigate={setView}
        onRequestReset={() => setResetOpen(true)}
      >
        {missionNumber === 1 && (
          <Mission1Meet
            selectedAnimalId={state.selectedAnimalId}
            customAnimalName={state.customAnimalName}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            onSelectAnimal={selectAnimal}
          />
        )}

        {missionNumber === 2 && (
          <Mission2Discover
            mission2={state.mission2}
            savedVocab={state.plan.selectedVocab}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            soundMuted={state.soundMuted}
            onTagSentence={tagModelSentence}
            onToggleQuality={toggleGoodQuality}
            onSelectComparison={setComparisonChoice}
            onExploreHotspot={exploreDolphinHotspot}
            onExploreOceanItem={exploreOceanItem}
            onSolveOceanQuiz={solveOceanQuiz}
            onUnlockMystery={unlockMysteryChallenge}
            onToggleVocab={toggleVocabWord}
            onToggleMute={toggleSoundMuted}
            onCompleteMission={() => markMissionComplete(2)}
          />
        )}

        {missionNumber === 3 && (
          <Mission3Detective
            answers={state.mission3}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            onRecordAnswer={recordDetectiveAnswer}
          />
        )}

        {missionNumber === 4 && (
          <Mission4Build
            mission4={state.mission4}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            onUpdateOrder={updateChallengeOrder}
            onMarkSolved={markChallengeSolved}
          />
        )}

        {missionNumber === 5 && (
          <Mission5Plan
            plan={state.plan}
            selectedAnimalId={state.selectedAnimalId}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            onUpdatePlan={updatePlan}
            onToggleVocab={toggleVocabWord}
            onTransferToWriting={handleTransferPlanToWriting}
          />
        )}

        {missionNumber === 6 && (
          <Mission6Write
            plan={state.plan}
            draft={state.draft}
            activeAnimalName={activeAnimalName}
            selectedAnimalId={state.selectedAnimalId}
            arabicSupport={state.arabicSupport}
            supportMode={state.supportMode}
            transferNotice={transferNotice}
            onDismissTransferNotice={() => setTransferNotice(null)}
            onUpdateDraft={(val) => updateDraft(val, false)}
            onGoToPlan={() => setView('mission-5')}
          />
        )}

        {missionNumber === 7 && (
          <Mission7Improve
            draft={state.draft}
            revisionCount={state.revisionCount}
            activeAnimalName={activeAnimalName}
            checklist={state.checklist}
            completedCount={completedCount}
            isCertificateUnlocked={isCertificateUnlocked}
            arabicSupport={state.arabicSupport}
            onToggleChecklist={toggleChecklistItem}
            onUpdateDraft={(val) => updateDraft(val, true)}
            onFinishCelebrate={() => setView('celebration')}
          />
        )}
      </MissionShell>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      <TopBar
        currentView={state.currentView}
        hasAnyProgress={hasAnyProgress}
        nextRecommendedView={nextRecommendedView}
        onNavigate={setView}
      />

      <div className="flex-1">{renderContent()}</div>

      <footer className="no-print mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6">
          <p>My Favourite Animal Lab · Grade 6 Descriptive Writing Experience</p>
          <p>Progress is saved privately in your browser — no account required.</p>
        </div>
      </footer>

      <ResetModal
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
