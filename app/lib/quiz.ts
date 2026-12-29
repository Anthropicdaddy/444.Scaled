export type QuestionKey =
  | "businessType"
  | "channels"
  | "adSpend"
  | "blocker"
  | "followUp"
  | "goal"
  | "runningFor"
  | "website";

export type Answers = {
  businessType: string;
  channels: string[];
  adSpend: string;
  blocker: string;
  followUp: string;
  goal: string;
  runningFor: string;
  website: "yes-satisfied" | "yes-improve" | "no-want-built" | "no-not-sure";
};

export type Question = {
  key: QuestionKey;
  eyebrow?: string;
  title: string;
  note?: string;
  multi?: boolean;
  options: { letter: string; value: string }[];
};

export const questions: Question[] = [
  {
    key: "businessType",
    eyebrow: "About your business",
    title: "What kind of business are you?",
    options: [
      { letter: "A", value: "Brand or consumer product" },
      { letter: "B", value: "Agency" },
      { letter: "C", value: "Restaurant or hospitality" },
      { letter: "D", value: "Real estate or property" },
      { letter: "E", value: "Service business (clinics, salons, home services)" },
      { letter: "F", value: "E-commerce or retail" },
      { letter: "G", value: "Education or training" },
      { letter: "H", value: "Something else" },
    ],
  },
  {
    key: "channels",
    eyebrow: "Your current ads",
    title: "Where are you running ads right now?",
    note: "Select all that apply.",
    multi: true,
    options: [
      { letter: "A", value: "Meta (Facebook / Instagram)" },
      { letter: "B", value: "Google Search" },
      { letter: "C", value: "TikTok" },
      { letter: "D", value: "LinkedIn" },
      { letter: "E", value: "YouTube" },
      { letter: "F", value: "Someone else runs them / not sure" },
    ],
  },
  {
    key: "adSpend",
    eyebrow: "Your ad spend",
    title: "How much have you spent running ads in a normal month?",
    note: "This is about your ad spend in KSh — not a charge or a package. The minimum most Kenyan businesses start with is around KSh 5,000; we'll help you get more from what you already spend.",
    options: [
      { letter: "A", value: "5,000 – 20,000" },
      { letter: "B", value: "20,000 – 50,000" },
      { letter: "C", value: "50,000 – 150,000" },
      { letter: "D", value: "150,000 – 500,000" },
      { letter: "E", value: "500,000+" },
      { letter: "F", value: "Not sure" },
    ],
  },
  {
    key: "blocker",
    eyebrow: "What's not working",
    title: "What's getting in the way of your ads right now?",
    options: [
      { letter: "A", value: "Getting clicks, but not enough enquiries or sales" },
      { letter: "B", value: "Enquiries come in, but follow-up is slow or inconsistent" },
      { letter: "C", value: "Can't tell which ads are actually making money" },
      { letter: "D", value: "Creative is getting stale or ads are getting expensive" },
      { letter: "E", value: "Not enough leads to keep the team busy" },
      { letter: "F", value: "Not sure where the problem is" },
    ],
  },
  {
    key: "followUp",
    eyebrow: "After the click",
    title: "What happens after someone enquires?",
    options: [
      { letter: "A", value: "We reply manually whenever we can" },
      { letter: "B", value: "We use WhatsApp or a CRM with a set follow-up process" },
      { letter: "C", value: "Leads go to different people, hard to track" },
      { letter: "D", value: "Nothing structured yet" },
    ],
  },
  {
    key: "goal",
    eyebrow: "What you want",
    title: "What's the main thing you want from your ads?",
    options: [
      { letter: "A", value: "More qualified leads" },
      { letter: "B", value: "More direct sales or bookings" },
      { letter: "C", value: "Better return on the budget we already spend" },
      { letter: "D", value: "A consistent pipeline every month" },
    ],
  },
  {
    key: "runningFor",
    eyebrow: "Your timeline",
    title: "How long have you been running ads?",
    options: [
      { letter: "A", value: "Less than 3 months" },
      { letter: "B", value: "3 to 12 months" },
      { letter: "C", value: "Over a year" },
    ],
  },
  {
    key: "website",
    eyebrow: "Your site",
    title: "Do you have a website?",
    note: "If yes, are you happy with it, or would you like it improved?",
    options: [
      { letter: "A", value: "Yes, and I'm satisfied with it" },
      { letter: "B", value: "Yes, but I'd like it improved" },
      { letter: "C", value: "No, but I'd like one built" },
      { letter: "D", value: "No, and I'm not sure" },
    ],
  },
];

