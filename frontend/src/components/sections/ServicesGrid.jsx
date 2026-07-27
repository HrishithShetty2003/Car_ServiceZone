// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Brush, SprayCan, Sparkles, Droplets, Shield, Wrench, CircleDot, Sofa, Wind,
// } from "lucide-react";

// /* ============================================================================
//    CARTOON SERVICE ANIMATIONS
//    - One consistent friendly cartoon car silhouette reused across cards.
//    - Flat fills with subtle gradient shading (cartoon-3D / claymation).
//    - Each loop shows a clear BEFORE -> ACTION -> AFTER state.
//    - Accent color (#FF5E00) reserved for tools, water, foam, shine.
//    ============================================================================ */

// const ACC = "#FF5E00";
// const STROKE = "#0B0B0E";
// const cardSvg = "w-full h-full";

// /* Shared gradients/defs included in every SVG via <SharedDefs /> */
// function SharedDefs({ id }) {
//   return (
//     <defs>
//       <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="#3a3a44" />
//         <stop offset="100%" stopColor="#1a1a20" />
//       </linearGradient>
//       <linearGradient id={`hood-${id}`} x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="#444450" />
//         <stop offset="100%" stopColor="#22222a" />
//       </linearGradient>
//       <linearGradient id={`win-${id}`} x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="rgba(255,94,0,0.55)" />
//         <stop offset="100%" stopColor="rgba(255,94,0,0.18)" />
//       </linearGradient>
//       <linearGradient id={`shine-${id}`} x1="0" y1="0" x2="1" y2="0">
//         <stop offset="0%" stopColor="rgba(255,255,255,0)" />
//         <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
//         <stop offset="100%" stopColor="rgba(255,255,255,0)" />
//       </linearGradient>
//       <clipPath id={`bodyClip-${id}`}>
//         <path d="M 28 148 L 28 132 L 60 108 Q 70 100 86 100 L 130 100 L 144 66 Q 151 58 162 58 L 240 58 Q 251 58 258 66 L 274 100 L 292 103 Q 300 104 300 115 L 300 148 Z" />
//       </clipPath>
//     </defs>
//   );
// }

// /* Reusable cartoon car body group. */
// function CartoonCar({ id, dirt = 0, paintHueShift = 0, glossSweep = 0 }) {
//   return (
//     <g>
//       {/* shadow */}
//       <ellipse cx="164" cy="160" rx="120" ry="5" fill="rgba(0,0,0,0.5)" />

//       {/* body */}
//       <path
//         d="M 28 148 L 28 132 L 60 108 Q 70 100 86 100 L 130 100 L 144 66 Q 151 58 162 58 L 240 58 Q 251 58 258 66 L 274 100 L 292 103 Q 300 104 300 115 L 300 148 Z"
//         fill={`url(#body-${id})`}
//         stroke={STROKE}
//         strokeWidth="2"
//         strokeLinejoin="round"
//       />
//       {/* hood line darker shade */}
//       <path
//         d="M 60 108 Q 70 100 86 100 L 130 100 L 130 116 L 60 116 Z"
//         fill={`url(#hood-${id})`}
//         stroke={STROKE}
//         strokeWidth="1.5"
//       />
//       {/* roof shading */}
//       <path
//         d="M 144 66 Q 151 58 162 58 L 240 58 Q 251 58 258 66 L 250 70 L 152 70 Z"
//         fill="rgba(0,0,0,0.25)"
//       />
//       {/* windows */}
//       <path
//         d="M 142 95 L 158 68 Q 164 62 172 62 L 200 62 L 200 95 Z"
//         fill={`url(#win-${id})`}
//         stroke={STROKE}
//         strokeWidth="1.5"
//         strokeLinejoin="round"
//       />
//       <path
//         d="M 210 95 L 210 62 L 238 62 Q 247 62 252 69 L 270 95 Z"
//         fill={`url(#win-${id})`}
//         stroke={STROKE}
//         strokeWidth="1.5"
//         strokeLinejoin="round"
//       />
//       {/* B-pillar */}
//       <rect x="200" y="62" width="10" height="34" fill="#0c0c10" />
//       {/* door seam */}
//       <line x1="170" y1="100" x2="170" y2="148" stroke="rgba(0,0,0,0.45)" strokeWidth="1.4" />
//       {/* door handle */}
//       <rect x="178" y="118" width="14" height="3" rx="1.5" fill="rgba(255,255,255,0.55)" />
//       {/* headlight */}
//       <circle cx="40" cy="124" r="5" fill="#ffe08a" stroke={STROKE} strokeWidth="1.2" />
//       {/* tail light */}
//       <rect x="290" y="120" width="8" height="6" rx="1.5" fill={ACC} stroke={STROKE} strokeWidth="1" />

//       {/* paint hue overlay (used by waxing to subtly shift the body) */}
//       {paintHueShift > 0 && (
//         <g clipPath={`url(#bodyClip-${id})`}>
//           <rect x="28" y="58" width="280" height="92" fill={ACC} opacity={paintHueShift * 0.18} />
//         </g>
//       )}

