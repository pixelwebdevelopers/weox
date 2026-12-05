import { z } from "zod";
import { models } from "@/data/models";

const modelOptions = [...models.map((m) => m.name), "Other", "Not Sure"];

export const pakistaniCities = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Hyderabad",
  "Sukkur",
  "Gujranwala",
  "Sialkot",
  "Sargodha",
  "Bahawalpur",
  "Abbottabad",
  "Mardan",
  "Other",
];

export const provinces = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Gilgit-Baltistan",
  "Azad Jammu & Kashmir",
  "Islamabad Capital Territory",
];

export const complaintCategories = [
  "Product / Technical Issue",
  "Warranty Claim",
  "Dealer / Service Experience",
  "Booking / Payment / Refund",
  "Delivery / Missing Items",
  "Spare Parts",
  "Website / Order Issue",
  "Other",
] as const;

export const complaintOutcomes = [
  "Inspection",
  "Repair",
  "Warranty Review",
  "Delivery Update",
  "Billing or Refund Review",
  "Dealer Follow-up",
  "Other",
] as const;

export const affectedComponents = [
  "Battery",
  "Charging",
  "Charger",
  "Motor",
  "Controller",
  "Brakes",
  "Tyres or Wheels",
  "Lights or Display",
  "Body or Frame",
  "Other",
  "Not Sure",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[+()\d\s-]+$/, "Please enter a valid phone number"),
  email: z
    .union([z.string().trim().email("Please enter a valid email address"), z.literal("")])
    .optional(),
  enquiryType: z.string().trim().max(50).optional(),
  model: z.string().trim().max(50).optional(),
  message: z.string().trim().min(10, "Please describe your enquiry briefly").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const complaintSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(120),
  mobile: z
    .string()
    .trim()
    .min(7, "Mobile number is required")
    .max(20)
    .regex(/^[+()\d\s-]+$/, "Please enter a valid mobile number"),
  whatsapp: z.string().trim().max(20).optional().or(z.literal("")),
  email: z
    .union([z.string().trim().email("Please enter a valid email address"), z.literal("")])
    .optional(),
  city: z.string().trim().min(1, "City is required").max(80),
  preferred_contact: z.enum(["Phone call", "WhatsApp", "Email"]),
  preferred_language: z.string().trim().max(30).optional().or(z.literal("")),
  category: z.enum(complaintCategories),
  subject: z.string().trim().min(1, "Subject is required").max(120),
  description: z.string().trim().min(1, "Please describe your complaint").max(3000),
  issue_date: z.string().optional().or(z.literal("")),
  reported_before: z.enum(["New", "Previously Reported"]),
  previous_reference: z.string().trim().max(80).optional().or(z.literal("")),
  outcome: z.string().trim().max(60).optional().or(z.literal("")),
  model: z.string().trim().max(60).optional().or(z.literal("")),
  chassis_number: z.string().trim().max(80).optional().or(z.literal("")),
  purchase_date: z.string().optional().or(z.literal("")),
  odometer_km: z.coerce.number().nonnegative().max(500000).optional().nullable(),
  order_number: z.string().trim().max(80).optional().or(z.literal("")),
  dealer_name: z.string().trim().max(120).optional().or(z.literal("")),
  dealer_city: z.string().trim().max(80).optional().or(z.literal("")),
  serial_number: z.string().trim().max(120).optional().or(z.literal("")),
  affected_component: z.string().trim().max(60).optional().or(z.literal("")),
  bike_usable: z.string().trim().max(20).optional().or(z.literal("")),
  issue_frequency: z.string().trim().max(30).optional().or(z.literal("")),
  error_code: z.string().trim().max(80).optional().or(z.literal("")),
  dealer_inspected: z.string().trim().max(20).optional().or(z.literal("")),
  inspection_details: z.string().trim().max(2000).optional().or(z.literal("")),
  safety_incident: z.string().trim().max(20).optional().or(z.literal("")),
});

export type ComplaintInput = z.infer<typeof complaintSchema>;

export const dealerSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(120),
  mobile_whatsapp: z
    .string()
    .trim()
    .min(7, "Mobile / WhatsApp number is required")
    .max(20)
    .regex(/^[+()\d\s-]+$/, "Please enter a valid number"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  business_name: z.string().trim().max(120).optional().or(z.literal("")),
  role: z.enum(["Owner", "Partner", "Director", "Authorized Representative", "Other"]),
  province: z.enum(provinces as [string, ...string[]]),
  city: z.string().trim().min(1, "City / district is required").max(80),
  preferred_area: z.string().trim().min(1, "Preferred area is required").max(120),
  showroom_location_status: z.enum(["Available", "Under Negotiation", "Searching for a Location"]),
  showroom_address: z.string().trim().max(200).optional().or(z.literal("")),
  maps_link: z.string().trim().max(500).optional().or(z.literal("")),
  property_status: z.string().trim().max(30).optional().or(z.literal("")),
  covered_area_sqft: z.coerce.number().nonnegative().max(100000).optional().nullable(),
  frontage_ft: z.coerce.number().nonnegative().max(1000).optional().nullable(),
  current_business_activity: z.enum([
    "Motorcycle Dealership",
    "EV Dealership",
    "Auto Parts",
    "Electronics",
    "Other Business",
    "New Entrepreneur",
  ]),
  experience_years: z.enum([
    "No Experience",
    "Less Than 1 Year",
    "1–3 Years",
    "4–7 Years",
    "8+ Years",
  ]),
  other_brands: z.enum(["Yes", "No"]),
  brand_names: z.string().trim().max(200).optional().or(z.literal("")),
  monthly_sales: z.coerce.number().nonnegative().max(100000).optional().nullable(),
  investment_budget: z.enum([
    "Below PKR 1 Million",
    "PKR 1–2.5 Million",
    "Above PKR 2.5–5 Million",
    "Above PKR 5–10 Million",
    "Above PKR 10 Million",
    "Need Guidance",
  ]),
  investment_readiness: z.enum([
    "Funds Available",
    "Partially Available",
    "Arranging Funds",
    "Exploring the Opportunity",
  ]),
  launch_timeline: z.enum(["Within 30 Days", "1–3 Months", "3–6 Months", "More Than 6 Months"]),
  workshop_space: z.enum(["Available", "Can Arrange", "Not Currently Available"]),
  technician_availability: z.enum([
    "Existing Technician",
    "Will Hire",
    "Need WEOX Training Support",
  ]),
  after_sales_willing: z.enum(["Yes", "Need More Information"]),
  why_partner: z.string().trim().max(500).optional().or(z.literal("")),
  heard_about: z.string().trim().max(60).optional().or(z.literal("")),
  receive_updates: z.boolean().optional(),
});

export type DealerInput = z.infer<typeof dealerSchema>;

export { modelOptions };
