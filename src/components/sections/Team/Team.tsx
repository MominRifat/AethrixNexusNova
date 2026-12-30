import Image from "next/image";
import { getTeam } from "@/lib/store";
import { cn } from "@/lib/utils";

const TILES = ["bg-brand text-white", "bg-ink text-white", "bg-mint text-ink"];

const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return `${words[0][0]}${words.length > 1 ? words[words.length - 1][0] : ""}`.toUpperCase();
};

export async function Team() {
  const team = await getTeam();
  if (team.length === 0) return null;
  return (
    <section id="team" className="site-container">
      <h2 className="section-title">Meet the Masterminds</h2>
      <ul className="mt-5 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:mt-7">
        {team.map((person, i) => (
          <li key={person.id} className="reveal-card">
            <div className={cn("relative aspect-[5/4] overflow-hidden rounded-3xl", TILES[i % TILES.length])}>
              {person.image ? (
                <Image src={person.image} alt={person.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              ) : (
                <span aria-hidden="true" className="absolute bottom-4 left-6 text-[clamp(5rem,9vw,8rem)] font-semibold leading-none tracking-[-0.05em]">
                  {initials(person.name)}
                </span>
              )}
            </div>
            <h3 className="mt-4 text-xl">{person.name}</h3>
            <p className="mt-0.5 text-[15px] font-semibold text-brand">{person.role}</p>
            <p className="mt-2">{person.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