//       {/* dirt splotches overlay clipped to body */}
//       {dirt > 0 && (
//         <g clipPath={`url(#bodyClip-${id})`} opacity={dirt}>
//           <ellipse cx="80" cy="130" rx="14" ry="6" fill="#7a4a2a" />
//           <ellipse cx="120" cy="138" rx="10" ry="4" fill="#6b3d1f" />
//           <ellipse cx="180" cy="132" rx="16" ry="5" fill="#7a4a2a" />
//           <ellipse cx="220" cy="140" rx="12" ry="5" fill="#5d361c" />
//           <ellipse cx="260" cy="134" rx="13" ry="6" fill="#7a4a2a" />
//           <circle cx="100" cy="120" r="3" fill="#5d361c" />
//           <circle cx="200" cy="120" r="4" fill="#7a4a2a" />
//           <circle cx="240" cy="125" r="3" fill="#6b3d1f" />
//         </g>
//       )}

//       {/* gloss sweep on top of body */}
//       {glossSweep > 0 && (
//         <g clipPath={`url(#bodyClip-${id})`} opacity={glossSweep}>
//           <rect x="28" y="58" width="280" height="92" fill={`url(#shine-${id})`} style={{ mixBlendMode: "screen" }} />
//         </g>
//       )}

//       {/* WHEELS */}
//       <g>
//         <circle cx="92" cy="148" r="20" fill="#101015" stroke={STROKE} strokeWidth="2" />
//         <circle cx="92" cy="148" r="13" fill="#1c1c22" />
//         {[0, 1, 2, 3, 4].map((i) => (
//           <rect
//             key={`fw-${i}`}
//             x="89" y="136" width="6" height="14" rx="1.5"
//             fill={ACC}
//             transform={`rotate(${i * 72} 92 148)`}
//           />
//         ))}
//         <circle cx="92" cy="148" r="4" fill={ACC} />
//       </g>
//       <g>
//         <circle cx="244" cy="148" r="20" fill="#101015" stroke={STROKE} strokeWidth="2" />
//         <circle cx="244" cy="148" r="13" fill="#1c1c22" />
//         {[0, 1, 2, 3, 4].map((i) => (
//           <rect
//             key={`rw-${i}`}
//             x="241" y="136" width="6" height="14" rx="1.5"
//             fill={ACC}
//             transform={`rotate(${i * 72} 244 148)`}
//           />
//         ))}
//         <circle cx="244" cy="148" r="4" fill={ACC} />
//       </g>
//     </g>
//   );
// }

// /* ========== 1. INTERIOR CLEANING ========== */
// function InteriorAnim({ intense }) {
//   const d = intense ? 2 : 3.2;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="int" />
//       {/* floor shadow */}
//       <ellipse cx="160" cy="180" rx="130" ry="6" fill="rgba(0,0,0,0.4)" />
//       {/* dashboard panel */}
//       <path
//         d="M 30 130 Q 60 80 160 70 Q 260 80 290 130 L 290 165 Q 290 172 283 172 L 37 172 Q 30 172 30 165 Z"
//         fill="url(#hood-int)" stroke={STROKE} strokeWidth="2" strokeLinejoin="round"
//       />
//       {/* dashboard brightens after wipe */}
//       <motion.path
//         d="M 30 130 Q 60 80 160 70 Q 260 80 290 130 L 290 165 Q 290 172 283 172 L 37 172 Q 30 172 30 165 Z"
//         fill={ACC}
//         animate={{ opacity: [0, 0, 0.18, 0.18, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.4, 0.65, 0.9, 1] }}
//       />
//       {/* steering wheel */}
//       <g transform="translate(80 120)">
//         <circle r="22" fill="none" stroke={ACC} strokeWidth="3" />
//         <circle r="6" fill={ACC} stroke={STROKE} strokeWidth="1.5" />
//         <line x1="-22" y1="0" x2="22" y2="0" stroke={ACC} strokeWidth="2.5" />
//       </g>
//       {/* seat headrest (passenger) */}
//       <g>
//         <rect x="208" y="70" width="44" height="18" rx="6" fill="#222229" stroke={STROKE} strokeWidth="1.5" />
//         <path d="M 200 90 Q 200 100 210 100 L 250 100 Q 260 100 260 90 L 260 165 L 200 165 Z"
//               fill="#2a2a32" stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
//         <line x1="230" y1="100" x2="230" y2="160" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />
//       </g>

//       {/* dust poofs (BEFORE) - fade out during wipe */}
//       <motion.g
//         animate={{ opacity: [1, 1, 0, 0, 1] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.25, 0.55, 0.9, 1] }}
//       >
//         {[0, 1, 2, 3, 4].map((i) => (
//           <g key={i} transform={`translate(${60 + i * 50} ${110 + (i % 2) * 10})`}>
//             <circle r="4" fill="#9c9c9c" opacity="0.7" />
//             <circle cx="-4" cy="-3" r="2.5" fill="#bcbcbc" opacity="0.55" />
//             <circle cx="4" cy="-2" r="2" fill="#9c9c9c" opacity="0.5" />
//           </g>
//         ))}
//       </motion.g>

//       {/* CLOTH wiper (ACTION) */}
//       <motion.g
//         animate={{ x: [-50, 240, -50] }}
//         transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
//       >
//         <rect x="0" y="108" width="52" height="20" rx="5" fill={ACC} stroke={STROKE} strokeWidth="1.5" />
//         <rect x="6" y="113" width="40" height="4" rx="2" fill="#fff" opacity="0.75" />
//         {/* hand */}
//         <circle cx="26" cy="100" r="6" fill="#fff" stroke={STROKE} strokeWidth="1.5" />
//       </motion.g>

