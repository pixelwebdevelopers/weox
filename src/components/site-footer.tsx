import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import logoImg from "@/assets/logo.png";
import shieldImg from "@/assets/logo-icon.png";

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/models", label: "Electric Scooters" },
  { to: "/compare", label: "Compare Models" },
  { to: "/about", label: "About WEOX" },
] as const;

const supportLinks = [
  { to: "/become-a-dealer", label: "Become a Dealer" },
  { to: "/complaint-center", label: "Complaint Center" },
  { to: "/contact", label: "Contact Us" },
  { to: "/privacy-policy", label: "Privacy Policy" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white text-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={shieldImg}
              alt="WEOX Shield Icon"
              className="h-10 sm:h-11 w-auto object-contain shrink-0"
            />
            <img
              src={logoImg}
              alt="WEOX Motocraft Pvt Ltd"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </div>
          <p className="text-sm font-semibold tracking-wide text-foreground/80 italic">
            We own the future
          </p>
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
            WEOX Motorcraft makes electric bikes and scooters for everyday travel in Pakistan —
            economical, dependable and built for cleaner streets.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-bold text-foreground">
            <Zap className="size-3 text-primary fill-primary" /> 100% Electric Mobility
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Explore Lineup
          </h3>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Customer Support & Dealership
          </h3>
          <ul className="mt-4 space-y-2.5">
            {supportLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Official Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
              <span>
                <strong className="font-semibold text-foreground">WEOX Motocraft (Pvt) Ltd</strong>
                <br />
                Plot No. 16-2, Sector I, Sultanabad, Karachi, Pakistan
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-foreground" aria-hidden />
              <a href="tel:+923712711010" className="font-medium text-foreground hover:underline">
                +92 371 2711010
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="size-4 shrink-0 text-emerald-600" aria-hidden />
              <a
                href="https://wa.me/923712711010"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline"
              >
                WhatsApp Direct Support
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-foreground" aria-hidden />
              <a href="mailto:info@weox.pk" className="text-muted-foreground hover:text-foreground">
                info@weox.pk
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border bg-secondary/50">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} WEOX Motocraft (Private) Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a
              href="https://pixelwebdevelopers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Developed by{" "}
              <span className="font-semibold text-foreground">Pixel Web Developers</span>
            </a>
            <span className="hidden sm:inline text-border" aria-hidden>
              |
            </span>
            <Link to="/privacy-policy" className="hover:text-foreground hover:underline">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-border" aria-hidden>
              |
            </span>
            <span className="font-bold tracking-wider uppercase text-foreground text-[11px]">
              Har Safar, Energy ke Sath.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
