import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CircleDot } from "lucide-react";
// import MuscleCarExplode from "@/components/MuscleCarExplode";
import { useEffect, useState } from "react";
import CarVideo from "@/assets/Car_Video.mp4";

function useNextSlot() {
  const [slot, setSlot] = useState("Today, 4:00 PM");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let target = new Date(now.getTime() + 60 * 60 * 1000);
      const mins = target.getMinutes();
      target.setMinutes(mins < 30 ? 30 : 0);
      if (mins >= 30) target.setHours(target.getHours() + 1);
      target.setSeconds(0);
      if (target.getHours() < 10) target.setHours(10, 0);
      if (target.getHours() >= 19) {
        target = new Date(now);
        target.setDate(now.getDate() + 1);
        target.setHours(10, 0, 0);
      }
      const label = target.getDate() === now.getDate() ? "Today" : "Tomorrow";
      const h12 = ((target.getHours() + 11) % 12) + 1;
      const m = target.getMinutes().toString().padStart(2, "0");
      const ampm = target.getHours() >= 12 ? "PM" : "AM";
      setSlot(`${label}, ${h12}:${m} ${ampm}`);
    };
    tick();
    const id = setInterval(tick, 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return slot;
}

export default function Hero() {
  const nextSlot = useNextSlot();

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100vh] lg:min-h-0 pt-28 md:pt-32 lg:pt-28 pb-16 md:pb-20 lg:pb-24 overflow-hidden noise"
    >
      {/* Radial glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(230, 19, 0,0.18) 0%, transparent 60%)" }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "linear-gradient(to bottom, transparent 70%, #0A0A0A 100%)" }}
        />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#E61300]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-300">
                Premium Auto Detailing · Mangaluru
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] font-extrabold leading-[0.95] tracking-tighter uppercase">
              Your Car,
              <br />
              <span className="text-[#E61300]">Showroom</span> Fresh.
            </h1>

            <p className="mt-6 text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed">
              From pressure wash to mirror-finish polish.<br /> Service Zone delivers
              obsessive detailing for drivers who refuse to settle. <br />
              <span className="text-[#E61300] font-extrabold">Drop in,</span><span className="font-extrabold  font-display"> Drive out shining!</span>
            </p>

            {/* Live slot badge */}
            <motion.div
              data-testid="hero-slot-badge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 inline-flex items-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-white/[0.04] border border-[#E61300]/30 backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-300">
                Next available slot:
              </span>
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#E61300]">
                {nextSlot}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-zinc-500">
                <CircleDot className="w-3 h-3 text-emerald-400" /> 3 bays open
              </span>
            </motion.div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                data-testid="hero-book-cta"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#E61300] hover:bg-[#C31000] text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors"
              >
                Book a Service
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
    
            </div>

            {/* Mini stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { v: "10+", l: "Years" },
                { v: "5K+", l: "Cars Served" },
                { v: "4.9★", l: "Rated" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-2xl md:text-3xl font-bold">{s.v}</div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: realistic muscle-car exploded view */}
          {/* <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-5 relative"
            data-testid="hero-car-animated"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
              className="w-full max-w-[640px] mx-auto"
            >
              <MuscleCarExplode />
            </motion.div>
          </motion.div> */}
           <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-5 relative"
            data-testid="hero-car-animated"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
              className="relative w-full max-w-[420px] mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ aspectRatio: "1176 / 1762" }}
            >
              <video
                src={CarVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              {/* subtle gradient to blend the video into the dark background */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,10,0.55) 0%, transparent 35%), radial-gradient(ellipse at center, transparent 55%, rgba(10,10,10,0.5) 100%)",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
