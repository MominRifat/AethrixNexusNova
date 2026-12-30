import { cn } from "@/lib/utils";

interface ChoiceGroupProps {
  name: string;
  legend: string;
  value: string;
  onChange: (id: string) => void;
  options: { id: string; title: string }[];
}

/** One bar with equal parts, so every answer has the same size. */
export function ChoiceGroup({ name, legend, value, onChange, options }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{legend}</legend>
      <div className="mt-2.5 grid auto-cols-fr grid-flow-col gap-1 rounded-[14px] bg-brand-soft p-1">
        {options.map((option) => (
          <label
            key={option.id}
            className={cn(
              "grid h-12 cursor-pointer place-items-center rounded-[10px] px-0.5 text-center text-sm max-[350px]:text-[12.5px] font-semibold leading-tight transition-colors sm:text-[15px]",
              "hover:text-brand has-checked:bg-paper has-checked:text-brand-deep has-checked:shadow-[0_3px_10px_-3px_rgb(11_29_75/0.3)] has-focus-visible:outline-3 has-focus-visible:outline-brand"
            )}
          >
            <input type="radio" name={`estimate-${name}`} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} className="sr-only" />
            {option.title}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
