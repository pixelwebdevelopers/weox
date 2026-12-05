import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { models, getModelBySlug, rangeDisclaimer } from "@/data/models";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Gauge,
  Zap,
  BatteryCharging,
  Clock,
  ShieldCheck,
  RotateCcw,
  SlidersHorizontal,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Share2,
  Printer,
  Droplets,
  Layers,
  HelpCircle,
} from "lucide-react";

export const Route = createFileRoute("/models/$slug")({
  head: ({ params }) => {
    const model = getModelBySlug(params.slug);
    return {
      meta: [
        { title: `${model ? model.name : "Model Details"} — WEOX Motorcraft Pakistan` },
        {
          name: "description",
          content: model
            ? `${model.name}: ${model.tagline} Top speed ${model.topSpeed}, range ${model.range}, ${model.batteryCapacity} LiFePO4 battery.`
            : "WEOX electric scooter detailed specifications.",
        },
      ],
    };
  },
  component: ModelDetailPage,
});

const finishColors: Record<string, { bg: string; border: string; label: string }> = {
  Black: { bg: "bg-zinc-950", border: "border-zinc-700", label: "Satin Stealth Black" },
  Silver: { bg: "bg-zinc-300", border: "border-zinc-400", label: "Cyber Metallic Silver" },
  Grey: { bg: "bg-zinc-600", border: "border-zinc-500", label: "Gunmetal Shadow Grey" },
  "Neon Green with Black": {
    bg: "bg-[#8ce800]",
    border: "border-[#6cbd00]",
    label: "WEOX Electric Lime & Black",
  },
  "Red with Black": {
    bg: "bg-red-600",
    border: "border-red-700",
    label: "Crimson Speed Red & Black",
  },
};