//       {/* AFTER: sparkle on dashboard */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.55, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={180} y={100} />
//         <Sparkle x={240} y={115} small />
//         <Sparkle x={130} y={105} small />
//       </motion.g>
//     </svg>
//   );
// }

// function Sparkle({ x, y, small }) {
//   const s = small ? 0.6 : 1;
//   return (
//     <g transform={`translate(${x} ${y}) scale(${s})`}>
//       <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="#fff" />
//     </g>
//   );
// }

// /* ========== 2. PRESSURE WASHING ========== */
// function PressureWashAnim({ intense }) {
//   const d = intense ? 2.4 : 3.8;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="psr" />
//       {/* car dirty -> clean: dirt opacity 1 at start, 0 after spray pass */}
//       <motion.g>
//         <motion.g
//           animate={{ opacity: [1, 1, 0, 0, 1] }}
//           transition={{ duration: d, repeat: Infinity, times: [0, 0.3, 0.7, 0.9, 1] }}
//         >
//           <CartoonCar id="psr" dirt={1} />
//         </motion.g>
//         <motion.g
//           animate={{ opacity: [0, 0, 1, 1, 0] }}
//           transition={{ duration: d, repeat: Infinity, times: [0, 0.3, 0.7, 0.9, 1] }}
//         >
//           <CartoonCar id="psr" dirt={0} glossSweep={0.4} />
//         </motion.g>
//       </motion.g>

//       {/* WATER CONE moving across */}
//       <motion.g
//         animate={{ x: [-100, 260, -100] }}
//         transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
//       >
//         {/* nozzle */}
//         <g transform="translate(0 36)">
//           <rect x="-30" y="-6" width="32" height="12" rx="3" fill="#26262d" stroke={STROKE} strokeWidth="1.5" />
//           <rect x="2" y="-4" width="14" height="8" rx="2" fill={ACC} stroke={STROKE} strokeWidth="1.2" />
//           <circle cx="-26" cy="0" r="4" fill="#fff" opacity="0.7" />
//         </g>
//         {/* water cone */}
//         <path
//           d="M 16 36 L 90 80 L 90 92 L 16 48 Z"
//           fill="rgba(125,200,255,0.45)"
//         />
//         {/* droplets */}
//         {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
//           <motion.circle
//             key={i}
//             cx={20 + i * 8}
//             cy={40 + i * 5}
//             r="2.5"
//             fill="rgba(125,200,255,0.9)"
//             animate={{ opacity: [0.9, 0.2, 0.9] }}
//             transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.05 }}
//           />
//         ))}
//         {/* foam splashes */}
//         {[0, 1, 2, 3].map((i) => (
//           <motion.circle
//             key={`f-${i}`}
//             cx={60 + i * 15}
//             cy={86 + (i % 2) * 8}
//             r="5"
//             fill="rgba(255,255,255,0.75)"
//             animate={{ scale: [0, 1.1, 0], opacity: [0, 1, 0] }}
//             transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
//           />
//         ))}
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 3. CAR POLISHING (split panel matte vs gloss) ========== */
// function PolishAnim({ intense }) {
//   const d = intense ? 2 : 3.2;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="pol" />
//       {/* car base */}
//       <CartoonCar id="pol" />

//       {/* glossy reveal layer (AFTER) */}
//       <motion.g
//         clipPath="url(#bodyClip-pol)"
//         animate={{ opacity: [0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.85, 1] }}
//       >
//         {/* lighter brighter body fill */}
//         <rect x="28" y="58" width="280" height="92" fill="rgba(255,255,255,0.12)" />
//         {/* big shine bar */}
//         <motion.rect
//           x="-100" y="58" width="120" height="92"
//           fill="url(#shine-pol)"
//           animate={{ x: [-100, 300, 300, -100] }}
//           transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.85, 1], ease: "easeInOut" }}
//           style={{ mixBlendMode: "screen" }}
//         />
//       </motion.g>

//       {/* POLISHING PAD with rotation, moving left to right */}
//       <motion.g
//         animate={{ x: [-30, 240, -30] }}
//         transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
//       >
//         <motion.g
//           animate={{ rotate: 360 }}
//           transition={{ duration: intense ? 0.5 : 0.8, repeat: Infinity, ease: "linear" }}
//           style={{ transformOrigin: "60px 96px", transformBox: "fill-box" }}
//         >
//           <circle cx="60" cy="96" r="20" fill={ACC} opacity="0.2" />
//           <circle cx="60" cy="96" r="15" fill={ACC} stroke={STROKE} strokeWidth="1.5" />
//           <circle cx="60" cy="96" r="9" fill="#fff" opacity="0.85" />
//           <line x1="50" y1="96" x2="70" y2="96" stroke={ACC} strokeWidth="2" />
//           <line x1="60" y1="86" x2="60" y2="106" stroke={ACC} strokeWidth="2" />
//         </motion.g>
//         {/* handle */}
//         <rect x="56" y="64" width="8" height="22" rx="2" fill="#26262d" stroke={STROKE} strokeWidth="1.2" />
//       </motion.g>

