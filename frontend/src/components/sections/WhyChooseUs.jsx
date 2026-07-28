import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Award, Clock, Users, Star } from "lucide-react";

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  // const inView = useInView(ref, { once: true, margin: "-50px" });
  const inView = useInView(ref, { once: true, margin: "0px 0px 300px 0px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 1, ease: "easeOut" }); //duration: 2 (original)
      return () => controls.stop();
    }
  }, [inView, to, mv]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { icon: Clock, value: 10, suffix: "+", label: "Years of Experience" },
  { icon: Users, value: 5000, suffix: "+", label: "Cars Detailed" },
  { icon: Star, value: 99, suffix: "%", label: "Satisfaction Rate" },
  { icon: Award, value: 25, suffix: "+", label: "Awards & Mentions" },
];

const reasons = [
  { title: "Pro-grade Equipment", desc: "Italian polishers, German vacuums, only OEM-approved chemicals." },
  { title: "Trained Technicians", desc: "Certified detailers with 5+ years average experience per crew." },
  { title: "Transparent Pricing", desc: "No surprise add-ons. Get a clear quote before we touch the car." },
  { title: "Same-Day Service", desc: "Most full-detail packages completed same day. We respect your time." },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      data-testid="why-section"
      className="relative py-24 md:py-32 border-t border-white/5 bg-[#0C0C0C]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
              Why Service Zone
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
              We don't just clean.
              <br />
              <span className="text-[#E61300]">We obsess.</span>
            </h2>
            <p className="mt-5 text-zinc-400 max-w-lg">
              A decade of hands-on work in Mangaluru's toughest coastal climate! <br/>
              Every car that leaves our bay carries our reputation💯💪
            </p>

            <div className="mt-10 space-y-5">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4 items-start">
                  <div className="mt-1 w-6 h-6 rounded-full border border-[#E61300]/60 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#E61300]" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold">{r.title}</div>
                    <div className="text-sm text-zinc-400 mt-0.5">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, "-")}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true,  margin: "0px 0px 300px 0px" }} //no margin values originally
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="p-7 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#E61300]/40 transition-colors"
                >
                  <Icon className="w-7 h-7 text-[#E61300] mb-5" />
                  <div className="font-display text-4xl md:text-5xl font-extrabold tracking-tighter">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                    {s.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
