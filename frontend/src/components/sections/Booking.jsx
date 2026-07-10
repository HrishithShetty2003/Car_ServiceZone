import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const VEHICLE_TYPES = ["Hatchback", "Sedan", "SUV", "Luxury", "Bike", "Other"];
const SERVICE_OPTIONS = [
  "Pressure Car Wash",
  "Interior Cleaning",
  "Interior Vacuuming",
  "Car Polishing",
  "Car Waxing",
  "Window Cleaning",
  "Rim & Wheel Cleaning",
  "Upholstery Cleaning",
  "Full Detail Package",
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle_type: "Sedan",
    service_type: "Full Detail Package",
    preferred_date: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please add your name and phone.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/bookings`, form);
      toast.success("Booking received! We'll call you shortly on " + form.phone);
      setForm({
        name: "",
        phone: "",
        email: "",
        vehicle_type: "Sedan",
        service_type: "Full Detail Package",
        preferred_date: "",
        message: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please try calling 09731926958.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF5E00] focus:ring-2 focus:ring-[#FF5E00]/30 transition";

  return (
    <section
      id="booking"
      data-testid="booking-section"
      className="relative py-24 md:py-32 border-t border-white/5"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-50">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl"
             style={{ background: "radial-gradient(circle, rgba(255,94,0,0.12), transparent 60%)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
            Get a free quote
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
            Book your <br />
            <span className="text-[#FF5E00]">Service Zone</span> slot.
          </h2>
          <p className="mt-5 text-zinc-400 max-w-md">
            Drop your details — we'll call you back within the hour with a transparent
            quote and the next available slot at our Boloor bay.
          </p>

          <div className="mt-10 space-y-4 text-sm text-zinc-400">
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">Call us</span>
              <a href="tel:09731926958" className="block text-2xl font-display font-bold text-white hover:text-[#FF5E00] transition-colors">
                097319 26958
              </a>
            </div>
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">Visit</span>
              <p className="text-white">
                Service Zone, Boloor,<br />
                Sulthan Bathery Rd, near Sesma River View,<br />
                Mangaluru, Karnataka 575006
              </p>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          data-testid="booking-form"
          className="p-7 md:p-9 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              data-testid="booking-name"
              value={form.name}
              onChange={set("name")}
              placeholder="Full Name"
              className={inputCls}
              required
            />
            <input
              data-testid="booking-phone"
              value={form.phone}
              onChange={set("phone")}
              placeholder="Phone Number"
              type="tel"
              className={inputCls}
              required
            />
          </div>
          <input
            data-testid="booking-email"
            value={form.email}
            onChange={set("email")}
            placeholder="Email (optional)"
            type="email"
            className={inputCls}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
                Vehicle Type
              </label>
              <select
                data-testid="booking-vehicle-type"
                value={form.vehicle_type}
                onChange={set("vehicle_type")}
                className={inputCls}
              >
                {VEHICLE_TYPES.map((v) => (
                  <option key={v} value={v} className="bg-[#141414]">
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
                Service
              </label>
              <select
                data-testid="booking-service-type"
                value={form.service_type}
                onChange={set("service_type")}
                className={inputCls}
              >
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s} className="bg-[#141414]">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
              Preferred Date
            </label>
            <input
              data-testid="booking-date"
              value={form.preferred_date}
              onChange={set("preferred_date")}
              type="date"
              className={inputCls}
            />
          </div>
          <textarea
            data-testid="booking-message"
            value={form.message}
            onChange={set("message")}
            placeholder="Anything specific we should know? (optional)"
            rows={3}
            className={inputCls + " resize-none"}
          />

          <button
            type="submit"
            disabled={submitting}
            data-testid="booking-submit"
            className="w-full mt-2 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#FF5E00] hover:bg-[#E65500] disabled:opacity-60 text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Sending
              </>
            ) : (
              <>
                Request my quote <Send className="w-4 h-4" />
              </>
            )}
          </button>
          <p className="text-[11px] text-zinc-500 text-center">
            By submitting you agree to be contacted on the number provided.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
