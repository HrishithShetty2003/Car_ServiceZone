// import { motion } from "framer-motion";

// /*
//  * Animated side-profile SVG car for Service Zone.
//  *
//  * Props:
//  *  - mode: "explode" | "static"   -> in explode mode the parts cycle apart and recombine on loop.
//  *  - stage: number                -> services stage 0..4 to drive overlay effects (wash/polish/paint/wax/wheels).
//  *  - paintColor: string           -> body fill color (used in repaint stage transition).
//  *  - className: string
//  */
// export default function CarSVG({ mode = "static", stage = -1, paintColor = "#1F1F22", className = "" }) {
//   const accent = "#E61300";

//   // Per-part transforms for the explode cycle. Times keep car together (0-30%), explode (30-60%), reassemble (60-100%).
//   const cycle = (offset) => ({
//     animate: mode === "explode"
//       ? { x: [0, 0, offset.x, 0, 0], y: [0, 0, offset.y, 0, 0] }
//       : {},
//     transition: { duration: 6, ease: "easeInOut", repeat: Infinity, times: [0, 0.25, 0.5, 0.78, 1] },
//   });

//   // Overlay opacity helpers for stage based effects
//   const showAt = (s) => (stage === s ? 1 : 0);

//   return (
//     <svg
//       viewBox="0 0 800 300"
//       className={className}
//       xmlns="http://www.w3.org/2000/svg"
//       aria-label="Service Zone animated car"
//     >
//       <defs>
//         <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor="#2A2A2D" />
//           <stop offset="100%" stopColor="#0F0F11" />
//         </linearGradient>
//         <linearGradient id="winGrad" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor="rgba(230, 19, 0,0.35)" />
//           <stop offset="100%" stopColor="rgba(230, 19, 0,0.05)" />
//         </linearGradient>
//         <linearGradient id="shineGrad" x1="0" y1="0" x2="1" y2="0">
//           <stop offset="0%" stopColor="rgba(255,255,255,0)" />
//           <stop offset="50%" stopColor="rgba(255,255,255,0.75)" />
//           <stop offset="100%" stopColor="rgba(255,255,255,0)" />
//         </linearGradient>
//         <linearGradient id="paintRoll" x1="0" y1="0" x2="1" y2="0">
//           <stop offset="0%" stopColor={accent} stopOpacity="0" />
//           <stop offset="50%" stopColor={accent} stopOpacity="0.9" />
//           <stop offset="100%" stopColor={accent} stopOpacity="0" />
//         </linearGradient>
//         <radialGradient id="waxGlow" cx="50%" cy="50%" r="50%">
//           <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
//           <stop offset="100%" stopColor={accent} stopOpacity="0" />
//         </radialGradient>
//         <clipPath id="bodyClip">
//           <path d="M 60 215 L 110 175 Q 122 168 140 168 L 280 168 L 332 108 Q 342 98 358 98 L 540 98 Q 556 98 566 108 L 610 168 L 760 180 Q 772 182 772 196 L 772 218 Q 772 232 758 232 L 70 232 Q 56 232 56 220 Z" />
//         </clipPath>
//       </defs>

//       {/* Wax glow halo (stage 3) */}
//       <motion.ellipse
//         cx="400" cy="170" rx="380" ry="120"
//         fill="url(#waxGlow)"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: showAt(3) }}
//         transition={{ duration: 0.8 }}
//       />

//       {/* Road shadow */}
//       <motion.ellipse cx="400" cy="265" rx="320" ry="10" fill="rgba(0,0,0,0.55)" />

//       {/* ---------- REAR BUMPER ---------- */}
//       <motion.g {...cycle({ x: 40, y: 0 })}>
//         <path
//           d="M 720 200 L 772 196 Q 784 195 784 208 L 784 218 Q 784 232 770 232 L 720 232 Z"
//           fill="url(#bodyGrad)"
//           stroke="rgba(255,255,255,0.05)"
//           strokeWidth="1"
//         />
//         <circle cx="772" cy="208" r="3" fill={accent} opacity="0.85" />
//       </motion.g>

