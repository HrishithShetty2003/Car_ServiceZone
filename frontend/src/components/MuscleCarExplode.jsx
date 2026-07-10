import { motion } from "framer-motion";

/*
 * Realistic American muscle car "exploded view" for the hero.
 * Approach:
 *   - One high-res side-profile photograph.
 *   - 5 overlaid copies, each masked to a vertical slice via clip-path.
 *   - Each slice animates outward (x/y offset + slight rotation) then reassembles,
 *     giving a stylised "car breaking apart & recombining" effect on a real photo.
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

export default function MuscleCarExplode({ src = DEFAULT_SRC, className = "" }) {
  return (
    <div className={`relative ${className}`} data-testid="hero-muscle-explode">
      {/* soft glow underlay */}
      <div
        className="absolute inset-0 -z-10 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(255,94,0,0.35) 0%, rgba(255,94,0,0.05) 40%, transparent 70%)",
        }}
      />

      {/* Aspect wrapper so slice offsets scale predictably */}
      <div className="relative w-full aspect-[16/10]">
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

        {/* Callout annotations that appear while exploded (diagram-style) */}
        {/* {[
          { label: "Engine Bay",  x: "24%", y: "48%",  align: "left" },
          { label: "Cabin",       x: "50%", y: "22%",  align: "center" },
          { label: "Rear Panel",  x: "78%", y: "50%",  align: "right" },
        ].map((c, idx) => (
          <motion.div
            key={c.label}
            className="absolute pointer-events-none"
            style={{ left: c.x, top: c.y, transform: "translate(-50%, -50%)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
            transition={{ duration: 6, times: [0, 0.22, 0.32, 0.7, 0.8, 1], repeat: Infinity, delay: idx * 0.15 }}
          >
            <div className="flex items-center gap-2">
              <span className="block w-6 h-px bg-[#FF5E00]" />
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#FF5E00] whitespace-nowrap bg-black/70 px-2 py-1 rounded border border-[#FF5E00]/40 backdrop-blur">
                {c.label}
              </span>
            </div>
          </motion.div>
        ))} */}

        {/* thin scan line for a technical feel */}
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(255,94,0,0.6), transparent)" }}
          initial={{ top: "0%", opacity: 0 }}
          animate={{ top: ["10%", "90%", "10%"], opacity: [0, 0.7, 0] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        />

        {/* bottom fade into background */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #0A0A0A)" }}
        />
      </div>
    </div>
  );
}
