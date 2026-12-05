import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { dealerSchema, type DealerInput, provinces, pakistaniCities } from "@/lib/form-schemas";
import { submitDealerApplication } from "@/lib/forms.functions";
import { Button } from "@/components/ui/button";
import showroomImg from "@/assets/dealer-showroom.jpg";
import {
  Store,
  CheckCircle2,
  TrendingUp,
  Wrench,
  ShieldCheck,
  Megaphone,
  ArrowRight,
  ArrowLeft,
  Building,
  Briefcase,
  DollarSign,
  Send,
  UploadCloud,
  X,
  Paperclip,
} from "lucide-react";

export const Route = createFileRoute("/become-a-dealer")({
  head: () => ({
    meta: [
      { title: "Become a WEOX Dealer — Franchise & Dealership Opportunity" },
      {
        name: "description",
        content:
          "Partner with WEOX Motorcraft to establish an authorized electric scooter dealership in your city. Apply now for franchise opportunities in Pakistan.",
      },
    ],
  }),
  component: BecomeADealerPage,
});

const steps = [
  { id: 1, title: "Contact", icon: Store },
  { id: 2, title: "Location", icon: Building },
  { id: 3, title: "Experience", icon: Briefcase },
  { id: 4, title: "Investment", icon: DollarSign },
  { id: 5, title: "After-Sales", icon: Wrench },
  { id: 6, title: "Review & Submit", icon: Send },
];

function BecomeADealerPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (photos.length + newFiles.length > 5) {
      toast.error("Maximum 5 showroom photos allowed.");
      return;
    }
    const valid = newFiles.filter((f) => {
      if (f.size > 5 * 1024 * 1024) {
        toast.error(`${f.name} exceeds 5MB limit.`);
        return false;
      }
      return true;
    });
    setPhotos((prev) => [...prev, ...valid]);
    toast.success(`${valid.length} photo(s) selected.`);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<DealerInput>({
    resolver: zodResolver(dealerSchema),
    defaultValues: {
      full_name: "",
      mobile_whatsapp: "",
      email: "",
      business_name: "",
      role: "Owner",
      province: "Punjab",
      city: "Lahore",
      preferred_area: "",
      showroom_location_status: "Searching for a Location",
      showroom_address: "",
      maps_link: "",
      property_status: "Rented",
      covered_area_sqft: null,
      frontage_ft: null,
      current_business_activity: "New Entrepreneur",
      experience_years: "1–3 Years",
      other_brands: "No",
      brand_names: "",
      monthly_sales: null,
      investment_budget: "Above PKR 2.5–5 Million",
      investment_readiness: "Funds Available",
      launch_timeline: "1–3 Months",
      workshop_space: "Can Arrange",
      technician_availability: "Will Hire",
      after_sales_willing: "Yes",
      why_partner: "",
      heard_about: "Website",
      receive_updates: true,
    },
    mode: "onBlur",
  });

  const showroomStatus = watch("showroom_location_status");
  const otherBrands = watch("other_brands");

  const nextStep = async () => {
    let fieldsToValidate: (keyof DealerInput)[] = [];
    if (currentStep === 1) {
      fieldsToValidate = ["full_name", "mobile_whatsapp", "email", "role"];
    } else if (currentStep === 2) {
      fieldsToValidate = ["province", "city", "preferred_area", "showroom_location_status"];
    } else if (currentStep === 3) {
      fieldsToValidate = ["current_business_activity", "experience_years", "other_brands"];
    } else if (currentStep === 4) {
      fieldsToValidate = ["investment_budget", "investment_readiness", "launch_timeline"];
    } else if (currentStep === 5) {
      fieldsToValidate = ["workshop_space", "technician_availability", "after_sales_willing"];
    }

    const valid = await trigger(fieldsToValidate);
    if (valid) {
      setCurrentStep((prev) => Math.min(prev + 1, 6));
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const onSubmit = async (data: DealerInput) => {
    setSubmitting(true);
    try {
      const res = await submitDealerApplication({ data });
      if (res.ok) {
        setSubmitted(true);
        toast.success("Dealership application submitted successfully!");
        window.scrollTo({ top: 300, behavior: "smooth" });
      } else {
        toast.error(res.error || "Submission failed. Please verify your fields.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network issue. Please try again or email sales@weox.pk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header / Hero */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-card/60 to-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-4">
                <Store className="size-3.5" /> High-Growth Partnership
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground">
                Become a <span className="text-primary glow-text">WEOX Dealer</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Partner with WEOX to bring modern electric mobility to your city. Complete the
                application below, and our Business Development team will contact you to discuss
                territory opportunities.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-foreground">
                <span className="flex items-center gap-1.5 rounded-lg bg-card/60 border border-border/60 px-3 py-2">
                  <CheckCircle2 className="size-4 text-primary" /> High Retail Profit Margins
                </span>
                <span className="flex items-center gap-1.5 rounded-lg bg-card/60 border border-border/60 px-3 py-2">
                  <CheckCircle2 className="size-4 text-primary" /> 4-Year Direct Warranty Support
                </span>
                <span className="flex items-center gap-1.5 rounded-lg bg-card/60 border border-border/60 px-3 py-2">
                  <CheckCircle2 className="size-4 text-primary" /> Full Showroom 3D Branding
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/60 shadow-xl">
              <img
                src={showroomImg}
                alt="WEOX authorized showroom design"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="border-b border-border/60 bg-card/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border/50 bg-background/50 p-5">
              <TrendingUp className="size-6 text-primary mb-3" />
              <h4 className="font-bold text-foreground text-sm">Explosive Market Demand</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Rising fuel prices have catalyzed rapid customer adoption for cost-effective
                electric 2-wheelers.
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-background/50 p-5">
              <Wrench className="size-6 text-primary mb-3" />
              <h4 className="font-bold text-foreground text-sm">Mechanic & Tech Training</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                We provide hands-on factory diagnostic training, wiring harnesses, and genuine spare
                parts backup.
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-background/50 p-5">
              <ShieldCheck className="size-6 text-primary mb-3" />
              <h4 className="font-bold text-foreground text-sm">Official Warranty Shield</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                4-year/50,000 km battery replacements handled smoothly directly with factory
                support.
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-background/50 p-5">
              <Megaphone className="size-6 text-primary mb-3" />
              <h4 className="font-bold text-foreground text-sm">Marketing & Launch Push</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Local social media targeting, dealership opening campaigns, and printed collateral
                provided.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Multi-Step Form */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {submitted ? (
            <div className="rounded-3xl border border-primary/40 bg-card/60 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <CheckCircle2 className="size-10" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-foreground">Application Received!</h2>
                <p className="mt-3 text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  Thank you for your interest in partnering with WEOX. Your application has been
                  logged into our Business Development system. Our team will review your location
                  profile and contact you within 3 business days.
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-secondary/40 p-4 max-w-md mx-auto text-xs text-muted-foreground">
                For urgent dealership queries, feel free to contact:
                <div className="font-mono text-primary font-bold mt-1 text-sm">
                  sales@weox.pk &middot; bdh@weox.pk
                </div>
              </div>

              <div className="pt-2">
                <Button asChild>
                  <Link to="/">Return to Homepage</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-border/60 bg-card/50 p-6 sm:p-10 shadow-xl">
              {/* Step indicator */}
              <div className="mb-8 border-b border-border/60 pb-6">
                <div className="flex items-center justify-between">
                  {steps.map((s) => {
                    const active = s.id === currentStep;
                    const done = s.id < currentStep;
                    return (
                      <div key={s.id} className="flex flex-col items-center">
                        <div
                          className={`flex size-8 sm:size-10 items-center justify-center rounded-full text-xs font-bold transition-all ${
                            done
                              ? "bg-primary text-primary-foreground"
                              : active
                                ? "border-2 border-primary bg-primary/10 text-primary"
                                : "border border-border text-muted-foreground"
                          }`}
                        >
                          {done ? <CheckCircle2 className="size-4" /> : s.id}
                        </div>
                        <span
                          className={`mt-1.5 text-[11px] font-semibold hidden sm:block ${
                            active ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {s.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Step 1: Contact Details */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 1: Contact & Applicant Details
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Tell us about yourself and your existing business entity.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Asad Ullah Khan"
                          {...register("full_name")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.full_name && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.full_name.message}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="0300 1234567"
                          {...register("mobile_whatsapp")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.mobile_whatsapp && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.mobile_whatsapp.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="asad@example.com"
                          {...register("email")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.email && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.email.message}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Business / Company Name (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Enter 'New Business' if not established"
                          {...register("business_name")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Your Role *
                      </label>
                      <select
                        {...register("role")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Owner">Owner</option>
                        <option value="Partner">Partner</option>
                        <option value="Director">Director</option>
                        <option value="Authorized Representative">Authorized Representative</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 2: Proposed Dealership Location */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 2: Proposed Dealership Location
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Where do you plan to establish your WEOX showroom?
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Province / Territory *
                        </label>
                        <select
                          {...register("province")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {provinces.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          City / District *
                        </label>
                        <select
                          {...register("city")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {pakistaniCities.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        {errors.city && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.city.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Preferred Area / Commercial Locality *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Main Boulevard Gulberg, Lahore or Saddar, Rawalpindi"
                        {...register("preferred_area")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                      {errors.preferred_area && (
                        <span className="text-xs text-destructive mt-1 block">
                          {errors.preferred_area.message}
                        </span>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Do you have a showroom location? *
                        </label>
                        <select
                          {...register("showroom_location_status")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Available">Available</option>
                          <option value="Under Negotiation">Under Negotiation</option>
                          <option value="Searching for a Location">Searching for a Location</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Property Status
                        </label>
                        <select
                          {...register("property_status")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Owned">Owned</option>
                          <option value="Rented">Rented</option>
                          <option value="Proposed Rental">Proposed Rental</option>
                        </select>
                      </div>
                    </div>

                    {(showroomStatus === "Available" || showroomStatus === "Under Negotiation") && (
                      <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 space-y-4">
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Proposed Showroom Address
                          </label>
                          <input
                            type="text"
                            placeholder="Plot / Shop number, Road, Area"
                            {...register("showroom_address")}
                            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                          />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Covered Area (sq ft)
                            </label>
                            <input
                              type="number"
                              placeholder="e.g. 1500"
                              {...register("covered_area_sqft")}
                              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-foreground mb-1">
                              Frontage (ft)
                            </label>
                            <input
                              type="number"
                              placeholder="e.g. 25"
                              {...register("frontage_ft")}
                              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Google Maps Link (Optional)
                          </label>
                          <input
                            type="url"
                            placeholder="https://maps.app.goo.gl/..."
                            {...register("maps_link")}
                            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="text-xs font-semibold text-foreground">
                              Showroom Photos (Optional)
                            </label>
                            <span className="text-[11px] text-muted-foreground font-mono">
                              {photos.length}/5 photos
                            </span>
                          </div>
                          <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/50 p-4 text-center cursor-pointer hover:border-primary/60 transition-colors">
                            <UploadCloud className="size-6 text-primary mb-1" />
                            <span className="text-xs font-medium text-foreground">
                              Upload storefront, interior or proposed layout photos
                            </span>
                            <span className="text-[10px] text-muted-foreground mt-0.5">
                              JPG, PNG, PDF &bull; Max 5 MB each (up to 5 files)
                            </span>
                            <input
                              type="file"
                              multiple
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={handlePhotoChange}
                              className="hidden"
                            />
                          </label>

                          {photos.length > 0 && (
                            <div className="space-y-1.5 pt-2">
                              {photos.map((photo, idx) => (
                                <div
                                  key={photo.name + idx}
                                  className="flex items-center justify-between rounded-lg border border-border/60 bg-card/70 px-3 py-1.5 text-xs"
                                >
                                  <div className="flex items-center gap-2 overflow-hidden">
                                    <Paperclip className="size-3 text-primary shrink-0" />
                                    <span className="truncate max-w-[220px] font-medium text-foreground">
                                      {photo.name}
                                    </span>
                                    <span className="text-[10px] text-muted-foreground font-mono">
                                      ({(photo.size / (1024 * 1024)).toFixed(2)} MB)
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removePhoto(idx)}
                                    className="rounded p-0.5 text-muted-foreground hover:text-destructive"
                                  >
                                    <X className="size-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Business Experience */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 3: Business Background & Experience
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Help us assess your current automotive or retail background.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Current Business Activity *
                        </label>
                        <select
                          {...register("current_business_activity")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Motorcycle Dealership">Motorcycle Dealership</option>
                          <option value="EV Dealership">EV Dealership</option>
                          <option value="Auto Parts">Auto Parts</option>
                          <option value="Electronics">Electronics</option>
                          <option value="Other Business">Other Business</option>
                          <option value="New Entrepreneur">New Entrepreneur</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Years of Experience *
                        </label>
                        <select
                          {...register("experience_years")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="No Experience">No Experience</option>
                          <option value="Less Than 1 Year">Less Than 1 Year</option>
                          <option value="1–3 Years">1–3 Years</option>
                          <option value="4–7 Years">4–7 Years</option>
                          <option value="8+ Years">8+ Years</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-2">
                        Currently representing other motorcycle or EV brands? *
                      </label>
                      <div className="flex items-center gap-6 text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="No"
                            {...register("other_brands")}
                            className="accent-primary"
                          />
                          No
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="Yes"
                            {...register("other_brands")}
                            className="accent-primary"
                          />
                          Yes
                        </label>
                      </div>
                    </div>

                    {otherBrands === "Yes" && (
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Existing Brand Names
                        </label>
                        <input
                          type="text"
                          placeholder="List existing dealership brand names"
                          {...register("brand_names")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Current Average Monthly Motorcycle / EV Sales (units)
                      </label>
                      <input
                        type="number"
                        placeholder="Enter 0 if starting a new business"
                        {...register("monthly_sales")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Investment and Launch Readiness */}
                {currentStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 4: Investment & Timeline
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Please indicate the budget available for opening stock, showroom setup and
                        working capital.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Planned Investment Budget *
                        </label>
                        <select
                          {...register("investment_budget")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Below PKR 1 Million">Below PKR 1 Million</option>
                          <option value="PKR 1–2.5 Million">PKR 1–2.5 Million</option>
                          <option value="Above PKR 2.5–5 Million">Above PKR 2.5–5 Million</option>
                          <option value="Above PKR 5–10 Million">Above PKR 5–10 Million</option>
                          <option value="Above PKR 10 Million">Above PKR 10 Million</option>
                          <option value="Need Guidance">Need Guidance</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Investment Readiness *
                        </label>
                        <select
                          {...register("investment_readiness")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Funds Available">Funds Available</option>
                          <option value="Partially Available">Partially Available</option>
                          <option value="Arranging Funds">Arranging Funds</option>
                          <option value="Exploring the Opportunity">
                            Exploring the Opportunity
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Preferred Launch Timeline *
                      </label>
                      <select
                        {...register("launch_timeline")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Within 30 Days">Within 30 Days</option>
                        <option value="1–3 Months">1–3 Months</option>
                        <option value="3–6 Months">3–6 Months</option>
                        <option value="More Than 6 Months">More Than 6 Months</option>
                      </select>
                    </div>

                    <div className="rounded-xl border border-primary/20 bg-primary/10 p-3.5 text-xs text-muted-foreground">
                      <strong>Note:</strong> These budget ranges are for preliminary evaluation and
                      do not represent WEOX’s rigid minimum threshold.
                    </div>
                  </div>
                )}

                {/* Step 5: After-sales Capability */}
                {currentStep === 5 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 5: After-Sales & Workshop Capability
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Reliable customer service is central to WEOX’s brand standard.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Workshop / Service Space *
                      </label>
                      <select
                        {...register("workshop_space")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Available">Available</option>
                        <option value="Can Arrange">Can Arrange</option>
                        <option value="Not Currently Available">Not Currently Available</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Technician Availability *
                      </label>
                      <select
                        {...register("technician_availability")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Existing Technician">Existing Technician</option>
                        <option value="Will Hire">Will Hire</option>
                        <option value="Need WEOX Training Support">
                          Need WEOX Training Support
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Willing to provide after-sales service and stock spare parts? *
                      </label>
                      <select
                        {...register("after_sales_willing")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Yes">Yes</option>
                        <option value="Need More Information">Need More Information</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 6: Additional Information & Consent */}
                {currentStep === 6 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 6: Review & Final Declaration
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Please review and confirm your dealership application.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Why would you like to partner with WEOX? (Max 500 characters)
                      </label>
                      <textarea
                        rows={3}
                        maxLength={500}
                        placeholder="Briefly state your motivation, local network, and goals with WEOX..."
                        {...register("why_partner")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        How did you hear about WEOX?
                      </label>
                      <select
                        {...register("heard_about")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="Website">Website</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Referral">Referral</option>
                        <option value="Exhibition">Exhibition</option>
                        <option value="WEOX Representative">WEOX Representative</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-border/50 text-xs">
                      <label className="flex items-start gap-2.5 text-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          defaultChecked
                          className="mt-0.5 rounded border-border accent-primary"
                        />
                        <span>
                          I confirm that the information provided is accurate and that I am
                          authorized to submit this application. *
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 text-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          defaultChecked
                          className="mt-0.5 rounded border-border accent-primary"
                        />
                        <span>
                          I agree to be contacted by WEOX regarding this application by phone,
                          WhatsApp or email, and acknowledge the{" "}
                          <Link to="/privacy-policy" className="text-primary underline">
                            Privacy Policy
                          </Link>
                          . *
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 text-muted-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          {...register("receive_updates")}
                          className="mt-0.5 rounded border-border accent-primary"
                        />
                        <span>
                          I would also like to receive WEOX product news and promotional updates.
                          (Optional)
                        </span>
                      </label>
                    </div>

                    <p className="text-[11px] text-muted-foreground italic pt-2">
                      Disclaimer: Submitting this application does not guarantee dealership
                      approval, territory exclusivity or appointment. We will share commercial terms
                      separately after assessment.
                    </p>
                  </div>
                )}

                {/* Form Navigation Buttons */}
                <div className="mt-8 flex items-center justify-between border-t border-border/60 pt-6">
                  {currentStep > 1 ? (
                    <Button type="button" variant="outline" onClick={prevStep}>
                      <ArrowLeft className="mr-1.5 size-4" /> Previous
                    </Button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 6 ? (
                    <Button type="button" onClick={nextStep} className="font-semibold">
                      Next Step <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  ) : (
                    <Button type="submit" disabled={submitting} className="font-bold" size="lg">
                      {submitting ? "Submitting Application..." : "Submit Dealership Application"}
                    </Button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
