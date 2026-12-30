import { cn } from "@/lib/utils";

interface ChoiceGroupProps {
  name: string;
  legend: string;
  value: string;
  onChange: (id: string) => void;
  columns: 2 | 3 | 4;
  options: { id: string; title: string; text?: string }[];
}

const COLUMNS = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 xl:grid-cols-4",
} as const;

export function ChoiceGroup({ name, legend, value, onChange, columns, options }: ChoiceGroupProps) {
  const chosen = options.find((o) => o.id === value)?.text;
  return (
    <fieldset>
      <legend className="text-xl font-bold tracking-tight">{legend}</legend>
      <div className={cn("mt-3 grid gap-2 sm:gap-3", COLUMNS[columns])}>
        {options.map((option) => (
          <label
            key={option.id}
            className="cursor-pointer rounded-2xl border-2 border-line px-3 py-3 transition-colors max-sm:grid max-sm:min-h-[52px] max-sm:place-items-center max-sm:text-center sm:px-4 sm:py-3.5 hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name={`estimate-${name}`}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            <span className="block font-semibold leading-snug max-sm:text-[15px]">{option.title}</span>
            {option.text && <span className="mt-1 hidden leading-normal text-ink-2 sm:block">{option.text}</span>}
          </label>
        ))}
      </div>
      {/* Phones show the text of the chosen answer only. */}
      {chosen && <p className="mt-2.5 text-[15px] text-ink-2 sm:hidden">{chosen}</p>}
    </fieldset>
  );
}
