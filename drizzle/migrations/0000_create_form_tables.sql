create table public.complaint_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  full_name text not null,
  mobile text not null,
  whatsapp text,
  email text,
  city text not null,
  preferred_contact text not null,
  preferred_language text,
  category text not null,
  subject text not null,
  description text not null,
  issue_date date,
  reported_before text not null default 'New',
  previous_reference text,
  outcome text,
  model text,
  chassis_number text,
  purchase_date date,
  odometer_km numeric,
  order_number text,
  dealer_name text,
  dealer_city text,
  serial_number text,
  affected_component text,
  bike_usable text,
  issue_frequency text,
  error_code text,
  dealer_inspected text,
  inspection_details text,
  safety_incident text,
  created_at timestamptz not null default now()
);

create table public.dealer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile_whatsapp text not null,
  email text not null,
  business_name text,
  role text not null,
  province text not null,
  city text not null,
  preferred_area text not null,
  showroom_location_status text not null,
  showroom_address text,
  maps_link text,
  property_status text,
  covered_area_sqft numeric,
  frontage_ft numeric,
  current_business_activity text not null,
  experience_years text not null,
  other_brands text,
  brand_names text,
  monthly_sales numeric,
  investment_budget text not null,
  investment_readiness text not null,
  launch_timeline text not null,
  workshop_space text not null,
  technician_availability text not null,
  after_sales_willing text not null,
  why_partner text,
  heard_about text,
  receive_updates boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  enquiry_type text,
  model text,
  message text not null,
  created_at timestamptz not null default now()
);

GRANT INSERT ON public.complaint_submissions TO anon;
GRANT ALL ON public.complaint_submissions TO service_role;
GRANT INSERT ON public.dealer_applications TO anon;
GRANT ALL ON public.dealer_applications TO service_role;
GRANT INSERT ON public.contact_enquiries TO anon;
GRANT ALL ON public.contact_enquiries TO service_role;

ALTER TABLE public.complaint_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dealer_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon can submit complaints" ON public.complaint_submissions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon can submit dealer applications" ON public.dealer_applications FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon can submit contact enquiries" ON public.contact_enquiries FOR INSERT TO anon WITH CHECK (true);