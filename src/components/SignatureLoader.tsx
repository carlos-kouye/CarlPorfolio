import { memo, useEffect, useMemo, useRef } from 'react';
import { motion } from 'motion/react';

interface SignatureLoaderProps {
  onComplete: () => void;
}

const ANIM_DURATION_S = 2.8;
const TOTAL_DURATION_MS = 3450;

const KEY_TIMES = [
  0,
  0.1,
  0.16,
  0.21,
  0.25,
  0.28,
  0.305,
  0.34,
  0.386,
  0.432,
  0.478,
  0.524,
  0.57,
  0.616,
  0.662,
  0.708,
  0.754,
  0.8,
  0.9,
  1,
];

const PEN_EASE_X = [
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'easeInOut',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'linear',
  'easeOut',
  'easeOut',
] as const;

const PEN_EASE_Y = [
  'easeIn',
  'easeOut',
  'easeIn',
  'easeOut',
  'easeIn',
  'easeOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeInOut',
  'easeOut',
  'easeIn',
] as const;

const PEN_ROTATE_Z = [
  -12, 0, -18, 0, -8, 0, -2, 6, 11, 4, 10, 5, 11, 3, 11, 5, 10, 0, -8, -16,
];

const PEN_ROTATE_Y = [
  -16, 0, 16, 0, -10, 0, 4, -12, -6, -10, -5, -9, -4, -9, -3, -8, -4, 0, 14, 24,
];

const PEN_ROTATE_X = [
  10, 0, 12, 0, 6, 0, 2, 8, 4, 7, 4, 7, 4, 7, 3, 6, 4, 0, 8, 14,
];

const PEN_OPACITY = [
  0.95, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.85, 0,
];

const PEN_SCALE = [
  1.06, 0.96, 1.02, 0.98, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.96, 1, 0.92,
];

const SHADOW_OPACITY = [
  0.08, 0.72, 0.16, 0.6, 0.25, 0.5, 0.35, 0.32, 0.36, 0.3, 0.36, 0.32, 0.36, 0.3, 0.38, 0.32, 0.34,
  0.48, 0.18, 0,
];

const SHADOW_SCALE_X = [
  0.4, 1.15, 0.5, 1.04, 0.65, 0.95, 0.78, 0.75, 0.84, 0.74, 0.84, 0.76, 0.85, 0.75, 0.88, 0.78,
  0.8, 0.95, 0.5, 0.25,
];

