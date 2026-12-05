import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactSchema, type ContactInput } from "@/lib/form-schemas";
import { submitContactEnquiry } from "@/lib/forms.functions";
import { models } from "@/data/models";
import { Button } from "@/components/ui/button";
import showroomImg from "@/assets/dealer-showroom.jpg";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  Building2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface SearchParams {
  model?: string;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    model: typeof search.model === "string" ? search.model : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact Us — WEOX Motorcraft Karachi, Pakistan" },
      {
        name: "description",
        content:
          "Get in touch with WEOX Motocraft (Private) Limited. Find phone numbers, WhatsApp, department emails, showroom and factory address in Sultanabad, Karachi.",
      },
    ],
  }),
  component: ContactPage,
});

const departmentList = [
  {
    group: "Sales & Support",
    department: "Sales and dealership enquiries",
    email: "sales@weox.pk",
  },
  {
    group: "Sales & Support",
    department: "Complaints and customer support",
    email: "complaints@weox.pk",
  },
  { group: "Sales & Support", department: "Logistics and dispatch", email: "logistics@weox.pk" },
  {
    group: "Business & Operations",
    department: "Marketing and collaborations",
    email: "marketing@weox.pk",
  },
  { group: "Business & Operations", department: "Business development", email: "bdh@weox.pk" },
  {
    group: "Business & Operations",
    department: "Procurement and supplier enquiries",
    email: "procurement@weox.pk",
  },
  {
    group: "Business & Operations",
    department: "Accounts and payments",
    email: "accounts@weox.pk",
  },
  { group: "Business & Operations", department: "Research and development", email: "rd@weox.pk" },
  {
    group: "Business & Operations",
    department: "Careers and human resources",
    email: "hr@weox.pk",
  },
  { group: "Executive Management", department: "General Manager", email: "gm@weox.pk" },
  { group: "Executive Management", department: "Director's Office", email: "director@weox.pk" },
  { group: "Executive Management", department: "CEO's Office", email: "ceo@weox.pk" },
];

function ContactPage() {
  const { model } = Route.useSearch();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      enquiryType: "General Enquiry",
      model: model || "",
      message: model
        ? `I would like to inquire about pricing and availability for the ${model}.`
        : "",
    },
  });

  const onSubmit = async (data: ContactInput) => {
    setSubmitting(true);
    try {
      const res = await submitContactEnquiry({ data });
      if (res.ok) {
        setSubmitted(true);
        toast.success(
          "Thank you! Your enquiry has been received. Our team will contact you shortly.",
        );
        reset();
      } else {
        toast.error(res.error || "Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error. Please try again or reach us via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Small Hero Header with Background Image */}
      <section className="relative overflow-hidden border-b border-border/60 py-16 sm:py-24 flex items-center">
        {/* Background Visual */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
          <img
            src={showroomImg}
            alt="WEOX Motorcraft Experience Showroom"
            className="h-full w-full object-cover object-center opacity-25 mix-blend-luminosity filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          <div className="absolute -top-32 right-1/4 size-96 rounded-full bg-primary/20 blur-[130px] pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10 w-full">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              We Are Here to Assist You
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              Contact <span className="text-primary glow-text">WEOX Motorcraft</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Have questions about our electric scooters, dealership opportunities, or after-sales
              support? Reach out to our team in Karachi or send us an enquiry directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Info Cards & Form */}
      <section className="py-14 sm:py-20 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left 5 Cols: Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-border/60 bg-card/40 p-6 space-y-6">
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Building2 className="size-5 text-primary" /> Head Office & Facility
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">
                        WEOX Motocraft (Private) Limited
                      </div>
                      <div className="text-muted-foreground mt-0.5 leading-relaxed">
                        Plot No. 16-2, Sector I, Sultanabad, Karachi, Pakistan
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">Phone Contacts</div>
                      <div className="flex flex-col mt-0.5 space-y-1 text-muted-foreground">
                        <a
                          href="tel:+923712711010"
                          className="hover:text-primary transition-colors"
                        >
                          +92 371 2711010
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">WhatsApp Instant Support</div>
                      <a
                        href="https://wa.me/923712711010"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:underline mt-0.5 font-medium"
                      >
                        Chat on +92 371 2711010 &rarr;
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">General Enquiries Email</div>
                      <a
                        href="mailto:info@weox.pk"
                        className="text-muted-foreground hover:text-primary transition-colors mt-0.5 block"
                      >
                        info@weox.pk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">Operating Hours</div>
                      <div className="text-muted-foreground mt-0.5">
                        Monday – Saturday: 9:00 AM – 6:00 PM (PKT)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-primary/20 bg-primary/10 p-3.5 text-xs text-muted-foreground">
                  <strong className="text-foreground">Planning a visit?</strong> Contact us in
                  advance so we can direct you to the right department or engineering team.
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border/60 bg-card/50 p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold text-foreground mb-1">Send an Enquiry</h2>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6">
                  Please include your name, contact number and a brief description of your enquiry.
                </p>

                {submitted ? (
                  <div className="rounded-xl border border-primary/40 bg-primary/10 p-8 text-center space-y-4">
                    <CheckCircle2 className="size-12 text-primary mx-auto" />
                    <h3 className="text-xl font-bold text-foreground">Enquiry Received</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      Thank you for contacting WEOX Motorcraft. One of our customer representatives
                      will follow up with you shortly via phone or WhatsApp.
                    </p>
                    <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Tariq Mehmood"
                          {...register("name")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.name && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.name.message}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 0300 1234567"
                          {...register("phone")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.phone && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          {...register("email")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.email && (
                          <span className="text-xs text-destructive mt-1 block">
                            {errors.email.message}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5">
                          Model of Interest
                        </label>
                        <select
                          {...register("model")}
                          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="">Select a model (or None)</option>
                          {models.map((m) => (
                            <option key={m.slug} value={m.name}>
                              {m.name} ({m.topSpeed}, {m.range})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">
                        Your Message / Enquiry *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Please write your questions regarding bike pricing, delivery, specs or dealership..."
                        {...register("message")}
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                      {errors.message && (
                        <span className="text-xs text-destructive mt-1 block">
                          {errors.message.message}
                        </span>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto font-semibold"
                        size="lg"
                      >
                        {submitting ? (
                          "Sending Enquiry..."
                        ) : (
                          <>
                            <Send className="mr-2 size-4" /> Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Directory Table */}
      <section className="py-14 sm:py-20 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-foreground">
              Departmental Email Directory
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              For direct communication with specific operational or executive divisions at WEOX.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/40">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/60 bg-secondary/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="p-4">Group</th>
                  <th className="p-4">Department / Desk</th>
                  <th className="p-4">Direct Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-sm">
                {departmentList.map((row) => (
                  <tr key={row.email} className="transition-colors hover:bg-secondary/20">
                    <td className="p-4 text-xs font-semibold text-muted-foreground">{row.group}</td>
                    <td className="p-4 font-medium text-foreground">{row.department}</td>
                    <td className="p-4">
                      <a
                        href={`mailto:${row.email}`}
                        className="font-mono text-xs text-primary hover:underline"
                      >
                        {row.email}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
