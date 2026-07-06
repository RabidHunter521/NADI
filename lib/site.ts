export const site = {
  founderName: "Faris Irfan",
  businessName: "Nadi Automation",
  // TODO: replace with the real WhatsApp number in international format, no + or leading zero, e.g. "60123456789"
  whatsappNumber: "60XXXXXXXXX",
  // TODO: replace with a real Calendly (or similar) booking link
  calendlyUrl: "https://calendly.com/nadi-automation/15min",
  location: "Malaysia",
} as const;

export const ctaLabel = {
  whatsapp: "WhatsApp Faris",
  call: "Book a free 15-min call",
} as const;

export type IndustryKey =
  | "general"
  | "salon"
  | "clinic"
  | "restaurant"
  | "realEstate"
  | "gym"
  | "accountant"
  | "coach"
  | "homeServices";

type IndustryContent = {
  label: string;
  pain: string;
  prefill: string;
};

export const industries: Record<IndustryKey, IndustryContent> = {
  general: {
    label: "Any business",
    pain: "Missed leads, forgotten follow-ups, and reminders that only happen when someone remembers to send them.",
    prefill:
      "Hi Faris, I run a small business and I'd like to know what could be automated.",
  },
  salon: {
    label: "Salon & Spa",
    pain: "No-shows that nobody reminded, and reviews that never get asked for after a good cut.",
    prefill: "Hi Faris, I run a salon and I'd like to know what could be automated.",
  },
  clinic: {
    label: "Clinic",
    pain: "Patients who forget appointments, and follow-ups that fall through the cracks after a visit.",
    prefill: "Hi Faris, I run a clinic and I'd like to know what could be automated.",
  },
  restaurant: {
    label: "Restaurant",
    pain: "Booking messages that pile up on WhatsApp while you're busy in the kitchen.",
    prefill:
      "Hi Faris, I run a restaurant and I'd like to know what could be automated.",
  },
  realEstate: {
    label: "Real Estate",
    pain: "Leads who messaged at 10pm and got a reply the next afternoon, if at all.",
    prefill:
      "Hi Faris, I'm a real estate agent and I'd like to know what could be automated.",
  },
  gym: {
    label: "Gym",
    pain: "Members who quietly stop showing up, with no one following up before they cancel.",
    prefill: "Hi Faris, I run a gym and I'd like to know what could be automated.",
  },
  accountant: {
    label: "Accountant",
    pain: "Clients chased by hand every month for the same missing documents.",
    prefill:
      "Hi Faris, I run an accounting practice and I'd like to know what could be automated.",
  },
  coach: {
    label: "Coach / Consultant",
    pain: "Discovery call requests that sit unanswered until you finally open your inbox.",
    prefill: "Hi Faris, I'm a coach and I'd like to know what could be automated.",
  },
  homeServices: {
    label: "Home Services",
    pain: "Job requests that come in by call or text and get written on a sticky note.",
    prefill:
      "Hi Faris, I run a home services business and I'd like to know what could be automated.",
  },
};

export const industryOrder: IndustryKey[] = [
  "general",
  "salon",
  "clinic",
  "restaurant",
  "realEstate",
  "gym",
  "accountant",
  "coach",
  "homeServices",
];

export function buildWhatsappLink(prefill: string) {
  const message = encodeURIComponent(prefill);
  return `https://wa.me/${site.whatsappNumber}?text=${message}`;
}
