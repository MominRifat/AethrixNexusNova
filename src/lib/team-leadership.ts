/** First-run content for the team table. Edit people in the admin panel after that. */
interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  portfolio: string;
  github: string;
}

/** Placeholder until everyone sends their own links. Change them in the admin panel, under Team. */
const DEMO_LINK = "https://github.com/MominRifat";

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: "momin-ali-rifat",
    name: "Momin Ali Rifat",
    role: "Co-founder & CEO",
    bio: "Sets the direction, looks after client partnerships, and makes sure what we promise gets delivered.",
    portfolio: DEMO_LINK,
    github: DEMO_LINK,
  },
  {
    id: "kamrul-hasan-siam",
    name: "Kamrul Hasan Siam",
    role: "Co-founder & Executive Director",
    bio: "Runs projects day to day, from product planning and client communication to final delivery.",
    portfolio: DEMO_LINK,
    github: DEMO_LINK,
  },
  {
    id: "montasim-kabir-mahin",
    name: "Montasim Kabir Mahin",
    role: "Co-founder & CTO",
    bio: "Leads the engineering: backends, AI, 3D and the servers everything runs on.",
    portfolio: DEMO_LINK,
    github: DEMO_LINK,
  },
];
