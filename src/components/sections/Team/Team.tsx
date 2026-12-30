import Image from "next/image";
import { BriefcaseBusiness } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { getTeam } from "@/lib/store";
import { cn } from "@/lib/utils";

/** Shown until a photo is uploaded: a scene, and the colour of the initials beside it. */
const TILES = [
  { art: "/showcase/team-1.webp", badge: "bg-brand text-white" },
  { art: "/showcase/team-2.webp", badge: "bg-ink text-white" },
  { art: "/showcase/team-3.webp", badge: "bg-mint text-ink" },
];

const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return `${words[0][0]}${words.length > 1 ? words[words.length - 1][0] : ""}`.toUpperCase();
};

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width={18} height={18} fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

const linkStyle = { target: "_blank", rel: "noopener noreferrer", className: "flex-1 rounded-full px-4" } as const;

export async function Team() {
  const team = await getTeam();
  if (team.length === 0) return null;
  return (
    <section id="team" className="site-container">
      <h2 className="section-title">Meet the Masterminds</h2>
      <ul className="mt-5 grid gap-6 md:grid-cols-3 lg:mt-7">
        {team.map((person, i) => {
          const tile = TILES[i % TILES.length];
          return (
          <li
            key={person.id}
            className="reveal-card group flex flex-col rounded-[28px] border border-line bg-paper p-3 shadow-[0_18px_40px_-28px_rgb(11_29_75/0.45)] transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_30px_60px_-28px_rgb(31_87_209/0.5)]"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-[20px] bg-brand-soft">
              <Image
                src={person.image || tile.art}
                alt={person.image ? person.name : ""}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-1 flex-col px-3 pb-3">
              {person.image ? (
                <div className="h-5" />
              ) : (
                <span aria-hidden="true" className={cn("relative -mt-9 mb-3 grid h-[72px] w-[72px] place-items-center rounded-[22px] text-[26px] font-semibold tracking-tight ring-[6px] ring-paper", tile.badge)}>
                  {initials(person.name)}
                </span>
              )}
              <h3 className="text-[22px]">{person.name}</h3>
              <p className="mt-0.5 text-[15px] font-semibold text-brand">{person.role}</p>
              <p className="mt-2">{person.bio}</p>
              {(person.portfolio || person.github) && (
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {person.portfolio && (
                    <ButtonLink href={person.portfolio} aria-label={`Portfolio of ${person.name}`} {...linkStyle}>
                      <BriefcaseBusiness size={18} aria-hidden="true" /> Portfolio
                    </ButtonLink>
                  )}
                  {person.github && (
                    <ButtonLink href={person.github} aria-label={`GitHub of ${person.name}`} variant="line" {...linkStyle}>
                      <GitHubMark /> GitHub
                    </ButtonLink>
                  )}
                </div>
              )}
            </div>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
