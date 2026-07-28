import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CarSVG from "@/components/CarSVG";

const STAGES = [
  {
    key: "wash",
    label: "Pressure Wash",
    desc: "Foam, water, grime gone. Paint untouched.",
    services: "Pressure Wash · Window Clean",
    color: "#1F1F22",
  },
  {
    key: "polish",
    label: "Mirror Polish",
    desc: "Swirls and oxidation buffed to a glass finish.",
    services: "Machine Polishing · Scratch Treatment",
    color: "#23232A",
  },
  {
    key: "repaint",
    label: "Color Restore",
    desc: "Paint correction layer sweeps across — original gloss reborn.",
    services: "Paint Restoration · Touch-Up",
    color: "#E61300",
  },
  {
    key: "wax",
    label: "Wax & Shield",
    desc: "Carnauba seal — rain, UV and grime bounce right off.",
    services: "Wax · Ceramic-Style Coat",
    color: "#262629",
  },
  {
    key: "wheels",
    label: "Interior & Wheels",
    desc: "Cabin vacuumed, upholstery refreshed, alloys spun-clean.",
    services: "Vacuuming · Upholstery · Rim Clean",
    color: "#1F1F22",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const stageRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // pick most-visible entry
        let best = null;
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (!best || e.intersectionRatio > best.intersectionRatio) best = e;
          }
        });
        if (best) {
          const i = Number(best.target.getAttribute("data-index"));
          if (!Number.isNaN(i)) setActive(i);
        }
      },
      { threshold: [0.45, 0.6, 0.75], rootMargin: "-15% 0px -25% 0px" }
    );
    stageRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="journey"
      data-testid="services-section"
      className="relative border-t border-white/5"
    >
      {/* Intro */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 md:pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
            The journey
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Every car's path
            <br />
            <span className="text-[#E61300]">through Service Zone.</span>
          </h2>
          <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-xl">
            One car. Five stages. Scroll down to watch the transformation in real time.
          </p>
        </motion.div>
      </div>

      {/* Sticky scrollytelling layout */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10">
        {/* Sticky car on the left (lg+) */}
        <div className="lg:col-span-6 hidden lg:block">
          <div className="sticky top-24">
          <div
            data-testid="journey-stage-visual"
            data-active-stage={STAGES[active].key}
            className="relative aspect-[5/4] w-full rounded-3xl bg-white/[0.02] border border-white/5 overflow-hidden"
          >
            {/* Stage label overlay */}
            <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
              <div className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur border border-white/10 text-[10px] tracking-[0.18em] uppercase font-bold text-[#E61300]">
                Stage 0{active + 1} · {STAGES[active].label}
              </div>
              <div className="flex gap-1.5">
                {STAGES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === active ? "w-7 bg-[#E61300]" : "w-2 bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* The car */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
                className="w-full"
              >
                <CarSVG stage={active} paintColor={STAGES[active].color} className="w-full h-auto" />
              </motion.div>
            </div>

            {/* Stage description below the car */}
            <AnimatePresence mode="wait">
              <motion.div
                key={STAGES[active].key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4"
              >
                <div>
                  <div className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                    {STAGES[active].label}
                  </div>
                  <div className="text-[11px] tracking-[0.16em] uppercase text-zinc-500 mt-1">
                    {STAGES[active].services}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </div>

        {/* Stages text on the right */}
        <div className="lg:col-span-6 space-y-24 lg:space-y-32 py-12 lg:py-24">
          {STAGES.map((s, i) => (
            <div
              key={s.key}
              ref={(el) => (stageRefs.current[i] = el)}
              data-index={i}
              data-testid={`journey-stage-${s.key}`}
              className="min-h-[55vh] flex flex-col justify-center"
            >
              {/* Mobile car preview (lg-) */}
              <div className="lg:hidden mb-6 relative aspect-[5/4] w-full rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <CarSVG stage={i} paintColor={s.color} className="w-full h-auto" />
                </div>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-[10px] tracking-[0.18em] uppercase font-bold text-[#E61300]">
                  Stage 0{i + 1}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-[11px] tracking-[0.22em] uppercase font-semibold text-zinc-500">
                  Stage 0{i + 1}
                </div>
                <h3 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter uppercase leading-[0.95]">
                  {s.label}
                </h3>
                <p className="mt-4 text-lg md:text-xl text-zinc-300 max-w-md leading-snug">
                  {s.desc}
                </p>
                <div className="mt-5 text-[11px] tracking-[0.18em] uppercase text-[#E61300] font-bold">
                  {s.services}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Closing CTA */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-[#E61300]/15 to-transparent border border-[#E61300]/25 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <div className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              That's the Service Zone treatment.
            </div>
            <div className="mt-1 text-zinc-400 text-sm md:text-base">
              Book your slot today — most full-detail jobs are done same-day.
            </div>
          </div>
          <a
            href="#booking"
            data-testid="journey-cta"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#E61300] hover:bg-[#C31000] text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors"
          >
            Book My Car
          </a>
        </motion.div>
      </div>
    </section>
  );
}
