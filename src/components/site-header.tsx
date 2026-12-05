import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  Menu,
  X,
  Store,
  Bike,
  Sparkles,
  SlidersHorizontal,
  Compass,
  FileQuestion,
  Phone,
  MessageCircle,
  Home,
  ShieldCheck,
} from "lucide-react";
import logoImg from "@/assets/logo.png";
import shieldImg from "@/assets/logo-icon.png";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/", label: "Home", icon: Home, exact: true, showInDesktop: false },
  { to: "/models", label: "Models", icon: Bike, showInDesktop: true },
  { to: "/compare", label: "Compare", icon: SlidersHorizontal, showInDesktop: true },
  { to: "/about", label: "About", icon: Compass, showInDesktop: true },
  { to: "/contact", label: "Contact", icon: Phone, showInDesktop: true },
  { to: "/complaint-center", label: "Complaint Center", icon: FileQuestion, showInDesktop: false },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Prevent background scroll and mark body when mobile sidebar drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("menu-open");
    } else {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  // Close sidebar on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Main Logo & Brand Mark */}
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="group flex items-center gap-2 sm:gap-3 transition-opacity hover:opacity-90 py-1"
            onClick={() => setOpen(false)}
          >
            <img
              src={shieldImg}
              alt="WEOX Shield Icon"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
            <img
              src={logoImg}
              alt="WEOX Motocraft Pvt Ltd"
              className="h-7 sm:h-9 md:h-10 w-auto object-contain shrink-0"
            />
            <span className="sr-only">WEOX Motorcraft Home</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
            {navLinks
              .filter((item) => item.showInDesktop)
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3.5 py-2 text-sm font-semibold text-foreground/80 transition-all hover:bg-secondary hover:text-foreground"
                  activeProps={{ className: "text-foreground bg-secondary font-bold" }}
                >
                  {item.label}
                </Link>
              ))}

            {/* Subtle Divider */}
            <span className="text-border mx-1.5 select-none" aria-hidden>
              |
            </span>

            <Button
              variant="default"
              size="sm"
              className="font-bold bg-primary text-black rounded-full px-5 py-2 hover:bg-primary/90 shadow-sm transition-all hover:scale-105"
              asChild
            >
              <Link to="/become-a-dealer">Become a Dealer</Link>
            </Button>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl p-2.5 text-foreground transition-colors hover:bg-secondary border border-border/70 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(true)}
          >
            <Menu className="size-6 text-foreground" />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Menu Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Sidebar Menu Drawer Panel */}
      <aside
        className={`fixed inset-y-0 right-0 z-[90] flex h-full w-[85vw] max-w-sm flex-col justify-between border-l border-border bg-background p-6 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile Navigation Sidebar"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex flex-col space-y-6">
          {/* Drawer Header with Logo & Close Button */}
          <div className="flex items-center justify-between border-b border-border/70 pb-4">
            <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
              <img
                src={shieldImg}
                alt="WEOX Shield Icon"
                className="h-9 w-auto object-contain shrink-0"
              />
              <img
                src={logoImg}
                alt="WEOX Motocraft Pvt Ltd"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Close menu"
            >
              <X className="size-6 text-foreground" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile links">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={item.exact ? { exact: true } : undefined}
                  className="flex items-center gap-3.5 rounded-xl px-4 py-3 text-base font-semibold text-foreground/80 transition-all hover:bg-secondary hover:text-foreground"
                  activeProps={{
                    className: "text-primary-foreground bg-primary font-bold shadow-sm",
                  }}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="size-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer Actions & Info */}
        <div className="space-y-4 border-t border-border/70 pt-6">
          <Button
            variant="default"
            size="lg"
            asChild
            className="w-full font-bold bg-primary text-black rounded-xl hover:bg-primary/90 shadow-md"
          >
            <Link to="/become-a-dealer" onClick={() => setOpen(false)}>
              <Store className="size-5 mr-1" aria-hidden />
              Become a Dealer
            </Link>
          </Button>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <a
              href="tel:+923712711010"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary/70 p-2.5 text-center font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <Phone className="size-3.5 text-foreground" /> Call Us
            </a>
            <a
              href="https://wa.me/923712711010"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-center font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="size-3.5 text-emerald-600" /> WhatsApp
            </a>
          </div>

          <p className="text-center text-[11px] text-muted-foreground font-medium">
            Har Safar, Energy ke Sath. &bull; WEOX Motocraft (Pvt) Ltd
          </p>
        </div>
      </aside>
    </>
  );
}
