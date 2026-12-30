const STEPS = [
  {
    title: "Talk",
    text: "You explain the business and what isn't working. We ask questions until the scope is clear.",
    gets: "A written scope, timeline and price",
  },
  {
    title: "Design",
    text: "We sketch the pages, then turn them into a clickable prototype you can try on your phone.",
    gets: "A prototype to approve",
  },
  {
    title: "Build",
    text: "We write the site or app and connect payments, delivery and whatever else it depends on.",
    gets: "A working version to test",
  },
  {
    title: "Launch",
    text: "We set up the server, domain and SSL, test it all once more, and put it live.",
    gets: "The live site and all the source code",
  },
];

const TOOLS = [
  { area: "Web and 3D", names: "Next.js, React, TypeScript, Tailwind CSS, Three.js" },
  { area: "Backend", names: "Python, Django, FastAPI, GraphQL, WebSocket" },
  { area: "Data", names: "PostgreSQL, Redis, MongoDB, pgvector" },
  { area: "AI", names: "Gemini API, PyTorch, LangChain, YOLO, Whisper" },
  { area: "Hosting", names: "Docker, Kubernetes, Terraform, Grafana" },
];

export function Process() {
  return (
    <section id="process" className="section-y bg-mist">
      <div className="site-container">
        <h2 className="section-title reveal max-w-3xl">From first call to live site in four steps.</h2>

        <div className="relative mt-9 lg:mt-12">
          <span aria-hidden="true" className="draw-x absolute inset-x-0 top-0 hidden h-[3px] bg-brand lg:block" />
          <ol className="grid gap-y-7 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative border-l-[3px] border-brand pl-8 lg:flex lg:flex-col lg:border-l-0 lg:pl-0 lg:pr-8 lg:pt-9"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-0 grid h-10 w-10 place-items-center rounded-full bg-brand font-extrabold text-white leading-none lg:-top-[21px] lg:left-0"
              >
                {i + 1}
              </span>
              <h3 className="pt-1 text-[1.4rem] lg:pt-0">{step.title}</h3>
              <p className="mb-3.5 mt-2 text-ink-2">{step.text}</p>
              <p className="rounded-xl bg-paper px-4 py-2.5 lg:mt-auto">
                <span className="text-ink-2 lg:block">You get </span>
                <span className="font-bold">{step.gets}</span>
              </p>
            </li>
          ))}
        </ol>
        </div>

        <div className="mt-10 lg:mt-14">
          <h3 className="text-[1.4rem]">What we build with</h3>
          <dl className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-5">
            {TOOLS.map((tool) => (
              <div key={tool.area} className="max-sm:grid max-sm:grid-cols-[92px_minmax(0,1fr)] max-sm:gap-3">
                <dt className="font-bold">{tool.area}</dt>
                <dd className="text-ink-2 sm:mt-1">{tool.names}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