//       {/* sparkles AFTER */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={200} y={90} />
//         <Sparkle x={250} y={110} small />
//         <Sparkle x={140} y={100} small />
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 4. WINDOW CLEANING ========== */
// function WindowAnim({ intense }) {
//   const d = intense ? 2.2 : 3.4;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="win" />
//       <CartoonCar id="win" />

//       {/* Highlight the front side window with a bright frame */}
//       <rect x="138" y="58" width="68" height="40" rx="4" fill="none" stroke={ACC} strokeWidth="2" strokeDasharray="3 3" opacity="0.65" />

//       {/* dirty glass overlay (BEFORE) - sits on top of window */}
//       <motion.g
//         animate={{ opacity: [0.85, 0.85, 0, 0, 0.85] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.25, 0.65, 0.9, 1] }}
//       >
//         <path
//           d="M 142 95 L 158 68 Q 164 62 172 62 L 200 62 L 200 95 Z"
//           fill="rgba(120,120,140,0.45)"
//         />
//         {/* streaks */}
//         <ellipse cx="160" cy="74" rx="8" ry="2" fill="rgba(255,255,255,0.25)" />
//         <ellipse cx="185" cy="82" rx="6" ry="1.6" fill="rgba(255,255,255,0.2)" />
//         <ellipse cx="170" cy="90" rx="7" ry="1.5" fill="rgba(255,255,255,0.18)" />
//       </motion.g>

//       {/* SQUEEGEE wiping top->bottom across that window */}
//       <motion.g
//         animate={{ y: [-2, 38, 38, -2] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.45, 0.9, 1], ease: "easeInOut" }}
//       >
//         <g transform="translate(140 60)">
//           {/* blade */}
//           <rect x="0" y="0" width="66" height="6" rx="2" fill={ACC} stroke={STROKE} strokeWidth="1.2" />
//           {/* handle */}
//           <rect x="28" y="-12" width="10" height="14" rx="2" fill="#26262d" stroke={STROKE} strokeWidth="1.2" />
//         </g>
//       </motion.g>

//       {/* SPARKLE (AFTER) inside cleaned window */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.55, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={172} y={80} small />
//         <Sparkle x={190} y={70} small />
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 5. CAR WAXING (coat + beading) ========== */
// function WaxAnim({ intense }) {
//   const d = intense ? 2.6 : 4;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="wax" />
//       <CartoonCar id="wax" />

//       {/* wax coat applied across body */}
//       <motion.rect
//         x="-80" y="58" width="120" height="92"
//         clipPath="url(#bodyClip-wax)"
//         fill={ACC} opacity="0.3"
//         animate={{ x: [-120, 320] }}
//         transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
//       />
//       {/* gloss highlight follows */}
//       <motion.rect
//         x="-50" y="58" width="50" height="92"
//         clipPath="url(#bodyClip-wax)"
//         fill="rgba(255,255,255,0.6)"
//         animate={{ x: [-80, 340] }}
//         transition={{ duration: d, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
//         style={{ mixBlendMode: "screen" }}
//       />

//       {/* wax applicator pad */}
//       <motion.g
//         animate={{ x: [-30, 250, 250, -30] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.4, 0.5, 1], ease: "easeInOut" }}
//       >
//         <rect x="36" y="80" width="44" height="14" rx="4" fill="#fff" stroke={STROKE} strokeWidth="1.5" />
//         <rect x="50" y="68" width="16" height="14" rx="3" fill="#26262d" stroke={STROKE} strokeWidth="1.2" />
//       </motion.g>

//       {/* RAIN/WATER BEADS (AFTER) - droplets bead and roll off */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.65, 0.95, 1] }}
//       >
//         {[
//           { x: 70, y: 86 }, { x: 105, y: 110 }, { x: 140, y: 92 },
//           { x: 180, y: 108 }, { x: 215, y: 88 }, { x: 250, y: 110 },
//           { x: 95, y: 124 }, { x: 195, y: 124 }, { x: 245, y: 124 },
//         ].map((p, i) => (
//           <motion.g
//             key={i}
//             animate={{
//               cy: [p.y, p.y + 28],
//               opacity: [1, 1, 0],
//             }}
//             transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.1 }}
//           >
//             {/* bead = small reflective droplet */}
//             <circle cx={p.x} cy={p.y} r="4" fill="rgba(125,200,255,0.85)" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
//             <circle cx={p.x - 1.2} cy={p.y - 1.2} r="1.4" fill="rgba(255,255,255,0.95)" />
//           </motion.g>
//         ))}
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 6. SPOT POLISHING / SCRATCH REMOVAL ========== */
// function BuffAnim({ intense }) {
//   const d = intense ? 2.4 : 3.6;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="buf" />
//       {/* Same cartoon car for consistency */}
//       <CartoonCar id="buf" />

//       {/* SCRATCH lines on the door (BEFORE) - fade out during buff pass */}
//       <motion.g
//         clipPath="url(#bodyClip-buf)"
//         animate={{ opacity: [1, 1, 0, 0, 1] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.3, 0.65, 0.9, 1] }}
//       >
//         <path d="M 90 125 Q 130 122 170 126 T 252 130" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.7" strokeLinecap="round" />
//         <path d="M 110 138 Q 150 135 195 140 T 246 142" stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.45" strokeLinecap="round" />
//         <line x1="130" y1="118" x2="220" y2="118" stroke="#fff" strokeWidth="1" opacity="0.4" />
//       </motion.g>

