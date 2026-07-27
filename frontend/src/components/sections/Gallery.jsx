import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

const shots = [
  { src: g1, alt: "Foam pressure wash", span: "row-span-2" },
  { src: g2, alt: "Machine polish detail", span: "" },
  { src: g3, alt: "Immaculate interior", span: "" },
  { src: g4, alt: "Alloy wheel close-up", span: "row-span-2" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 md:py-32 border-t border-white/5"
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
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
              03 — Gallery
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
              Inside the <span className="text-[#FF5E00]">studio.</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-400 text-base md:text-lg">
            A peek at recent work. New photos added every week — follow along or come see it in person.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {shots.map((s, i) => (
            <motion.div
              key={i}
              data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-white/[0.02] border border-white/5 transition-colors duration-300 hover:border-[#FF5E00]/50 ${s.span}`}
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10 text-[10px] tracking-[0.18em] uppercase font-bold text-[#FF5E00]">
                0{i + 1}
              </span>
              <span className="absolute bottom-3 left-3 text-xs text-zinc-200 opacity-0 group-hover:opacity-100 transition duration-300">
                {s.alt}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}