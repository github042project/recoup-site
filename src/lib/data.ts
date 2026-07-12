export type LedgerItem = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  cadence: "mo" | "yr";
  status: "active" | "forgotten" | "duplicate";
  verdict: "cancel" | "downgrade" | "keep";
  note?: string;
  /** For "downgrade" verdicts: estimated monthly savings from the switch. */
  estimatedSavings?: number;
};

export const heroLedger: LedgerItem[] = [
  {
    id: "peloton",
    merchant: "Peloton App",
    category: "Fitness",
    amount: 44.0,
    cadence: "mo",
    status: "forgotten",
    verdict: "cancel",
    note: "Last opened 7 months ago",
  },
  {
    id: "hulu",
    merchant: "Hulu (No Ads)",
    category: "Streaming",
    amount: 17.99,
    cadence: "mo",
    status: "active",
    verdict: "downgrade",
    note: "Cheaper tier covers what you watch",
    estimatedSavings: 8.0,
  },
  {
    id: "cloudx",
    merchant: "CloudX Storage 2TB",
    category: "Storage",
    amount: 9.99,
    cadence: "mo",
    status: "duplicate",
    verdict: "cancel",
    note: "Duplicate of iCloud+ 2TB below",
  },
  {
    id: "icloud",
    merchant: "iCloud+ 2TB",
    category: "Storage",
    amount: 9.99,
    cadence: "mo",
    status: "active",
    verdict: "keep",
  },
  {
    id: "meditate",
    merchant: "Calm Premium",
    category: "Wellness",
    amount: 69.99,
    cadence: "yr",
    status: "forgotten",
    verdict: "cancel",
    note: "Renewed itself in March, unopened since",
  },
  {
    id: "gym",
    merchant: "Iron Gate Fitness",
    category: "Gym",
    amount: 54.0,
    cadence: "mo",
    status: "forgotten",
    verdict: "cancel",
    note: "Joined Jan 2, went twice",
  },
];

export const problemItems: LedgerItem[] = [
  {
    id: "p1",
    merchant: "FlexPrint Ink Club",
    category: "Household",
    amount: 12.5,
    cadence: "mo",
    status: "forgotten",
    verdict: "cancel",
    note: "You haven't owned that printer since 2023",
  },
  {
    id: "p2",
    merchant: "NovaVPN Pro",
    category: "Software",
    amount: 11.99,
    cadence: "mo",
    status: "forgotten",
    verdict: "cancel",
    note: "Free trial you forgot to end, 14 months ago",
  },
  {
    id: "p3",
    merchant: "StreamBox Live",
    category: "Streaming",
    amount: 64.99,
    cadence: "mo",
    status: "active",
    verdict: "downgrade",
    note: "Watched on 3 of the last 90 days",
    estimatedSavings: 35.0,
  },
  {
    id: "p4",
    merchant: "MealKit Weekly",
    category: "Food",
    amount: 89.94,
    cadence: "mo",
    status: "forgotten",
    verdict: "cancel",
    note: "Paused in your head, not in their system",
  },
];

export const testimonials = [
  {
    name: "Priya M.",
    role: "Product manager, Austin",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "Recoup found a $19.99 photo-storage app I'd forgotten I paid for since 2021. It also talked my internet provider down by $30 a month — something I'd tried and given up on twice.",
    saved: 940,
    period: "in the first year",
  },
  {
    name: "Daniel R.",
    role: "Freelance editor, Chicago",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "I had four streaming services I could've sworn I'd already canceled. Recoup killed three of them in one afternoon and downgraded the fourth. Didn't have to talk to a single retention agent.",
    saved: 412,
    period: "so far this year",
  },
  {
    name: "Aisha K.",
    role: "Nurse, Columbus",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "I tried canceling my old gym membership myself twice and gave up both times. Recoup got it done in nine days, including the part where they usually try to guilt you into staying.",
    saved: 648,
    period: "annualized",
  },
];

export const faqs = [
  {
    q: "Can Recoup see how much money I have?",
    a: "Yes — Recoup connects in read-only mode, so it can see transactions and balances to find recurring charges. It cannot see anything beyond what's needed to identify a subscription: no full statements, no account numbers displayed on our end.",
  },
  {
    q: "Can Recoup move or withdraw my money?",
    a: "No. The connection is read-only. Recoup has no technical ability to initiate a transfer, payment, or withdrawal from any account it's linked to — not a small amount, not with your permission, not ever. The only charge you'll see from us is our own success fee, billed separately after a cancellation saves you money.",
  },
  {
    q: "What if I don't want something canceled?",
    a: "Nothing gets touched without your yes. Recoup shows you every subscription it finds and what it recommends — cancel, downgrade, or keep — and you approve each action individually before anything happens. Say keep, and we leave it alone.",
  },
  {
    q: "How is my data protected?",
    a: "Bank connections run through the same encrypted infrastructure used by major banking apps (AES-256 at rest, TLS in transit). We don't sell data, and we don't store login credentials — authentication happens through your bank's own secure flow, not ours.",
  },
  {
    q: "What do you actually charge?",
    a: "Nothing up front, nothing monthly. When Recoup successfully cancels or downgrades something and it saves you money, we take 25% of one month's savings, one time. If nothing gets saved, you owe nothing — that includes subscriptions we couldn't cancel or you chose to keep.",
  },
  {
    q: "How long does a cancellation take?",
    a: "Most take 2–10 business days, since some companies require phone calls, mailed confirmations, or multi-step retention flows by design. You'll see the status of each one in your ledger, not left guessing.",
  },
];
