import { useEffect, useState } from 'react';

interface Props {
  onStart: () => void;
}

export default function StartScreen({ onStart }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-rose-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full bg-pink-500/15 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center gap-8 max-w-sm w-full">
        {/* Animated heart */}
        <div className="relative animate-float-gentle">
          <div className="absolute inset-0 rounded-full animate-ripple bg-rose-500/20" />
          <div className="absolute inset-0 rounded-full animate-ripple bg-rose-500/10" style={{ animationDelay: '0.8s' }} />
          <span className="text-7xl animate-glow-heart block relative">❤️</span>
        </div>

        {/* Title */}
        <div className="text-center space-y-3">
          <h1
            className="font-amiri shimmer-text text-6xl font-bold leading-tight"
            style={{ lineHeight: '1.3' }}
          >
            إكرام
          </h1>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto" />
        </div>

        {/* Subtitle card */}
        <div className="glass-card rounded-3xl px-6 py-5 text-center animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
          <p className="text-rose-200/90 text-lg leading-relaxed font-light">
            هذه ليست مجرد قصص…
          </p>
          <p className="text-rose-300 text-base leading-relaxed mt-1">
            بل شيء صغير صُنع بحب ❤️
          </p>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="animate-fade-in-up group relative overflow-hidden rounded-full px-10 py-4 text-white text-xl font-semibold transition-all duration-300 active:scale-95 w-full max-w-xs"
          style={{
            background: 'linear-gradient(135deg, #f43f5e, #e11d48, #be123c)',
            boxShadow: '0 0 30px rgba(244, 63, 94, 0.5), 0 4px 20px rgba(0,0,0,0.3)',
            animationDelay: '0.6s',
            opacity: 0,
          }}
        >
          <span className="relative z-10">ابدئي الحكاية ❤️</span>
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400/0 via-rose-300/20 to-rose-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        </button>

        {/* Decorative dots */}
        <div className="flex gap-2 opacity-40">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
