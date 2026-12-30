const CONCEPT = /\s*\(concept\)\s*$/i;

/** Our own designs carry "(concept)" at the end of the title in the admin panel. The site shows it as a label. */
export const isConcept = (title: string) => CONCEPT.test(title);
export const plainTitle = (title: string) => title.replace(CONCEPT, "");

export interface StorySection {
  title: string;
  text: string;
}

/** Splits the admin text at its "## " headings, and takes the "Built with" list out of it. */
export function readStory(body: string): { intro: string; sections: StorySection[]; tools: string[] } {
  const [intro, ...rest] = body.split(/^## /m);
  const parts = rest.map((part) => {
    const [title, ...lines] = part.split("\n");
    return { title: title.trim(), text: lines.join("\n").trim() };
  });
  const isTools = (part: StorySection) => part.title.toLowerCase() === "built with";
  const tools = (parts.find(isTools)?.text ?? "").replace(/\.$/, "").split(/,\s*|\s+and\s+/);
  return { intro: intro.trim(), sections: parts.filter((p) => !isTools(p)), tools: tools.map((t) => t.trim()).filter(Boolean) };
}
