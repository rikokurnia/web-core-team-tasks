export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export interface TripCountdownItem {
  id: string;
  country: string;
  flag: "usa" | "norway" | "japan";
  daysLeft: number;
  departureDate: string;
  flightCode: string;
  bookingRef: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  gate: string;
  terminal: string;
  seat: string;
  status: "On time" | "Boarding soon" | "Scheduled";
  documents: string[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  detailLabel: string;
  detailValue: string;
  icon: "flight" | "booking" | "document";
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  ctaLabel: string;
  highlighted?: boolean;
  features: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const COMPANY_DROPDOWN_ITEMS: NavDropdownItem[] = [
  {
    label: "About Capsule",
    description: "Built to keep every boarding pass and passport copy effortless.",
    href: "#features",
  },
  {
    label: "Trip Vault",
    description: "Explore how countdowns and offline documents stay synced.",
    href: "#wallet",
  },
  {
    label: "Privacy & Offline Security",
    description: "End-to-end iCloud sync with instant airplane-mode access.",
    href: "#company",
  },
];

export const HELP_DROPDOWN_ITEMS: NavDropdownItem[] = [
  {
    label: "Frequently Asked Questions",
    description: "Answers on airline sync, Apple Wallet, and offline folders.",
    href: "#help",
  },
  {
    label: "Flight Status Coverage",
    description: "Live terminal, gate, and delay tracking for global carriers.",
    href: "#wallet",
  },
  {
    label: "Contact Support",
    description: "Reach the Capsule team at support@capsule.example.",
    href: "#company",
  },
];

export const TRIPS_DATA: TripCountdownItem[] = [
  {
    id: "usa",
    country: "USA",
    flag: "usa",
    daysLeft: 25,
    departureDate: "Fri, 18 Dec",
    flightCode: "WE1786",
    bookingRef: "#WE975333",
    origin: "New Jersey",
    originCode: "EWR",
    destination: "California",
    destinationCode: "LAX",
    departureTime: "5:23pm",
    arrivalTime: "8:43pm",
    gate: "B42",
    terminal: "Terminal C",
    seat: "14A",
    status: "On time",
    documents: [
      "Boarding Pass · WE1786",
      "Hotel Confirmation · Santa Monica",
      "Travel Insurance PDF",
      "Passport Copy (Offline)",
    ],
  },
  {
    id: "norway",
    country: "Norway",
    flag: "norway",
    daysLeft: 12,
    departureDate: "Thu, 5 Dec",
    flightCode: "SK4418",
    bookingRef: "#NO412890",
    origin: "London",
    originCode: "LHR",
    destination: "Oslo",
    destinationCode: "OSL",
    departureTime: "9:15am",
    arrivalTime: "12:30pm",
    gate: "A19",
    terminal: "Terminal 2",
    seat: "8C",
    status: "Scheduled",
    documents: [
      "Boarding Pass · SK4418",
      "Flytoget Airport Express Ticket",
      "Fjord Cabin Check-in Code",
    ],
  },
  {
    id: "japan",
    country: "Japan",
    flag: "japan",
    daysLeft: 41,
    departureDate: "Mon, 4 Jan",
    flightCode: "NH212",
    bookingRef: "#JP882104",
    origin: "San Francisco",
    originCode: "SFO",
    destination: "Tokyo",
    destinationCode: "HND",
    departureTime: "11:40am",
    arrivalTime: "4:15pm",
    gate: "G94",
    terminal: "Intl Terminal",
    seat: "21F",
    status: "Scheduled",
    documents: [
      "Boarding Pass · NH212",
      "JR Rail Pass Voucher",
      "Shibuya Hotel Reservation",
      "Visit Japan Web QR",
    ],
  },
];

export const FEATURE_PILLARS: FeatureItem[] = [
  {
    id: "flights",
    title: "Live flight tracking built right into each card",
    description:
      "Departure times, gate changes, and baggage carousels update automatically on your Lock Screen and Dynamic Island.",
    detailLabel: "Live status",
    detailValue: "WE1786 · Gate B42 · On time",
    icon: "flight",
  },
  {
    id: "bookings",
    title: "Hotels, trains, and reservations sorted by trip",
    description:
      "Forward confirmation emails once and Capsule groups check-in times, addresses, and booking codes alongside your flights.",
    detailLabel: "Auto-organized",
    detailValue: "3 upcoming trips synced",
    icon: "booking",
  },
  {
    id: "documents",
    title: "Passports, visas, and insurance ready offline",
    description:
      "Store encrypted PDFs and scans inside each trip folder so border checks never stall on airport Wi-Fi.",
    detailLabel: "Offline vault",
    detailValue: "Face ID protected · 0 MB roamed",
    icon: "document",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Personal",
    tagline: "Everything needed to organize upcoming trips on iOS.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    ctaLabel: "Download for IOS",
    features: [
      "Up to 3 active trip folders",
      "Offline PDF tickets and passport storage",
      "Trip countdown cards and widgets",
      "iCloud backup across iPhone and iPad",
    ],
  },
  {
    id: "pro",
    name: "Capsule Pro",
    tagline: "Real-time flight alerts and unlimited travel archives.",
    monthlyPrice: 5,
    yearlyPrice: 3,
    ctaLabel: "Start 14-day free trial",
    highlighted: true,
    features: [
      "Unlimited trips, tickets, and documents",
      "Live Activities for gates, delays, and belts",
      "Automatic email forwarding parser",
      "Shared trip folders for family and teams",
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Does Capsule work in airplane mode without mobile data?",
    answer:
      "Yes. Every boarding pass, hotel confirmation, and attached PDF is cached locally on your iPhone so you can open it immediately at customs or the boarding gate.",
  },
  {
    question: "How do I add flights and bookings into Capsule?",
    answer:
      "Forward confirmation emails to your private Capsule inbox, scan a paper boarding pass with your camera, or paste any flight number like WE1786 to pull live schedules.",
  },
  {
    question: "Where are my passports and sensitive travel documents stored?",
    answer:
      "Your documents live in your private iCloud container protected by Face ID. Capsule never shares itinerary data with advertisers or third-party brokers.",
  },
  {
    question: "Can I share a trip folder with travel companions?",
    answer:
      "Capsule Pro lets you invite companions to a shared trip so everyone sees the same flight status, hotel check-in details, and rental car reference.",
  },
];