//       {/* SHINE reveal (AFTER) over body */}
//       <motion.g
//         clipPath="url(#bodyClip-buf)"
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.7, 0.9, 1] }}
//       >
//         <rect x="28" y="58" width="280" height="92" fill="rgba(255,255,255,0.1)" />
//         <motion.rect
//           x="-100" y="58" width="100" height="92"
//           fill="url(#shine-buf)"
//           animate={{ x: [-100, 320] }}
//           transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
//           style={{ mixBlendMode: "screen" }}
//         />
//       </motion.g>

//       {/* BUFFER pad moving over the scratch along the door */}
//       <motion.g
//         animate={{ x: [-30, 220, 220, -30] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.45, 0.55, 1], ease: "easeInOut" }}
//       >
//         <motion.g
//           animate={{ rotate: 360 }}
//           transition={{ duration: intense ? 0.4 : 0.7, repeat: Infinity, ease: "linear" }}
//           style={{ transformOrigin: "60px 130px", transformBox: "fill-box" }}
//         >
//           <circle cx="60" cy="130" r="20" fill={ACC} opacity="0.18" />
//           <circle cx="60" cy="130" r="15" fill={ACC} stroke={STROKE} strokeWidth="1.5" />
//           <circle cx="60" cy="130" r="9" fill="#fff" opacity="0.85" />
//           <circle cx="60" cy="130" r="4" fill={ACC} />
//         </motion.g>
//         {/* handle */}
//         <rect x="56" y="98" width="8" height="22" rx="2" fill="#26262d" stroke={STROKE} strokeWidth="1.2" />
//       </motion.g>

//       {/* AFTER sparkles on the door */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.55, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={180} y={120} small />
//         <Sparkle x={220} y={130} small />
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 7. RIM & WHEEL CLEANING ========== */
// function RimAnim({ intense }) {
//   const d = intense ? 1.4 : 2.2;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="rim" />
//       <defs>
//         <radialGradient id="rimGloss" cx="40%" cy="40%" r="60%">
//           <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
//           <stop offset="100%" stopColor="rgba(255,255,255,0)" />
//         </radialGradient>
//         <clipPath id="rimClip">
//           <circle cx="160" cy="100" r="70" />
//         </clipPath>
//       </defs>

//       {/* shadow */}
//       <ellipse cx="160" cy="178" rx="80" ry="5" fill="rgba(0,0,0,0.5)" />

//       {/* TIRE */}
//       <circle cx="160" cy="100" r="85" fill="#0d0d10" stroke={STROKE} strokeWidth="2.5" />
//       <circle cx="160" cy="100" r="76" fill="#161619" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

//       {/* RIM (rotates) */}
//       <motion.g
//         animate={{ rotate: 360 }}
//         transition={{ duration: d * 2, repeat: Infinity, ease: "linear" }}
//         style={{ transformOrigin: "160px 100px", transformBox: "fill-box" }}
//       >
//         <circle cx="160" cy="100" r="70" fill="#1f1f24" stroke={ACC} strokeWidth="3" />
//         {[0, 1, 2, 3, 4].map((i) => (
//           <g key={i} transform={`rotate(${i * 72} 160 100)`}>
//             <path
//               d="M 156 36 Q 160 30 164 36 L 170 92 L 150 92 Z"
//               fill={ACC}
//               stroke={STROKE}
//               strokeWidth="1.5"
//             />
//           </g>
//         ))}
//         <circle cx="160" cy="100" r="14" fill={ACC} stroke={STROKE} strokeWidth="1.5" />
//         <circle cx="160" cy="100" r="5" fill="#fff" />
//       </motion.g>

//       {/* BRAKE DUST (BEFORE) - fades out during scrub */}
//       <motion.g
//         clipPath="url(#rimClip)"
//         animate={{ opacity: [1, 1, 0, 0, 1] }}
//         transition={{ duration: d * 2, repeat: Infinity, times: [0, 0.3, 0.7, 0.9, 1] }}
//       >
//         <ellipse cx="130" cy="80" rx="22" ry="10" fill="#6b3d1f" opacity="0.55" />
//         <ellipse cx="180" cy="120" rx="18" ry="9" fill="#5d361c" opacity="0.5" />
//         <ellipse cx="145" cy="130" rx="14" ry="7" fill="#7a4a2a" opacity="0.45" />
//         <circle cx="190" cy="78" r="6" fill="#5d361c" opacity="0.55" />
//       </motion.g>

//       {/* CHROME SHINE (AFTER) */}
//       <motion.circle
//         cx="160" cy="100" r="70"
//         fill="url(#rimGloss)"
//         animate={{ opacity: [0, 0, 0.85, 0.85, 0] }}
//         transition={{ duration: d * 2, repeat: Infinity, times: [0, 0.5, 0.7, 0.9, 1] }}
//       />

