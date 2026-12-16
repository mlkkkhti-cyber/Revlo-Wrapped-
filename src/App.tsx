import React, { useState, useEffect, useRef } from 'react';
import { RevloWrappedData } from './types/revlo';
import { DEFAULT_REVLO_WRAPPED_DATA } from './data/demoData';
import { soundEngine } from './utils/audio';
import { ParticleEngine } from './utils/particleEngine';
import { LaunchScreen } from './components/LaunchScreen';
import { StoryProgress } from './components/StoryProgress';
import { JsonDataModal } from './components/JsonDataModal';

// 10 Slides
import { Slide1Opener } from './components/slides/Slide1Opener';
import { Slide2Hunt } from './components/slides/Slide2Hunt';
import { Slide3TimeSplit } from './components/slides/Slide3TimeSplit';
import { Slide4SpottedMap } from './components/slides/Slide4SpottedMap';
import { Slide5Revdex } from './components/slides/Slide5Revdex';
import { Slide6MythicReveal } from './components/slides/Slide6MythicReveal';
import { Slide7RarityLadder } from './components/slides/Slide7RarityLadder';
import { Slide8GarageValue } from './components/slides/Slide8GarageValue';
import { Slide9GarageDNA } from './components/slides/Slide9GarageDNA';
import { Slide10SummaryCard } from './components/slides/Slide10SummaryCard';

const SLIDE_TITLES = [
  'Season Opener & Rank',
  'On The Hunt & Streaks',
  'Golden Hour vs Night Shift',
  'Your Spotted Map',
  'Revdex & Film Developed',
  'Film Develop & 3D Mythic Reveal',
  '7-Tier Rarity Breakdown',
  'Spec Dossier & Garage Value',
  'Garage DNA & Marques',
  'AI Spotter Dossier & Share Card',
];

const SLIDE_DURATION_MS = 7500; // 7.5 seconds per slide default

export default function App() {
  const [data, setData] = useState<RevloWrappedData>(DEFAULT_REVLO_WRAPPED_DATA);
  const [appMode, setAppMode] = useState<'launch' | 'story'>('launch');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [slideProgress, setSlideProgress] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isJsonModalOpen, setIsJsonModalOpen] = useState<boolean>(false);

  // Canvas particle engine ref
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleEngineRef = useRef<ParticleEngine | null>(null);

  // Touch swipe refs
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isHoldingRef = useRef<boolean>(false);

  // Initialize Canvas Particle Engine
  useEffect(() => {
    if (canvasRef.current) {
      particleEngineRef.current = new ParticleEngine(canvasRef.current);
      const handleResize = () => particleEngineRef.current?.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        particleEngineRef.current?.destroy();
      };
    }
  }, []);

  const triggerParticleBurst = (x?: number, y?: number) => {
    if (particleEngineRef.current) {
      particleEngineRef.current.burst(x, y, 90);
    }
  };

  // Story Progress Timer
  useEffect(() => {
    if (appMode !== 'story' || isPaused) return;

    // Slide 6 (Mythic Card 3D) pauses auto-advance or gives 15 seconds to inspect
    const duration = currentSlide === 5 ? 16000 : SLIDE_DURATION_MS;
    const intervalMs = 50;
    const increment = (intervalMs / duration) * 100;

    const timer = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev >= 100) {
          if (currentSlide < SLIDE_TITLES.length - 1) {
            goToSlide(currentSlide + 1);
            return 0;
          } else {
            // Stay on final summary slide
            return 100;
          }
        }
        return prev + increment;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [appMode, currentSlide, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (appMode !== 'story') return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        setAppMode('launch');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appMode, currentSlide]);

  const goToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_TITLES.length - 1, idx));
    setCurrentSlide(clamped);
    setSlideProgress(0);
    soundEngine.playSlideChange();
  };

  const nextSlide = () => {
    if (currentSlide < SLIDE_TITLES.length - 1) {
      goToSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  };

  const handleStartWrapped = () => {
    setCurrentSlide(0);
    setSlideProgress(0);
    setIsPaused(false);
    setAppMode('story');
    soundEngine.playSlideChange();
  };

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  // Story screen tap navigation (left 30% = prev, right 70% = next)
  const handleStoryTap = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only navigate if click wasn't on an interactive button, slider, or 3D tilt stage
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('input') ||
      target.closest('textarea') ||
      target.closest('.perspective-1000')
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width * 0.3) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  // Touch holding to pause & swipe gestures
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input')) return;

    isHoldingRef.current = true;
    setIsPaused(true);

    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    isHoldingRef.current = false;
    setIsPaused(false);

    if (touchStartXRef.current !== null && touchStartYRef.current !== null) {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartXRef.current;
      const deltaY = touch.clientY - touchStartYRef.current;

      // Horizontal swipe threshold: 50px
      if (Math.abs(deltaX) > 50 && Math.abs(deltaY) < 60) {
        if (deltaX < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  return (
    <div className="min-h-screen w-full bg-[#050608] flex items-center justify-center overflow-hidden">
      {/* Canvas Particle Overlay for Shards & Confetti */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-40 pointer-events-none w-full h-full"
      />

      {/* Launch Screen */}
      {appMode === 'launch' && (
        <LaunchScreen
          data={data}
          onStartWrapped={handleStartWrapped}
          onOpenDataModal={() => setIsJsonModalOpen(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Interactive Story Deck (Mobile-first Frame) */}
      {appMode === 'story' && (
        <div
          onClick={handleStoryTap}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[430px] h-[100dvh] max-h-[920px] bg-[#050608] sm:border sm:border-white/10 sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          {/* Top Story Progress Bar & Navigation Header */}
          <StoryProgress
            totalSlides={SLIDE_TITLES.length}
            currentSlide={currentSlide}
            slideProgress={slideProgress}
            isPaused={isPaused}
            isMuted={isMuted}
            onTogglePause={() => setIsPaused((prev) => !prev)}
            onToggleMute={handleToggleMute}
            onClose={() => setAppMode('launch')}
            onPrev={prevSlide}
            onNext={nextSlide}
            onJumpToSlide={goToSlide}
            slideTitle={SLIDE_TITLES[currentSlide]}
          />

          {/* Active Slide Body */}
          <div className="w-full h-full overflow-hidden flex flex-col">
            {currentSlide === 0 && <Slide1Opener data={data} />}
            {currentSlide === 1 && <Slide2Hunt data={data} />}
            {currentSlide === 2 && <Slide3TimeSplit data={data} />}
            {currentSlide === 3 && <Slide4SpottedMap data={data} />}
            {currentSlide === 4 && <Slide5Revdex data={data} />}
            {currentSlide === 5 && (
              <Slide6MythicReveal
                data={data}
                onParticleBurst={triggerParticleBurst}
              />
            )}
            {currentSlide === 6 && <Slide7RarityLadder data={data} />}
            {currentSlide === 7 && <Slide8GarageValue data={data} />}
            {currentSlide === 8 && <Slide9GarageDNA data={data} />}
            {currentSlide === 9 && (
              <Slide10SummaryCard
                data={data}
                onReplay={() => goToSlide(0)}
                onExit={() => setAppMode('launch')}
              />
            )}
          </div>
        </div>
      )}

      {/* JSON and Screenshot Loader Modal */}
      <JsonDataModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        currentData={data}
        onApplyData={(newData) => {
          setData(newData);
          handleStartWrapped();
        }}
      />
    </div>
  );
}
