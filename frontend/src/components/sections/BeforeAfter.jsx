import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { GripVertical, ArrowLeftRight, Clock, Sparkles } from "lucide-react";
import BeforeImg from "./beforePic.jpg";
import AfterImg from "./afterPic.png";

const BEFORE_IMG = BeforeImg;
const AFTER_IMG = AfterImg;

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  }, []);

  useEffect(() => {
    const move = (e) => {
      if (!draggingRef.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      updateFromClientX(x);
    };
    const up = () => (draggingRef.current = false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [updateFromClientX]);

  // Gentle intro auto-sweep so the user sees the reveal on scroll
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !played) {
            played = true;
            const start = Date.now();
            const duration = 2200;
            const anim = () => {
              const t = Math.min(1, (Date.now() - start) / duration);
              // ease in-out: 15 -> 85 -> 50
              const eased =
                t < 0.5
                  ? 15 + (85 - 15) * (t * 2)
                  : 85 - (85 - 50) * ((t - 0.5) * 2);
              setPos(eased);
              if (t < 1) requestAnimationFrame(anim);
            };
            requestAnimationFrame(anim);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      data-testid="before-after-section"
      className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden"
    >
      {/* dramatic radial glow */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(255,94,0,0.14), transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
              The Restoration
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter uppercase leading-[0.95]">
              Six hours.
              <br />
              <span className="text-[#FF5E00]">Same car.</span>
            </h2>
            <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-xl">
              Left it in the woods for a decade — brought it back like it just rolled
              out of the showroom. Drag the handle. Watch the decade disappear.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end"
          >
            {[
              { icon: Clock, label: "6 hrs", sub: "Turnaround" },
              { icon: Sparkles, label: "1", sub: "Detailer" },
              { icon: ArrowLeftRight, label: "100%", sub: "Same car" },
            ].map((s) => {
              const I = s.icon;
              return (
                <div
                  key={s.label}
                  className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3"
                >
                  <I className="w-4 h-4 text-[#FF5E00]" />
                  <div>
                    <div className="font-display text-xl font-bold leading-none">{s.label}</div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-zinc-500 mt-1">{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          ref={wrapRef}
          data-testid="before-after-slider"
          className="relative aspect-square md:aspect-[16/10] lg:aspect-[16/9] w-full rounded-3xl overflow-hidden select-none cursor-ew-resize border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
          onMouseDown={(e) => {
            draggingRef.current = true;
            updateFromClientX(e.clientX);
          }}
          onTouchStart={(e) => {
            draggingRef.current = true;
            updateFromClientX(e.touches[0].clientX);
          }}
        >
          {/* AFTER (base layer, fully visible) */}
          <img
            src={AFTER_IMG}
            alt="After Service Zone detailing"
            data-testid="ba-after-image"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* BEFORE (overlay clipped to slider position) */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={BEFORE_IMG}
              alt="Before Service Zone detailing"
              data-testid="ba-before-image"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* subtle vignette on the neglected side */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 40% 60%, transparent 40%, rgba(0,0,0,0.35) 100%)" }}
            />
          </div>

          {/* Labels — dramatic, sit off the vertical bars */}
          <div className="absolute top-5 left-5 flex items-center gap-2 pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
            <span className="px-3 py-1.5 rounded-md bg-black/70 backdrop-blur text-[10px] font-black tracking-[0.22em] uppercase text-zinc-300 border border-white/10">
              Before · Abandoned
            </span>
          </div>
          <div className="absolute top-5 right-5 flex items-center gap-2 pointer-events-none">
            <span className="px-3 py-1.5 rounded-md bg-[#FF5E00] text-[10px] font-black tracking-[0.22em] uppercase text-white shadow-[0_0_25px_rgba(255,94,0,0.5)]">
              After · Service Zone
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E00] shadow-[0_0_10px_rgba(255,94,0,0.8)]" />
          </div>

          {/* Big year overlays for extra drama */}
          <div className="absolute bottom-6 left-6 pointer-events-none">
            <div className="font-display text-4xl md:text-6xl font-black text-white/90 leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              10 <span className="text-zinc-500 text-2xl md:text-3xl align-top">yrs</span>
            </div>
            <div className="text-[10px] tracking-[0.24em] uppercase text-zinc-400 mt-1">in the woods</div>
          </div>
          <div className="absolute bottom-6 right-6 text-right pointer-events-none">
            <div className="font-display text-4xl md:text-6xl font-black text-[#FF5E00] leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              1 <span className="text-white/70 text-2xl md:text-3xl align-top">day</span>
            </div>
            <div className="text-[10px] tracking-[0.24em] uppercase text-[#FF5E00]/80 mt-1">at our bay</div>
          </div>

          {/* Handle */}
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#FF5E00] via-white to-[#FF5E00] shadow-[0_0_30px_rgba(255,94,0,0.85)]"
            style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
              data-testid="before-after-handle"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#FF5E00] flex items-center justify-center accent-glow ring-4 ring-black/40"
            >
              <GripVertical className="w-6 h-6 text-white" />
              <ArrowLeftRight className="w-3 h-3 text-white absolute -bottom-1 -right-1 bg-black rounded-full p-0.5" />
            </motion.div>
          </div>

          {/* Hint bar */}
          <div className="absolute bottom-1/2 translate-y-16 md:translate-y-20 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur border border-white/10 text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-300 flex items-center gap-2">
              <ArrowLeftRight className="w-3 h-3 text-[#FF5E00]" />
              Drag to reveal
            </div>
          </div>
        </motion.div>

        {/* Caption strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="text-sm text-zinc-500 max-w-xl">
            <span className="text-white font-semibold">Case #048 · Borgward Restoration.</span>{" "}
            Deep-decontamination, chassis clean, paint correction, full recoat, chrome re-plate.
          </div>
          <a
            href="#booking"
            data-testid="ba-book-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5E00] hover:bg-[#E65500] text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors self-start md:self-auto"
          >
            Book the same treatment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