//       {/* FOAM BRUSH sweeping back and forth */}
//       <motion.g
//         animate={{ rotate: [-40, 40, -40] }}
//         transition={{ duration: d * 1.2, repeat: Infinity, ease: "easeInOut" }}
//         style={{ transformOrigin: "160px 100px", transformBox: "fill-box" }}
//       >
//         {/* brush head */}
//         <g transform="translate(155 12)">
//           <rect x="-10" y="0" width="20" height="14" rx="3" fill="#fff" stroke={STROKE} strokeWidth="1.5" />
//           {[0, 1, 2, 3].map((i) => (
//             <line key={i} x1={-8 + i * 5.3} y1="14" x2={-8 + i * 5.3} y2="22" stroke="#fff" strokeWidth="1.5" />
//           ))}
//           {/* foam bubbles on brush */}
//           <circle cx="-4" cy="-3" r="3" fill="#fff" opacity="0.9" />
//           <circle cx="3" cy="-4" r="2.5" fill="#fff" opacity="0.85" />
//           <circle cx="7" cy="-2" r="2" fill="#fff" opacity="0.8" />
//         </g>
//         {/* handle */}
//         <rect x="158" y="-10" width="4" height="22" fill="#26262d" />
//       </motion.g>

//       {/* falling foam bubbles outside rim */}
//       {[0, 1, 2, 3].map((i) => (
//         <motion.circle
//           key={`b-${i}`}
//           cx={70 + i * 14}
//           cy={150}
//           r={3 + (i % 2)}
//           fill="#fff"
//           animate={{ opacity: [0, 0.8, 0], y: [0, 30] }}
//           transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.18 }}
//         />
//       ))}
//     </svg>
//   );
// }

// /* ========== 8. UPHOLSTERY CLEANING ========== */
// function UpholsteryAnim({ intense }) {
//   const d = intense ? 2.4 : 3.6;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="uph" />
//       {/* SEAT (cartoon) */}
//       <g>
//         {/* headrest */}
//         <rect x="120" y="26" width="80" height="22" rx="9" fill="#1B1B1F" stroke={STROKE} strokeWidth="2" />
//         {/* seat back */}
//         <path
//           d="M 96 48 Q 96 38 108 38 L 212 38 Q 224 38 224 48 L 224 124 Q 224 132 216 132 L 104 132 Q 96 132 96 124 Z"
//           fill="#26262d" stroke={STROKE} strokeWidth="2" strokeLinejoin="round"
//         />
//         {/* seat base */}
//         <path
//           d="M 76 132 L 244 132 Q 256 132 256 144 L 256 168 Q 256 176 248 176 L 72 176 Q 64 176 64 168 L 64 144 Q 64 132 76 132 Z"
//           fill="#1f1f24" stroke={STROKE} strokeWidth="2" strokeLinejoin="round"
//         />
//         {/* stitching */}
//         <line x1="160" y1="48" x2="160" y2="124" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
//         <line x1="160" y1="140" x2="160" y2="170" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
//       </g>

//       {/* STAIN (BEFORE) - fades out */}
//       <motion.g
//         animate={{ opacity: [1, 1, 0, 0, 1] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.3, 0.7, 0.9, 1] }}
//       >
//         <ellipse cx="180" cy="80" rx="18" ry="11" fill="#6b3d1f" opacity="0.75" />
//         <ellipse cx="180" cy="80" rx="10" ry="6" fill="#5d361c" opacity="0.65" />
//         <ellipse cx="170" cy="155" rx="14" ry="6" fill="#7a4a2a" opacity="0.6" />
//       </motion.g>

//       {/* FRESHENED highlight (AFTER) */}
//       <motion.path
//         d="M 76 132 L 244 132 Q 256 132 256 144 L 256 168 Q 256 176 248 176 L 72 176 Q 64 176 64 168 L 64 144 Q 64 132 76 132 Z"
//         fill={ACC}
//         animate={{ opacity: [0, 0, 0.15, 0.15, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.7, 0.9, 1] }}
//       />

//       {/* STEAM CLEANER moving across */}
//       <motion.g
//         animate={{ x: [-30, 220, 220, -30] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.45, 0.55, 1], ease: "easeInOut" }}
//       >
//         {/* nozzle head */}
//         <rect x="20" y="60" width="40" height="14" rx="4" fill="#fff" stroke={STROKE} strokeWidth="1.5" />
//         <rect x="56" y="60" width="14" height="14" rx="3" fill={ACC} stroke={STROKE} strokeWidth="1.2" />
//         {/* handle going up to top */}
//         <rect x="36" y="20" width="8" height="40" rx="2" fill="#26262d" stroke={STROKE} strokeWidth="1.2" />
//         {/* steam puffs */}
//         {[0, 1, 2, 3].map((i) => (
//           <motion.circle
//             key={i}
//             cx={30 + i * 8}
//             cy={78}
//             r={6 + (i % 2) * 2}
//             fill="#fff"
//             opacity="0.55"
//             animate={{ opacity: [0, 0.7, 0], y: [4, -16] }}
//             transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }}
//           />
//         ))}
//       </motion.g>

//       {/* AFTER sparkles */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.55, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={180} y={80} small />
//         <Sparkle x={210} y={100} small />
//       </motion.g>
//     </svg>
//   );
// }