function ModelDetailPage() {
  const { slug } = Route.useParams();
  const model = getModelBySlug(slug);
  const [selectedColor, setSelectedColor] = useState<string>(model?.colours[0] ?? "Black");
  const otherModels = models.filter((m) => m.slug !== slug);

  if (!model) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-foreground">Model Not Found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We couldn't locate the electric scooter model you requested.
        </p>
        <Button asChild className="mt-6">
          <Link to="/models">Browse All Models</Link>
        </Button>
      </div>
    );
  }

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const currentFinish = finishColors[selectedColor] || {
    bg: "bg-zinc-700",
    border: "border-zinc-500",
    label: selectedColor,
  };

  return (
    <div className="flex flex-col">
      {/* Breadcrumb & Actions */}
      <div className="border-b border-border/60 bg-card/20 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link to="/models" className="hover:text-primary">
              Models
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground font-semibold">{model.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              title="Share"
            >
              <Share2 className="size-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              title="Print Specs"
            >
              <Printer className="size-3.5" />
              <span className="hidden sm:inline">Print Specs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Product Overview */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-card/40 to-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Product Image */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative aspect-16/11 w-full max-w-2xl overflow-hidden rounded-3xl border border-border/80 bg-background/80 p-6 shadow-2xl">
                <img
                  src={model.image}
                  alt={model.name}
                  className="h-full w-full object-contain transition-all duration-300 hover:scale-105"
                />
                <div className="absolute top-4 right-4 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary backdrop-blur">
                  {model.topSpeed}
                </div>
              </div>

              {/* Color Finish Selector */}
              <div className="mt-6 flex flex-col items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Finish: <span className="text-foreground">{currentFinish.label}</span>
                </span>
                <div className="flex items-center gap-3">
                  {model.colours.map((color) => {
                    const active = selectedColor === color;
                    const styling = finishColors[color] || {
                      bg: "bg-zinc-700",
                      border: "border-zinc-500",
                      label: color,
                    };
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-label={`Select ${color}`}
                        className={`size-7 rounded-full transition-transform ${styling.bg} border ${styling.border} ${
                          active
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                            : "hover:scale-105"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Key Info & Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-3">
                  <Sparkles className="size-3.5" /> 100% Electric Scooter
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                  {model.name}
                </h1>
                <p className="mt-2 text-lg font-bold text-primary">{model.tagline}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {model.description}
                </p>
              </div>

              {/* Key Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border/60 bg-card/40 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Gauge className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">
                      Top Speed
                    </div>
                    <div className="text-sm font-extrabold text-foreground">{model.topSpeed}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Zap className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">
                      Range / Charge
                    </div>
                    <div className="text-sm font-extrabold text-foreground">{model.range}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <BatteryCharging className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">
                      Battery Pack
                    </div>
                    <div className="text-sm font-extrabold text-foreground">
                      {model.batteryCapacity}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">
                      Charge Time
                    </div>
                    <div className="text-sm font-extrabold text-foreground">{model.chargeTime}</div>
                  </div>
                </div>
              </div>

              {/* Warranty reassurance */}
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
                <ShieldCheck className="size-5 text-primary shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-foreground">
                    WEOX Direct Factory Warranty Included:
                  </span>
                  <div className="text-muted-foreground mt-0.5">
                    {model.batteryWarranty} on LFP Battery &middot; {model.motorWarranty} on
                    Electric Motor
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  size="lg"
                  asChild
                  className="flex-1 font-semibold shadow-lg shadow-primary/20"
                >
                  <Link to="/contact" search={{ model: model.name }}>
                    Enquire for Price / Test Ride <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/compare">Compare Specs</Link>
                </Button>
              </div>

              <p className="text-[11px] text-muted-foreground italic">* {rangeDisclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillar Badges */}
      <section className="border-b border-border/60 bg-card/25 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-4">
              <BatteryCharging className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-foreground">Detachable LFP Pack</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Carry battery indoors to charge at standard 220V socket.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-4">
              <ShieldCheck className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-foreground">Dual Disc CBS Brakes</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Controlled braking on front and rear simultaneously.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-4">
              <Droplets className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-foreground">IP67 Waterproofing</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Sealed motor and battery enclosures built for monsoon rain.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-4">
              <RotateCcw className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-foreground">Reverse Gear Assist</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Electric push-button reverse mode for easy parking maneuvers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Detailed Specs Table */}
      <section className="py-14 sm:py-20 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Technical Specifications
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Engineered with premium components for high reliability on Pakistani road and weather
              conditions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Card 1: Electrical & Motor */}
            <div className="rounded-2xl border border-border/60 bg-card/40 p-6 space-y-4">
              <h3 className="text-base font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <Zap className="size-4" /> Battery & Motor Architecture
              </h3>
              <dl className="divide-y divide-border/50 text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Battery Chemistry</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.batteryChemistry}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Battery Capacity</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.batteryCapacity}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Operating Voltage</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.batteryVoltage}V
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Charging Cycles</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.chargingCycles} Cycles
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Battery Warranty</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.batteryWarranty}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Electric Motor Power</dt>
                  <dd className="font-semibold text-foreground text-right">{model.motor}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Motor Warranty</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.motorWarranty}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Full Charging Time</dt>
                  <dd className="font-semibold text-foreground text-right">{model.chargeTime}</dd>
                </div>
              </dl>
            </div>

            {/* Card 2: Chassis & Brakes */}
            <div className="rounded-2xl border border-border/60 bg-card/40 p-6 space-y-4">
              <h3 className="text-base font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="size-4" /> Chassis, Wheels & Braking
              </h3>
              <dl className="divide-y divide-border/50 text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Braking System</dt>
                  <dd className="font-semibold text-foreground text-right">{model.brakes}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Wheel Rims</dt>
                  <dd className="font-semibold text-foreground text-right">{model.rims}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Tyre Dimensions</dt>
                  <dd className="font-semibold text-foreground text-right">{model.tyreSize}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Payload / Weight Capacity</dt>
                  <dd className="font-semibold text-foreground text-right">{model.maxLoad}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Ground Clearance</dt>
                  <dd className="font-semibold text-foreground text-right">
                    {model.groundClearance}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Battery Portability</dt>
                  <dd className="font-semibold text-primary text-right">
                    Detachable (Indoor Charging)
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Reverse Gear Mode</dt>
                  <dd className="font-semibold text-foreground text-right">Yes, Supported</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-muted-foreground">Regenerative Braking</dt>
                  <dd className="font-semibold text-foreground text-right">Integrated</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Models */}
      <section className="py-14 sm:py-20 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
                Other Models in the Lineup
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Explore alternatives that match your speed or distance preferences.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/models">View All Models</Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherModels.map((m) => (
              <Link
                key={m.slug}
                to="/models/$slug"
                params={{ slug: m.slug }}
                className="group overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-4 transition-all hover:border-primary/50 hover:bg-card/70"
              >
                <div className="aspect-16/10 overflow-hidden rounded-xl bg-background/60 p-2">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <h4 className="mt-3 text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {m.name}
                </h4>
                <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{m.topSpeed}</span>
                  <span className="font-semibold text-primary">{m.range}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
