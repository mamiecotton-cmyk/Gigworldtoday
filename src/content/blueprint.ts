// Content for The No-Car Gig Blueprint members area.
// Each chapter is meant to be about a one-minute read and ends with a checklist.
// Rental rules checked November 2026. Policies change, so readers are told to confirm.

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Chapter = {
  slug: string;
  title: string;
  blurb: string;
  minutes: number;
  blocks: Block[];
  checklist: string[];
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "my-september",
    title: "My September, exactly",
    blurb: "My real earnings, expenses and take-home.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "In September 2026 I grossed $8,010 on Expedite, Roadie, Zifty and Senpex, and I never used my own car.",
      },
      {
        type: "table",
        head: ["Expense", "Month"],
        rows: [
          ["Rental car (about $250 a week)", "$1,000"],
          ["Insurance", "$160"],
          ["Gas (about $120 a week)", "$480"],
          ["Total", "$1,640"],
        ],
      },
      {
        type: "p",
        text: "$8,010 minus $1,640 is about $6,370 before taxes. One month, no car payment, no mechanic bills.",
      },
      {
        type: "note",
        text: "These are my own results and they are not typical. Your area, apps and hours will change them.",
      },
    ],
    checklist: [
      "I understand these numbers are my results, not a promise",
      "I know my goal for the next 30 days",
    ],
  },
  {
    slug: "the-math",
    title: "The math: is a rental right for you?",
    blurb: "Three formulas to run with your own numbers.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "Run your own numbers before you rent anything. A rental isn't right for everyone. If you drive very few miles, or own a paid-off car with cheap upkeep, your own car may win.",
      },
      {
        type: "list",
        items: [
          "Weekly car cost = rental + fees + gas + tolls + insurance share",
          "Hours to cover the car = weekly car cost / your gross pay per hour",
          "Net per hour = (gross pay - car cost - other costs) / hours worked",
        ],
      },
      {
        type: "p",
        text: "My September: $250 rental + $40 insurance + $120 gas = $410 a week. At $22 an hour gross, that's about 19 hours to cover the car. Every hour after that is take-home before taxes.",
      },
    ],
    checklist: [
      "I tracked my normal weekly miles",
      "I worked out my weekly car cost",
      "I know my hours to cover the car",
    ],
  },
  {
    slug: "fine-print",
    title: "Fine print first",
    blurb: "Protect yourself before you book.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "Many standard rental agreements restrict commercial use, and delivery can fall under that. Some programs are built for gig and rideshare drivers. Policies vary by company and location, so get answers in writing.",
      },
      {
        type: "list",
        items: [
          "Does the agreement allow delivery or business driving?",
          "Is there a mileage cap, or are miles unlimited?",
          "What does the included coverage exclude, and what is the deductible?",
          "Does my auto policy or credit card cover work use of a rental?",
          "Does each app allow rentals?",
        ],
      },
      {
        type: "note",
        text: "If a company says no, move to another brand or ask about a gig-approved program. If you aren't covered, an accident can leave you personally responsible. Saving $50 a week isn't worth that.",
      },
    ],
    checklist: [
      "I asked the rental location about delivery use",
      "I asked my insurer and card issuer in writing",
      "I saved the answers in one folder",
    ],
  },
  {
    slug: "best-times-to-rent",
    title: "The best times to rent",
    blurb: "Weekly vs. daily, when to book, where to pick up.",
    minutes: 1,
    blocks: [
      {
        type: "list",
        items: [
          "Price weekly, not just daily. Compare your days, a full 7-day week, and the weekly rate. Sometimes a week costs less than five days.",
          "Book early, then recheck. Booking earlier is usually cheaper, especially around holidays.",
          "Watch busy weeks. Holiday weeks and weekends tend to cost more, so lock your car in early.",
          "Pick one swap day each week, ideally a slow day for your apps.",
          "Compare an airport total against a branch near your best zone. Airport fees can add up.",
          "Ask about weekly specials and whether they have a hybrid.",
        ],
      },
      {
        type: "p",
        text: "In 2025 I rented a full month for about $550 prepaid. I can't count on that rate forever, so I re-shop every week.",
      },
    ],
    checklist: [
      "I priced the same car three ways",
      "I compared airport vs. a nearby branch",
      "I picked my weekly swap day",
    ],
  },
  {
    slug: "security-deposits",
    title: "Security deposits at the major companies",
    blurb: "What each company holds on your card.",
    minutes: 2,
    blocks: [
      {
        type: "p",
        text: "Almost every company holds the estimated rental cost plus a deposit on your card at pickup. It's released after you return the car, but you can't spend it until then. As of November 2026:",
      },
      {
        type: "table",
        head: ["Company", "Credit card", "Debit card"],
        rows: [
          ["Hertz", "Up to $200 + estimated charges", "Up to $500 + estimated charges"],
          ["Thrifty", "Up to $200 + estimated charges", "Up to $500 + estimated charges"],
          ["Avis", "Estimate + deposit (varies)", "At least the estimate; reported deposits about $100 to $350"],
          ["Budget", "Estimate + deposit", "Hold from $100 up to the full estimate"],
          ["Alamo", "Estimate + deposit; $300 to $400 with no return itinerary", "Many locations; airports want proof of return travel"],
          ["Enterprise", "Estimate + deposit; reported $200 to $850", "Some locations; airports want proof of return travel"],
          ["National", "Estimate + deposit", "Airport locations only, with proof of return travel"],
        ],
      },
      {
        type: "note",
        text: "Amounts differ by location, vehicle class and membership. Ask the location for your exact hold. I avoid small rental companies because they tend to ask for bigger deposits.",
      },
    ],
    checklist: [
      "I asked for the exact hold amount",
      "I kept a cushion above the hold",
      "I joined the loyalty program",
    ],
  },
  {
    slug: "imperfect-credit",
    title: "Renting with imperfect credit",
    blurb: "Debit and secured card paths.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "You don't need perfect credit to rent. You need the right kind of card and enough room on it. I can't promise approval for anything.",
      },
      { type: "h", text: "Path 1: a bank debit card" },
      {
        type: "p",
        text: "Most major companies take a bank debit card with a Visa, Mastercard or Discover logo, but with strings: a bigger hold, proof of return travel at airports, vehicle limits, and sometimes a credit check. Prepaid and virtual cards are usually refused.",
      },
      { type: "h", text: "Path 2: a secured credit card" },
      {
        type: "p",
        text: "A secured card works if it carries a major network logo and has enough available credit for the rental plus the hold. Example only: $250 weekly rental + $200 to $500 hold means wanting $500 to $750 available.",
      },
      {
        type: "note",
        text: "Secured cards can have high interest and fees. Pay the balance quickly and don't borrow to cover a rental you can't afford. This is general information, not financial advice.",
      },
    ],
    checklist: [
      "I picked debit or secured card",
      "I called the location to confirm my card type",
      "I have enough available credit for the rental plus hold",
    ],
  },
  {
    slug: "a-car-for-a-month",
    title: "A car for a month without paying it all at once",
    blurb: "Ways to spread the cost.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "I book and prepay one week at a time. At about $250 a week, I pay $250 now instead of $1,000. Each week's earnings fund the next week.",
      },
      {
        type: "list",
        items: [
          "Pay Later bookings can help while plans are still moving. Read the cancellation terms.",
          "Prepaid rates may be lower, so decide whether savings or flexibility matters more.",
          "Compare any monthly rate against four weekly rentals.",
          "Buy-now-pay-later is borrowing, with possible interest and fees. Skip it if you aren't sure the apps will cover payments.",
        ],
      },
      {
        type: "note",
        text: "Before extending past your prepaid dates, ask what rate applies and whether renewing creates a new hold. Non-refundable prepaid deals only make sense when your dates are firm.",
      },
    ],
    checklist: [
      "I compared weekly vs. monthly total",
      "I know the cancellation terms",
      "I asked about extension rates and new holds",
    ],
  },
  {
    slug: "vehicles-and-insurance",
    title: "Best vehicles and insurance tips",
    blurb: "What to ask for and how to avoid paying twice.",
    minutes: 2,
    blocks: [
      {
        type: "list",
        items: [
          "A hybrid. About 50 MPG saves hundreds on gas. Class isn't a model guarantee, so ask at pickup.",
          "Four doors and a usable trunk for courier and grocery work.",
          "Economy to full-size. Premium cars carry bigger holds.",
          "Clean and quiet. Ratings follow how your car looks and smells.",
        ],
      },
      { type: "h", text: "Insurance: four places coverage can come from" },
      {
        type: "list",
        items: [
          "Your own auto policy. Check for delivery or business use exclusions.",
          "Your credit card. Some cover rentals for free, but many exclude business or delivery use. Check primary vs. secondary.",
          "The rental company's waiver. Check what it covers, the deductible and the weekly cost.",
          "A policy built for gig work. Check that it works with rentals.",
        ],
      },
      {
        type: "p",
        text: "Don't stack coverage you already have, and don't drive uncovered.",
      },
    ],
    checklist: [
      "I asked for a hybrid",
      "I know which coverage I'm relying on",
      "I photographed the car at pickup, inside and out",
    ],
  },
  {
    slug: "stacking-apps",
    title: "Stacking apps: my daily workflow",
    blurb: "Core apps, fillers and my rules.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "Stacking means running more than one app from the same car so you're rarely idle. Pick one or two core apps that pay best per hour in your area, then add fillers for slow stretches. My core apps in September were Expedite, Roadie, Zifty and Senpex.",
      },
      {
        type: "list",
        items: [
          "Set a minimum per mile and per hour, and decline offers below it.",
          "Stay in a zone. Driving across town for one offer burns fuel and time.",
          "Finish what you accept. Late or missed jobs hurt ratings.",
          "Follow each app's terms. Some limit running other apps during an active job.",
          "Never use your phone while moving.",
          "Use every rental day. You pay for the car whether you work four hours or ten.",
        ],
      },
    ],
    checklist: [
      "I picked my core apps",
      "I set my minimum per mile and per hour",
      "I read each app's vehicle and multi-app rules",
    ],
  },
  {
    slug: "tracker",
    title: "Tracker and break-even",
    blurb: "What to log every day and review every Sunday.",
    minutes: 1,
    blocks: [
      {
        type: "p",
        text: "Each day, log hours, miles, gross pay, fuel and other costs. Net is gross minus costs.",
      },
      {
        type: "list",
        items: [
          "Net per hour by app. Drop the weakest or make it a filler.",
          "Cost per mile for the week. Is it creeping up?",
          "Dead miles with no paid job. Shrink them each week.",
          "Did the car earn its keep this rental week?",
        ],
      },
      {
        type: "note",
        text: "Self-employed income comes with self-employment tax. A tax professional can tell you which vehicle and rental costs are deductible for you. Keep every receipt.",
      },
    ],
    checklist: [
      "I downloaded the printable tracker",
      "I logged today's hours, miles and costs",
      "I scheduled my Sunday review",
    ],
  },
  {
    slug: "mistakes",
    title: "Mistakes to avoid",
    blurb: "The expensive ones.",
    minutes: 1,
    blocks: [
      {
        type: "list",
        items: [
          "Booking before checking the contract and coverage.",
          "Ignoring the hold. Ask for the exact amount and keep a cushion.",
          "Choosing the cheapest company blindly. Compare the total and the deposit.",
          "Using a prepaid or virtual card. Many locations refuse them.",
          "Renting but not working enough hours. The fixed weekly cost eats your profit.",
          "Running too many apps. You'll miss offers and run late.",
          "Skipping inspection photos. You can be billed for damage that was already there.",
          "Not tracking miles and costs.",
        ],
      },
    ],
    checklist: [
      "I reviewed this list before booking",
      "I will photograph the car at pickup and return",
    ],
  },
  {
    slug: "30-day-plan",
    title: "Your 30-day launch plan",
    blurb: "From zero to a running system.",
    minutes: 1,
    blocks: [
      {
        type: "table",
        head: ["Week", "Focus"],
        rows: [
          ["1: Research", "Track normal miles, run the math, call your insurer, read contracts and app vehicle rules, sort out your card, choose two core apps."],
          ["2: Setup", "Book a weekly prepaid hybrid from a major brand near your best zone. Inspect at pickup. Update vehicle info in your apps."],
          ["3: Run and track", "Work core apps with fillers, log daily, set your minimums."],
          ["4: Optimize", "Review the numbers, drop the weakest app, decide whether to renew, swap cars or switch companies."],
        ],
      },
      {
        type: "p",
        text: "You don't need the perfect car to build a solid gig income. You need a vehicle you can afford to put miles on, a clear view of your numbers, and a routine you can repeat.",
      },
    ],
    checklist: [
      "Week 1 research done",
      "Rental booked and inspected",
      "A full week of tracked data",
      "Week 4 review done",
    ],
  },
];

export function getChapter(slug: string) {
  return CHAPTERS.find((c) => c.slug === slug);
}

/**
 * Navigation metadata for a chapter — no body content. This is the only
 * chapter data that may be passed to client components. Importing CHAPTERS
 * (or a full Chapter) from a client component would ship the paid guide in
 * the public JS bundle, so client components take ChapterMeta props from a
 * server component instead, and chapter bodies are rendered server-side.
 */
export type ChapterMeta = {
  slug: string;
  title: string;
  checklistCount: number;
};

export function getChapterMeta(): ChapterMeta[] {
  return CHAPTERS.map((c) => ({
    slug: c.slug,
    title: c.title,
    checklistCount: c.checklist.length,
  }));
}
