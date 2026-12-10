import type { PredictResult } from "./types";

/** Used by the frontend only if VITE env is missing, or for local preview. */
export const MOCK_RESULT: PredictResult = {
  public_identifier: "demo-human",
  avatar_url: null,
  profile: {
    firstName: "Alex",
    lastName: "Rivera",
    headline: "Senior Synergy Architect | Thought Leader | Passionate about Growth",
    avatar: "",
    city: "San Francisco",
    currentPosition: {
      title: "Senior Synergy Architect",
      companyName: "Nebula Dynamics",
      dates: "2022 — Present",
      description: "Driving cross-functional alignment and leveraging core competencies.",
    },
    experience: [
      {
        title: "Senior Synergy Architect",
        companyName: "Nebula Dynamics",
        dates: "2022 — Present",
      },
      {
        title: "Growth Ninja",
        companyName: "HyperScale Labs",
        dates: "2019 — 2022",
      },
    ],
    about: "Passionate about synergy, disruption, and turning coffee into KPIs.",
    topSkills: ["Synergy", "Thought Leadership", "Buzzwords", "LinkedIn"],
    connectionsCount: 500,
  },
  prediction: {
    current_role: "Senior Synergy Architect who has never shipped a thing but owns 14 Slack channels.",
    next_career: {
      title: "Chief Vibes Officer",
      company: "Nebula Dynamics",
      year: 2027,
      reason: "Finally monetized saying 'let's circle back' in standups.",
    },
    next_post:
      "I'm humbled and honored to announce... 🎉\n\nAfter 3 years of relentless synergy, I've been promoted to Chief Vibes Officer.\n\nThis journey taught me that success isn't a destination — it's a mindset. 🧠\n\nGrateful for my team, my mentors, and my 6am cold plunge. 🧊\n\n#Blessed #Leadership #Synergy #Grindset",
    future_2035: {
      title: "Keynote speaker on a mountain you can't afford to climb",
      description:
        "By 2035, Alex has sold Nebula Dynamics, bought a goat farm, and gives $40k talks titled 'From Synergy to Serenity' while the goats run the company better than anyone.",
    },
    roast_line: "Your LinkedIn has more buzzwords than actual accomplishments, and honestly? We respect the hustle.",
  },
};
