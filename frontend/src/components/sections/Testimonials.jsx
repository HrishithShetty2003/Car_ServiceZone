// import { motion } from "framer-motion";
// import { useState } from "react";
// import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

// const reviews = [
//   {
//     name: "Rohan Kumar",
//     role: "Honda City Owner · Mangaluru",
//     img: "https://images.pexels.com/photos/34770131/pexels-photo-34770131.jpeg",
//     rating: 5,
//     text:
//       "Took my 4-year-old City for a full detail. Came back looking like it just rolled out of the showroom. The team at Boloor genuinely cares about the work.",
//   },
//   {
//     name: "Prajwal Kamath",
//     role: "Hyundai Creta Owner · Kankanady",
//     img: "https://images.pexels.com/photos/28945957/pexels-photo-28945957.jpeg",
//     rating: 5,
//     text:
//       "Upholstery cleaning was unreal. Three years of school-run snack stains gone. Honest pricing, no upsell drama. Booking my next visit already.",
//   },
//   {
//     name: "Shreenidhi Rai",
//     role: "Mahindra Thar Owner · Bejai",
//     img: "https://images.pexels.com/photos/7485047/pexels-photo-7485047.jpeg",
//     rating: 5,
//     text:
//       "Rim cleaning + wax — my Thar's alloys haven't looked this clean since day one. Best car service zone in Mangaluru, hands down.",
//   },
// ];

// export default function Testimonials() {
//   const [i, setI] = useState(0);
//   const next = () => setI((p) => (p + 1) % reviews.length);
//   const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

//   return (
//     <section
//       id="testimonials"
//       data-testid="testimonials-section"
//       className="relative py-24 md:py-32 border-t border-white/5 bg-[#0C0C0C]"
//     >
//       <div className="max-w-5xl mx-auto px-6 md:px-12">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mb-14 text-center"
//         >
//           <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
//             What drivers say
//           </span>
//           <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
//             Trusted across <span className="text-[#E61300]">Mangaluru</span>
//           </h2>
//         </motion.div>

//         <div className="relative">
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="p-8 md:p-12 rounded-2xl bg-white/[0.02] border border-white/5"
//             data-testid={`testimonial-card-${i}`}
//           >
//             <Quote className="w-10 h-10 text-[#E61300]/60 mb-6" />
//             <p className="font-display text-xl md:text-2xl lg:text-3xl font-medium leading-snug tracking-tight">
//               "{reviews[i].text}"
//             </p>
//             <div className="mt-8 flex items-center gap-4">
//               <img
//                 src={reviews[i].img}
//                 alt={reviews[i].name}
//                 className="w-14 h-14 rounded-full object-cover border-2 border-[#E61300]/40"
//               />
//               <div>
//                 <div className="font-display font-semibold text-lg">{reviews[i].name}</div>
//                 <div className="text-xs text-zinc-500 uppercase tracking-wider mt-0.5">
//                   {reviews[i].role}
//                 </div>
//                 <div className="flex gap-0.5 mt-1.5">
//                   {Array.from({ length: reviews[i].rating }).map((_, k) => (
//                     <Star key={k} className="w-3.5 h-3.5 fill-[#E61300] text-[#E61300]" />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           <div className="mt-8 flex items-center justify-center gap-4">
//             <button
//               onClick={prev}
//               data-testid="testimonial-prev"
//               className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
//               aria-label="Previous"
//             >
//               <ChevronLeft className="w-5 h-5" />
//             </button>
//             <div className="flex gap-2">
//               {reviews.map((_, k) => (
//                 <button
//                   key={k}
//                   onClick={() => setI(k)}
//                   data-testid={`testimonial-dot-${k}`}
//                   className={`h-1.5 rounded-full transition-all ${
//                     k === i ? "w-8 bg-[#E61300]" : "w-1.5 bg-white/20"
//                   }`}
//                   aria-label={`Go to slide ${k + 1}`}
//                 />
//               ))}
//             </div>
//             <button
//               onClick={next}
//               data-testid="testimonial-next"
//               className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
//               aria-label="Next"
//             >
//               <ChevronRight className="w-5 h-5" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rev1 from "@/assets/rev1.png";
import rev2 from "@/assets/rev2.png";
import rev3 from "@/assets/rev3.png";
import rev4 from "@/assets/rev4.png";

