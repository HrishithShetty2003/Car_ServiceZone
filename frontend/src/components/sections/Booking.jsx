// import { motion } from "framer-motion";
// import { useState } from "react";
// import axios from "axios";
// import { toast } from "sonner";
// import { Send, Loader2 } from "lucide-react";

// const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// const VEHICLE_TYPES = ["Hatchback", "Sedan", "SUV", "Luxury", "Bike", "Other"];
// const SERVICE_OPTIONS = [
//   "Pressure Car Wash",
//   "Interior Cleaning",
//   "Interior Vacuuming",
//   "Car Polishing",
//   "Car Waxing",
//   "Window Cleaning",
//   "Rim & Wheel Cleaning",
//   "Upholstery Cleaning",
//   "Full Detail Package",
// ];

// export default function Booking() {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     vehicle_type: "Sedan",
//     service_type: "Full Detail Package",
//     preferred_date: "",
//     message: "",
//   });
//   const [submitting, setSubmitting] = useState(false);

//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!form.name.trim() || !form.phone.trim()) {
//       toast.error("Please add your name and phone.");
//       return;
//     }
//     setSubmitting(true);
//     try {
//       await axios.post(`${API}/bookings`, form);
//       toast.success("Booking received! We'll call you shortly on " + form.phone);
//       setForm({
//         name: "",
//         phone: "",
//         email: "",
//         vehicle_type: "Sedan",
//         service_type: "Full Detail Package",
//         preferred_date: "",
//         message: "",
//       });
//     } catch (err) {
//       toast.error("Something went wrong. Please try calling 09731926958.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const inputCls =
//     "w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF5E00] focus:ring-2 focus:ring-[#FF5E00]/30 transition";

//   return (
//     <section
//       id="booking"
//       data-testid="booking-section"
//       className="relative py-24 md:py-32 border-t border-white/5"
//     >
//       <div className="absolute inset-0 -z-10 pointer-events-none opacity-50">
//         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl"
//              style={{ background: "radial-gradient(circle, rgba(255,94,0,0.12), transparent 60%)" }} />
//       </div>

//       <div className="max-w-6xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-start">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
//             Get a free quote
//           </span>
//           <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase">
//             Book your <br />
//             <span className="text-[#FF5E00]">Service Zone</span> slot.
//           </h2>
//           <p className="mt-5 text-zinc-400 max-w-md">
//             Drop your details — we'll call you back within the hour with a transparent
//             quote and the next available slot at our Boloor bay.
//           </p>

//           <div className="mt-10 space-y-4 text-sm text-zinc-400">
//             <div>
//               <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">Call us</span>
//               <a href="tel:09731926958" className="block text-2xl font-display font-bold text-white hover:text-[#FF5E00] transition-colors">
//                 097319 26958
//               </a>
//             </div>
//             <div>
//               <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">Visit</span>
//               <p className="text-white">
//                 Service Zone, Boloor,<br />
//                 Sulthan Bathery Rd, near Sesma River View,<br />
//                 Mangaluru, Karnataka 575006
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         <motion.form
//           onSubmit={submit}
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, delay: 0.1 }}
//           data-testid="booking-form"
//           className="p-7 md:p-9 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4"
//         >
//           <div className="grid sm:grid-cols-2 gap-4">
//             <input
//               data-testid="booking-name"
//               value={form.name}
//               onChange={set("name")}
//               placeholder="Full Name"
//               className={inputCls}
//               required
//             />
//             <input
//               data-testid="booking-phone"
//               value={form.phone}
//               onChange={set("phone")}
//               placeholder="Phone Number"
//               type="tel"
//               className={inputCls}
//               required
//             />
//           </div>
//           <input
//             data-testid="booking-email"
//             value={form.email}
//             onChange={set("email")}
//             placeholder="Email (optional)"
//             type="email"
//             className={inputCls}
//           />
//           <div className="grid sm:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
//                 Vehicle Type
//               </label>
//               <select
//                 data-testid="booking-vehicle-type"
//                 value={form.vehicle_type}
//                 onChange={set("vehicle_type")}
//                 className={inputCls}
//               >
//                 {VEHICLE_TYPES.map((v) => (
//                   <option key={v} value={v} className="bg-[#141414]">
//                     {v}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
//                 Service
//               </label>
//               <select
//                 data-testid="booking-service-type"
//                 value={form.service_type}
//                 onChange={set("service_type")}
//                 className={inputCls}
//               >
//                 {SERVICE_OPTIONS.map((s) => (
//                   <option key={s} value={s} className="bg-[#141414]">
//                     {s}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//           <div>
//             <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
//               Preferred Date
//             </label>
//             <input
//               data-testid="booking-date"
//               value={form.preferred_date}
//               onChange={set("preferred_date")}
//               type="date"
//               className={inputCls}
//             />
//           </div>
//           <textarea
//             data-testid="booking-message"
//             value={form.message}
//             onChange={set("message")}
//             placeholder="Anything specific we should know? (optional)"
//             rows={3}
//             className={inputCls + " resize-none"}
//           />

//           <button
//             type="submit"
//             disabled={submitting}
//             data-testid="booking-submit"
//             className="w-full mt-2 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#FF5E00] hover:bg-[#E65500] disabled:opacity-60 text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors"
//           >
//             {submitting ? (
//               <>
//                 <Loader2 className="w-4 h-4 animate-spin" /> Sending
//               </>
//             ) : (
//               <>
//                 Request my quote <Send className="w-4 h-4" />
//               </>
//             )}
//           </button>
//           <p className="text-[11px] text-zinc-500 text-center">
//             By submitting you agree to be contacted on the number provided.
//           </p>
//         </motion.form>
//       </div>
//     </section>
//   );
// }

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { MessageCircle, Phone, MapPin, Check, ChevronDown } from "lucide-react";