function SignatureLoaderInner({ onComplete }: SignatureLoaderProps) {
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Freeze geometry once on mount so parent re-renders NEVER restart or double-play keyframes
  const trajectory = useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const halfW = w < 390 ? 132 : w < 640 ? 152 : 216;
    const dropY = -Math.max(250, Math.round(h * 0.45));

    const penX = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      -halfW,
      -halfW * 0.8,
      -halfW * 0.6,
      -halfW * 0.4,
      -halfW * 0.2,
      0,
      halfW * 0.2,
      halfW * 0.4,
      halfW * 0.6,
      halfW * 0.8,
      halfW,
      halfW + 6,
      halfW + 14,
    ];

    const penY = [
      dropY,
      0,
      -84,
      0,
      -34,
      0,
      -10,
      -14,
      2,
      -13,
      3,
      -7,
      3,
      -14,
      6,
      -11,
      -12,
      0,
      -16,
      -38,
    ];

    return { halfW, dropY, penX, penY };
  }, []);

  useEffect(() => {
    const durationMs = prefersReducedMotion ? 700 : TOTAL_DURATION_MS;
    const timer = window.setTimeout(() => {
      onCompleteRef.current();
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const { halfW, dropY, penX, penY } = trajectory;

  return (
    <motion.div
      key="signature-loader"
      initial={{ y: 0, opacity: 1 }}
      exit={{ y: -16, opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050508] text-white overflow-hidden select-none"
      aria-label="Chargement de Carlos Kouye — Le Pionnier Digital"
      role="status"
    >
      {/* Clean black studio stage — exits cleanly before backdrop clears to prevent double-text ghosting */}
      <motion.div
        exit={{ opacity: 0, y: -10, transition: { duration: 0.16, ease: 'easeOut' } }}
        className="relative flex flex-col items-center justify-center px-4 [perspective:1200px]"
      >
        <div className="relative inline-block text-center">
          {/* Dynamic floor shadow tracking height & horizontal write */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{
                x: penX,
                opacity: SHADOW_OPACITY,
                scaleX: SHADOW_SCALE_X,
              }}
              transition={{
                duration: ANIM_DURATION_S,
                times: KEY_TIMES,
                ease: 'linear',
              }}
              className="pointer-events-none absolute left-1/2 top-[76%] -ml-4 w-8 h-1.5 rounded-full bg-black shadow-[0_0_8px_rgba(167,139,250,0.35)]"
            />
          )}

          {/* Sharp impact ripples on black surface */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{
                  scale: [0.2, 0.2, 1.7, 2],
                  opacity: [0, 0.75, 0.3, 0],
                }}
                transition={{
                  duration: ANIM_DURATION_S,
                  times: [0, 0.11, 0.16, 0.21],
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute left-1/2 top-[76%] -ml-5 -mt-1.5 w-10 h-3 rounded-full border border-[#a78bfa]/70"
              />
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{
                  scale: [0.2, 0.2, 1.3, 1.55],
                  opacity: [0, 0.65, 0.25, 0],
                }}
                transition={{
                  duration: ANIM_DURATION_S,
                  times: [0, 0.22, 0.26, 0.295],
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute left-1/2 top-[76%] -ml-4 -mt-1.5 w-8 h-2.5 rounded-full border border-[#f5b042]/75"
              />
              <motion.div
                aria-hidden="true"
                style={{ left: `calc(50% + ${halfW}px)` }}
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{
                  scale: [0.2, 0.2, 1.5, 1.9],
                  opacity: [0, 0.85, 0.3, 0],
                }}
                transition={{
                  duration: ANIM_DURATION_S,
                  times: [0, 0.8, 0.86, 0.92],
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute top-[72%] -ml-3 -mt-3 w-6 h-6 rounded-full border border-[#f5b042]/80"
              />
            </>
          )}

          {/* Tech Pixel Gradient Typography with visible 3px pixel grain on pure black */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                : { clipPath: 'inset(0 100% 0 0)', opacity: 1 }
            }
            animate={
              prefersReducedMotion
                ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                : {
                    clipPath: [
                      'inset(0 100% 0 0)',
                      'inset(0 100% 0 0)',
                      'inset(0 0% 0 0)',
                    ],
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : ANIM_DURATION_S,
              times: prefersReducedMotion ? undefined : [0, 0.34, 0.8],
              ease: 'linear',
            }}
            className="relative inline-block px-1"
          >
            <p className="font-pixel font-bold text-[24px] min-[390px]:text-[28px] sm:text-[42px] leading-[1.18] tracking-[0.03em] whitespace-nowrap bg-gradient-to-r from-white via-[#c4b5fd] via-60% to-[#f5b042] bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(167,139,250,0.28)]">
              Le Pionnier Digital.
            </p>
            {/* Visible pixel-dot grain overlay cutting the gradient into crisp glowing tech grains */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#050508_1px,transparent_1px)] [background-size:3px_3px] opacity-85"
            />
          </motion.div>

          {/* Synchronized single-pass pixel-gradient underline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 1 : 0 }}
            animate={
              prefersReducedMotion
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: [0, 0, 1], opacity: [0, 1, 1] }
            }
            transition={{
              scaleX: {
                duration: prefersReducedMotion ? 0.15 : ANIM_DURATION_S,
                times: prefersReducedMotion ? undefined : [0, 0.34, 0.8],
                ease: 'linear',
              },
              opacity: {
                duration: prefersReducedMotion ? 0.15 : ANIM_DURATION_S,
                times: prefersReducedMotion ? undefined : [0, 0.339, 0.35],
              },
            }}
            style={{ transformOrigin: 'left center' }}
            className="mt-1.5 mx-auto w-[92%] h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#c4b5fd] to-[#f5b042]"
          />

          {/* Refined Solo 3D Pen (48px mobile / 60px desktop) */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: 0, y: dropY, opacity: 0.95, scale: 1.06 }}
              animate={{
                x: penX,
                y: penY,
                opacity: PEN_OPACITY,
                scale: PEN_SCALE,
              }}
              transition={{
                duration: ANIM_DURATION_S,
                times: KEY_TIMES,
                x: { duration: ANIM_DURATION_S, times: KEY_TIMES, ease: [...PEN_EASE_X] },
                y: { duration: ANIM_DURATION_S, times: KEY_TIMES, ease: [...PEN_EASE_Y] },
                opacity: { duration: ANIM_DURATION_S, times: KEY_TIMES, ease: 'linear' },
                scale: { duration: ANIM_DURATION_S, times: KEY_TIMES, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute left-1/2 top-[72%] z-30 [transform-style:preserve-3d]"
            >
              {/* Tiny golden ink pixel spark at nib point during single-pass write */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 0, 1, 1, 0],
                  scale: [0.4, 0.4, 1.1, 0.95, 0.3],
                }}
                transition={{
                  duration: ANIM_DURATION_S,
                  times: [0, 0.335, 0.35, 0.8, 0.83],
                  ease: 'linear',
                }}
                className="pointer-events-none absolute -left-[2.5px] -top-[2.5px] w-[5px] h-[5px] bg-[#f5b042] shadow-[0_0_10px_2px_rgba(245,176,66,0.9)]"
              />

              {/* Exact nib alignment: (10,110 in 120x120) => (4px,44px) at 48px | (5px,55px) at 60px */}
              <div className="-translate-x-[4px] -translate-y-[44px] sm:-translate-x-[5px] sm:-translate-y-[55px] [transform-style:preserve-3d]">
                <motion.svg
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ transformOrigin: '8.333% 91.667%' }}
                  animate={{
                    rotateZ: PEN_ROTATE_Z,
                    rotateY: PEN_ROTATE_Y,
                    rotateX: PEN_ROTATE_X,
                  }}
                  transition={{
                    duration: ANIM_DURATION_S,
                    times: KEY_TIMES,
                    ease: 'easeInOut',
                  }}
                  className="w-[48px] h-[48px] sm:w-[60px] sm:h-[60px] drop-shadow-[0_12px_16px_rgba(0,0,0,0.85)]"
                >
                  <defs>
                    <linearGradient id="pen3dBarrel" x1="36" y1="20" x2="88" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ddd6fe" />
                      <stop offset="22%" stopColor="#8b5cf6" />
                      <stop offset="58%" stopColor="#4c1d95" />
                      <stop offset="88%" stopColor="#1e1b4b" />
                      <stop offset="100%" stopColor="#6d28d9" />
                    </linearGradient>
                    <linearGradient id="pen3dGold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fef3c7" />
                      <stop offset="35%" stopColor="#f5b042" />
                      <stop offset="72%" stopColor="#b45309" />
                      <stop offset="100%" stopColor="#fde68a" />
                    </linearGradient>
                    <linearGradient id="pen3dNib" x1="10" y1="86" x2="34" y2="110" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f8fafc" />
                      <stop offset="50%" stopColor="#cbd5e1" />
                      <stop offset="100%" stopColor="#64748b" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M94 12C98 8 105 8 109 12C113 16 113 23 109 27L102 34L87 19L94 12Z"
                    fill="url(#pen3dGold)"
                  />
                  <path
                    d="M88 18L103 33L42 94L27 79L88 18Z"
                    fill="url(#pen3dBarrel)"
                  />
                  <path
                    d="M92 24L35 81"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M78 24L96 42"
                    stroke="rgba(15,10,35,0.45)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M80 22L98 40C99.5 41.5 99.5 44 98 45.5L95 48.5"
                    stroke="url(#pen3dGold)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M27 79L42 94L37.5 98.5L22.5 83.5L27 79Z" fill="url(#pen3dGold)" />
                  <path d="M24.5 81.5L39.5 96.5" stroke="#78350f" strokeWidth="1" />
                  <path
                    d="M22.5 83.5L37.5 98.5L10 110L22.5 83.5Z"
                    fill="url(#pen3dNib)"
                  />
                  <path
                    d="M29.8 90.8L37.5 98.5L10 110L29.8 90.8Z"
                    fill="rgba(15,23,42,0.25)"
                  />
                  <path d="M24 96L10 110" stroke="#4c1d95" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="24.5" cy="95.5" r="1.8" fill="#4c1d95" />
                  <circle cx="10" cy="110" r="2.6" fill="#f5b042" />
                  <circle cx="10" cy="110" r="1.1" fill="#fef3c7" />
                </motion.svg>
              </div>
            </motion.div>
          )}
        </div>

        {/* Name revealed smoothly during the writing pass (never pops up after completion) */}
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.32,
            delay: prefersReducedMotion ? 0.05 : 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-mono-nums text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#9ca3af] mt-4"
        >
          Carlos Kouye
        </motion.p>
      </motion.div>

      {/* Discreet skip button */}
      <button
        type="button"
        onClick={() => onCompleteRef.current()}
        className="fixed bottom-6 sm:bottom-8 z-20 min-h-[44px] px-4 inline-flex items-center text-[11px] font-medium uppercase tracking-widest text-white/45 hover:text-[#f5b042] transition-colors cursor-pointer"
      >
        Passer
      </button>
    </motion.div>
  );
}

export const SignatureLoader = memo(SignatureLoaderInner);
