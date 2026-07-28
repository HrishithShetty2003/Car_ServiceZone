import { useRef, useState } from "react";
import { motion } from "framer-motion";
import beforeImg from "@/assets/before.jpg";
import afterImg from "@/assets/after.jpg";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = (clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section
      id="quality"
      data-testid="before-after-section"
      className="relative py-20 md:py-32 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between flex-wrap gap-6 mb-10"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
              WHAT WE DELIVER
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase max-w-xl">
              Slide to see the <span className="text-[#E61300]">transformation.</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-400 text-base md:text-lg">
            Real work, real quality🛠️ <br />Drag the handle to compare before and after our full detail package⚡
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          ref={ref}
          data-testid="before-after-slider"
          className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-white/[0.02] border border-white/5 select-none cursor-ew-resize"
          onMouseDown={(e) => {
            dragging.current = true;
            update(e.clientX);
          }}
          onMouseMove={(e) => dragging.current && update(e.clientX)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchStart={(e) => update(e.touches[0].clientX)}
          onTouchMove={(e) => update(e.touches[0].clientX)}
        >
          <img
            src={afterImg}
            alt="After professional detailing"
            className="absolute inset-0 h-full w-full object-cover"
            width={1280}
            height={800}
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <img
              src={beforeImg}
              alt="Before detailing"
              className="h-full w-full object-cover"
              style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
              width={1280}
              height={800}
            />
          </div>

          <span className="absolute top-4 left-4 rounded-full bg-black/60 backdrop-blur border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.1em] text-zinc-200">
            Before
          </span>
          <span className="absolute top-4 right-4 rounded-full bg-[#E61300] text-black px-3 py-1 text-xs font-bold uppercase tracking-[0.1em]">
            After
          </span>

          {/* Divider */}
          <div
            className="absolute inset-y-0 w-[2px] bg-[#E61300] shadow-[0_0_16px_rgba(230, 19, 0,0.7)]"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[#E61300] text-black flex items-center justify-center shadow-[0_0_24px_rgba(230, 19, 0,0.5)] font-bold">
              ⇋
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
