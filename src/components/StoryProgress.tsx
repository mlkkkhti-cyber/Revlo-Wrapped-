import React from 'react';
import { Volume2, VolumeX, Pause, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface StoryProgressProps {
  totalSlides: number;
  currentSlide: number;
  slideProgress: number; // 0 to 100
  isPaused: boolean;
  isMuted: boolean;
  onTogglePause: () => void;
  onToggleMute: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onJumpToSlide: (index: number) => void;
  slideTitle?: string;
}

export const StoryProgress: React.FC<StoryProgressProps> = ({
  totalSlides,
  currentSlide,
  slideProgress,
  isPaused,
  isMuted,
  onTogglePause,
  onToggleMute,
  onClose,
  onPrev,
  onNext,
  onJumpToSlide,
  slideTitle = '',
}) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 p-3 pt-safe bg-gradient-to-b from-[#050608]/90 via-[#050608]/60 to-transparent pointer-events-auto">
      {/* 10 Segmented Story Progress Bars */}
      <div className="flex items-center gap-1.5 w-full mb-3">
        {Array.from({ length: totalSlides }).map((_, idx) => {
          let fillWidth = '0%';
          if (idx < currentSlide) {
            fillWidth = '100%';
          } else if (idx === currentSlide) {
            fillWidth = `${slideProgress}%`;
          }

          return (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playSlideChange();
                onJumpToSlide(idx);
              }}
              className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden relative group cursor-pointer focus:outline-none"
              title={`Slide ${idx + 1}`}
            >
              <div
                className="h-full bg-white rounded-full transition-all duration-75 ease-linear"
                style={{ width: fillWidth }}
              />
            </button>
          );
        })}
      </div>

      {/* Header Bar with Slide Title and Tactile Actions */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#0F1117] border border-white/10 flex items-center justify-center font-heading font-black text-sm text-amber-400">
            R
          </div>
          <span className="font-heading font-bold uppercase tracking-wider text-white text-sm">
            REVLO 2026
          </span>
          <span className="text-[#8E95A5] font-mono-num text-[11px]">
            {currentSlide + 1}/{totalSlides}
          </span>
          {slideTitle && (
            <>
              <span className="text-white/30 hidden sm:inline">·</span>
              <span className="text-[#8E95A5] font-medium hidden sm:inline truncate max-w-[180px]">
                {slideTitle}
              </span>
            </>
          )}
        </div>

        {/* Story Controls */}
        <div className="flex items-center gap-1">
          {/* Previous Slide */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            disabled={currentSlide === 0}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-white transition-colors"
            title="Previous (or tap left edge)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Next Slide */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            disabled={currentSlide === totalSlides - 1}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-white transition-colors"
            title="Next (or tap right edge)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Pause / Resume */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePause();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          {/* Mute Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
          </button>

          {/* Close Story */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500/30 hover:text-rose-300 flex items-center justify-center text-white transition-colors ml-1"
            title="Exit Wrapped"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
