import { motion } from "framer-motion";
import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Rohan Kumar",
    role: "Honda City Owner · Mangaluru",
    img: "https://images.pexels.com/photos/34770131/pexels-photo-34770131.jpeg",
    rating: 5,
    text:
      "Took my 4-year-old City for a full detail. Came back looking like it just rolled out of the showroom. The team at Boloor genuinely cares about the work.",
  },
  {
    name: "Prajwal Kamath",
    role: "Hyundai Creta Owner · Kankanady",
    img: "https://images.pexels.com/photos/28945957/pexels-photo-28945957.jpeg",
    rating: 5,
    text:
      "Upholstery cleaning was unreal. Three years of school-run snack stains gone. Honest pricing, no upsell drama. Booking my next visit already.",
  },
  {
    name: "Shreenidhi Rai",
    role: "Mahindra Thar Owner · Bejai",
    img: "https://images.pexels.com/photos/7485047/pexels-photo-7485047.jpeg",
    rating: 5,
    text:
      "Rim cleaning + wax — my Thar's alloys haven't looked this clean since day one. Best car service zone in Mangaluru, hands down.",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % reviews.length);
  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 md:py-32 border-t border-white/5 bg-[#0C0C0C]"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
            What drivers say
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Trusted across <span className="text-[#E61300]">Mangaluru</span>
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-8 md:p-12 rounded-2xl bg-white/[0.02] border border-white/5"
            data-testid={`testimonial-card-${i}`}
          >
            <Quote className="w-10 h-10 text-[#E61300]/60 mb-6" />
            <p className="font-display text-xl md:text-2xl lg:text-3xl font-medium leading-snug tracking-tight">
              "{reviews[i].text}"
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={reviews[i].img}
                alt={reviews[i].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#E61300]/40"
              />
              <div>
                <div className="font-display font-semibold text-lg">{reviews[i].name}</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider mt-0.5">
                  {reviews[i].role}
                </div>
                <div className="flex gap-0.5 mt-1.5">
                  {Array.from({ length: reviews[i].rating }).map((_, k) => (
                    <Star key={k} className="w-3.5 h-3.5 fill-[#E61300] text-[#E61300]" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              data-testid="testimonial-prev"
              className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  data-testid={`testimonial-dot-${k}`}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-8 bg-[#E61300]" : "w-1.5 bg-white/20"
                  }`}
                  aria-label={`Go to slide ${k + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              data-testid="testimonial-next"
              className="w-11 h-11 rounded-full border border-white/10 hover:border-[#E61300] hover:bg-[#E61300]/10 flex items-center justify-center transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