export function formatAnswer(value: string | string[]): string {
  return Array.isArray(value) ? value.join(", ") : value;
}

export function isValidAnswers(value: unknown): value is Answers {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return questions.every((q) => {
    const answer = record[q.key];
    const allowed = q.options.map((option) => option.value);
    if (q.multi) {
      return (
        Array.isArray(answer) &&
        answer.length > 0 &&
        answer.every((item) => typeof item === "string" && allowed.includes(item))
      );
    }
    // For website question, value must be one of the letter options
    if (q.key === "website") {
      return typeof answer === "string" && allowed.includes(answer);
    }
    return typeof answer === "string" && allowed.includes(answer);
  });
}

export type TailoredDirection = {
  headline: string;
  focusTitle: string;
  focusBody: string;
  actions: string[];
};

const focusByBlocker: Record<string, { title: string; body: string }> = {
  "Getting clicks, but not enough enquiries or sales": {
    title: "Fix the path from click to enquiry",
    body: "Your ads are earning attention — the leak is usually the landing page or the offer. Align the page with the ad and make the next step obvious.",
  },
  "Enquiries come in, but follow-up is slow or inconsistent": {
    title: "Close the follow-up gap",
    body: "You're already paying for the leads. A fast, consistent WhatsApp and CRM follow-up sequence turns more of the enquiries you already have into conversations.",
  },
  "Can't tell which ads are actually making money": {
    title: "Make your ad data usable",
    body: "Set up clean tracking from first click to closed sale so you know which campaigns deserve more budget and which ones to stop.",
  },
  "Creative is getting stale or ads are getting expensive": {
    title: "Refresh what people are seeing",
    body: "Test new angles and formats against your current best performers, and tighten targeting so the same KSh goes further.",
  },
  "Not enough leads to keep the team busy": {
    title: "Build reliable lead flow",
    body: "Widen the top of the funnel with targeted campaigns and a steady pipeline, rather than relying on sporadic spikes.",
  },
  "Not sure where the problem is": {
    title: "Find the real bottleneck",
    body: "Walk the whole path — ad, landing page, enquiry, follow-up, close — to see where your ad spend is being lost before changing anything blindly.",
  },
};

/**
 * Deterministic fallback tailored to businesses already running ads in Kenya.
 * The AI assistant in app/lib/ai-tailoring.ts generates bespoke feedback when a
 * Groq key is configured; this keeps the quiz useful if the model is unavailable.
 */
export function buildTailoredDirection(answers: Answers): TailoredDirection {
  const focus = focusByBlocker[answers.blocker] || {
    title: "Get more from your ad spend",
    body: "We'll look at where your campaigns, landing pages, and follow-up are losing value so the budget you already spend works harder.",
  };

  const actions: string[] = [];

  if (answers.followUp === "We reply manually whenever we can" || answers.followUp === "Nothing structured yet") {
    actions.push("Put a simple, consistent follow-up flow in place so paid enquiries don't go cold.");
  } else if (answers.followUp === "Leads go to different people, hard to track") {
    actions.push("Route every enquiry to one tracked place so nothing is duplicated or missed.");
  }

  if (answers.goal === "Better return on the budget we already spend") {
    actions.push("Audit the current campaigns first — improve conversion before spending more.");
  } else if (answers.goal === "More qualified leads") {
    actions.push("Tighten targeting and the offer so the leads coming in are worth the ad spend.");
  }

  if (answers.adSpend !== "Not sure") {
    actions.push(`Treat your ${answers.adSpend.toLowerCase()} monthly ad budget as the baseline to maximise, not a starting price.`);
  }

  // Website-aware actions
  if (answers.website === "no-want-built" || answers.website === "no-not-sure") {
    actions.push("Consider building a dedicated site so your ad traffic has a home and can be captured consistently.");
  } else if (answers.website === "yes-improve") {
    actions.push("Audit the current website experience — fast mobile load, clear offer, and an obvious next step for ad visitors.");
  } // if "yes-satisfied", no website-specific action needed

  return {
    headline: "Here's where we'd start.",
    focusTitle: focus.title,
    focusBody: focus.body,
    actions,
  };
}
