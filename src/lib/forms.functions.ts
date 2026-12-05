import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { complaintSchema, contactSchema, dealerSchema } from "@/lib/form-schemas";

function getPublicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const url = process.env["SUPABASE_URL"]!;
  return createClient(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        // Opaque sb_ keys are not JWTs: send apikey only, no Authorization bearer.
        if (h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

function emptyToNull(value?: string | null) {
  return value && value.trim() !== "" ? value.trim() : null;
}

function numOrNull(value?: unknown) {
  if (value === undefined || value === null || value === "" || Number.isNaN(value)) {
    return null;
  }
  return Number(value);
}

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => data)
  .handler(async ({ data }) => {
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false as const, error: "Please check the highlighted fields and try again." };
    }
    const supabase = getPublicClient();
    const { error } = await supabase.from("contact_enquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: emptyToNull(parsed.data.email),
      enquiry_type: emptyToNull(parsed.data.enquiryType),
      model: emptyToNull(parsed.data.model),
      message: parsed.data.message,
    });
    if (error) {
      console.error("contact_enquiries insert failed:", error.message);
      return {
        ok: false as const,
        error: "We couldn't send your enquiry right now. Please try again.",
      };
    }
    return { ok: true as const };
  });

export const submitComplaint = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => data)
  .handler(async ({ data }) => {
    const parsed = complaintSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false as const, error: "Please check the highlighted fields and try again." };
    }
    const d = parsed.data;
    const reference =
      "WEOX-CMP-" +
      (Date.now().toString(36) + Math.random().toString(36).slice(2, 6))
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");
    const supabase = getPublicClient();
    const { error } = await supabase.from("complaint_submissions").insert({
      reference_number: reference,
      full_name: d.full_name,
      mobile: d.mobile,
      whatsapp: emptyToNull(d.whatsapp),
      email: emptyToNull(d.email),
      city: d.city,
      preferred_contact: d.preferred_contact,
      preferred_language: emptyToNull(d.preferred_language),
      category: d.category,
      subject: d.subject,
      description: d.description,
      issue_date: emptyToNull(d.issue_date),
      reported_before: d.reported_before,
      previous_reference: emptyToNull(d.previous_reference),
      outcome: emptyToNull(d.outcome),
      model: emptyToNull(d.model),
      chassis_number: emptyToNull(d.chassis_number),
      purchase_date: emptyToNull(d.purchase_date),
      odometer_km: numOrNull(d.odometer_km),
      order_number: emptyToNull(d.order_number),
      dealer_name: emptyToNull(d.dealer_name),
      dealer_city: emptyToNull(d.dealer_city),
      serial_number: emptyToNull(d.serial_number),
      affected_component: emptyToNull(d.affected_component),
      bike_usable: emptyToNull(d.bike_usable),
      issue_frequency: emptyToNull(d.issue_frequency),
      error_code: emptyToNull(d.error_code),
      dealer_inspected: emptyToNull(d.dealer_inspected),
      inspection_details: emptyToNull(d.inspection_details),
      safety_incident: emptyToNull(d.safety_incident),
    });
    if (error) {
      console.error("complaint_submissions insert failed:", error.message);
      return {
        ok: false as const,
        error: "We couldn't submit your complaint right now. Please try again.",
      };
    }
    return { ok: true as const, reference };
  });

export const submitDealerApplication = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => data)
  .handler(async ({ data }) => {
    const parsed = dealerSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false as const, error: "Please check the highlighted fields and try again." };
    }
    const d = parsed.data;
    const supabase = getPublicClient();
    const { error } = await supabase.from("dealer_applications").insert({
      full_name: d.full_name,
      mobile_whatsapp: d.mobile_whatsapp,
      email: d.email,
      business_name: emptyToNull(d.business_name),
      role: d.role,
      province: d.province,
      city: d.city,
      preferred_area: d.preferred_area,
      showroom_location_status: d.showroom_location_status,
      showroom_address: emptyToNull(d.showroom_address),
      maps_link: emptyToNull(d.maps_link),
      property_status: emptyToNull(d.property_status),
      covered_area_sqft: numOrNull(d.covered_area_sqft),
      frontage_ft: numOrNull(d.frontage_ft),
      current_business_activity: d.current_business_activity,
      experience_years: d.experience_years,
      other_brands: d.other_brands,
      brand_names: emptyToNull(d.brand_names),
      monthly_sales: numOrNull(d.monthly_sales),
      investment_budget: d.investment_budget,
      investment_readiness: d.investment_readiness,
      launch_timeline: d.launch_timeline,
      workshop_space: d.workshop_space,
      technician_availability: d.technician_availability,
      after_sales_willing: d.after_sales_willing,
      why_partner: emptyToNull(d.why_partner),
      heard_about: emptyToNull(d.heard_about),
      receive_updates: d.receive_updates ?? false,
    });
    if (error) {
      console.error("dealer_applications insert failed:", error.message);
      return {
        ok: false as const,
        error: "We couldn't submit your application right now. Please try again.",
      };
    }
    return { ok: true as const };
  });
