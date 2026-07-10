import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#services-detail", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#booking", label: "Book" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" data-testid="navbar-logo" className="flex items-center gap-2">
          <span className="font-display text-2xl md:text-3xl font-extrabold tracking-tighter">
            SERVICE<span className="text-[#FF5E00]">ZONE</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="text-sm font-semibold tracking-wide uppercase text-zinc-300 hover:text-[#FF5E00] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:09731926958"
            data-testid="navbar-phone"
            className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
          >
            <Phone className="w-4 h-4 text-[#FF5E00]" />
            097319 26958
          </a>
          <a
            href="#booking"
            data-testid="navbar-book-cta"
            className="px-5 py-2.5 bg-[#FF5E00] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-full accent-glow hover:bg-[#E65500] transition-colors"
          >
            Book a Service
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          data-testid="navbar-mobile-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/10" data-testid="navbar-mobile-menu">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-semibold uppercase tracking-wide text-zinc-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-2 text-center px-5 py-3 bg-[#FF5E00] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-full"
            >
              Book a Service
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
