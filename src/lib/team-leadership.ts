/** First-run content for the team table. Edit people in the admin panel after that. */
interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  github?: string;
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: "momin-ali-rifat",
    name: "Momin Ali Rifat",
    role: "Co-founder & CEO",
    bio: "Sets the direction, looks after client partnerships, and makes sure what we promise gets delivered.",
    github: "https://github.com/MominRifat",
  },
  {
    id: "kamrul-hasan-siam",
    name: "Kamrul Hasan Siam",
    role: "Co-founder & Executive Director",
    bio: "Runs projects day to day, from product planning and client communication to final delivery.",
  },
  {
    id: "montasim-kabir-mahin",
    name: "Montasim Kabir Mahin",
    role: "Co-founder & CTO",
    bio: "Leads the engineering: backends, AI, 3D and the servers everything runs on.",
  },
];
