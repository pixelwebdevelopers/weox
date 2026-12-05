import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — WEOX Motorcraft" },
      {
        name: "description",
        content:
          "Read the Privacy Policy of WEOX Motocraft (Private) Limited regarding user data, complaints, and dealership applications.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="mb-4 text-muted-foreground hover:text-foreground"
        >
          <Link to="/">
            <ArrowLeft className="mr-2 size-4" /> Back to Home
          </Link>
        </Button>
        <div className="flex items-center gap-3 text-primary mb-3">
          <ShieldCheck className="size-8" />
          <span className="text-xs font-bold uppercase tracking-wider">Legal & Compliance</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: January 2026 · WEOX Motocraft (Private) Limited
        </p>
      </div>

      <div className="prose prose-invert max-w-none space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <Lock className="size-5 text-primary" /> 1. Overview & Commitment
          </h2>
          <p>
            WEOX Motocraft (Private) Limited ("WEOX", "we", "our", or "us") is committed to
            safeguarding your privacy. This Privacy Policy details how we collect, store, utilize,
            and protect your personal data when you interact with our website, submit complaint
            tickets, apply for dealerships, or contact us regarding our electric bikes and scooters
            in Pakistan.
          </p>
        </section>

        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <Eye className="size-5 text-primary" /> 2. Information We Collect
          </h2>
          <div className="space-y-3">
            <p>
              We only collect personal information that you intentionally provide to us through our
              online portals:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-foreground">Contact & Enquiry Submissions:</strong> Your
                name, phone number, email address, city, and message regarding scooter models or
                test rides.
              </li>
              <li>
                <strong className="text-foreground">Complaint Center Submissions:</strong> Name,
                mobile number, WhatsApp contact, email, city, vehicle chassis number, odometer
                reading, purchase invoice details, warranty details, photos/videos of technical
                faults, and service history.
              </li>
              <li>
                <strong className="text-foreground">Dealership Applications:</strong> Applicant
                name, company/business profile, contact numbers, proposed showroom address, property
                dimensions, commercial experience, and planned investment budget.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <FileText className="size-5 text-primary" /> 3. How We Use Your Data
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              To communicate with you regarding your vehicle inquiry, price quotation, or test ride
              request.
            </li>
            <li>
              To process, investigate, and resolve warranty claims, service requests, and customer
              support tickets under our 4-year/50,000 km battery warranty and 2-year motor warranty
              frameworks.
            </li>
            <li>
              To coordinate with authorized WEOX dealer workshops and technical inspectors to
              inspect or repair your scooter.
            </li>
            <li>
              To evaluate dealership readiness, conduct territorial viability analysis, and contact
              prospective business partners.
            </li>
            <li>
              To improve vehicle reliability and future product features based on field telematics
              and feedback.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3">
            4. Information Sharing & Third Parties
          </h2>
          <p>
            We do not sell, rent, or trade your personal details with third-party advertising
            companies. Your data is only shared strictly on a need-to-know basis with:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li>
              Authorized WEOX dealerships and certified mechanics handling your specific repair or
              delivery.
            </li>
            <li>
              Logistics and transport partners delivering bikes or replacement parts to your
              designated address.
            </li>
            <li>
              Legal or regulatory authorities in Pakistan when required by law or judicial process.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3">5. Data Retention & Security</h2>
          <p>
            We implement industry-standard encryption and security safeguards to protect your
            personal records from unauthorized access, alteration, or disclosure. Complaint and
            warranty records are maintained throughout the active lifecycle of the warranty coverage
            to provide seamless tracking.
          </p>
        </section>

        <section className="rounded-xl border border-border/60 bg-card/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-3">6. Contacting Us About Privacy</h2>
          <p>
            If you have questions about this policy or wish to review, update, or request the
            deletion of your personal records, please write to:
          </p>
          <div className="mt-4 rounded-lg bg-secondary/50 p-4 font-mono text-xs text-foreground space-y-1">
            <p>
              <strong>WEOX Motocraft (Private) Limited</strong>
            </p>
            <p>Plot No. 16-2, Sector I, Sultanabad, Karachi, Pakistan</p>
            <p>
              Email:{" "}
              <a href="mailto:info@weox.pk" className="text-primary hover:underline">
                info@weox.pk
              </a>{" "}
              /{" "}
              <a href="mailto:director@weox.pk" className="text-primary hover:underline">
                director@weox.pk
              </a>
            </p>
            <p>Phone: +92 371 2711010</p>
          </div>
        </section>
      </div>
    </div>
  );
}