// /* ========== 9. INTERIOR VACUUMING ========== */
// function VacuumAnim({ intense }) {
//   const d = intense ? 2.6 : 4;
//   return (
//     <svg viewBox="0 0 320 200" className={cardSvg}>
//       <SharedDefs id="vac" />
//       {/* car floor / mat */}
//       <g>
//         <path
//           d="M 30 90 Q 30 78 44 78 L 276 78 Q 290 78 290 92 L 290 168 Q 290 178 280 178 L 40 178 Q 30 178 30 168 Z"
//           fill="#1c1c22" stroke={STROKE} strokeWidth="2" strokeLinejoin="round"
//         />
//         {/* mat lines */}
//         {[0, 1, 2, 3, 4, 5, 6].map((i) => (
//           <line key={i} x1="40" y1={96 + i * 12} x2="280" y2={96 + i * 12} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
//         ))}
//         {/* mat raised border */}
//         <rect x="50" y="90" width="220" height="80" rx="6" fill="none" stroke={ACC} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
//       </g>

//       {/* DEBRIS (BEFORE) - get sucked away */}
//       {[
//         { x: 80, y: 130, r: 3 }, { x: 110, y: 110, r: 2 }, { x: 140, y: 140, r: 2.5 },
//         { x: 170, y: 120, r: 3 }, { x: 200, y: 145, r: 2 }, { x: 230, y: 115, r: 2.5 },
//         { x: 95, y: 150, r: 2 }, { x: 215, y: 135, r: 2 },
//       ].map((p, i) => (
//         <motion.circle
//           key={i}
//           cx={p.x}
//           cy={p.y}
//           r={p.r}
//           fill={i % 2 ? "#8a6a4a" : "#bcbcbc"}
//           animate={{
//             opacity: [1, 1, 0, 0, 1],
//             scale: [1, 1, 0.2, 0.2, 1],
//           }}
//           transition={{ duration: d, repeat: Infinity, times: [0, 0.3, 0.65, 0.9, 1], delay: i * 0.04 }}
//         />
//       ))}

//       {/* VACUUM NOZZLE moving across, with suction lines */}
//       <motion.g
//         animate={{ x: [-20, 220, 220, -20] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.45, 0.55, 1], ease: "easeInOut" }}
//       >
//         {/* hose curving up */}
//         <path d="M 40 20 Q 55 38 60 70" stroke="#26262d" strokeWidth="9" fill="none" strokeLinecap="round" />
//         <path d="M 40 20 Q 55 38 60 70" stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none" strokeLinecap="round" />
//         {/* nozzle head */}
//         <polygon points="42,68 78,68 70,98 50,98" fill={ACC} stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
//         <rect x="46" y="98" width="28" height="6" rx="1" fill="#1f1f22" stroke={STROKE} strokeWidth="1" />
//         {/* suction air lines */}
//         {[0, 1, 2, 3].map((i) => (
//           <motion.line
//             key={i}
//             x1={50 + i * 6} y1="106" x2={50 + i * 6} y2="120"
//             stroke="rgba(255,255,255,0.7)"
//             strokeWidth="2"
//             strokeLinecap="round"
//             animate={{ opacity: [0.2, 1, 0.2] }}
//             transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.08 }}
//           />
//         ))}
//       </motion.g>

//       {/* CLEAN floor sparkle AFTER */}
//       <motion.g
//         animate={{ opacity: [0, 0, 1, 1, 0] }}
//         transition={{ duration: d, repeat: Infinity, times: [0, 0.5, 0.7, 0.9, 1] }}
//       >
//         <Sparkle x={120} y={132} small />
//         <Sparkle x={220} y={120} small />
//         <Sparkle x={170} y={150} small />
//       </motion.g>
//     </svg>
//   );
// }

// const SERVICES = [
//   { key: "interior-cleaning", title: "Interior Cleaning", desc: "Dashboard, trims & cabin restored to factory-fresh.", icon: Brush, Anim: InteriorAnim },
//   { key: "pressure-wash", title: "Pressure Wash", desc: "High-pressure jet strips grime, gentle on paint.", icon: SprayCan, Anim: PressureWashAnim },
//   { key: "car-polishing", title: "Car Polishing", desc: "Circular pad work for a glass-like mirror finish.", icon: Sparkles, Anim: PolishAnim },
//   { key: "window-cleaning", title: "Window Cleaning", desc: "Streak-free squeegee finish, crystal clarity restored.", icon: Droplets, Anim: WindowAnim },
//   { key: "waxing", title: "Car Waxing", desc: "Carnauba seal — rain beads and rolls right off.", icon: Shield, Anim: WaxAnim },
//   { key: "buff-polish", title: "Spot Polishing", desc: "Buffer-grade scratch smoothing for problem panels.", icon: Wrench, Anim: BuffAnim },
//   { key: "rim-clean", title: "Rim & Wheel Clean", desc: "Foam, brush and shine between every alloy spoke.", icon: CircleDot, Anim: RimAnim },
//   { key: "upholstery", title: "Upholstery Care", desc: "Steam-extraction strips stains from fabric and leather.", icon: Sofa, Anim: UpholsteryAnim },
//   { key: "vacuuming", title: "Interior Vacuum", desc: "Industrial vacuum reaches every seam and floor mat.", icon: Wind, Anim: VacuumAnim },
// ];

