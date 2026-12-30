/** Plain text from the admin panel: empty lines split paragraphs, "## " starts a heading. */
export function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-[1.08rem] leading-relaxed">
      {text.split(/\n\s*\n/).map((block, i) =>
        block.startsWith("## ") ? (
          <h2 key={i} className="pt-4 text-2xl">
            {block.slice(3)}
          </h2>
        ) : (
          <p key={i} className="whitespace-pre-line">
            {block}
          </p>
        )
      )}
    </div>
  );
}
