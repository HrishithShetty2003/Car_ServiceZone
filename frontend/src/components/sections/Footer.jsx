import { Phone, MapPin, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const mapUrl =
    "https://www.google.com/maps?q=Service+Zone+Boloor+Sulthan+Bathery+Rd+Mangaluru&output=embed";

  return (
    <footer
      data-testid="footer"
      className="relative border-t border-white/5 bg-[#080808] pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          <div>
            <a href="#top" className="font-display text-3xl font-extrabold tracking-tighter">
              SERVICE<span className="text-[#E61300]">ZONE</span>
            </a>
            <p className="mt-5 text-sm text-zinc-400 max-w-sm leading-relaxed">
              Premium car detailing and care in Mangaluru. Built for drivers who treat
              their car like a part of themselves.
            </p>
            {/* <div className="mt-6 flex gap-3">
              <a href="#" data-testid="social-instagram" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/10 hover:border-[#E61300] hover:text-[#E61300] flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" data-testid="social-facebook" aria-label="Facebook" className="w-10 h-10 rounded-full border border-white/10 hover:border-[#E61300] hover:text-[#E61300] flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" data-testid="social-youtube" aria-label="YouTube" className="w-10 h-10 rounded-full border border-white/10 hover:border-[#E61300] hover:text-[#E61300] flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div> */}

            <a
              href="#booking"
              data-testid="footer-book-cta"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E61300] hover:bg-[#C31000] text-white text-xs font-bold tracking-[0.14em] uppercase accent-glow transition-colors"
            >
              Book a Service
            </a>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-5">Contact</div>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-[#E61300] mt-0.5 flex-shrink-0" />
                <a href="tel:07483911709" className="hover:text-[#E61300]">074839 11709</a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-[#E61300] mt-0.5 flex-shrink-0" />
                <span className="text-zinc-300">
                  Service Zone, Boloor, Sulthan Bathery Rd,<br />
                  near Sesma River View, Mangaluru,<br />
                  Karnataka 575006
                </span>
              </li>
              <li className="flex gap-3 items-start">
                <Mail className="w-4 h-4 text-[#E61300] mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@servicezone.in" className="hover:text-[#E61300]">serviceZone@Mangaluru.in</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-5">Find us</div>
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
              <iframe
                title="Service Zone Location"
                src={mapUrl}
                className="w-full h-full grayscale-[40%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} Service Zone Mangaluru. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
