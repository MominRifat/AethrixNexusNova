import { RiseList } from "@/components/store/RiseList";
import { STEP_ART } from "./StepArt";

const STEPS = [
  { title: "Talk", text: "You explain the business and what isn't working. We ask until the scope is clear.", gets: "A written scope and price" },
  { title: "Design", text: "We draw the pages, then make a version you can click through on your phone.", gets: "A prototype to approve" },
  { title: "Build", text: "We write the site or app and connect payments, delivery and what else it needs.", gets: "A working version to test" },
  { title: "Launch", text: "We set up the server, domain and SSL, test it all once more, and put it live.", gets: "The live site and its code" },
];

const TOOLS = [
  { area: "Web and 3D", names: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"] },
  { area: "Backend", names: ["Python", "Django", "FastAPI", "GraphQL", "WebSocket"] },
  { area: "Data", names: ["PostgreSQL", "Redis", "MongoDB", "pgvector"] },
  { area: "AI", names: ["Gemini API", "PyTorch", "LangChain", "YOLO", "Whisper"] },
  { area: "Hosting", names: ["Docker", "Kubernetes", "Terraform", "Grafana"] },
];

export function Process() {
  return (
    <section id="process" className="site-container pb-[clamp(48px,6vw,88px)]">
      <h2 className="section-title">How we work</h2>
      <RiseList className="mt-6 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col">
            <div aria-hidden="true" className="grid h-[210px] place-items-center overflow-hidden rounded-[24px] bg-brand-soft">
              {STEP_ART[i]}
            </div>
            <h3 className="mt-5 text-xl">
              {i + 1}. {step.title}
            </h3>
            <p className="mb-3 mt-1.5">{step.text}</p>
            <p className="mt-auto font-semibold text-brand-deep">
              <span className="sr-only">You get: </span>
              {step.gets}
            </p>
          </li>
        ))}
      </RiseList>

      <div className="mt-12 rounded-[24px] bg-mist p-6 lg:mt-16 lg:p-9">
        <h3 className="text-2xl">What we build with</h3>
        <dl className="mt-3">
          {TOOLS.map((tool) => (
            <div key={tool.area} className="grid gap-x-6 gap-y-1.5 border-b border-line py-3.5 last:border-0 last:pb-0 sm:grid-cols-[150px_1fr]">
              <dt className="font-semibold text-ink">{tool.area}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-1">
                {tool.names.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
