import { VanListing } from "@/lib/types";

export const inventory: VanListing[] = [
  {
    slug: "the-summit",
    name: "The Summit",
    year: 2023,
    model: "Mercedes Sprinter 2500 144\"",
    price: "$118,500",
    status: "Available",
    summary:
      "A four-season build ready for full-time living, with a wet bath, off-grid power, and a fixed rear bed.",
    specs: [
      { label: "Wheelbase", value: "144\" High Roof" },
      { label: "Drivetrain", value: "4x4" },
      { label: "Mileage", value: "12,400 mi" },
      { label: "Sleeps", value: "2" },
    ],
    features: [
      "600Ah lithium battery bank with 400W solar",
      "Wet bath with hot water shower",
      "Diesel heater + roof A/C",
      "Fixed queen bed with garage storage below",
    ],
    images: [],
  },
  {
    slug: "the-overlander",
    name: "The Overlander",
    year: 2022,
    model: "Mercedes Sprinter 2500 170\"",
    price: "$104,900",
    status: "Available",
    summary:
      "Built for long-haul travel and remote work, with a fold-down desk, induction kitchen, and slide-out storage.",
    specs: [
      { label: "Wheelbase", value: "170\" Extended" },
      { label: "Drivetrain", value: "RWD" },
      { label: "Mileage", value: "22,100 mi" },
      { label: "Sleeps", value: "2-3" },
    ],
    features: [
      "400Ah lithium battery bank with 300W solar",
      "Induction cooktop and full pantry",
      "Fold-down desk for remote work",
      "Slide-out exterior storage and gear garage",
    ],
    images: [],
  },
  {
    slug: "the-weekender",
    name: "The Weekender",
    year: 2024,
    model: "Mercedes Sprinter 2500 144\"",
    price: "$92,000",
    status: "Reserved",
    summary:
      "A lighter, simpler build for weekend trips and short getaways, with a convertible bench bed and compact galley.",
    specs: [
      { label: "Wheelbase", value: "144\" High Roof" },
      { label: "Drivetrain", value: "RWD" },
      { label: "Mileage", value: "3,600 mi" },
      { label: "Sleeps", value: "2" },
    ],
    features: [
      "200Ah lithium battery bank with 200W solar",
      "Convertible bench-to-bed seating for four",
      "Compact galley with two-burner stove",
      "Portable toilet and outdoor shower hookup",
    ],
    images: [],
  },
];
