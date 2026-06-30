import { Logo } from "./Logo";
import {
  complianceBadges,
  footerColumns,
  footerMoreLinks,
  offices,
} from "./footer-data";

function FooterLink({
  label,
  href = "#",
}: {
  label: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="inline-block text-sm text-cream/65 transition-colors hover:text-red"
    >
      {label}
    </a>
  );
}

function ComplianceBadge({
  name,
  status,
  variant = "compliant",
}: {
  name: string;
  status: string;
  variant?: "compliant" | "progress";
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-[10px] font-bold text-cream/80">
        {name.slice(0, 2)}
      </span>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
        <span className="text-xs font-semibold text-cream">{name}</span>
        <span
          className={`w-fit rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
            variant === "progress"
              ? "bg-cream/10 text-cream/80"
              : "bg-red/20 text-cream"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 w-full overflow-hidden rounded-t-[2.5rem] bg-[#0f172a] text-cream 2xl:rounded-t-[3rem]" id="footer">
      <div className="px-6 py-16 lg:px-10 lg:py-24 xl:px-16">
        
        {/* Main Footer Content */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          
          {/* Brand Info Column */}
          <div className="space-y-6">
            <Logo variant="light" />
            <p className="text-sm text-cream/70 leading-relaxed max-w-sm">
              OurHomeFixer Limited is a premier construction, renovation, and interior design firm. We transform spaces with uncompromising precision, premium materials, and master craftsmanship.
            </p>
            <div className="text-xs text-cream/50 space-y-1">
              <p>RC: 6871452</p>
              <p>© 2026 Ourhomefixer Limited. All rights reserved.</p>
            </div>
          </div>

          {/* Quicklinks Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {footerColumns[0].links.map((link) => (
                <li key={link.label}>
                  <FooterLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Services</h3>
            <ul className="space-y-3">
              {footerColumns[2].links.map((link) => (
                <li key={link.label}>
                  <FooterLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </div>

          {/* Trust, Contact & Compliance Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Get In Touch</h3>
              <p className="text-sm text-cream/80">27a Dele Adedeji, Lekki Phase 1, Lagos</p>
              <p className="mt-2 text-sm font-bold text-white">+234 (0) 705-718-9327</p>
              <p className="text-xs text-cream/60">info@ourhomefixer.com</p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-cream mb-4">Registration & Trust</h4>
              <div className="flex flex-col gap-3">
                {complianceBadges.map((badge) => (
                  <ComplianceBadge key={badge.name} name={badge.name} status={badge.status} variant={badge.variant as any} />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Giant branding text at bottom */}
        <div
          className="pointer-events-none relative -mx-6 mt-16 select-none overflow-hidden pb-6 pt-8 sm:-mx-10 sm:mt-20 sm:pb-10"
          aria-hidden="true"
        >
          <p className="footer-display-text text-center text-xl md:text-3xl font-black text-white/5 tracking-widest uppercase">
            OURHOMEFIXER LIMITED
          </p>
        </div>
      </div>
    </footer>
  );
}
