import { useEffect, useState } from 'react';
import type { Lesson, Profile, Progress, TimeBudget } from './types';
import { loadProfile, loadProgress, resetProgress, saveProfile } from './lib/storage';
import Onboarding from './screens/Onboarding';
import Home, { type ModeId } from './screens/Home';
import Header from './components/Header';
import LearnMode from './screens/LearnMode';
import QuizMode from './screens/QuizMode';
import CounterMode from './screens/CounterMode';
import TeachNew from './screens/TeachNew';
import Teams from './screens/Teams';
import ProfileScreen from './screens/ProfileScreen';
import LessonView from './components/LessonView';
import BackBar from './components/BackBar';
import { allLessons } from './data';
import { markLessonViewed } from './lib/progress';
import { depthForTime } from './lib/depth';

type Route =
  | { name: 'home' }
  | { name: 'learn' }
  | { name: 'quiz' }
  | { name: 'counter' }
  | { name: 'teach-new' }
  | { name: 'teams' }
  | { name: 'profile' }
  | { name: 'lesson'; lesson: Lesson };

function App() {
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile());
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const [timeBudget, setTimeBudget] = useState<TimeBudget>(10);

  const refreshProgress = () => setProgress(loadProgress());

  useEffect(() => {
    const onPop = () => setRoute({ name: 'home' });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (!profile) {
    return (
      <Onboarding
        onDone={(p) => {
          saveProfile(p);
          setProfile(p);
          refreshProgress();
        }}
      />
    );
  }

  const handleOpenMode = (mode: ModeId, t: TimeBudget) => {
    setTimeBudget(t);
    if (mode === 'learn') setRoute({ name: 'learn' });
    else if (mode === 'quiz') setRoute({ name: 'quiz' });
    else if (mode === 'counter') setRoute({ name: 'counter' });
    else if (mode === 'teach-new') setRoute({ name: 'teach-new' });
    else if (mode === 'teams') setRoute({ name: 'teams' });
  };

  const updateProfile = (p: Profile) => {
    saveProfile(p);
    setProfile(p);
  };

  const handleReset = () => {
    const fresh = resetProgress();
    setProgress(fresh);
  };

  const content = (() => {
    switch (route.name) {
      case 'home':
        return <Home profile={profile} onOpenMode={handleOpenMode} />;
      case 'learn':
        return (
          <LearnMode
            profile={profile}
            timeBudget={timeBudget}
            onBack={() => setRoute({ name: 'home' })}
            onProgressChanged={refreshProgress}
          />
        );
      case 'quiz':
        return (
          <QuizMode
            onBack={() => setRoute({ name: 'home' })}
            onProgressChanged={refreshProgress}
            weakTopics={progress.weakTopics}
          />
        );
      case 'counter':
        return (
          <CounterMode
            onBack={() => setRoute({ name: 'home' })}
            onOpenLesson={(lesson) => setRoute({ name: 'lesson', lesson })}
          />
        );
      case 'teach-new':
        return (
          <TeachNew
            profile={profile}
            timeBudget={timeBudget}
            onBack={() => setRoute({ name: 'home' })}
            onProgressChanged={refreshProgress}
          />
        );
      case 'teams':
        return (
          <Teams
            onBack={() => setRoute({ name: 'home' })}
            favorites={profile.favoriteTeams}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            profile={profile}
            progress={progress}
            onBack={() => setRoute({ name: 'home' })}
            onUpdateProfile={updateProfile}
            onReset={handleReset}
          />
        );
      case 'lesson':
        return (
          <div>
            <BackBar
              title={route.lesson.name}
              onBack={() => setRoute({ name: 'home' })}
              subtitle={route.lesson.category}
            />
            <LessonView
              lesson={route.lesson}
              initialDepth={depthForTime(timeBudget)}
              onCompleted={(d) => {
                markLessonViewed(route.lesson, d === 'Deep' ? 20 : 10);
                refreshProgress();
              }}
              onOpenLesson={(id) => {
                const next = allLessons.find((l) => l.id === id);
                if (next) setRoute({ name: 'lesson', lesson: next });
              }}
            />
          </div>
        );
    }
  })();

  return (
    <div className="min-h-full max-w-xl mx-auto bg-ink-50">
      <Header
        profile={profile}
        xp={progress.xp}
        onHome={() => setRoute({ name: 'home' })}
        onProfile={() => setRoute({ name: 'profile' })}
      />
      {content}
    </div>
  );
}

export default App;
