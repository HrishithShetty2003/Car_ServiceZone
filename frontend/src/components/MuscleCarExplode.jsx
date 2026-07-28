import { motion } from "framer-motion";

/*
 * Realistic American muscle car "exploded view" for the hero — now staged
 * inside a circular tachometer bezel instead of a flat rectangle.
 *
 * Composition:
 *   - A rotating tick-marked dial ring (with a redline zone) frames the car,
 *     borrowed straight from the car's own gauge cluster.
 *   - A needle sweeps outward in the exact rhythm the panels explode, and
 *     snaps back as they reassemble — dial motion and explosion are one cue.
 *   - The photo itself sits inside a soft elliptical mask (feathered edge,
 *     not a hard crop), floating over a blurred ground-shadow plate.
 *   - A rotating specular sheen blends over the paint like light catching
 *     a wet clear-coat, replacing the old flat scanline.
 *   - A handful of glinting points sit on the ring like light on polished trim.
 *
 * Props:
 *   - src: image url
 *   - className: sizing/positioning wrapper classes
 */
const DEFAULT_SRC =
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=85";

const SLICES = [
  { name: "front-bumper", clip: "polygon(0% 0%, 18% 0%, 18% 100%, 0% 100%)", ox: -70, oy: 0,   rot: -3 },
  { name: "hood",         clip: "polygon(18% 0%, 38% 0%, 38% 100%, 18% 100%)", ox: -34, oy: -22, rot: -1.5 },
  { name: "cabin",        clip: "polygon(38% 0%, 62% 0%, 62% 100%, 38% 100%)", ox: 0,   oy: -34, rot: 0 },
  { name: "rear-quarter", clip: "polygon(62% 0%, 82% 0%, 82% 100%, 62% 100%)", ox: 34,  oy: -20, rot: 1.5 },
  { name: "rear-bumper",  clip: "polygon(82% 0%, 100% 0%, 100% 100%, 82% 100%)", ox: 70, oy: 0,   rot: 3 },
];

const cycleTimes = [0, 0.25, 0.5, 0.75, 1]; // together -> apart -> apart -> together -> together

// Tachometer bezel: tick marks around the ring, with a redline zone.
const TICK_COUNT = 48;
const REDLINE_FROM = 40; // ticks index >= this fall in the redline zone

const TICKS = Array.from({ length: TICK_COUNT }, (_, i) => {
  const angle = (i / TICK_COUNT) * 360;
  const major = i % 6 === 0;
  const redline = i >= REDLINE_FROM;
  const rOuter = 97;
  const rInner = rOuter - (major ? 10 : 5);
  const rad = (angle * Math.PI) / 180;
  return {
    key: i,
    x1: 100 + rOuter * Math.sin(rad),
    y1: 100 - rOuter * Math.cos(rad),
    x2: 100 + rInner * Math.sin(rad),
    y2: 100 - rInner * Math.cos(rad),
    major,
    redline,
  };
});

// Sparkle glints placed around the ring at fixed angles.
const SPARKLES = [
  { angle: 18, delay: 0,   size: 4 },
  { angle: 95, delay: 0.8, size: 3 },
  { angle: 160, delay: 1.6, size: 5 },
  { angle: 230, delay: 0.4, size: 3 },
  { angle: 305, delay: 1.2, size: 4 },
];

export default function MuscleCarExplode({ src = DEFAULT_SRC, className = "" }) {
  return (
    <div className={`relative ${className}`} data-testid="hero-muscle-explode">
      {/* soft ambient glow underlay */}
      <div
        className="absolute inset-0 -z-10 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(230, 19, 0,0.35) 0%, rgba(230, 19, 0,0.05) 40%, transparent 70%)",
        }}
      />

      <div className="relative aspect-square w-full flex items-center justify-center">
        {/* rotating tachometer bezel */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full"
          style={{ filter: "drop-shadow(0 0 6px rgba(230, 19, 0,0.2))" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, ease: "linear", repeat: Infinity }}
        >
          <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          {TICKS.map((t) => (
            <line
              key={t.key}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.redline ? "#E61300" : "rgba(255,255,255,0.25)"}
              strokeWidth={t.major ? 1.6 : 0.8}
              strokeLinecap="round"
            />
          ))}
        </motion.svg>

        {/* needle — sweeps out as the car explodes, snaps back as it reassembles */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: [0, 108, 108, 0, 0] }}
          transition={{ duration: 6, times: cycleTimes, ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        >
          <div
            className="absolute left-1/2 top-1/2 w-[2px] h-[36%] -translate-x-1/2 -translate-y-full origin-bottom rounded-full"
            style={{ background: "linear-gradient(to top, #E61300, rgba(230, 19, 0,0))" }}
          />
          <div className="absolute left-1/2 top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E61300]" />
        </motion.div>

        {/* thin glass ring */}
        <div className="absolute inset-[6%] rounded-full border border-white/10 bg-white/[0.02]" />

        {/* ground shadow / reflection plate */}
        <div
          className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[68%] h-[13%] rounded-full blur-2xl"
          style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, transparent 75%)" }}
        />

        {/* photo stage — soft elliptical mask, no hard rectangle edges */}
        <div
          className="relative w-[80%] h-[64%]"
          style={{
            maskImage: "radial-gradient(ellipse 52% 55% at 50% 48%, black 60%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 52% 55% at 50% 48%, black 60%, transparent 100%)",
            filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.55))",
          }}
        >
          {SLICES.map((s, i) => (
            <motion.img
              key={s.name}
              src={src}
              alt="American muscle car"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              style={{
                clipPath: s.clip,
                WebkitClipPath: s.clip,
                transformOrigin: "50% 60%",
                willChange: "transform",
              }}
              initial={{ x: 0, y: 0, rotate: 0 }}
              animate={{
                x: [0, s.ox, s.ox, 0, 0],
                y: [0, s.oy, s.oy, 0, 0],
                rotate: [0, s.rot, s.rot, 0, 0],
              }}
              transition={{
                duration: 6,
                ease: [0.22, 1, 0.36, 1],
                times: cycleTimes,
                repeat: Infinity,
                delay: i * 0.06,
              }}
            />
          ))}

          {/* rotating specular sheen — light catching wet clear-coat */}
          <motion.div
            className="absolute inset-0 pointer-events-none mix-blend-overlay"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.45) 8deg, transparent 22deg, transparent 360deg)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 7, ease: "linear", repeat: Infinity }}
          />
        </div>

        {/* glinting points around the ring, like light on polished trim */}
        {SPARKLES.map((sp) => {
          const rad = (sp.angle * Math.PI) / 180;
          const left = 50 + 44 * Math.sin(rad);
          const top = 50 - 44 * Math.cos(rad);
          return (
            <motion.div
              key={sp.angle}
              className="absolute rounded-full bg-white"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: sp.size,
                height: sp.size,
                transform: "translate(-50%, -50%)",
                boxShadow: "0 0 6px 2px rgba(230, 19, 0,0.6)",
              }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 0.6] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: sp.delay,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}