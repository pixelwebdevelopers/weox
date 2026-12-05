import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { models } from "@/data/models";
import { Button } from "@/components/ui/button";
import heroBgDesktop from "@/assets/hero-bg-desktop.jpg";
import heroBgMobile from "@/assets/hero-bg-mobile.jpg";
import aboutCityImg from "@/assets/about-city.jpg";
import {
  Zap,
  BatteryCharging,
  ShieldCheck,
  Clock,
  ArrowRight,
  Store,
  ChevronDown,
  Wrench,
  Fuel,
  RotateCcw,
  Disc,
  Layers,
  HelpCircle,
  Bike,
  Leaf,
  Calculator,
  Route as RouteIcon,
  PlayCircle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

const faqs = [
  {
    q: "How and where do I charge the battery?",
    a: "Every WEOX scooter comes with a detachable LiFePO4 battery pack that you can unlock and carry indoors like a small briefcase. Simply plug the provided intelligent charger into any standard 220V household wall socket at home, apartment, or office. Full charge takes between 3 to 5 hours.",
  },
  {
    q: "How does LiFePO4 battery chemistry handle Pakistan's extreme summer heat?",
    a: "Unlike common lithium-ion chemistries (NMC) that suffer thermal stress at high ambient temperatures, Lithium Iron Phosphate (LiFePO4) is chemically inert, non-combustible, and rated for operating temperatures up to 60°C. It eliminates thermal runaway risks and guarantees 2,000 to 3,000 full charging cycles (7 to 10 years of typical daily commuting).",
  },
  {
    q: "How much cheaper is a WEOX electric scooter compared to a petrol bike?",
    a: "A standard 70cc/125cc motorcycle consumes around PKR 8.00 per kilometer at current petrol rates. A WEOX electric scooter consumes roughly 1.5 units of electricity per 100 km, which equates to only PKR 1.20 per kilometer on domestic tariffs. Commuters travelling 40 km daily save over PKR 75,000 to PKR 100,000 every year in petrol and routine oil changes.",
  },
  {
    q: "Do WEOX scooters have reverse gear assist?",
    a: "Yes! All WEOX models feature an electric reverse assist push-button on the handlebar, making backing out of tight parking spaces or inclines effortless.",
  },
  {
    q: "What does the 4-year warranty cover?",
    a: "We provide an ironclad factory warranty of 4 years or 50,000 kilometers on the LiFePO4 battery cells and internal Battery Management System (BMS), plus a 2-year warranty on the high-efficiency electric hub motor.",
  },
];

const modelCategoryBadges: Record<string, string> = {
  moto: "City Commuter",
  nurix: "Urban Cruiser",
  omo: "Smart Everyday",
  zurix: "Long-Range Sport",
  yalghaar: "Flagship Performance",
};

const marqueeFeatures = [
  {
    title: "LiFePO4 Portable Battery",
    icon: BatteryCharging,
  },
  {
    title: "4-Year Battery Warranty",
    icon: ShieldCheck,
  },
  {
    title: "2,000–3,000 Charging Cycles",
    icon: RotateCcw,
  },
  {
    title: "Dual Disc Brakes with CBS",
    icon: Disc,
  },
  {
    title: "Heavy-Duty Alloy Rims",
    icon: Layers,
  },
  {
    title: "2-Year Motor Warranty",
    icon: Wrench,
  },
];

function IndexPage() {
  // Fuel Savings Calculator state
  const [dailyKm, setDailyKm] = useState<number>(45);
  const [petrolPrice, setPetrolPrice] = useState<number>(300); // PKR per liter (200–400)
  const [showCostBreakdown, setShowCostBreakdown] = useState<boolean>(true);
  const petrolMileage = 35; // km per liter
  const electricCostPerKm = 1.2; // PKR per km on domestic tariff

  const monthlyDays = 26; // working days
  const monthlyKm = dailyKm * monthlyDays;
  const monthlyPetrolCost = Math.round((monthlyKm / petrolMileage) * petrolPrice);
  const monthlyElectricCost = Math.round(monthlyKm * electricCostPerKm);
  const monthlySavings = monthlyPetrolCost - monthlyElectricCost;
  const annualSavings = monthlySavings * 12;
  const annualCo2SavedKg = Math.round(monthlyKm * 12 * 0.082); // ~82g CO2/km ICE average

  // Model selection filter state for "Find your WEOX"
  const [activeTab, setActiveTab] = useState<"featured" | "all">("featured");

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Models displayed in Find Your WEOX
  const featuredModels = models.filter((m) => ["moto", "nurix", "yalghaar"].includes(m.slug));
  const displayedModels = activeTab === "featured" ? featuredModels : models;

  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Hero Section (Exact Desktop & Mobile Design from Reference) */}
      <section className="relative min-h-[92vh] lg:min-h-[86vh] overflow-hidden border-b border-border bg-white flex items-start lg:items-center">
        {/* Desktop Full-Bleed Background Image */}
        <img
          src={heroBgDesktop}
          alt="WEOX Electric Scooter Reveal on Podium with Minar-e-Pakistan"
          className="hidden lg:block absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none z-0"
        />

        {/* Mobile Full-Bleed Background Image */}
        <img
          src={heroBgMobile}
          alt="WEOX Electric Scooter Reveal on Podium with Minar-e-Pakistan"
          className="lg:hidden absolute inset-0 h-full w-full object-cover object-bottom pointer-events-none select-none z-0"
        />

        {/* Subtle Readability Gradient Overlays (Left on Desktop, Top on Mobile) */}
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-white/95 via-white/75 to-transparent pointer-events-none z-0" />
        <div className="lg:hidden absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-white/80 via-white/45 to-transparent pointer-events-none z-0" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 pb-[46vh] sm:px-6 sm:pt-12 sm:pb-[44vh] lg:py-20">
          <div className="max-w-lg lg:max-w-xl space-y-5">
            {/* Tagline Accent Pill */}
            <div className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-foreground/85">
              <span className="h-1 w-5 rounded-full bg-primary inline-block" />
              <span>Har Safar, Energy ke Sath.</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.65rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black tracking-tight text-foreground leading-[1.03]">
              Your everyday
              <br />
              ride.
              <br />
              <span className="text-primary">Reimagined.</span>
            </h1>

            {/* Subheading */}
            <p className="text-sm sm:text-base lg:text-[17px] text-foreground/75 font-medium leading-relaxed">
              Explore electric mobility for everyday Pakistan.
            </p>

            {/* Hero Frosted Stats Card */}
            <div className="grid grid-cols-3 items-center rounded-2xl border border-white/80 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.06)] px-3 sm:px-5 py-3 sm:py-3.5 max-w-md lg:max-w-lg">
              <div className="flex items-center gap-2 sm:gap-3 pr-2">
                <RouteIcon className="size-5 sm:size-6 text-primary shrink-0" />
                <div>
                  <div className="text-sm sm:text-lg font-extrabold text-foreground leading-tight">
                    160 km
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                    Max Range
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 border-x border-border/70 px-2.5 sm:px-4">
                <Zap className="size-5 sm:size-6 text-primary shrink-0" />
                <div>
                  <div className="text-sm sm:text-lg font-extrabold text-foreground leading-tight">
                    90 km/h
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                    Top Speed
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 pl-2.5 sm:pl-4">
                <ShieldCheck className="size-5 sm:size-6 text-primary shrink-0" />
                <div>
                  <div className="text-sm sm:text-lg font-extrabold text-foreground leading-tight">
                    4 Years
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                    Warranty
                  </div>
                </div>
              </div>
            </div>

            {/* Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-1">
              <Button
                size="lg"
                asChild
                className="font-bold bg-primary text-black hover:bg-primary/90 shadow-sm rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base transition-all hover:scale-[1.02]"
              >
                <Link to="/models">
                  Explore Models <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="font-bold bg-white/85 backdrop-blur-sm text-foreground border border-foreground/75 hover:bg-white rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base flex items-center gap-2 transition-all"
              >
                <a
                  href="https://wa.me/923712711010?text=Hello%20WEOX%20Motorcraft,%20I%20would%20like%20to%20learn%20more%20about%20your%20electric%20scooters."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle className="size-4 sm:size-5" /> Talk to WEOX
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Highlight Feature Strip (Exact strip from attached image) */}
      <section className="border-b border-border bg-white py-5 sm:py-6" aria-label="Core benefits">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-6 text-sm sm:text-base font-bold text-foreground">
            <div className="flex items-center gap-3">
              <Zap className="size-5 text-primary fill-primary shrink-0" />
              <span>Electric travel</span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-border" aria-hidden />
            <div className="flex items-center gap-3">
              <Bike className="size-5 text-primary shrink-0" />
              <span>Everyday practicality</span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-border" aria-hidden />
            <div className="flex items-center gap-3">
              <Leaf className="size-5 text-primary shrink-0" />
              <span>Less dependence on petrol</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Engineering Strip */}
      <section
        className="marquee-container relative overflow-hidden border-b border-border bg-secondary/30 py-4 select-none"
        aria-label="Key engineered features"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent" />

        <div className="flex w-max">
          {/* Track 1 */}
          <div className="flex shrink-0 animate-marquee items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
            {marqueeFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-2.5 shadow-sm transition-all duration-300 hover:border-primary shrink-0"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="size-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Track 2 (Clone for infinite seamless loop) */}
          <div
            className="flex shrink-0 animate-marquee items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
            aria-hidden="true"
          >
            {marqueeFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.title}-clone`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-2.5 shadow-sm transition-all duration-300 hover:border-primary shrink-0"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="size-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* "Find your WEOX" Section (Clean White Vehicle Gallery from Attached Image) */}
      <section className="py-16 sm:py-24 border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Section Header */}
          <div className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              {/* Lime accent bar */}
              <div className="h-1.5 w-8 rounded-full bg-primary mb-3" />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground">
                Find your WEOX
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xl">
                Engineered with high-cycle LiFePO4 batteries, dual disc CBS brakes, and durable
                alloy chassis.
              </p>
            </div>

            {/* Model switcher tabs */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("featured")}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === "featured"
                    ? "bg-primary text-black shadow-sm"
                    : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                Featured Lineup
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === "all"
                    ? "bg-primary text-black shadow-sm"
                    : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                All 5 Models
              </button>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="hidden md:inline-flex text-xs font-semibold rounded-full"
              >
                <Link to="/compare">
                  Compare Specs <ArrowRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Scooters Grid (Clean White Background with Soft Shadow under Tires) */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {displayedModels.map((scooter) => (
              <div
                key={scooter.slug}
                className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-primary/60"
              >
                <div>
                  {/* Category Pill */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/80 px-3 py-1 text-[11px] font-bold text-foreground">
                      <Zap className="size-3 text-primary fill-primary" />
                      {modelCategoryBadges[scooter.slug] || "Electric"}
                    </span>
                    <span className="text-xs font-bold text-muted-foreground">
                      {scooter.topSpeed}
                    </span>
                  </div>

                  {/* Clean Scooter Image Stage */}
                  <Link
                    to="/models/$slug"
                    params={{ slug: scooter.slug }}
                    className="block relative aspect-16/11 w-full overflow-hidden rounded-2xl bg-secondary/30 p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                  >
                    <img
                      src={scooter.image}
                      alt={scooter.name}
                      className="h-full w-full object-contain drop-shadow-md transition-all duration-300"
                    />
                  </Link>

                  {/* Model Name and Info */}
                  <div className="mt-5 space-y-1.5">
                    <h3 className="text-2xl sm:text-3xl font-black text-foreground group-hover:text-foreground/90 transition-colors">
                      {scooter.name.replace("WEOX ", "")}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium line-clamp-1">
                      {scooter.tagline}
                    </p>
                  </div>

                  {/* Key Metrics Chips */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-border/60 text-xs">
                    <div className="rounded-xl bg-secondary/60 p-2 text-center">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground">
                        Range / Charge
                      </div>
                      <div className="font-extrabold text-foreground mt-0.5">{scooter.range}</div>
                    </div>
                    <div className="rounded-xl bg-secondary/60 p-2 text-center">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground">
                        Battery
                      </div>
                      <div className="font-extrabold text-foreground mt-0.5">
                        {scooter.batteryCapacity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* "View model ->" Link (Exact design from reference image) */}
                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between">
                  <Link
                    to="/models/$slug"
                    params={{ slug: scooter.slug }}
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-foreground hover:text-primary transition-colors"
                  >
                    <span>View model</span>
                    <ArrowRight className="size-4 text-primary" />
                  </Link>

                  <Link
                    to="/contact"
                    search={{ model: scooter.name }}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Test Ride &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Button variant="outline" size="sm" asChild className="w-full font-bold">
              <Link to="/compare">
                Compare All Models <ArrowRight className="ml-1.5 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Fuel Savings Calculator Section ("More journeys. Less petrol." from Attached Mockup) */}
      <section
        className="py-16 sm:py-24 border-b border-border bg-secondary/20 relative"
        id="running-cost"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Rounded/Circular City Roadway Image (Exact visual from attached mockup) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-square overflow-hidden rounded-[2.5rem] sm:rounded-full border-4 border-white shadow-2xl">
                <img
                  src={aboutCityImg}
                  alt="City highway commute with modern skyline and green trees"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right Column: Calculator Controls & Exact Content from Attached Image */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                {/* Lime accent bar */}
                <div className="h-1.5 w-8 rounded-full bg-primary mb-3" />
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground leading-[1.12]">
                  More journeys.
                  <br />
                  Less petrol.
                </h2>
                <p className="mt-3 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  See how electric mobility can fit your daily routine with a simple running cost
                  estimate.
                </p>
              </div>

              {/* Daily Distance Slider Block */}
              <div className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-md space-y-5">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label
                      htmlFor="daily-distance-slider"
                      className="text-sm sm:text-base font-black text-foreground"
                    >
                      Daily distance
                    </label>
                    <span className="font-mono text-xl sm:text-2xl font-black text-foreground bg-primary/20 px-3 py-1 rounded-xl">
                      {dailyKm} km
                    </span>
                  </div>

                  <input
                    id="daily-distance-slider"
                    type="range"
                    min={10}
                    max={120}
                    step={5}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    className="w-full accent-primary h-2.5 bg-secondary rounded-lg cursor-pointer transition-all"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2 font-semibold">
                    <span>10 km</span>
                    <span>60 km</span>
                    <span>120 km</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label
                      htmlFor="fuel-price-slider"
                      className="text-sm sm:text-base font-black text-foreground"
                    >
                      Fuel price
                    </label>
                    <span className="font-mono text-xl sm:text-2xl font-black text-foreground bg-primary/20 px-3 py-1 rounded-xl">
                      PKR {petrolPrice}
                    </span>
                  </div>

                  <input
                    id="fuel-price-slider"
                    type="range"
                    min={200}
                    max={400}
                    step={1}
                    value={petrolPrice}
                    onChange={(e) => setPetrolPrice(Number(e.target.value))}
                    className="w-full accent-primary h-2.5 bg-secondary rounded-lg cursor-pointer transition-all"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2 font-semibold">
                    <span>200 PKR</span>
                    <span>300 PKR</span>
                    <span>400 PKR</span>
                  </div>
                </div>

                {/* Explore running costs CTA Button (from attached mockup) */}
                <Button
                  size="lg"
                  onClick={() => setShowCostBreakdown(true)}
                  className="w-full font-bold bg-primary text-black hover:bg-primary/90 rounded-xl py-4 text-base shadow-md shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <Calculator className="size-5" />
                  Explore running costs <ArrowRight className="size-4" />
                </Button>

                {/* Calculated Economics Breakdown */}
                {showCostBreakdown && (
                  <div className="space-y-4 pt-2 border-t border-border animate-in fade-in duration-300">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-red-900 uppercase">
                          <Fuel className="size-4 text-red-600" /> Monthly Petrol Cost
                        </div>
                        <div className="text-xl sm:text-2xl font-black text-red-950 mt-1">
                          PKR {monthlyPetrolCost.toLocaleString()}
                        </div>
                        <span className="text-[11px] text-red-700 mt-0.5 block">
                          Based on {monthlyKm} km monthly travel @ PKR {petrolPrice}/L
                        </span>
                      </div>

                      <div className="rounded-2xl border border-lime-300 bg-lime-50/70 p-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-lime-900 uppercase">
                          <Zap className="size-4 text-lime-700" /> Monthly WEOX Electricity Cost
                        </div>
                        <div className="text-xl sm:text-2xl font-black text-lime-950 mt-1">
                          PKR {monthlyElectricCost.toLocaleString()}
                        </div>
                        <span className="text-[11px] text-lime-800 mt-0.5 block">
                          Charged at standard home wall socket
                        </span>
                      </div>
                    </div>

                    {/* Big Annual Cash Savings Highlight */}
                    <div className="rounded-2xl border border-primary/50 bg-primary/10 p-5 text-center space-y-1">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-foreground/80">
                        Estimated Annual Cash Savings
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-foreground">
                        PKR {annualSavings.toLocaleString()} / year
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Plus save ~{annualCo2SavedKg.toLocaleString()} kg of greenhouse CO₂
                        emissions!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose WEOX Motorcraft Pillars */}
      <section className="py-16 sm:py-24 border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Built for Pakistan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">
              Why Choose WEOX Motorcraft?
            </h2>
            <p className="mt-3 text-muted-foreground text-sm">
              Designed from the ground up to solve daily transport challenges with robust battery
              chemistry and reliable components.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:border-primary transition-all">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/20 text-foreground mb-5">
                <BatteryCharging className="size-6 text-primary fill-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Detachable LFP Battery</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Take the battery indoors to charge in your apartment, home, or office with any
                regular 220V plug. Safe Lithium Iron Phosphate (LiFePO4) chemistry eliminates
                thermal runaway risks.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:border-primary transition-all">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/20 text-foreground mb-5">
                <ShieldCheck className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">4-Year / 50k km Warranty</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every scooter comes backed by an industry-leading 4-year or 50,000 km battery
                warranty and 2-year motor warranty, supported by certified local workshops.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm hover:shadow-md hover:border-primary transition-all">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/20 text-foreground mb-5">
                <Layers className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Heavy-Duty Alloy Rims & CBS
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Strengthened alloy rims withstand local potholes and rough pavements. Dual disc
                brakes equipped with Combi-Braking System (CBS) ensure stable, skid-free stopping.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 sm:py-24 border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <HelpCircle className="size-4" /> Got Questions?
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Clear answers to help you make an informed decision on electric riding in Pakistan.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-white shadow-sm transition-all overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-foreground hover:text-primary transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`size-4 text-foreground shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-5 pb-5 pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dealership Partner CTA Banner */}
      <section className="py-16 sm:py-24 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl border border-border bg-secondary/50 p-8 sm:p-14 shadow-lg">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground">
                  <Store className="size-3.5" /> Dealership Expansion
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Partner with WEOX as an Authorized Dealer
                </h2>
                <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
                  Join the electric mobility revolution in Pakistan. We are appointing qualified
                  showroom partners with prime retail locations across major cities. Enjoy strong
                  unit economics, technician training, and official factory marketing backing.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Button
                  size="lg"
                  asChild
                  className="font-bold bg-primary text-black hover:bg-primary/90 rounded-xl shadow-md"
                >
                  <Link to="/become-a-dealer">
                    Apply for Dealership <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-white border-border rounded-xl font-semibold"
                >
                  <Link to="/contact">Speak with Business Dev</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Complaint Center Reassurance */}
      <section className="py-14 sm:py-18 bg-secondary/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 flex items-start gap-4 shadow-sm hover:border-primary transition-colors">
              <div className="size-12 rounded-xl bg-primary/20 text-foreground flex items-center justify-center shrink-0">
                <ShieldCheck className="size-6 text-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">
                  Official Complaint & Support Center
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Experiencing an issue with your scooter or service? Submit a ticket directly into
                  our national tracking system and receive a WEOX-CMP follow-up reference.
                </p>
                <Link
                  to="/complaint-center"
                  className="text-xs font-bold text-foreground hover:text-primary inline-flex items-center gap-1"
                >
                  Go to Complaint Center &rarr;
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 flex items-start gap-4 shadow-sm hover:border-primary transition-colors">
              <div className="size-12 rounded-xl bg-primary/20 text-foreground flex items-center justify-center shrink-0">
                <Clock className="size-6 text-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">
                  Karachi Head Office & Direct Support
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Visit our facility in Sultanabad, Karachi or connect with our customer care
                  representatives via WhatsApp or phone for instant inquiries.
                </p>
                <Link
                  to="/contact"
                  className="text-xs font-bold text-foreground hover:text-primary inline-flex items-center gap-1"
                >
                  Contact Customer Care &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