//       {/* ---------- FRONT BUMPER ---------- */}
//       <motion.g {...cycle({ x: -40, y: 0 })}>
//         <path
//           d="M 56 220 Q 50 232 64 232 L 100 232 L 100 200 L 60 215 Z"
//           fill="url(#bodyGrad)"
//         />
//         <circle cx="72" cy="205" r="4" fill="#FFE08A" opacity="0.9" />
//       </motion.g>

//       {/* ---------- MAIN BODY (chassis + hood + rear quarter) ---------- */}
//       <motion.g {...cycle({ x: 0, y: 16 })}>
//         <motion.path
//           d="M 60 215 L 110 175 Q 122 168 140 168 L 280 168 L 290 175 L 290 232 L 70 232 Q 56 232 56 220 Z
//              M 540 168 L 600 168 L 610 175 L 758 180 Q 770 182 770 196 L 770 218 Q 770 232 758 232 L 540 232 Z"
//           fill={paintColor}
//           stroke="rgba(230, 19, 0,0.18)"
//           strokeWidth="1"
//         />
//         {/* Door panel */}
//         <motion.path
//           d="M 290 168 L 540 168 L 540 232 L 290 232 Z"
//           fill={paintColor}
//           stroke="rgba(230, 19, 0,0.18)"
//           strokeWidth="1"
//         />
//         {/* Door seam */}
//         <line x1="415" y1="170" x2="415" y2="232" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
//         {/* Door handle */}
//         <rect x="370" y="190" width="22" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
//         <rect x="448" y="190" width="22" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
//       </motion.g>

//       {/* ---------- ROOF / CABIN ---------- */}
//       <motion.g {...cycle({ x: 0, y: -40 })}>
//         <path
//           d="M 280 168 L 332 108 Q 342 98 358 98 L 540 98 Q 556 98 566 108 L 610 168 Z"
//           fill={paintColor}
//           stroke="rgba(230, 19, 0,0.25)"
//           strokeWidth="1"
//         />
//         {/* Windows */}
//         <path
//           d="M 296 162 L 340 112 Q 347 105 358 105 L 432 105 L 432 162 Z"
//           fill="url(#winGrad)"
//           stroke="rgba(255,255,255,0.12)"
//           strokeWidth="1"
//         />
//         <path
//           d="M 442 105 L 540 105 Q 552 105 559 112 L 596 162 L 442 162 Z"
//           fill="url(#winGrad)"
//           stroke="rgba(255,255,255,0.12)"
//           strokeWidth="1"
//         />
//         {/* B-pillar */}
//         <rect x="432" y="105" width="6" height="58" fill="#0d0d0e" />
//       </motion.g>

//       {/* ---------- BODY OVERLAYS (clipped to body shape) ---------- */}
//       <g clipPath="url(#bodyClip)">
//         {/* Stage 0: water droplets + soap suds */}
//         <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(0) }} transition={{ duration: 0.5 }}>
//           {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
//             <motion.circle
//               key={`drop-${i}`}
//               cx={120 + i * 80}
//               cy={70}
//               r="6"
//               fill="rgba(125,200,255,0.85)"
//               stroke="rgba(255,255,255,0.4)"
//               strokeWidth="1"
//               initial={{ cy: 70, opacity: 0 }}
//               animate={{ cy: [70, 240], opacity: [0, 1, 0] }}
//               transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.18, ease: "easeIn" }}
//             />
//           ))}
//           {/* Soap suds */}
//           {[0, 1, 2, 3, 4].map((i) => (
//             <motion.circle
//               key={`sud-${i}`}
//               cx={180 + i * 110}
//               cy="200"
//               r={14 + (i % 3) * 4}
//               fill="rgba(255,255,255,0.35)"
//               animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.9, 1.15, 0.9] }}
//               transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
//             />
//           ))}
//         </motion.g>

