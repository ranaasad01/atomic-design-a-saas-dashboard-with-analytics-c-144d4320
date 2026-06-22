export type NavLink = {
  label: string;
  href: string;
};

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

// ── Brand constants ──────────────────────────────────────────────
export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "Real-time intelligence for modern SaaS teams.";
export const APP_ACCENT = "#6366f1"; // indigo-500

// ── Navigation (single source of truth) ─────────────────────────
// First entry is always the home route.
// All other entries are on-page section anchors (homepage only for now).
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Metrics", href: "#metrics" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

// ── Primary CTA ──────────────────────────────────────────────────
export const primaryCTA = {
  label: "Start Free Trial",
  href: "#pricing",
};

// ── Pricing tiers ────────────────────────────────────────────────
export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 10,000 tracked events/mo",
      "3 team members",
      "7-day data retention",
      "Revenue and user KPIs",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$89",
    period: "/mo",
    description: "For scaling teams that need deeper insight and longer history.",
    features: [
      "Up to 500,000 tracked events/mo",
      "15 team members",
      "90-day data retention",
      "All chart types + exports",
      "Slack + webhook alerts",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure, SSO, and a dedicated success manager.",
    features: [
      "Unlimited events",
      "Unlimited team members",
      "Unlimited data retention",
      "Custom integrations",
      "SLA guarantee",
      "Dedicated CSM",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];