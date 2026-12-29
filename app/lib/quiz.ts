export type QuestionKey = "sell" | "conversations" | "blockers" | "experience" | "hours" | "target" | "budget";
export type Answers = Record<QuestionKey, string>;

export type Question = {
  key: QuestionKey;
  eyebrow?: string;
  title: string;
  note?: string;
  options: { letter: string; value: string }[];
};

export const questions: Question[] = [
  {
    key: "sell",
    title: "What do you sell right now?",
    options: [
      { letter: "A", value: "Car sales" },
      { letter: "B", value: "Solar or home improvement" },
      { letter: "C", value: "Door-to-door" },
      { letter: "D", value: "Phone sales or remote closing" },
      { letter: "E", value: "Insurance, real estate, or finance" },
      { letter: "F", value: "Another type of sales" },
      { letter: "G", value: "I've sold before, not right now" },
      { letter: "H", value: "I haven't sold yet" },
    ],
  },
  {
    key: "conversations",
    eyebrow: "Your sales conversations",
    title: "How many sales conversations do you have in a normal week?",
    options: [
      { letter: "A", value: "0" },
      { letter: "B", value: "1-10" },
      { letter: "C", value: "11-30" },
      { letter: "D", value: "30+" },
    ],
  },
  {
    key: "blockers",
    title: "What's holding you back most right now?",
    options: [
      { letter: "A", value: "No leads, or I don't know who to call" },
      { letter: "B", value: "Getting past the front desk or my opening line" },
      { letter: "C", value: "Handling pushback or closing the sale" },
      { letter: "D", value: "Staying consistent or finding time" },
      { letter: "E", value: "Not sure this kind of business is right for me" },
    ],
  },
  {
    key: "experience",
    title: "How long have you been in sales?",
    options: [
      { letter: "A", value: "Less than 1 year" },
      { letter: "B", value: "1 to 3 years" },
      { letter: "C", value: "3+ years" },
    ],
  },
  {
    key: "hours",
    title: "How many hours a week can you put into this?",
    options: [
      { letter: "A", value: "Under 5" },
      { letter: "B", value: "5-10" },
      { letter: "C", value: "10-20" },
      { letter: "D", value: "20+" },
    ],
  },
  {
    key: "target",
    title: "What kind of businesses would you want to sell to?",
    options: [
      { letter: "A", value: "Home services" },
      { letter: "B", value: "Local service businesses" },
      { letter: "C", value: "Business services or software (SaaS)" },
      { letter: "D", value: "Real estate or finance" },
      { letter: "E", value: "Not sure yet" },
      { letter: "F", value: "Other" },
    ],
  },
  {
    key: "budget",
    title: "How much money do you have ready to put into your business?",
    note: "This isn't a charge. It just tells us what to show you next.",
    options: [
      { letter: "A", value: "Under $1,000" },
      { letter: "B", value: "$1,000–$1,999" },
      { letter: "C", value: "$2,000–$4,999" },
      { letter: "D", value: "$5,000+" },
    ],
  },
];

export function isValidAnswers(value: unknown): value is Answers {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return questions.every((q) => {
    const answer = record[q.key];
    return typeof answer === "string" && q.options.some((option) => option.value === answer);
  });
}

const focusByBlocker: Record<string, { title: string; body: string }> = {
  "No leads, or I don't know who to call": {
    title: "Lead acquisition first",
    body: "Define exactly who to call, where to find them, and a repeatable way to start conversations that turn into opportunities.",
  },
  "Getting past the front desk or my opening line": {
    title: "Openings that get through",
    body: "Sharpen the first line and the path past gatekeepers so more of your outreach reaches the person who can say yes.",
  },
  "Handling pushback or closing the sale": {
    title: "Follow-up and closing",
    body: "Build a clear response to common objections and a follow-up rhythm that keeps deals moving instead of going quiet.",
  },
  "Staying consistent or finding time": {
    title: "A system you can actually run",
    body: "Set a simple daily outreach and follow-up routine sized to the hours you have, with nothing extra to babysit.",
  },
  "Not sure this kind of business is right for me": {
    title: "Fit before commitment",
    body: "Match what you already do well against sales models that fit your strengths before you commit to a direction.",
  },
};

export type TailoredDirection = {
  headline: string;
  focusTitle: string;
  focusBody: string;
  actions: string[];
};

/**
 * Deterministic first version of the tailored experience. Each answer shapes the
 * direction so no two businesses get the same generic output. Can later be
 * replaced or extended by an AI assistant without changing the quiz UI.
 */
export function buildTailoredDirection(answers: Answers): TailoredDirection {
  const focus = focusByBlocker[answers.blockers] || {
    title: "A clear path to more leads",
    body: "We'll look at what you sell, where conversations are stuck, and the channels that fit your business.",
  };

  const actions: string[] = [];

  if (answers.conversations === "0") {
    actions.push("Start with lead sources: build a list of qualified prospects and a simple daily outreach habit.");
  } else if (answers.conversations === "1-10") {
    actions.push("Turn the conversations you already have into a consistent follow-up sequence so fewer go cold.");
  } else if (answers.conversations === "30+") {
    actions.push("Look at conversion and routing first — you have volume, so the bottleneck is what happens after the first conversation.");
  }

  if (answers.hours === "Under 5") {
    actions.push("Keep the system lean: a short, focused routine that fits the time you have.");
  } else if (answers.hours === "20+") {
    actions.push("You have the time to build a repeatable acquisition motion with proper tracking from first touch to close.");
  }

  if (answers.target === "Not sure yet") {
    actions.push("Narrow down the businesses worth targeting before spending on outreach.");
  } else if (answers.target !== "Other") {
    actions.push(`Focus your lead acquisition on ${answers.target.toLowerCase()} — the closer the targeting, the better the conversations.`);
  }

  if (answers.experience === "Less than 1 year" || answers.sell === "I haven't sold yet") {
    actions.push("Start with the fundamentals: a clear offer, one simple script, and a steady daily rhythm.");
  }

  const headline =
    answers.sell === "I haven't sold yet" || answers.sell === "I've sold before, not right now"
      ? "Here's how we'd build your start."
      : "Here's where we'd start.";

  return { headline, focusTitle: focus.title, focusBody: focus.body, actions };
}
