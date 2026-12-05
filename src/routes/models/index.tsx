import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { models, rangeDisclaimer } from "@/data/models";
import { Button } from "@/components/ui/button";
import {
  Gauge,
  BatteryCharging,
  Zap,
  Clock,
  ArrowRight,
  ShieldCheck,
  SlidersHorizontal,
  Check,
  Search,
  Sparkles,
  CheckCircle2,
  FileText,
  HelpCircle,
  RotateCcw,
  Disc,
  Layers,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/models/")({
  head: () => ({
    meta: [
      { title: "Electric Scooters Lineup — WEOX Motorcraft" },
      {
        name: "description",
        content:
          "Explore the complete range of WEOX electric scooters in Pakistan: Moto, Nurix, OMO, Zurix, and Yalghaar. From light city commuting to high-performance long-distance riding.",
      },
    ],
  }),
  component: ModelsListPage,
});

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

function ModelsListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [speedFilter, setSpeedFilter] = useState<string>("all");
  const [rangeFilter, setRangeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);

  const toggleCompare = (slug: string) => {
    setSelectedForCompare((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  let filtered = models.filter((m) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        m.name.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.batteryCapacity.toLowerCase().includes(q) ||
        m.motor.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (speedFilter === "entry" && m.topSpeedMax > 55) return false;
    if (speedFilter === "mid" && (m.topSpeedMin < 55 || m.topSpeedMax > 75)) return false;
    if (speedFilter === "high" && m.topSpeedMax < 80) return false;

    if (rangeFilter === "standard" && m.rangeMax > 100) return false;
    if (rangeFilter === "mid" && (m.rangeMin < 90 || m.rangeMax > 130)) return false;
    if (rangeFilter === "long" && m.rangeMax < 140) return false;

    return true;
  });

  if (sortBy === "speed") {
    filtered = [...filtered].sort((a, b) => b.topSpeedMax - a.topSpeedMax);
  } else if (sortBy === "range") {
    filtered = [...filtered].sort((a, b) => b.rangeMax - a.rangeMax);
  }

  return (
    <div className="flex flex-col relative">
      {/* Header Banner */}
      <section className="border-b border-border/60 bg-gradient-to-b from-card/60 to-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Zap className="size-3.5" /> 100% Electric Scooter Fleet
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground">
              Built for Every Kind of Journey
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              From nimble daily college commutes to heavy-duty commercial range, discover Pakistan's
              most dependable electric scooters powered by safe LiFePO4 battery technology.
            </p>
          </div>
        </div>
      </section>

      {/* Shared Features Marquee Strip */}
      <section
        className="marquee-container relative overflow-hidden border-b border-border/60 bg-card/30 py-5 sm:py-6 select-none"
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
                  className="group flex items-center gap-3.5 rounded-2xl border border-border/70 bg-background/80 px-5 py-3 shadow-md backdrop-blur-md transition-all duration-300 hover:border-primary/60 hover:bg-background hover:shadow-primary/10 shrink-0"
                >
                  <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground shadow-sm">
                    <Icon className="size-4 sm:size-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap tracking-tight">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Track 2 (Clone for infinite loop) */}
          <div
            className="flex shrink-0 animate-marquee items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
            aria-hidden="true"
          >
            {marqueeFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.title}-clone`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-border/70 bg-background/80 px-5 py-3 shadow-md backdrop-blur-md transition-all duration-300 hover:border-primary/60 hover:bg-background hover:shadow-primary/10 shrink-0"
                >
                  <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground shadow-sm">
                    <Icon className="size-4 sm:size-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-foreground whitespace-nowrap tracking-tight">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Model Cards & Filter Section */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Controls Bar (Desktop & Tablet only - hidden on mobile) */}
          <div className="mb-10 hidden md:flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/50 p-4 shadow-lg">
            <div className="flex flex-wrap items-center gap-3">
              {/* Search input */}
              <div className="relative min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search model or spec..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>

              {/* Speed filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Speed:</span>
                <select
                  value={speedFilter}
                  onChange={(e) => setSpeedFilter(e.target.value)}
                  className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="all">All Speeds</option>
                  <option value="entry">City (45–55 km/h)</option>
                  <option value="mid">Cruiser (60–70 km/h)</option>
                  <option value="high">Flagship (85–90 km/h)</option>
                </select>
              </div>

              {/* Range filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Range:</span>
                <select
                  value={rangeFilter}
                  onChange={(e) => setRangeFilter(e.target.value)}
                  className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="all">All Ranges</option>
                  <option value="standard">80–100 km</option>
                  <option value="mid">100–120 km</option>
                  <option value="long">140–160 km</option>
                </select>
              </div>

              {/* Sort by */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="featured">Featured Order</option>
                  <option value="speed">Top Speed (High to Low)</option>
                  <option value="range">Range (High to Low)</option>
                </select>
              </div>

              {(speedFilter !== "all" || rangeFilter !== "all" || searchQuery.trim() !== "") && (
                <button
                  type="button"
                  onClick={() => {
                    setSpeedFilter("all");
                    setRangeFilter("all");
                    setSearchQuery("");
                  }}
                  className="text-xs text-primary underline underline-offset-4"
                >
                  Reset filters
                </button>
              )}
            </div>

            <Button variant="outline" size="sm" asChild className="text-xs font-semibold">
              <Link to="/compare">
                Compare Side-by-Side <ArrowRight className="ml-1 size-3.5" />
              </Link>
            </Button>
          </div>

          {/* Model Cards Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((scooter) => {
              const isSelected = selectedForCompare.includes(scooter.slug);
              return (
                <div
                  key={scooter.slug}
                  className={`group flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 ${
                    isSelected
                      ? "border-primary bg-card/80 shadow-md shadow-primary/10 ring-1 ring-primary"
                      : "border-border/60 bg-card/50 hover:border-primary/50"
                  }`}
                >
                  <div>
                    {/* Image container */}
                    <div className="relative aspect-16/10 overflow-hidden bg-background/70 p-5">
                      <img
                        src={scooter.image}
                        alt={scooter.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 rounded-full border border-primary/30 bg-background/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur">
                        {scooter.topSpeed}
                      </div>

                      {/* Quick compare checkbox */}
                      <button
                        type="button"
                        onClick={() => toggleCompare(scooter.slug)}
                        className={`absolute top-3 right-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground shadow"
                            : "bg-background/80 text-muted-foreground hover:text-foreground border border-border/60"
                        }`}
                      >
                        <Check className={`size-3 ${isSelected ? "opacity-100" : "opacity-40"}`} />
                        <span>Compare</span>
                      </button>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                          {scooter.name}
                        </h3>
                        <span className="text-xs font-bold text-primary uppercase">
                          {scooter.range}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-foreground/85">
                        {scooter.tagline}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {scooter.description}
                      </p>

                      {/* Metric Badges */}
                      <div className="mt-5 grid grid-cols-2 gap-2.5 rounded-2xl border border-border/50 bg-secondary/30 p-3 text-xs">
                        <div className="flex items-center gap-2">
                          <Gauge className="size-4 text-primary shrink-0" />
                          <div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold">
                              Top Speed
                            </div>
                            <div className="font-bold text-foreground">{scooter.topSpeed}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Zap className="size-4 text-primary shrink-0" />
                          <div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold">
                              Max Range
                            </div>
                            <div className="font-bold text-foreground">{scooter.range}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <BatteryCharging className="size-4 text-primary shrink-0" />
                          <div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold">
                              Battery
                            </div>
                            <div className="font-bold text-foreground">
                              {scooter.batteryCapacity}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="size-4 text-primary shrink-0" />
                          <div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold">
                              Charge Time
                            </div>
                            <div className="font-bold text-foreground">{scooter.chargeTime}</div>
                          </div>
                        </div>
                      </div>

                      {/* Available finishes indicator */}
                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <span>5 Color finishes</span>
                        <div className="flex items-center gap-1">
                          <span
                            className="size-2.5 rounded-full bg-zinc-950 border border-zinc-700"
                            title="Black"
                          />
                          <span
                            className="size-2.5 rounded-full bg-zinc-300 border border-zinc-400"
                            title="Silver"
                          />
                          <span className="size-2.5 rounded-full bg-zinc-500" title="Grey" />
                          <span
                            className="size-2.5 rounded-full bg-[#8ce800]"
                            title="Neon Green with Black"
                          />
                          <span
                            className="size-2.5 rounded-full bg-red-600"
                            title="Red with Black"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card CTA Footer */}
                  <div className="border-t border-border/60 bg-card/60 p-4 flex gap-2">
                    <Button variant="default" size="sm" asChild className="flex-1 font-semibold">
                      <Link to="/models/$slug" params={{ slug: scooter.slug }}>
                        Full Specs <ArrowRight className="ml-1.5 size-3.5" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/contact" search={{ model: scooter.name }}>
                        Enquire
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-border/60 bg-card/40 p-12 text-center">
              <p className="text-base text-muted-foreground">
                No scooters match your current search and filter settings.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSpeedFilter("all");
                  setRangeFilter("all");
                  setSearchQuery("");
                }}
              >
                Reset filters
              </Button>
            </div>
          )}

          {/* Regulatory Information Banner (Item 10 from PDF) */}
          <div className="mt-12 rounded-2xl border border-border/60 bg-secondary/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                <FileText className="size-4 text-primary" /> Regulatory & Licensing Compliance in
                Pakistan
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All WEOX electric scooters comply with National Electric Vehicle Policy (NEVP)
                standards. Our entry-level models are classified for easy city urban use, while
                high-speed variants (Yalghaar, Zurix) include complete registration documentation
                for provincial excise authorities.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="shrink-0 text-xs">
              <Link to="/contact">Ask Regulatory Desk</Link>
            </Button>
          </div>

          {/* Range note */}
          <p className="mt-6 text-center text-xs text-muted-foreground">* {rangeDisclaimer}</p>
        </div>
      </section>

      {/* Floating Comparison Tray */}
      {selectedForCompare.length > 0 && (
        <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full border border-primary/50 bg-background/95 px-5 py-2.5 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-4">
          <span className="text-xs font-bold text-foreground">
            {selectedForCompare.length} {selectedForCompare.length === 1 ? "model" : "models"}{" "}
            selected
          </span>
          <Button size="sm" asChild className="rounded-full text-xs font-bold">
            <Link to="/compare">
              Compare Now <ArrowRight className="ml-1.5 size-3.5" />
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setSelectedForCompare([])}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