//         {/* Stage 1: polish sparkles sweeping across */}
//         <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(1) }} transition={{ duration: 0.5 }}>
//           <motion.rect
//             x="-300" y="80" width="220" height="160"
//             fill="url(#shineGrad)"
//             animate={{ x: [-300, 900] }}
//             transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
//             style={{ mixBlendMode: "screen" }}
//           />
//           {[0, 1, 2, 3, 4, 5].map((i) => (
//             <motion.g
//               key={`spark-${i}`}
//               animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
//               transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.25 }}
//             >
//               <path
//                 d={`M ${150 + i * 110} ${130 + (i % 2) * 50} l 0 -10 l 3 6 l 7 0 l -6 4 l 3 8 l -7 -5 l -7 5 l 3 -8 l -6 -4 l 7 0 z`}
//                 fill="#fff"
//               />
//             </motion.g>
//           ))}
//         </motion.g>

//         {/* Stage 2: paint roller sweep */}
//         <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(2) }} transition={{ duration: 0.5 }}>
//           <motion.rect
//             x="-250" y="80" width="200" height="160"
//             fill="url(#paintRoll)"
//             animate={{ x: [-250, 850] }}
//             transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
//           />
//           <motion.rect
//             x="-260" y="80" width="10" height="160"
//             fill={accent}
//             animate={{ x: [-260, 840] }}
//             transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
//           />
//         </motion.g>

//         {/* Stage 3: wax sweeping highlight */}
//         <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(3) }} transition={{ duration: 0.5 }}>
//           <motion.rect
//             x="-200" y="80" width="160" height="160"
//             fill="url(#shineGrad)"
//             animate={{ x: [-200, 850] }}
//             transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
//             style={{ mixBlendMode: "screen", opacity: 0.65 }}
//           />
//         </motion.g>
//       </g>

//       {/* ---------- WHEELS ---------- */}
//       <motion.g {...cycle({ x: -10, y: 60 })}>
//         <motion.g
//           animate={stage === 4 || mode === "explode" ? { rotate: 360 } : { rotate: 0 }}
//           transition={{ duration: stage === 4 ? 1.2 : 8, repeat: Infinity, ease: "linear" }}
//           style={{ transformOrigin: "170px 235px", transformBox: "fill-box" }}
//         >
//           <circle cx="170" cy="235" r="44" fill="#0a0a0a" stroke={accent} strokeWidth="3" />
//           <circle cx="170" cy="235" r="32" fill="#15151a" />
//           {[0, 1, 2, 3, 4].map((i) => (
//             <rect
//               key={`fs-${i}`}
//               x="167" y="208" width="6" height="22" rx="2"
//               fill={accent}
//               transform={`rotate(${i * 72} 170 235)`}
//             />
//           ))}
//           <circle cx="170" cy="235" r="6" fill={accent} />
//         </motion.g>
//       </motion.g>

//       <motion.g {...cycle({ x: 10, y: 60 })}>
//         <motion.g
//           animate={stage === 4 || mode === "explode" ? { rotate: 360 } : { rotate: 0 }}
//           transition={{ duration: stage === 4 ? 1.2 : 8, repeat: Infinity, ease: "linear" }}
//           style={{ transformOrigin: "620px 235px", transformBox: "fill-box" }}
//         >
//           <circle cx="620" cy="235" r="44" fill="#0a0a0a" stroke={accent} strokeWidth="3" />
//           <circle cx="620" cy="235" r="32" fill="#15151a" />
//           {[0, 1, 2, 3, 4].map((i) => (
//             <rect
//               key={`rs-${i}`}
//               x="617" y="208" width="6" height="22" rx="2"
//               fill={accent}
//               transform={`rotate(${i * 72} 620 235)`}
//             />
//           ))}
//           <circle cx="620" cy="235" r="6" fill={accent} />
//         </motion.g>
//       </motion.g>

