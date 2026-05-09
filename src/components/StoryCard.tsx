import { useEffect, useRef, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { Story } from '../data/stories';

interface Props {
  story: Story;
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  direction: 'forward' | 'backward';
}

export default function StoryCard({ story, index, total, onNext, onPrev, direction }: Props) {
  const [visible, setVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const prevIndex = useRef(index);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => {
      setVisible(true);
      setAnimKey((k) => k + 1);
    }, 50);
    prevIndex.current = index;
    return () => clearTimeout(t);
  }, [index]);

  const { displayed, done } = useTypewriter(story.text, 35, 400);

  const animClass = direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left';

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-10 relative z-10 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-rose-700/15 blur-3xl pointer-events-none" />

      <div
        key={animKey}
        className={`${animClass} glass-card-strong rounded-3xl p-6 max-w-sm w-full space-y-5 relative overflow-hidden`}
        style={{
          boxShadow: '0 8px 40px rgba(244, 63, 94, 0.15), 0 2px 12px rgba(0,0,0,0.4)',
        }}
      >
        {/* Top decorative line */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-rose-400/60 to-transparent" />

        {/* Progress indicator */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index
                    ? 'bg-rose-400 w-5'
                    : i < index
                    ? 'bg-rose-600/60 w-1.5'
                    : 'bg-white/15 w-1.5'
                }`}
              />
            ))}
          </div>
          <span className="text-rose-300/70 text-xs font-light">
            {index + 1} / {total}
          </span>
        </div>

        {/* Heart separator */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-rose-500/40 to-transparent" />
          <span className="text-rose-400 text-sm animate-pulse">❤</span>
          <div className="flex-1 h-px bg-gradient-to-l from-rose-500/40 to-transparent" />
        </div>

        {/* Story title */}
        <h2 className="font-amiri text-rose-200 text-3xl font-bold text-center leading-snug">
          {story.title}
        </h2>

        {/* Story text */}
        <div className="min-h-[120px]">
          <p
            className={`text-white/85 text-lg leading-loose text-right font-light whitespace-pre-line ${!done ? 'cursor-blink' : ''}`}
            style={{ lineHeight: '2' }}
          >
            {displayed}
          </p>
        </div>

        {/* Bottom decorative line */}
        <div className="h-px bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />

        {/* Navigation buttons */}
        <div className="flex flex-col gap-3 pt-1">
          <button
            onClick={onNext}
            className="group relative overflow-hidden w-full rounded-2xl py-4 text-white text-lg font-semibold transition-all duration-300 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
              boxShadow: '0 4px 20px rgba(244, 63, 94, 0.4)',
            }}
          >
            <span className="relative z-10">
              {index === total - 1 ? 'أتممتُ الحكاية ❤️' : 'القصة التالية ❤️'}
            </span>
            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
          </button>

          {index > 0 && (
            <button
              onClick={onPrev}
              className="w-full rounded-2xl py-2.5 text-rose-300/70 text-sm font-light transition-all duration-200 hover:text-rose-200 active:scale-95 glass-card"
            >
              السابقة
            </button>
          )}
        </div>
      </div>

      {/* Floating mini hearts around card */}
      <div className="absolute bottom-16 right-8 text-rose-400/30 text-2xl animate-float-gentle" style={{ animationDelay: '0.5s' }}>
        ❤
      </div>
      <div className="absolute top-20 left-8 text-rose-400/20 text-xl animate-float-gentle" style={{ animationDelay: '1.2s' }}>
        ❤
      </div>
    </div>
  );
}
