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
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "grid-cols-2 xl:grid-cols-4",
} as const;

export function ChoiceGroup({ name, legend, value, onChange, columns, options }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="text-xl font-bold tracking-tight">{legend}</legend>
      <div className={cn("mt-4 grid gap-3", COLUMNS[columns])}>
        {options.map((option) => (
          <label
            key={option.id}
            className="cursor-pointer rounded-2xl border-2 border-line p-4 transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name={`estimate-${name}`}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            <span className="block font-semibold leading-snug">{option.title}</span>
            {option.text && <span className="mt-1.5 block leading-normal text-ink-2">{option.text}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