//       {/* Headlight beam (subtle) */}
//       <motion.path
//         d="M 76 205 L 30 198 L 30 212 Z"
//         fill="rgba(255,224,138,0.35)"
//         animate={{ opacity: [0.2, 0.55, 0.2] }}
//         transition={{ duration: 2.4, repeat: Infinity }}
//       />
//     </svg>
//   );
// }

import { motion } from "framer-motion";

/*
 * CarSVG — animated cartoon-style side-profile car for Service Zone.
 *
 * Cleaner single-silhouette build (vs. multi-path stitched body) so panels
 * line up perfectly in both "static" and "explode" mode, with a friendlier
 * cartoon proportion (slightly chunky hatchback) that reads clearly at
 * small sizes.
 *
 * Props:
 *  - mode: "explode" | "static"
 *  - stage: number   -> 0 wash | 1 polish | 2 repaint | 3 wax | 4 wheels | -1 none
 *  - paintColor: string  -> body fill (animates smoothly on stage 2)
 *  - className: string
 */
export default function CarSVG({
  mode = "static",
  stage = -1,
  paintColor = "#2A2A2D",
  className = "",
}) {
  const accent = "#E61300";
  const showAt = (s) => (stage === s ? 1 : 0);

  // Shared explode timing so every part separates/reassembles in sync.
  const EXPLODE_T = { duration: 5.5, ease: "easeInOut", repeat: Infinity, times: [0, 0.22, 0.5, 0.78, 1] };
  const part = (dx, dy, rot = 0) => ({
    animate:
      mode === "explode"
        ? { x: [0, 0, dx, 0, 0], y: [0, 0, dy, 0, 0], rotate: [0, 0, rot, 0, 0] }
        : { x: 0, y: 0, rotate: 0 },
    transition: EXPLODE_T,
  });

  return (
    <svg
      viewBox="0 0 800 320"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Service Zone animated car"
    >
      <defs>
        {/* Cel-shaded body gradient: light along the top edge, dark underneath */}
        <linearGradient id="szBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="18%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
        </linearGradient>
        <linearGradient id="szGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,148,90,0.45)" />
          <stop offset="100%" stopColor="rgba(60,40,30,0.55)" />
        </linearGradient>
        <linearGradient id="szShine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <linearGradient id="szPaint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accent} stopOpacity="0" />
          <stop offset="50%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="szWaxGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="szTire" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#2a2a2e" />
          <stop offset="100%" stopColor="#060607" />
        </radialGradient>

        {/* ONE silhouette path reused for fill + clip, so overlays never leak outside the car */}
        <path
          id="szSilhouette"
          d="M 64 222
             C 64 198, 84 188, 104 184
             L 150 178
             C 168 150, 196 122, 232 110
             C 268 98, 332 92, 388 92
             C 452 92, 500 100, 540 122
             C 568 138, 590 158, 604 178
             L 700 188
             C 740 192, 768 200, 768 222
             L 768 234
             C 768 248, 756 254, 742 254
             L 96 254
             C 78 254, 64 244, 64 230 Z"
        />
        <clipPath id="szClip">
          <use href="#szSilhouette" />
        </clipPath>
      </defs>

      {/* ---- contact shadow ---- */}
      <ellipse cx="400" cy="282" rx="320" ry="11" fill="rgba(0,0,0,0.5)" />

      {/* ---- wax halo (stage 3) ---- */}
      <motion.ellipse
        cx="410" cy="180" rx="380" ry="130"
        fill="url(#szWaxGlow)"
        initial={{ opacity: 0 }}
        animate={{ opacity: showAt(3) }}
        transition={{ duration: 0.6 }}
      />

      {/* ============ REAR BUMPER ============ */}
      <motion.g {...part(46, 6, 8)}>
        <path d="M 700 188 C 740 192, 768 200, 768 222 L 768 234 C 768 248, 756 254, 742 254 L 706 254 L 706 188 Z"
          fill={paintColor} />
        <rect x="700" y="236" width="40" height="10" rx="4" fill="#0a0a0a" />
        <circle cx="756" cy="212" r="4" fill={accent} />
        <circle cx="756" cy="212" r="4" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
      </motion.g>

      {/* ============ FRONT BUMPER ============ */}
      <motion.g {...part(-46, 6, -8)}>
        <path d="M 64 222 C 64 198, 84 188, 104 184 L 150 178 L 150 254 L 96 254 C 78 254, 64 244, 64 230 Z"
          fill={paintColor} />
        <rect x="74" y="236" width="36" height="10" rx="4" fill="#0a0a0a" />
        <circle cx="90" cy="206" r="7" fill="#FFE08A" />
        <circle cx="90" cy="206" r="7" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      </motion.g>

      {/* ============ MAIN BODY + CABIN (single silhouette) ============ */}
      <motion.g {...part(0, 22, 0)}>
        <motion.path
          d="M 64 222 C 64 198, 84 188, 104 184 L 150 178 C 168 150, 196 122, 232 110
             C 268 98, 332 92, 388 92 C 452 92, 500 100, 540 122 C 568 138, 590 158, 604 178
             L 700 188 C 740 192, 768 200, 768 222 L 768 234 C 768 248, 756 254, 742 254
             L 96 254 C 78 254, 64 244, 64 230 Z"
          fill={paintColor}
          animate={{ fill: paintColor }}
          transition={{ duration: 0.9 }}
          stroke="rgba(0,0,0,0.4)"
          strokeWidth="1.5"
        />
        {/* cel-shade highlight pass (non-interactive, sits above body) */}
        <use href="#szSilhouette" fill="url(#szBody)" />

        {/* door seams */}
        <path d="M 330 112 C 320 150, 316 200, 318 254" stroke="rgba(0,0,0,0.3)" strokeWidth="2" fill="none" />
        <path d="M 540 122 C 548 160, 550 210, 548 254" stroke="rgba(0,0,0,0.3)" strokeWidth="2" fill="none" />
        {/* handles */}
        <rect x="392" y="186" width="26" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
        <rect x="476" y="186" width="26" height="6" rx="3" fill="rgba(255,255,255,0.3)" />

        {/* windows */}
        <path
          d="M 162 174 C 180 148, 204 124, 234 114 C 256 107, 286 102, 316 100 L 316 172 Z"
          fill="url(#szGlass)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"
        />
        <path
          d="M 332 100 C 396 98, 460 100, 510 116 C 540 126, 562 144, 580 168 L 332 172 Z"
          fill="url(#szGlass)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"
        />
        <rect x="318" y="98" width="8" height="76" fill="#0a0a0a" rx="2" />

        {/* roof glare line — cartoon-style single highlight, not a fake sweep */}
        <path d="M 200 122 C 250 102, 340 94, 410 94" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" fill="none" />
      </motion.g>

      {/* ============ STAGE OVERLAYS — clipped strictly to body silhouette ============ */}
      <g clipPath="url(#szClip)">
        {/* Stage 0 — wash: falling droplets + rising suds + a visible dirt layer that washes off */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(0) }} transition={{ duration: 0.4 }}>
          <motion.rect
            x="60" y="90" width="710" height="170"
            fill="rgba(110,70,40,0.28)"
            animate={{ opacity: [0.55, 0.55, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.5, 1] }}
          />
          {[...Array(8)].map((_, i) => (
            <motion.circle
              key={`drop-${i}`}
              cx={110 + i * 80}
              r="5.5"
              fill="rgba(140,210,255,0.9)"
              initial={{ cy: 80, opacity: 0 }}
              animate={{ cy: [80, 250], opacity: [0, 1, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.16, ease: "easeIn" }}
            />
          ))}
          {[...Array(5)].map((_, i) => (
            <motion.circle
              key={`sud-${i}`}
              cx={150 + i * 120}
              cy="225"
              r={13 + (i % 3) * 4}
              fill="rgba(255,255,255,0.4)"
              animate={{ opacity: [0.15, 0.65, 0.15], scale: [0.85, 1.1, 0.85] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.22 }}
            />
          ))}
        </motion.g>

        {/* Stage 1 — polish: single glossy sweep + sparkle bursts, body brightens after pass */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(1) }} transition={{ duration: 0.4 }}>
          <motion.rect
            x="-260" y="80" width="220" height="190"
            fill="url(#szShine)"
            animate={{ x: [-260, 900] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            style={{ mixBlendMode: "screen" }}
          />
          {[...Array(6)].map((_, i) => (
            <motion.path
              key={`sp-${i}`}
              d={`M ${160 + i * 100} ${140 + (i % 2) * 60} l 0 -9 l 3 6 l 7 0 l -6 4 l 3 8 l -7 -5 l -7 5 l 3 -8 l -6 -4 l 7 0 z`}
              fill="#fff"
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.15, 0.4] }}
              transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.22 }}
            />
          ))}
        </motion.g>

        {/* Stage 2 — repaint: roller band sweeps, color genuinely changes underneath (handled by paintColor prop) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(2) }} transition={{ duration: 0.4 }}>
          <motion.rect
            x="-220" y="80" width="190" height="190"
            fill="url(#szPaint)"
            animate={{ x: [-220, 860] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect
            x="-228" y="80" width="10" height="190" fill={accent}
            animate={{ x: [-228, 852] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>

        {/* Stage 3 — wax: soft sweep + beads of water sitting proud on the surface */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: showAt(3) }} transition={{ duration: 0.4 }}>
          <motion.rect
            x="-180" y="80" width="150" height="190"
            fill="url(#szShine)" style={{ mixBlendMode: "screen", opacity: 0.6 }}
            animate={{ x: [-180, 860] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={`bead-${i}`}
              cx={140 + i * 100}
              cy={150 + (i % 2) * 50}
              r="5"
              fill="rgba(150,210,255,0.75)"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.8"
              animate={{ scale: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </motion.g>
      </g>

      {/* ============ WHEELS ============ */}
      {[
        { cx: 196, dx: -14 },
        { cx: 624, dx: 14 },
      ].map((w, idx) => (
        <motion.g key={idx} {...part(w.dx, 50, idx === 0 ? -20 : 20)}>
          <motion.g
            animate={stage === 4 || mode === "explode" ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: stage === 4 ? 1 : 9, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: `${w.cx}px 254px`, transformBox: "fill-box" }}
          >
            <circle cx={w.cx} cy="254" r="42" fill="url(#szTire)" stroke="#000" strokeWidth="2" />
            <circle cx={w.cx} cy="254" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
            <circle cx={w.cx} cy="254" r="26" fill="#1b1b1f" stroke={accent} strokeWidth="2.5" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={w.cx - 3} y="232" width="6" height="18" rx="2"
                fill={accent}
                transform={`rotate(${i * 72} ${w.cx} 254)`}
              />
            ))}
            <circle cx={w.cx} cy="254" r="6" fill="#e8e8e8" />
          </motion.g>
          {/* stage-4 cleaning foam ring (rim & wheel service) */}
          {stage === 4 && (
            <motion.circle
              cx={w.cx} cy="254" r="34"
              fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="6" strokeDasharray="4 6"
              animate={{ rotate: -360, opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: `${w.cx}px 254px` }}
            />
          )}
        </motion.g>
      ))}

      {/* headlight beam */}
      <motion.path
        d="M 90 206 L 36 198 L 36 216 Z"
        fill="rgba(255,224,138,0.4)"
        animate={{ opacity: [0.2, 0.55, 0.2] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
    </svg>
  );
}