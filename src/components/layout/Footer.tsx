import Logo from "@/components/ui/Logo";

const INSTAGRAM_URL = "https://www.instagram.com/fdecorbyswapnil";

const partners = ["D'Decor", "Asian Paints", "HunterDouglas", "Somfy"];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-5 lg:col-span-1">
          <Logo height={60} />
          <div className="h-px w-10 bg-gold/40" />
          <p className="text-cream-muted/50 font-sans text-sm leading-relaxed">
            Premium luxury furnishing solutions for hospitality, institutional,
            and residential spaces across India.
          </p>
        </div>

        {/* Quick links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-gold text-xs tracking-widest uppercase font-sans">Quick Links</h4>
          {["Services", "Projects", "Partners", "Locations", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-cream-muted/60 hover:text-gold font-sans text-sm transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Brand partners */}
        <div className="flex flex-col gap-4">
          <h4 className="text-gold text-xs tracking-widest uppercase font-sans">Brand Partners</h4>
          {partners.map((p) => (
            <span key={p} className="text-cream-muted/60 font-sans text-sm">{p}</span>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h4 className="text-gold text-xs tracking-widest uppercase font-sans">Contact</h4>
          <div className="flex flex-col gap-3 font-sans text-sm text-cream-muted/60">
            <p>Swapnil Saraf</p>
            <a href="tel:+919810483123" className="hover:text-gold transition-colors duration-300">
              +91-9810483123
            </a>
            <a href="tel:01147028215" className="hover:text-gold transition-colors duration-300">
              011-47028215
            </a>
            <a
              href="mailto:sarahomefashion@gmail.com"
              className="hover:text-gold transition-colors duration-300 break-all"
            >
              sarahomefashion@gmail.com
            </a>
            {/* Instagram — placed below email */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gold transition-colors duration-300"
            >
              <InstagramIcon className="w-4 h-4" />
              @fdecorbyswapnil
            </a>
            <a
              href="http://www.fdecor.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors duration-300"
            >
              www.fdecor.co.in
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-muted/30 font-sans text-xs">
            © {year} F Decor Furnishing. All rights reserved.
          </p>
          <p className="text-gold/40 font-sans text-xs tracking-widest uppercase">
            Live Beautiful
          </p>
        </div>
      </div>
    </footer>
  );
}
