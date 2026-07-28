// import { useEffect, useState } from "react";
// import { Menu, X, Phone } from "lucide-react";
// import logo from "../../assets/serviceZoneLogo.png";

// const links = [
//   { href: "#why", label: "Why Us" },
//   { href: "#services-detail", label: "Services" },
//   {href:"#quality", label: "Quality"},
//   { href: "#gallery", label: "Gallery" },
//   { href: "#testimonials", label: "Reviews" },
//   // { href: "#booking", label: "Book" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       data-testid="navbar"
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled ? "backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/10" : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
//         <a href="#top" data-testid="navbar-logo" className="flex items-center gap-2 md:gap-3">
//           <img
//             src={logo}
//             alt="ServiceZone logo"
//             className="h-9 w-auto md:h-11 object-contain"
//           />
//           <span className="font-display text-2xl md:text-3xl font-extrabold tracking-tighter">
//             SERVICE<span className="text-[#E61300]">ZONE</span>
//           </span>
//         </a>

//         <nav className="hidden md:flex items-center gap-8">
//           {links.map((l) => (
//             <a
//               key={l.href}
//               href={l.href}
//               data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
//               className="text-sm font-semibold tracking-wide uppercase text-zinc-300 hover:text-[#E61300] transition-colors"
//             >
//               {l.label}
//             </a>
//           ))}
//         </nav>

//         <div className="hidden md:flex items-center gap-4">
//           <a
//             href="tel:7483911709"
//             data-testid="navbar-phone"
//             className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
//           >
//             <Phone className="w-4 h-4 text-[#E61300]" />
//             7483911709
//           </a>
//           <a
//             href="#booking"
//             data-testid="navbar-book-cta"
//             className="px-5 py-2.5 bg-[#E61300] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-full accent-glow hover:bg-[#C31000] transition-colors"
//           >
//             Book a Service
//           </a>
//         </div>

//         <button
//           className="md:hidden text-white p-2"
//           onClick={() => setOpen((v) => !v)}
//           data-testid="navbar-mobile-toggle"
//           aria-label="Toggle menu"
//         >
//           {open ? <X /> : <Menu />}
//         </button>
//       </div>

//       {open && (
//         <div className="md:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/10" data-testid="navbar-mobile-menu">
//           <div className="px-6 py-4 flex flex-col gap-3">
//             {links.map((l) => (
//               <a
//                 key={l.href}
//                 href={l.href}
//                 onClick={() => setOpen(false)}
//                 className="py-2 text-sm font-semibold uppercase tracking-wide text-zinc-200"
//               >
//                 {l.label}
//               </a>
//             ))}
//             <a
//               href="#booking"
//               onClick={() => setOpen(false)}
//               className="mt-2 text-center px-5 py-3 bg-[#E61300] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-full"
//             >
//               Book a Service
//             </a>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "../../assets/serviceZoneLogo.png";

const links = [
  { href: "#why", label: "Why Us" },
  { href: "#services-detail", label: "Services" },
  { href: "#quality", label: "Quality" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "backdrop-blur-xl bg-[#0A0A0A]/85 border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#top"
          data-testid="navbar-logo"
          className="flex items-center gap-2 lg:gap-3 min-w-0 shrink-0 group"
        >
          <img
            src={logo}
            alt="ServiceZone logo"
            className="h-9 w-auto lg:h-11 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tighter whitespace-nowrap">
            SERVICE<span className="text-[#E61300]">ZONE</span>
          </span>
        </a>

        {/* Desktop nav — activates at lg (1024px) so iPad portrait stays clean */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="relative text-sm font-semibold tracking-wide uppercase text-zinc-300 hover:text-white transition-colors py-2 after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-[#E61300] after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">
          <a
            href="tel:7483911709"
            data-testid="navbar-phone"
            className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4 text-[#E61300]" />
            <span className="hidden xl:inline">7483911709</span>
          </a>
          <a
            href="#booking"
            data-testid="navbar-book-cta"
            className="px-5 py-2.5 bg-[#E61300] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-full accent-glow hover:bg-[#C31000] hover:-translate-y-0.5 shadow-lg shadow-[#E61300]/20 transition-all duration-200"
          >
            Book a Service
          </a>
        </div>

        {/* Mobile / tablet: quick-call + hamburger */}
        <div className="flex items-center gap-1 lg:hidden">
          <a
            href="tel:7483911709"
            aria-label="Call us"
            className="p-2.5 text-zinc-200 hover:text-[#E61300] transition-colors"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            className="text-white p-2.5 rounded-md hover:bg-white/5 transition-colors"
            onClick={() => setOpen((v) => !v)}
            data-testid="navbar-mobile-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`absolute inset-0 transition-all duration-300 ${
                  open ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <X
                className={`absolute inset-0 transition-all duration-300 ${
                  open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        className={`lg:hidden overflow-hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/10 transition-[max-height,opacity] duration-500 ease-out ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        data-testid="navbar-mobile-menu"
      >
        <div className="px-6 py-5 flex flex-col gap-1 max-w-2xl mx-auto">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={`py-3 px-2 text-base font-semibold uppercase tracking-wide text-zinc-200 border-b border-white/5 hover:text-[#E61300] hover:pl-4 transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-4 text-center px-5 py-3.5 bg-[#E61300] text-white text-sm font-bold tracking-[0.12em] uppercase rounded-full shadow-lg shadow-[#E61300]/30 hover:bg-[#C31000] transition-colors"
          >
            Book a Service
          </a>
        </div>
      </div>
    </header>
  );
}