const WHATSAPP_NUMBER = "919148071807"; // country code + number, no +
const BUSINESS_PHONE_DISPLAY = "091480 71807";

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

const INITIAL = {
  name: "",
  phone: "",
  vehicle_type: "Sedan",
  service_type: "Full Detail Package",
  preferred_date: "",
  message: "",
};

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF5E00] focus:ring-2 focus:ring-[#FF5E00]/30 transition";

const selectCls =
  "appearance-none w-full px-4 py-3 pr-10 rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-[#FF5E00] focus:ring-2 focus:ring-[#FF5E00]/30 transition";

export default function Booking() {
  const [form, setForm] = useState(INITIAL);
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const waLink = useMemo(() => {
    const lines = [
      "*New Booking Request — Service Zone*",
      "",
      `• Name: ${form.name || "—"}`,
      `• Phone: ${form.phone || "—"}`,
      `• Vehicle: ${form.vehicle_type}`,
      `• Service: ${form.service_type}`,
      `• Preferred date: ${form.preferred_date || "Flexible"}`,
      form.message ? `• Notes: ${form.message}` : "",
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }, [form]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please add your name and phone.");
      return;
    }
    setSending(true);
    // Open WhatsApp with pre-filled message
    window.open(waLink, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp — just hit send to confirm your booking.");
    setTimeout(() => setSending(false), 800);
  };

  return (
    <section
      id="booking"
      data-testid="booking-section"
      className="relative py-24 md:py-32 border-t border-white/5 bg-[#0b0b0b] text-white"
    >
      {/* ambient glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-60">
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,94,0,0.14), transparent 60%)" }}
        />
        <div
          className="absolute left-[-10%] bottom-0 w-[520px] h-[520px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(37,211,102,0.08), transparent 65%)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-14 items-start">
        {/* Left column */}
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF5E00]">
            <span className="h-px w-8 bg-[#FF5E00]" />
            Book on WhatsApp
          </span>

          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase leading-[0.95]">
            Chat with us. <br />
            Book your{" "}
            <span className="text-[#FF5E00]">Service Zone</span> slot.
          </h2>

          <p className="mt-5 text-zinc-400 max-w-md">
            Fill in your details and tap the button — we'll open WhatsApp with your
            booking request ready to send. A real person replies within the hour with a
            transparent quote and the next available bay at Boloor.
          </p>

          {/* trust bullets */}
          <ul className="mt-8 space-y-3 text-sm text-zinc-300">
            {[
              "No spam. No email chains. One WhatsApp thread.",
              "Reply from our detailing team within the hour.",
              "Transparent quote before you commit.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5E00]/15 text-[#FF5E00]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>

          {/* contact block */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-zinc-500">
                <Phone className="h-3.5 w-3.5" /> Call us
              </div>
              <a
                href={`tel:${WHATSAPP_NUMBER}`}
                className="mt-2 block font-display text-xl font-bold text-white hover:text-[#FF5E00] transition-colors"
              >
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-zinc-500">
                <MapPin className="h-3.5 w-3.5" /> Visit
              </div>
              <p className="mt-2 text-sm text-white leading-snug">
                Service Zone, Boloor,
                <br />
                Sulthan Bathery Rd, Mangaluru 575006
              </p>
            </div>
          </div>
        </div>

        {/* Right column — form card */}
        <form
          onSubmit={submit}
          data-testid="booking-form"
          className="relative p-7 md:p-9 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-sm space-y-4 shadow-[0_30px_80px_-40px_rgba(255,94,0,0.35)]"
        >
          {/* header strip */}
          <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Book via WhatsApp</p>
                <p className="text-[11px] text-zinc-500">Replies typically within 1 hour</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-emerald-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Online
            </span>
          </div>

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
              placeholder="WhatsApp Number"
              type="tel"
              className={inputCls}
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
                Vehicle Type
              </label>
              <div className="relative">
                <select
                  data-testid="booking-vehicle-type"
                  value={form.vehicle_type}
                  onChange={set("vehicle_type")}
                  className={selectCls}
                >
                  {VEHICLE_TYPES.map((v) => (
                    <option key={v} value={v} className="bg-[#141414]">
                      {v}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5 ml-1">
                Service
              </label>
              <div className="relative">
                <select
                  data-testid="booking-service-type"
                  value={form.service_type}
                  onChange={set("service_type")}
                  className={selectCls}
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-[#141414]">
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              </div>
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
              className={inputCls + " [color-scheme:dark]"}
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

          {/* message preview */}
          <div className="rounded-xl border border-white/10 bg-black/30 p-3">
            <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-2">
              Message preview
            </p>
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#25D366]/10 border border-[#25D366]/20 px-4 py-3 text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
              {`Hi Service Zone 👋
Booking request:
• ${form.name || "Your name"} · ${form.phone || "Phone"}
• ${form.vehicle_type} — ${form.service_type}
• ${form.preferred_date || "Flexible date"}`}
            </div>
          </div>

          <button
            type="submit"
            disabled={sending}
            data-testid="booking-submit"
            className="group w-full mt-2 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5A] disabled:opacity-60 text-black text-xs font-bold tracking-[0.14em] uppercase transition-colors shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)]"
          >
            <MessageCircle className="w-4 h-4" />
            {sending ? "Opening WhatsApp…" : "Send booking on WhatsApp"}
          </button>

          <p className="text-[11px] text-zinc-500 text-center">
            Opens WhatsApp with your details ready to send. No account needed beyond WhatsApp.
          </p>
        </form>
      </div>
    </section>
  );
}
