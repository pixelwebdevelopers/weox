import motoImg from "@/assets/model-moto-coming-soon.jpg";
import nurixImg from "@/assets/model-nurix-coming-soon.jpg";
import omoImg from "@/assets/model-omo-coming-soon.jpg";
import zurixImg from "@/assets/model-zurix-coming-soon.jpg";
import yalghaarImg from "@/assets/model-yalghaar-coming-soon.jpg";

export interface WeroxModel {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  topSpeedMin: number;
  topSpeedMax: number;
  topSpeed: string;
  rangeMin: number;
  rangeMax: number;
  range: string;
  batteryVoltage: number;
  batteryCapacity: string;
  batteryChemistry: string;
  batteryWarranty: string;
  chargingCycles: string;
  motor: string;
  motorWarranty: string;
  chargeTime: string;
  brakes: string;
  rims: string;
  maxLoad: string;
  groundClearance: string;
  tyreSize: string;
  colours: string[];
}

export const models: WeroxModel[] = [
  {
    slug: "moto",
    name: "WEOX Moto",
    tagline: "Light, affordable city commuting.",
    description:
      "The entry point to electric riding. Moto keeps everyday city trips light on the pocket and easy on the rider, with charging that replaces the fuel stop.",
    image: motoImg,
    topSpeedMin: 45,
    topSpeedMax: 50,
    topSpeed: "45–50 km/h",
    rangeMin: 80,
    rangeMax: 100,
    range: "80–100 km",
    batteryVoltage: 72,
    batteryCapacity: "72V 30Ah",
    batteryChemistry: "LiFePO4 (LFP), portable",
    batteryWarranty: "4 years / 50,000 km",
    chargingCycles: "2,000–3,000",
    motor: "600–1000W",
    motorWarranty: "2 years",
    chargeTime: "3–4 hrs",
    brakes: "Dual disc with CBS",
    rims: "Heavy-duty alloy",
    maxLoad: "150 kg",
    groundClearance: "150 mm",
    tyreSize: "12 in",
    colours: ["Black", "Silver", "Grey", "Neon Green with Black", "Red with Black"],
  },
  {
    slug: "nurix",
    name: "WEOX Nurix",
    tagline: "A step up in power for daily rides.",
    description:
      "Nurix adds power and payload capacity for riders who carry more and ride further, with the same portable battery convenience.",
    image: nurixImg,
    topSpeedMin: 50,
    topSpeedMax: 55,
    topSpeed: "50–55 km/h",
    rangeMin: 80,
    rangeMax: 100,
    range: "80–100 km",
    batteryVoltage: 76.8,
    batteryCapacity: "76.8V 30Ah",
    batteryChemistry: "LiFePO4 (LFP), portable",
    batteryWarranty: "4 years / 50,000 km",
    chargingCycles: "2,000–3,000",
    motor: "1000W (2000W peak)",
    motorWarranty: "2 years",
    chargeTime: "4–5 hrs",
    brakes: "Dual disc with CBS",
    rims: "Heavy-duty alloy",
    maxLoad: "200 kg",
    groundClearance: "155 mm",
    tyreSize: "12–14 in",
    colours: ["Black", "Silver", "Grey", "Neon Green with Black", "Red with Black"],
  },
  {
    slug: "omo",
    name: "WEOX OMO",
    tagline: "Balanced speed and range for longer routes.",
    description:
      "OMO is the balanced all-rounder: higher top speed, a bigger battery and the range to cross the city and come back without a charge.",
    image: omoImg,
    topSpeedMin: 60,
    topSpeedMax: 70,
    topSpeed: "60–70 km/h",
    rangeMin: 100,
    rangeMax: 120,
    range: "100–120 km",
    batteryVoltage: 76.8,
    batteryCapacity: "76.8V 40Ah",
    batteryChemistry: "LiFePO4 (LFP), portable",
    batteryWarranty: "4 years / 50,000 km",
    chargingCycles: "2,000–3,000",
    motor: "1500W rated (3000W peak)",
    motorWarranty: "2 years",
    chargeTime: "4–5 hrs",
    brakes: "Dual disc with CBS",
    rims: "Heavy-duty alloy",
    maxLoad: "200 kg",
    groundClearance: "165 mm",
    tyreSize: "12–14 in",
    colours: ["Black", "Silver", "Grey", "Neon Green with Black", "Red with Black"],
  },
  {
    slug: "zurix",
    name: "WEOX Zurix",
    tagline: "Long range and strong load capacity.",
    description:
      "Built for riders who push distance and weight: a large 52Ah battery, a 250 kg load rating and range that covers the working week.",
    image: zurixImg,
    topSpeedMin: 65,
    topSpeedMax: 70,
    topSpeed: "65–70 km/h",
    rangeMin: 140,
    rangeMax: 150,
    range: "140–150 km",
    batteryVoltage: 76.8,
    batteryCapacity: "76.8V 52Ah",
    batteryChemistry: "LiFePO4 (LFP), portable",
    batteryWarranty: "4 years / 50,000 km",
    chargingCycles: "2,000–3,000",
    motor: "2000W (3800W peak)",
    motorWarranty: "2 years",
    chargeTime: "4–5 hrs",
    brakes: "Dual disc with CBS",
    rims: "Heavy-duty alloy",
    maxLoad: "250 kg",
    groundClearance: "165 mm",
    tyreSize: "12–14 in",
    colours: ["Black", "Silver", "Grey", "Neon Green with Black", "Red with Black"],
  },
  {
    slug: "yalghaar",
    name: "WEOX Yalghaar",
    tagline: "Our top-performance model for maximum speed and range.",
    description:
      "The flagship. Yalghaar brings maximum motor power, the largest battery in the line-up and the highest top speed WEOX builds.",
    image: yalghaarImg,
    topSpeedMin: 85,
    topSpeedMax: 90,
    topSpeed: "85–90 km/h",
    rangeMin: 140,
    rangeMax: 160,
    range: "140–160 km",
    batteryVoltage: 76.8,
    batteryCapacity: "76.8V 60Ah",
    batteryChemistry: "LiFePO4 (LFP), portable",
    batteryWarranty: "4 years / 50,000 km",
    chargingCycles: "2,000–3,000",
    motor: "3000–4000W",
    motorWarranty: "2 years",
    chargeTime: "4–5 hrs",
    brakes: "Dual disc with CBS",
    rims: "Heavy-duty alloy",
    maxLoad: "250 kg",
    groundClearance: "165 mm",
    tyreSize: "12 in",
    colours: ["Black", "Silver", "Grey", "Neon Green with Black", "Red with Black"],
  },
];

export const sharedFeatures = [
  {
    title: "LiFePO4 portable battery",
    detail: "Carry the battery indoors and charge anywhere there is a socket.",
  },
  {
    title: "4-year battery warranty",
    detail: "4 years or 50,000 km on every battery, whichever comes first.",
  },
  {
    title: "2,000–3,000 charging cycles",
    detail: "Long-life LFP cells rated for thousands of full charges.",
  },
  {
    title: "Dual disc brakes with CBS",
    detail: "Combi-braking on both wheels for controlled stops.",
  },
  {
    title: "Heavy-duty alloy rims",
    detail: "Strong rims that handle Pakistani roads day after day.",
  },
  {
    title: "2-year motor warranty",
    detail: "Every motor in the range is covered for two years.",
  },
];

export const getModelBySlug = (slug: string) => models.find((m) => m.slug === slug);

export const rangeDisclaimer =
  "Range and speed figures vary with rider weight, load, terrain and riding style.";
