import { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import StartScreen from './components/StartScreen';
import StoryCard from './components/StoryCard';
import FinalScreen from './components/FinalScreen';
import { stories } from './data/stories';

type Screen = 'start' | 'story' | 'final';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [storyIndex, setStoryIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  function handleStart() {
    setStoryIndex(0);
    setDirection('forward');
    setScreen('story');
  }

  function handleNext() {
    if (storyIndex >= stories.length - 1) {
      setScreen('final');
    } else {
      setDirection('forward');
      setStoryIndex((i) => i + 1);
    }
  }

  function handlePrev() {
    if (storyIndex === 0) {
      setScreen('start');
    } else {
      setDirection('backward');
      setStoryIndex((i) => i - 1);
    }
  }

  function handleRestart() {
    setStoryIndex(0);
    setDirection('forward');
    setScreen('start');
  }

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: 'linear-gradient(160deg, #0d0010 0%, #1a0020 35%, #2a001a 65%, #1a0020 100%)',
      }}
    >
      <FloatingHearts />

      {screen === 'start' && <StartScreen onStart={handleStart} />}

      {screen === 'story' && (
        <StoryCard
          story={stories[storyIndex]}
          index={storyIndex}
          total={stories.length}
          onNext={handleNext}
          onPrev={handlePrev}
          direction={direction}
        />
      )}

      {screen === 'final' && <FinalScreen onRestart={handleRestart} />}
    </div>
  );
}
