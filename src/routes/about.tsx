import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Zap,
  TrendingDown,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Leaf,
  Users,
  Compass,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutCityImg from "@/assets/about-city.jpg";
import showroomImg from "@/assets/dealer-showroom.jpg";
import shieldImg from "@/assets/logo-icon.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — WEOX Motorcraft | Electric Mobility Pakistan" },
      {
        name: "description",
        content:
          "Learn about WEOX Motorcraft, our vision for electric mobility across Pakistan, our core values of reliability and economy, and our modern electric scooter engineering.",
      },
    ],
  }),
  component: AboutPage,
});

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description:
      "Prioritising dependable mobility and a reassuring ownership experience every single day.",
  },
  {
    icon: HeartHandshake,
    title: "Trust",
    description:
      "Building relationships through honest communication and transparent, verified product specifications.",
  },
  {
    icon: TrendingDown,
    title: "Economy",
    description:
      "Helping riders dramatically lower their daily running costs and long-term ownership expenses.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    description:
      "Encouraging a zero-emission shift towards electric travel, cleaner air, and quieter streets.",
  },
  {
    icon: Users,
    title: "Customer Care",
    description:
      "Keeping riders' needs at the centre of our approach with responsive support and dedicated warranty.",
  },
];

function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Header with Background Image */}
      <section className="relative overflow-hidden border-b border-border/60 py-18 sm:py-28 flex items-center">
        {/* Background Visual */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
          <img
            src={aboutCityImg}
            alt="WEOX riders commuting through modern Pakistani cities"
            className="h-full w-full object-cover object-center opacity-30 mix-blend-luminosity filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          <div className="absolute -top-32 right-1/4 size-96 rounded-full bg-primary/20 blur-[130px] pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10 w-full">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="size-3.5" /> Built for Pakistan
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              Driving Pakistan Towards a{" "}
              <span className="text-primary glow-text">Cleaner Future</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
              At WEOX Motorcraft, we believe everyday travel should be economical, dependable and
              environmentally friendly. We are making electric mobility a practical reality for
              riders across Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story & Lifestyle Section */}
      <section className="py-16 sm:py-20 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <Compass className="size-4" /> Who We Are
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Practical, Dependable Mobility Built for Real Roads
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We are an electric bike and scooter brand focused on Pakistan’s evolving transport
                  needs. We aim to earn our place as one of the country’s most trusted electric
                  mobility brands through engineering reliability, honest communication and
                  dedicated customer care.
                </p>
                <p>
                  Whether you are travelling to work in Karachi, heading to university in Lahore, or
                  making everyday trips around your city, WEOX Motorcraft stands for less dependence
                  on petrol, more control over your running costs and greater care for our
                  environment.
                </p>
                <p>
                  From LiFePO4 safe battery chemistry to heavy-duty alloy rims and combi-braking
                  systems (CBS), every scooter in our lineup is selected and tested to tackle local
                  urban realities with total confidence.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-border/60 bg-card/50 p-4">
                  <div className="text-3xl font-black text-primary">4 Yrs</div>
                  <div className="mt-1 text-xs text-muted-foreground font-medium">
                    Battery Warranty (50,000 km)
                  </div>
                </div>
                <div className="rounded-xl border border-border/60 bg-card/50 p-4">
                  <div className="text-3xl font-black text-primary">3,000+</div>
                  <div className="mt-1 text-xs text-muted-foreground font-medium">
                    Charging Cycles Lifespan
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-border/60 shadow-2xl">
                <img
                  src={aboutCityImg}
                  alt="WEOX scooter rider navigating city street"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-xl border border-border/80 bg-background/95 p-4 shadow-xl backdrop-blur-md">
                <img src={shieldImg} alt="Shield Icon" className="size-12 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-foreground">WEOX Motorcraft</div>
                  <div className="text-xs text-primary font-semibold">
                    Har Safar, Energy ke Sath.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-card/30 py-16 sm:py-20 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-border/60 bg-card/60 p-8 relative overflow-hidden group hover:border-primary/50 transition-all">
              <div className="absolute top-0 right-0 size-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary mb-6">
                <Zap className="size-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To make electric mobility a practical option for everyday travel in Pakistan, with
                an unwavering focus on economical ownership, rugged mechanical reliability, and
                unmatched customer confidence.
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card/60 p-8 relative overflow-hidden group hover:border-primary/50 transition-all">
              <div className="absolute top-0 right-0 size-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary mb-6">
                <ShieldCheck className="size-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted electric mobility brand in Pakistan and actively drive
                our nation’s transition to a cleaner, quieter, more economical, and universally
                accessible transport future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-2">
              <Sparkles className="size-4" /> Principles That Guide Us
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-3 text-muted-foreground">
              Everything we design, sell, and service reflects these five foundational commitments
              to Pakistani riders.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className={`rounded-2xl border border-border/60 bg-card/40 p-6 transition-all hover:border-primary/40 hover:bg-card/70 ${
                    i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Electric Pillars */}
      <section className="py-16 sm:py-20 bg-card/20 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 overflow-hidden rounded-2xl border border-border/60">
              <img
                src={showroomImg}
                alt="WEOX dealership showroom in Pakistan"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                The WEOX Advantage
              </h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-border/50 bg-background/50 p-4">
                  <h4 className="font-bold text-foreground text-base mb-1 flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-primary" /> Lower Running Costs
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Charging at home replaces expensive fuel stops. With no oil changes, spark
                    plugs, or carburetor tuning, routine maintenance costs are slashed by up to 80%
                    compared to petrol motorcycles.
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 bg-background/50 p-4">
                  <h4 className="font-bold text-foreground text-base mb-1 flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-primary" /> Cleaner, Quieter Streets
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Zero tailpipe exhaust emissions reduce smog and roadside pollution in dense
                    urban hubs like Karachi, Lahore, and Rawalpindi. Whisper-quiet operation brings
                    calm back to our communities.
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 bg-background/50 p-4">
                  <h4 className="font-bold text-foreground text-base mb-1 flex items-center gap-2">
                    <CheckCircle2 className="size-5 text-primary" /> Clear, Honest Guidance
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    We demystify batteries, realistic road ranges, and charging time so you select
                    the exact scooter suited to your daily distance without inflated marketing
                    claims.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 sm:py-20 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Ready to Experience the Shift?
          </h2>
          <p className="mt-4 text-base text-muted-foreground max-w-xl mx-auto">
            Explore our five purpose-built models or speak with our business development team to
            bring WEOX to your city.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild className="font-semibold">
              <Link to="/models">
                Explore Scooter Models <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/become-a-dealer">Become a Dealer Partner</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
