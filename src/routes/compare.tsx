import { useState, Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { models, rangeDisclaimer } from "@/data/models";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  Sparkles,
  SlidersHorizontal,
  Info,
  Zap,
  Printer,
  Gauge,
  Flame,
  Battery,
} from "lucide-react";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Electric Scooters — WEOX Motorcraft" },
      {
        name: "description",
        content:
          "Compare full specifications of WEOX Moto, Nurix, OMO, Zurix, and Yalghaar electric scooters side by side: top speed, battery capacity, range, motor power, and warranty.",
      },
    ],
  }),
  component: ComparePage,
});

const modelBadges: Record<string, string> = {
  moto: "Entry City Commuter",
  nurix: "Daily Power Step",
  omo: "Balanced All-Rounder",
  zurix: "Heavy Load & Long Haul",
  yalghaar: "Top Speed Flagship",
};

const specCategories = [
  {
    category: "Performance & Range",
    rows: [
      { key: "topSpeed", label: "Top Speed" },
      { key: "range", label: "Range per Charge" },
      { key: "motor", label: "Motor Power" },
      { key: "chargeTime", label: "Charging Time" },
    ],
  },
  {
    category: "Battery & Electrical",
    rows: [
      { key: "batteryCapacity", label: "Battery Capacity" },
      { key: "batteryVoltage", label: "Operating Voltage", format: (v: unknown) => `${v}V` },
      { key: "batteryChemistry", label: "Battery Chemistry" },
      { key: "chargingCycles", label: "Charging Lifespan" },
      { key: "batteryWarranty", label: "Battery Warranty" },
      { key: "motorWarranty", label: "Motor Warranty" },
    ],
  },
  {
    category: "Chassis & Build",
    rows: [
      { key: "brakes", label: "Braking System" },
      { key: "rims", label: "Wheel Rims" },
      { key: "tyreSize", label: "Tyre Size" },
      { key: "maxLoad", label: "Payload Capacity" },
      { key: "groundClearance", label: "Ground Clearance" },
    ],
  },
];

function ComparePage() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(models.map((m) => m.slug));
  const [highlightDifferences, setHighlightDifferences] = useState(false);

  const toggleModel = (slug: string) => {
    if (selectedSlugs.includes(slug)) {
      if (selectedSlugs.length > 2) {
        setSelectedSlugs(selectedSlugs.filter((s) => s !== slug));
      }
    } else {
      setSelectedSlugs([...selectedSlugs, slug]);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const activeModels = models.filter((m) => selectedSlugs.includes(m.slug));

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-3">
              <SlidersHorizontal className="size-3.5" /> Full Lineup Comparison
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-foreground">
              Compare WEOX Electric Scooters
            </h1>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl">
              Examine our entire five-model lineup side-by-side to choose the perfect match for your
              daily commute, speed requirements, and load capacity.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-card/60 px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors w-fit"
          >
            <Printer className="size-4" /> Print / Save PDF
          </button>
        </div>

        {/* Filter controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/40 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
              Select Models:
            </span>
            {models.map((m) => {
              const active = selectedSlugs.includes(m.slug);
              return (
                <button
                  key={m.slug}
                  onClick={() => toggleModel(m.slug)}
                  type="button"
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                      : "bg-secondary/70 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={highlightDifferences}
              onChange={(e) => setHighlightDifferences(e.target.checked)}
              className="rounded border-input text-primary focus:ring-primary accent-primary"
            />
            Highlight Differences
          </label>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-border/60 bg-card/30 shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-20 z-20 bg-background/95 backdrop-blur-md shadow-md">
              <tr className="border-b border-border/60">
                <th className="p-4 sm:p-6 text-sm font-bold text-muted-foreground min-w-[180px] w-1/4 bg-background/95">
                  Specification
                </th>
                {activeModels.map((m) => (
                  <th
                    key={m.slug}
                    className="p-4 sm:p-6 min-w-[210px] align-top text-center bg-background/95"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                        {modelBadges[m.slug] || "Electric Scooter"}
                      </span>
                      <div className="size-24 mb-3 overflow-hidden rounded-2xl border border-border/60 bg-secondary/50 p-2 shadow-inner">
                        <img
                          src={m.image}
                          alt={m.name}
                          className="h-full w-full object-contain rounded-lg"
                        />
                      </div>
                      <span className="text-base font-extrabold text-foreground">{m.name}</span>
                      <span className="text-xs text-muted-foreground font-medium mt-0.5">
                        {m.tagline}
                      </span>
                      <Button
                        size="sm"
                        asChild
                        className="mt-3 w-full max-w-[140px] text-xs font-semibold"
                      >
                        <Link to="/models/$slug" params={{ slug: m.slug }}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specCategories.map((cat) => (
                <Fragment key={cat.category}>
                  <tr className="border-t-2 border-border/80 bg-secondary/40">
                    <th
                      colSpan={activeModels.length + 1}
                      className="px-4 py-3 text-xs font-extrabold uppercase tracking-widest text-primary"
                    >
                      {cat.category}
                    </th>
                  </tr>
                  {cat.rows.map((row) => {
                    const values = activeModels.map((m) =>
                      String((m as unknown as Record<string, unknown>)[row.key]),
                    );
                    const isDiff = new Set(values).size > 1;
                    const rowHighlight = highlightDifferences && isDiff;

                    return (
                      <tr
                        key={row.key}
                        className={`border-b border-border/40 transition-colors hover:bg-secondary/20 ${
                          rowHighlight ? "bg-primary/5" : ""
                        }`}
                      >
                        <td className="p-4 text-xs sm:text-sm font-semibold text-muted-foreground">
                          {row.label}
                        </td>
                        {activeModels.map((m) => {
                          const val = (m as unknown as Record<string, unknown>)[row.key];
                          const displayVal = row.format ? row.format(val) : String(val);
                          return (
                            <td
                              key={m.slug + row.key}
                              className="p-4 text-xs sm:text-sm text-center font-medium text-foreground"
                            >
                              {displayVal}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </Fragment>
              ))}

              {/* Colours Row */}
              <tr className="border-t-2 border-border/80 bg-secondary/40">
                <th
                  colSpan={activeModels.length + 1}
                  className="px-4 py-3 text-xs font-extrabold uppercase tracking-widest text-primary"
                >
                  Aesthetics & Finishes
                </th>
              </tr>
              <tr className="border-b border-border/60">
                <td className="p-4 text-xs sm:text-sm font-semibold text-muted-foreground">
                  Available Colours
                </td>
                {activeModels.map((m) => (
                  <td key={m.slug + "-colours"} className="p-4 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted-foreground">
                      {m.colours.map((c) => (
                        <span
                          key={c}
                          className="rounded-md border border-border/60 bg-secondary/50 px-2 py-0.5 text-[11px]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Action Buttons Row */}
              <tr className="bg-card/60">
                <td className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Take Next Step
                </td>
                {activeModels.map((m) => (
                  <td key={m.slug + "-action"} className="p-4 text-center">
                    <Button
                      size="sm"
                      variant="default"
                      asChild
                      className="w-full max-w-[140px] text-xs font-semibold"
                    >
                      <Link to="/contact" search={{ model: m.name }}>
                        Enquire Now
                      </Link>
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Disclaimer Card */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border/60 bg-card/40 p-5 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            <strong className="text-foreground">Official Note:</strong> {rangeDisclaimer} All
            battery units feature plug-and-play portable cases with standard Pakistani 220V wall
            socket compatibility.
          </p>
        </div>
      </div>
    </div>
  );
}
