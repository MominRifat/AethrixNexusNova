import { Check } from "lucide-react";

interface ChipChoiceProps {
  legend: string;
  name: string;
  type: "checkbox" | "radio";
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}

/** Real checkboxes or radios, drawn as pills. */
export function ChipChoice({ legend, name, type, options, selected, onToggle }: ChipChoiceProps) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label }) => {
          const isOn = selected.includes(value);
          return (
            <label
              key={value}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-line bg-paper px-4 text-[15px] font-medium text-ink transition-colors duration-150 hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
            >
              <input type={type} name={name} value={value} checked={isOn} onChange={() => onToggle(value)} className="sr-only" />
              {isOn && <Check size={16} aria-hidden="true" className="animate-pop" />}
              {label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
