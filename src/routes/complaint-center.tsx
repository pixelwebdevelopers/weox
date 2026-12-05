import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  complaintSchema,
  type ComplaintInput,
  complaintCategories,
  complaintOutcomes,
  affectedComponents,
  pakistaniCities,
} from "@/lib/form-schemas";
import { submitComplaint } from "@/lib/forms.functions";
import { models } from "@/data/models";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  LifeBuoy,
  ShieldAlert,
  CheckCircle2,
  Copy,
  ArrowRight,
  ArrowLeft,
  FileCheck,
  Send,
  Wrench,
  HelpCircle,
  FileText,
  UploadCloud,
  X,
  Paperclip,
} from "lucide-react";

export const Route = createFileRoute("/complaint-center")({
  head: () => ({
    meta: [
      { title: "Complaint & Support Center — WEOX Motorcraft" },
      {
        name: "description",
        content:
          "Official WEOX Complaint Center. Report vehicle faults, warranty claims, dealer experiences or order queries. Direct ticketing with trackable WEOX-CMP reference.",
      },
    ],
  }),
  component: ComplaintCenterPage,
});

const steps = [
  { id: 1, title: "Contact" },
  { id: 2, title: "Complaint" },
  { id: 3, title: "Vehicle" },
  { id: 4, title: "Technical" },
  { id: 5, title: "Review & Submit" },
];

function ComplaintCenterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (files.length + newFiles.length > 5) {
      toast.error("Maximum 5 files allowed.");
      return;
    }
    const valid = newFiles.filter((f) => {
      if (f.size > 20 * 1024 * 1024) {
        toast.error(`${f.name} exceeds 20MB limit.`);
        return false;
      }
      return true;
    });
    setFiles((prev) => [...prev, ...valid]);
    toast.success(`${valid.length} file(s) attached.`);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ComplaintInput>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      full_name: "",
      mobile: "",
      whatsapp: "",
      email: "",
      city: "Karachi",
      preferred_contact: "Phone call",
      preferred_language: "English",
      category: "Product / Technical Issue",
      subject: "",
      description: "",
      issue_date: "",
      reported_before: "New",
      previous_reference: "",
      outcome: "Repair",
      model: "WEOX Moto",
      chassis_number: "",
      purchase_date: "",
      odometer_km: null,
      order_number: "",
      dealer_name: "",
      dealer_city: "",
      serial_number: "",
      affected_component: "Battery",
      bike_usable: "Not Sure",
      issue_frequency: "Constant",
      error_code: "",
      dealer_inspected: "No",
      inspection_details: "",
      safety_incident: "No",
    },
    mode: "onBlur",
  });

  const sameAsMobile = watch("mobile");
  const category = watch("category");
  const reportedBefore = watch("reported_before");
  const dealerInspected = watch("dealer_inspected");

  const isTechnicalCategory =
    category === "Product / Technical Issue" || category === "Warranty Claim";

  const nextStep = async () => {
    let fieldsToValidate: (keyof ComplaintInput)[] = [];
    if (currentStep === 1) {
      fieldsToValidate = ["full_name", "mobile", "city", "preferred_contact"];
    } else if (currentStep === 2) {
      fieldsToValidate = ["category", "subject", "description", "reported_before"];
    }

    const valid = await trigger(fieldsToValidate);
    if (valid) {
      // If not technical, skip technical step 4
      if (currentStep === 3 && !isTechnicalCategory) {
        setCurrentStep(5);
      } else {
        setCurrentStep((prev) => Math.min(prev + 1, 5));
      }
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (currentStep === 5 && !isTechnicalCategory) {
      setCurrentStep(3);
    } else {
      setCurrentStep((prev) => Math.max(prev - 1, 1));
    }
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const onSubmit = async (data: ComplaintInput) => {
    setSubmitting(true);
    try {
      const res = await submitComplaint({ data });
      if (res.ok && res.reference) {
        setReferenceNumber(res.reference);
        toast.success(`Complaint registered under ${res.reference}`);
        window.scrollTo({ top: 300, behavior: "smooth" });
      } else {
        toast.error(res.error || "Failed to submit complaint. Please check your inputs.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error. Please try again or email complaints@weox.pk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyReference = () => {
    if (referenceNumber) {
      navigator.clipboard.writeText(referenceNumber);
      setCopied(true);
      toast.success("Reference number copied to clipboard!");
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border/60 bg-gradient-to-b from-card/60 to-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <LifeBuoy className="size-3.5" /> Customer Redressal System
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground">
              We're Here to Help
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Report a concern about your WEOX electric bike, purchase, delivery, dealership
              experience or after-sales service. Every ticket receives an official tracking
              reference.
            </p>
            <div className="mt-4 text-xs text-muted-foreground">
              Official Desk:{" "}
              <a
                href="mailto:complaints@weox.pk"
                className="font-mono text-primary font-semibold hover:underline"
              >
                complaints@weox.pk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Notice Banner */}
      <section className="bg-destructive/15 border-b border-destructive/30 py-5">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="size-6 text-destructive shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-foreground space-y-1">
              <strong className="font-bold text-destructive">CRITICAL SAFETY ADVISORY:</strong>
              <p className="text-muted-foreground">
                If there is smoke, fire, battery swelling or any immediate danger, stop using and
                charging the vehicle immediately, move to a safe open distance, and seek emergency
                assistance. Do not attempt to open or handle an overheated or swollen battery. This
                web portal is not an emergency response service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Ticket Form */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {referenceNumber ? (
            /* Success confirmation card */
            <div className="rounded-3xl border border-primary/50 bg-card/70 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <CheckCircle2 className="size-10" />
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  Complaint Ticket Registered
                </h2>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Your complaint has been logged into the WEOX national service desk. Please save
                  your reference code below.
                </p>
              </div>

              {/* Reference number box */}
              <div className="rounded-2xl border-2 border-dashed border-primary/40 bg-secondary/50 p-6 max-w-md mx-auto">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Your Complaint Reference Number
                </div>
                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="font-mono text-xl sm:text-2xl font-black text-primary tracking-wide">
                    {referenceNumber}
                  </span>
                  <button
                    type="button"
                    onClick={copyReference}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    title="Copy reference"
                  >
                    <Copy className="size-5" />
                  </button>
                </div>
                {copied && (
                  <span className="text-[11px] text-primary font-semibold mt-1 block">
                    Copied to clipboard!
                  </span>
                )}
              </div>

              <div className="text-left rounded-xl border border-border/60 bg-background/50 p-4 text-xs text-muted-foreground space-y-2 max-w-lg mx-auto">
                <p>
                  &bull; <strong>Next steps:</strong> Our technical review desk will evaluate your
                  claim and contact you via your selected contact channel within 24 to 48 business
                  hours.
                </p>
                <p>
                  &bull; <strong>Have photos or receipts?</strong> You can reply directly to your
                  acknowledgement email or send files to{" "}
                  <span className="text-primary font-mono">complaints@weox.pk</span> quoting this
                  reference number.
                </p>
                <p>
                  &bull; <strong>Avoid duplicate submissions:</strong> To ensure fast processing,
                  please do not submit another ticket for this same issue.
                </p>
              </div>

              <div className="pt-2 flex justify-center gap-3">
                <Button asChild>
                  <Link to="/">Back to Homepage</Link>
                </Button>
                <Button variant="outline" onClick={() => setReferenceNumber(null)}>
                  Submit Another Concern
                </Button>
              </div>
            </div>
          ) : (
            /* Multi-step form container */
            <div className="rounded-3xl border border-border/60 bg-card/50 p-6 sm:p-10 shadow-xl">
              {/* Stepper */}
              <div className="mb-8 border-b border-border/60 pb-6">
                <div className="flex items-center justify-between">
                  {steps.map((s) => {
                    if (s.id === 4 && !isTechnicalCategory) return null;
                    const active = s.id === currentStep;
                    const done = s.id < currentStep;
                    return (
                      <div key={s.id} className="flex flex-col items-center">
                        <div
                          className={`flex size-8 sm:size-9 items-center justify-center rounded-full text-xs font-bold transition-all ${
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
                        Step 1: Your Contact Information
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        How should our support specialists reach you regarding this ticket?
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Your full name"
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
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="0300 1234567"
                          {...register("mobile")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.mobile && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.mobile.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-semibold text-foreground">
                            WhatsApp Number
                          </label>
                          <button
                            type="button"
                            onClick={() => setValue("whatsapp", sameAsMobile)}
                            className="text-[11px] text-primary hover:underline"
                          >
                            Same as mobile
                          </button>
                        </div>
                        <input
                          type="tel"
                          placeholder="WhatsApp number"
                          {...register("whatsapp")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          {...register("email")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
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
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Preferred Contact *
                        </label>
                        <select
                          {...register("preferred_contact")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Phone call">Phone call</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Email">Email</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Language
                        </label>
                        <select
                          {...register("preferred_language")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="English">English</option>
                          <option value="Urdu">Urdu</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Complaint Details */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 2: Describe the Complaint
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Provide specific details of what occurred so we can assign the correct
                        technician.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Complaint Category *
                      </label>
                      <select
                        {...register("category")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        {complaintCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Subject / Brief Title * (Max 120 chars)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Scooter not taking charge past 80% or Delay in delivery invoice"
                        maxLength={120}
                        {...register("subject")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                      {errors.subject && (
                        <span className="text-xs text-destructive mt-1 block">
                          {errors.subject.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Describe What Happened in Detail * (Max 3,000 chars)
                      </label>
                      <textarea
                        rows={4}
                        maxLength={3000}
                        placeholder="Please describe what happened, when it happened, any warning signs, and any steps already taken..."
                        {...register("description")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                      {errors.description && (
                        <span className="text-xs text-destructive mt-1 block">
                          {errors.description.message}
                        </span>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          When did the issue first occur?
                        </label>
                        <input
                          type="date"
                          {...register("issue_date")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Outcome you are seeking
                        </label>
                        <select
                          {...register("outcome")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {complaintOutcomes.map((out) => (
                            <option key={out} value={out}>
                              {out}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 space-y-3">
                      <label className="block text-xs font-semibold text-foreground">
                        Is this a new issue or previously reported? *
                      </label>
                      <div className="flex items-center gap-6 text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="New"
                            {...register("reported_before")}
                            className="accent-primary"
                          />
                          New Complaint
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="Previously Reported"
                            {...register("reported_before")}
                            className="accent-primary"
                          />
                          Previously Reported
                        </label>
                      </div>

                      {reportedBefore === "Previously Reported" && (
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Previous Complaint / Job Card Number
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. WEOX-CMP-XXXX or Job Card #"
                            {...register("previous_reference")}
                            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Bike and Purchase Details */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 3: Vehicle & Purchase Record
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        You can submit even if your chassis number or invoice are not immediately
                        available.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          WEOX Model
                        </label>
                        <select
                          {...register("model")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {models.map((m) => (
                            <option key={m.slug} value={m.name}>
                              {m.name}
                            </option>
                          ))}
                          <option value="Other">Other</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Chassis / Frame Number
                        </label>
                        <input
                          type="text"
                          placeholder="Found on frame under seat / invoice"
                          {...register("chassis_number")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Purchase / Delivery Date
                        </label>
                        <input
                          type="date"
                          {...register("purchase_date")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Current Odometer (km)
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 1850"
                          {...register("odometer_km")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Dealer / Seller Name
                        </label>
                        <input
                          type="text"
                          placeholder="Name of showroom where purchased"
                          {...register("dealer_name")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Dealer City
                        </label>
                        <input
                          type="text"
                          placeholder="City of showroom"
                          {...register("dealer_city")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    {isTechnicalCategory && (
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Battery / Motor / Charger Serial Number (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Found on external component label"
                          {...register("serial_number")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        <span className="text-[11px] text-muted-foreground mt-1 block">
                          * You do not need to locate a serial number if doing so requires opening,
                          dismantling or handling a damaged component.
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 4: Technical Issue Details */}
                {currentStep === 4 && isTechnicalCategory && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 4: Technical Diagnostics
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Specific component behavior helps our engineers prepare replacement parts
                        beforehand.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Affected Component *
                        </label>
                        <select
                          {...register("affected_component")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {affectedComponents.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Can the bike still be ridden?
                        </label>
                        <select
                          {...register("bike_usable")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Yes">Yes</option>
                          <option value="No">No (Inoperable)</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Issue Frequency
                        </label>
                        <select
                          {...register("issue_frequency")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Constant">Constant</option>
                          <option value="Intermittent">Intermittent (Happens sometimes)</option>
                          <option value="Happened Once">Happened Once</option>
                          <option value="Not Sure">Not Sure</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Error Code / Dashboard Message (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. E-03 or blinking red battery LED"
                          {...register("error_code")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 space-y-3">
                      <label className="block text-xs font-semibold text-foreground">
                        Has an authorized dealer or technician already inspected it?
                      </label>
                      <div className="flex items-center gap-6 text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="No"
                            {...register("dealer_inspected")}
                            className="accent-primary"
                          />
                          No
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="Yes"
                            {...register("dealer_inspected")}
                            className="accent-primary"
                          />
                          Yes
                        </label>
                      </div>

                      {dealerInspected === "Yes" && (
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Technician Notes / Findings
                          </label>
                          <textarea
                            rows={2}
                            placeholder="What did the technician diagnose or suggest?"
                            {...register("inspection_details")}
                            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 5: Supporting Docs Guidance & Final Declaration */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        Step 5: Review & Consent
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Please confirm your submission details.
                      </p>
                    </div>

                    {/* Supporting Documents drag-and-drop zone */}
                    <div className="rounded-2xl border border-border/60 bg-secondary/30 p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                          <UploadCloud className="size-4 text-primary" /> Attach Supporting
                          Documents (Optional)
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">
                          {files.length}/5 files
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Attach photos or videos showing the issue, purchase invoice, warranty card,
                        or mechanic job cards.
                      </p>

                      {/* Dropzone container */}
                      <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border/80 bg-background/50 p-6 text-center cursor-pointer transition-colors hover:border-primary/60 hover:bg-background/80">
                        <UploadCloud className="size-8 text-primary/70 mb-2" />
                        <span className="text-xs font-semibold text-foreground">
                          Click to browse or drag and drop files here
                        </span>
                        <span className="text-[11px] text-muted-foreground mt-1">
                          JPG, PNG, PDF, MP4 &bull; Max 20 MB each (up to 5 files)
                        </span>
                        <input
                          type="file"
                          multiple
                          accept=".jpg,.jpeg,.png,.pdf,.mp4"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>

                      {/* Uploaded File Chips */}
                      {files.length > 0 && (
                        <div className="space-y-2 pt-2">
                          {files.map((file, idx) => (
                            <div
                              key={file.name + idx}
                              className="flex items-center justify-between rounded-lg border border-border/60 bg-card/70 px-3 py-2 text-xs"
                            >
                              <div className="flex items-center gap-2 overflow-hidden">
                                <Paperclip className="size-3.5 text-primary shrink-0" />
                                <span className="font-medium text-foreground truncate max-w-[200px] sm:max-w-[300px]">
                                  {file.name}
                                </span>
                                <span className="text-[11px] text-muted-foreground shrink-0 font-mono">
                                  ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="rounded p-1 text-muted-foreground hover:bg-destructive/20 hover:text-destructive transition-colors"
                                title="Remove file"
                              >
                                <X className="size-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="text-[11px] text-muted-foreground/80 italic">
                        * Do not upload passwords, OTPs, full payment card numbers or unrelated
                        sensitive identity records.
                      </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-3 pt-2 text-xs">
                      <label className="flex items-start gap-2.5 text-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          defaultChecked
                          className="mt-0.5 rounded border-border accent-primary"
                        />
                        <span>
                          I confirm that the information provided is accurate to the best of my
                          knowledge. *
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
                          I acknowledge the{" "}
                          <Link to="/privacy-policy" className="text-primary underline">
                            Privacy Policy
                          </Link>{" "}
                          and agree to WEOX using my information and sharing relevant details with
                          the authorized dealer, service provider or technical inspection team
                          handling this complaint, for assessment and resolution. *
                        </span>
                      </label>
                    </div>

                    <p className="text-[11px] text-muted-foreground italic">
                      Disclaimer: Submitting a complaint does not automatically approve a warranty
                      claim, refund, replacement or free repair. Applicable terms and any proposed
                      charges will be explained following formal assessment.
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

                  {currentStep < 5 ? (
                    <Button type="button" onClick={nextStep} className="font-semibold">
                      Continue <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  ) : (
                    <Button type="submit" disabled={submitting} className="font-bold" size="lg">
                      {submitting ? "Submitting Ticket..." : "Submit Complaint"}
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
