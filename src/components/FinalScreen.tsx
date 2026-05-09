import { useEffect, useState } from 'react';

interface Props {
  onRestart: () => void;
}

export default function FinalScreen({ onRestart }: Props) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      {/* Background glows */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-rose-600/10 blur-3xl" />
      </div>
      <div className="absolute top-1/4 right-1/4 w-48 h-48 rounded-full bg-pink-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-rose-700/10 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center gap-8 max-w-sm w-full text-center">
        {/* Big glowing heart */}
        <div
          className={`relative transition-all duration-700 ${phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        >
          {/* Ripple rings */}
          <div className="absolute inset-[-20px] rounded-full border border-rose-400/20 animate-ripple" />
          <div className="absolute inset-[-20px] rounded-full border border-rose-400/15 animate-ripple" style={{ animationDelay: '0.7s' }} />
          <div className="absolute inset-[-20px] rounded-full border border-rose-400/10 animate-ripple" style={{ animationDelay: '1.4s' }} />

          <span
            className="text-8xl block animate-glow-heart"
            style={{ filter: 'drop-shadow(0 0 20px rgba(244, 63, 94, 0.8))' }}
          >
            ❤️
          </span>
        </div>

        {/* Message card */}
        <div
          className={`glass-card-strong rounded-3xl px-6 py-6 space-y-4 transition-all duration-700 ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{
            boxShadow: '0 8px 40px rgba(244, 63, 94, 0.12), 0 2px 12px rgba(0,0,0,0.4)',
            transitionDelay: phase >= 2 ? '0ms' : '0ms',
          }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent" />

          <p className="text-rose-100/90 text-lg leading-loose font-light whitespace-pre-line" style={{ lineHeight: '2.1' }}>
            {`إذا كان الحزن قد مرّ على قلبك يومًا…
فتذكري أن هناك شخصًا يرى فيكِ شيئًا جميلًا جدًا ❤️`}
          </p>

          <div className="h-px bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />

          <p className="font-amiri text-rose-300 text-2xl font-bold">
            إكرام… أنتِ أجمل من كل القصص.
          </p>

          <div className="h-px bg-gradient-to-r from-transparent via-rose-400/20 to-transparent" />
        </div>

        {/* Sparkle decorations */}
        {phase >= 2 && (
          <div className="flex gap-3 text-rose-400/50">
            {['✦', '✧', '✦', '✧', '✦'].map((s, i) => (
              <span
                key={i}
                className="text-sm animate-sparkle"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Restart button */}
        <div
          className={`w-full transition-all duration-700 ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <button
            onClick={onRestart}
            className="group relative overflow-hidden w-full rounded-full px-8 py-4 text-white text-lg font-semibold transition-all duration-300 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #f43f5e, #e11d48, #be123c)',
              boxShadow: '0 0 30px rgba(244, 63, 94, 0.5), 0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <span className="relative z-10">إعادة الحكاية ❤️</span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400/0 via-rose-300/20 to-rose-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </button>
        </div>
      </div>
    </div>
  );
}
