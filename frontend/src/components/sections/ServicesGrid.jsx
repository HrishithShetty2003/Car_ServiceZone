import { motion } from "framer-motion";
import {
  // Brush, SprayCan, Sparkles, Droplets, Shield, Wrench, CircleDot, Sofa, Wind,
  Wrench,         // Mechanical Repairs
  CircleDot,// ShieldAlert,    // Body Repair (or Car)
  Sparkles,       // Vehicle Detailing
  Droplet,        // Regular Oil Maintenance
  Shield,         // Car Major Repair
  Paintbrush,     // Denting & Painting
  Cpu,            // OBD Scanning
  Sofa,// Sparkle,        // Interior Car Wash
  Sun,            // Exterior Polishing
  Zap,            // Electrical Repairs
  PlusCircle
} from "lucide-react";

const SERVICES = [
  { key: "mechanical-repairs", title: "Mechanical Repairs", desc: "Comprehensive fixes for brakes, suspension, steering, and vital engine components to ensure a smooth drive.", icon: Wrench },
  { key: "body-repair", title: "Body Repair", desc: "Structural restoration and collision repair to bring your car’s body back to factory standards.", icon: CircleDot },
  { key: "vehicle-detailing", title: "Vehicle Detailing", desc: "Deep cleaning and protective treatments inside and out to restore your car to like-new condition.", icon: Sparkles },
  { key: "regular-oil-maintenance", title: "Regular Oil Maintenance", desc: "Protect your engine and prolong its life with fast, premium oil and filter changes.", icon: Droplet },
  { key: "car-major-repair", title: "Car Major Repair", desc: "Expert overhaul and restorative repairs for complex engine, transmission, and drivetrain failures.", icon: Shield },
  { key: "denting-painting", title: "Denting & Painting", desc: "Flawless dent removal and precision color-matched paint restoration to eliminate scratches and dings.", icon: Paintbrush },
  { key: "obd-scanning", title: "OBD Scanning", desc: "Advanced computer diagnostics to accurately pinpoint dashboard warning lights and hidden issues.", icon: Cpu },
  { key: "interior-car-wash", title: "Interior Car Wash", desc: "Thorough vacuuming, sanitization, and stain removal to keep your cabin fresh, clean, and hygienic.", icon: Sofa },
  { key: "exterior-polishing", title: "Exterior Polishing", desc: "High-grade paint correction and deep polishing to give your car a high-gloss, showroom shine.", icon: Sun },
  { key: "electrical-repairs", title: "Electrical Repairs", desc: "Reliable troubleshooting and repairs for modern wiring, sensors, lights, and electronic systems.", icon: Zap },
  { key: "extra-fitments", title: "Extra Fitments", desc: "Custom installation of aftermarket accessories, audio systems, safety upgrades, and personal enhancements.", icon: PlusCircle },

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
      className="group relative rounded-2xl bg-white/[0.02] border border-white/5 p-6 transition-colors duration-300 hover:border-[#E61300]/50 focus-visible:border-[#E61300]/50 outline-none"
    >
      {/* ambient hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#E61300]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative flex items-center justify-between">
        <div className="w-11 h-11 rounded-xl bg-[#E61300]/10 border border-[#E61300]/30 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#E61300]" />
        </div>
        <span className="font-display text-3xl font-bold text-white/10 group-hover:text-[#E61300]/40 transition-colors duration-300">
          {index + 1}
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
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E61300]">
            The full menu
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Eleven services. <br />
            <span className="text-[#E61300]">One obsession.</span>
          </h2>
          <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-xl">
            Pick a single service or combine them✔️<br/>Every job is done by hand, in-studio, with pro-grade gear👨🏻‍🔧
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