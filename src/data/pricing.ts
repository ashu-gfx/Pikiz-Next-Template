export interface PricingPlan {
  price: string;
  features: string[];
  /** left-hand plan description */
  name: string;
  description: string;
}

const FEATURES = ["Full brand identity system", "Custom CMS setup", "Email marketing setup", "Google Analytics integration"];

export const pricingPlans: PricingPlan[] = [
  { price: "$200 /monthly", features: FEATURES, name: "Starter Plan", description: "Personal brands & startups" },
  { price: "$500 /monthly", features: FEATURES, name: "Professional", description: "Growing businesses & rebrands" },
  { price: "$1000 /monthly", features: FEATURES, name: "Growth Plan", description: "For growing brands ready to stand out" },
];
