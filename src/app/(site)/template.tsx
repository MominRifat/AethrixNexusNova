/** A new template mounts on every page change, which replays the fade. */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade">{children}</div>;
}