// function ServiceCard({ svc, index }) {
//   const [hover, setHover] = useState(false);
//   const { Anim, title, desc, icon: Icon, key } = svc;

//   return (
//     <motion.article
//       data-testid={`detail-service-card-${key}`}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       onFocus={() => setHover(true)}
//       onBlur={() => setHover(false)}
//       tabIndex={0}
//       initial={{ opacity: 0, y: 28 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-60px" }}
//       transition={{ duration: 0.5, delay: index * 0.04 }}
//       whileHover={{ scale: 1.03, rotateX: -2, rotateY: 3 }}
//       style={{ transformPerspective: 1000 }}
//       className={`group relative rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden transition-all duration-300 ${
//         hover ? "border-[#FF5E00]/60 shadow-[0_0_45px_rgba(255,94,0,0.18)]" : ""
//       }`}
//     >
//       {/* Animation canvas */}
//       <div className="relative aspect-[5/3] bg-[#0F0F12] border-b border-white/5 overflow-hidden">
//         <div
//           className={`absolute inset-0 transition-opacity duration-500 ${hover ? "opacity-100" : "opacity-0"}`}
//           style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,94,0,0.18), transparent 60%)" }}
//         />
//         <Anim intense={hover} />
//         <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10 text-[10px] tracking-[0.18em] uppercase font-bold text-[#FF5E00]">
//           0{index + 1}
//         </span>
//       </div>

//       <div className="p-6">
//         <div className="flex items-center gap-3 mb-2">
//           <div className="w-9 h-9 rounded-lg bg-[#FF5E00]/10 border border-[#FF5E00]/30 flex items-center justify-center">
//             <Icon className="w-4 h-4 text-[#FF5E00]" />
//           </div>
//           <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight">
//             {title}
//           </h3>
//         </div>
//         <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
//       </div>
//     </motion.article>
//   );
// }

// export default function ServicesGrid() {
//   return (
//     <section
//       id="services-detail"
//       data-testid="services-grid-section"
//       className="relative py-24 md:py-32 border-t border-white/5"
//     >
//       <div className="max-w-7xl mx-auto px-6 md:px-12">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-14"
//         >
//           <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
//             The full menu
//           </span>
//           <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
//             Nine services. <br />
//             <span className="text-[#FF5E00]">One obsession.</span>
//           </h2>
//           <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-xl">
//             Each loop shows the service in action — dirty before, clean after. Hover for a faster demo.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {SERVICES.map((svc, i) => (
//             <ServiceCard key={svc.key} svc={svc} index={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import {
  Brush, SprayCan, Sparkles, Droplets, Shield, Wrench, CircleDot, Sofa, Wind,
} from "lucide-react";

const SERVICES = [
  { key: "interior-cleaning", title: "Interior Cleaning", desc: "Dashboard, trims & cabin restored to factory-fresh.", icon: Brush },
  { key: "pressure-wash", title: "Pressure Wash", desc: "High-pressure jet strips grime, gentle on paint.", icon: SprayCan },
  { key: "car-polishing", title: "Car Polishing", desc: "Circular pad work for a glass-like mirror finish.", icon: Sparkles },
  { key: "window-cleaning", title: "Window Cleaning", desc: "Streak-free squeegee finish, crystal clarity restored.", icon: Droplets },
  { key: "waxing", title: "Car Waxing", desc: "Carnauba seal — rain beads and rolls right off.", icon: Shield },
  { key: "buff-polish", title: "Spot Polishing", desc: "Buffer-grade scratch smoothing for problem panels.", icon: Wrench },
  { key: "rim-clean", title: "Rim & Wheel Clean", desc: "Foam, brush and shine between every alloy spoke.", icon: CircleDot },
  { key: "upholstery", title: "Upholstery Care", desc: "Steam-extraction strips stains from fabric and leather.", icon: Sofa },
  { key: "vacuuming", title: "Interior Vacuum", desc: "Industrial vacuum reaches every seam and floor mat.", icon: Wind },
];

function ServiceCard({ svc, index }) {
  const { title, desc, icon: Icon, key } = svc;

  return (
    <motion.article
      data-testid={`detail-service-card-${key}`}
      tabIndex={0}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="group relative rounded-2xl bg-white/[0.02] border border-white/5 p-6 transition-colors duration-300 hover:border-[#FF5E00]/50 focus-visible:border-[#FF5E00]/50 outline-none"
    >
      {/* ambient hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FF5E00]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative flex items-center justify-between">
        <div className="w-11 h-11 rounded-xl bg-[#FF5E00]/10 border border-[#FF5E00]/30 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#FF5E00]" />
        </div>
        <span className="font-display text-3xl font-bold text-white/10 group-hover:text-[#FF5E00]/40 transition-colors duration-300">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-6 font-display text-lg md:text-xl font-semibold tracking-tight text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </motion.article>
  );
}

export default function ServicesGrid() {
  return (
    <section
      id="services-detail"
      data-testid="services-grid-section"
      className="relative py-24 md:py-32 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-14"
        >
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
            The full menu
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Nine services. <br />
            <span className="text-[#FF5E00]">One obsession.</span>
          </h2>
          <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-xl">
            Pick a single service or combine them. Every job is done by hand, in-studio, with pro-grade gear.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.key} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}