import { Bot, Globe, GraduationCap, LayoutDashboard, ShoppingBag, Smartphone } from "lucide-react";

const NEEDS = [
  { label: "Online store", Icon: ShoppingBag },
  { label: "Management system", Icon: LayoutDashboard },
  { label: "Website", Icon: Globe },
  { label: "Mobile app", Icon: Smartphone },
  { label: "AI assistant", Icon: Bot },
  { label: "Academic project", Icon: GraduationCap },
];

/** Real checkboxes, drawn as tiles. */
export function NeedTiles({ selected, onToggle }: { selected: string[]; onToggle: (need: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-semibold text-ink">What do you need?</legend>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {NEEDS.map(({ label, Icon }) => (
          <label
            key={label}
            className="group flex min-h-[58px] items-center gap-2 rounded-2xl border-[1.5px] border-line bg-paper px-2.5 text-sm font-medium leading-tight text-ink transition-[border-color,background-color,box-shadow] duration-200 hover:border-brand sm:gap-2.5 sm:px-3 sm:text-[15px] has-checked:border-brand has-checked:bg-brand-soft has-checked:shadow-[0_10px_24px_-16px_rgb(31_87_209/0.9)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input type="checkbox" name="needs" value={label} checked={selected.includes(label)} onChange={() => onToggle(label)} className="sr-only" />
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand sm:h-9 sm:w-9 transition-colors duration-200 group-has-checked:bg-brand group-has-checked:text-white">
              <Icon size={19} aria-hidden="true" />
            </span>
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