// Imported so the bundler resolves the actual file (works with Vite/CRA "@/assets" alias).
// If your project doesn't use the "@/assets" alias, change these to a relative path,
// e.g. "../assets/rev1.png" depending on where this file lives.
const reviews = [
  { img: rev1, name: "Nishanth B" },
  { img: rev2, name: "Vipin Karkera" },
  { img: rev3, name: "Kiran Mesta" },
  { img: rev4, name: "Sud Rock" },
];

function ReviewCard({ src, alt, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [12, -12]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-12, 12]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="relative flex-shrink-0 snap-center"
      style={{ perspective: 1200 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          scale: hovered ? 1.08 : 1,
          z: hovered ? 60 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="group relative h-[260px] sm:h-[300px] md:h-[340px] w-auto max-w-[85vw] rounded-2xl overflow-hidden
                   border border-white/10 bg-[#111111] cursor-pointer"
      >
        {/* glow that appears behind the card on hover, reinforcing the "pop" */}
        <motion.div
          animate={{ opacity: hovered ? 0.55 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute -inset-3 rounded-3xl bg-[#E61300] blur-2xl -z-10"
        />

        <motion.div
          style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
          className="relative h-full"
        >
          <img
            src={src}
            alt={alt}
            className="h-full w-auto max-w-[85vw] object-contain select-none pointer-events-none bg-[#1a1a1a]"
            draggable={false}
            loading="lazy"
          />

          {/* subtle sheen sweep on hover */}
          <motion.div
            initial={{ x: "-120%" }}
            animate={{ x: hovered ? "120%" : "-120%" }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
          />
        </motion.div>

        {/* rim light border */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            boxShadow: hovered
              ? "0 25px 60px -15px rgba(230,19,0,0.45), 0 0 0 1px rgba(230,19,0,0.35)"
              : "0 10px 30px -15px rgba(0,0,0,0.6)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Testimonials() {
  const scrollerRef = useRef(null);

  const scrollByAmount = (dir) => {
    if (!scrollerRef.current) return;
    // card widths vary a lot (short vs. long reviews), so jump by a chunk of the
    // visible scroller width rather than a fixed card size
    const amount = scrollerRef.current.clientWidth * 0.7;
    scrollerRef.current.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 md:py-32 border-t border-white/5 bg-[#0C0C0C] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
            What Cusomers Say
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Trusted across <span className="text-[#E61300]">Mangaluru</span>
          </h2>
          <p className="mt-4 text-sm text-zinc-500 uppercase tracking-wider">
            Some of the experiences from our services.
          </p>
        </motion.div>
      </div>

      {/* horizontal scroll stage — full-bleed so cards can pop past the container edge */}
      <div className="relative">
        {/* edge fades so the scroll feels frame-cropped */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10" />

        <div
          ref={scrollerRef}
          className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth
                     px-10 md:px-24 py-10 [scrollbar-width:none] [-ms-overflow-style:none]
                     [&::-webkit-scrollbar]:hidden"
          style={{ perspective: 1500 }}
        >
          {reviews.map((r, idx) => (
            <ReviewCard key={r.img} src={r.img} alt={r.name} index={idx} />
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 mt-8 flex items-center justify-center gap-4">
        <button
          onClick={() => scrollByAmount(-1)}
          data-testid="testimonial-prev"
          className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs text-zinc-500 uppercase tracking-widest">
          Scroll or drag
        </span>
        <button
          onClick={() => scrollByAmount(1)}
          data-testid="testimonial-next"
          className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}