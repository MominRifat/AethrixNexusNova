"use client";

import { startTransition, useActionState, useState } from "react";
import Image from "next/image";
import type { FormState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import type { Field } from "@/lib/admin/resources";
import { shrinkImage } from "@/lib/shrink-image";

type Action = (state: FormState, data: FormData) => Promise<FormState>;

/** Submits by hand so that a rejected form keeps everything that was typed. */
export function AdminForm({ action, submitLabel, children }: { action: Action; submitLabel: string; children: React.ReactNode }) {
  const [state, submit, isPending] = useActionState(action, {});
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => submit(data));
      }}
      className="space-y-5"
    >
      {children}
      <div aria-live="polite">
        {state.error && <p className="rounded-[10px] bg-[#fdecea] px-4 py-3 font-medium text-danger">{state.error}</p>}
        {state.ok && <p className="rounded-[10px] bg-[#e5f6ee] px-4 py-3 font-medium text-ok">{state.ok}</p>}
      </div>
      <Button type="submit" disabled={isPending} className="min-h-12 px-7">
        {isPending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}

export function TextInput({ label, hint, ...props }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block font-medium text-ink">
      {label}
      <input {...props} className="field mt-1.5 font-normal" />
      {hint && <span className="mt-1 block text-[0.92rem] font-normal text-ink-3">{hint}</span>}
    </label>
  );
}

const kilobytes = (file: File) => `${Math.max(1, Math.round(file.size / 1024)).toLocaleString("en-US")} KB`;

function ImageInput({ field, value }: { field: Field; value: string }) {
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [size, setSize] = useState("");
  const shown = preview || value;

  const choose = async (input: HTMLInputElement) => {
    const original = input.files?.[0];
    if (preview) URL.revokeObjectURL(preview);
    setPreview("");
    setError("");
    setSize("");
    if (!original) return;
    // The form cannot be sent until the smaller picture is in place.
    input.setCustomValidity("The picture is still being made smaller. Try again in a moment.");
    const file = await shrinkImage(original);
    input.setCustomValidity("");
    if (input.files?.[0] !== original) return;
    if (file.size > 4 * 1024 * 1024) {
      input.value = "";
      setError("That picture is too big. Choose a smaller one.");
      return;
    }
    if (file !== original) {
      const list = new DataTransfer();
      list.items.add(file);
      input.files = list.files;
      setSize(`Made smaller: ${kilobytes(original)} to ${kilobytes(file)}.`);
    }
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div>
      <label className="block font-medium text-ink">
        {field.label}
        <input
          type="file"
          name={field.name}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => choose(e.currentTarget)}
          className="mt-1.5 block w-full rounded-[10px] border border-line p-2 font-normal file:mr-3 file:min-h-9 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:font-semibold file:text-brand-deep"
        />
      </label>
      <p className="mt-1 text-[0.92rem] text-ink-3">{field.hint}</p>
      {size && <p role="status" className="mt-1 font-medium text-ok">{size}</p>}
      {error && <p role="alert" className="mt-1 font-medium text-danger">{error}</p>}
      {shown && <Image src={shown} alt="Current picture" width={220} height={160} unoptimized className="mt-3 h-36 w-auto rounded-xl border border-line object-cover" />}
      {value && !preview && (
        <label className="mt-2 flex min-h-11 items-center gap-2.5 text-ink">
          <input type="checkbox" name="removeImage" className="h-5 w-5 accent-brand" /> Remove this picture
        </label>
      )}
    </div>
  );
}

export function FieldInput({ field, value }: { field: Field; value: string }) {
  if (field.type === "image") return <ImageInput field={field} value={value} />;
  if (field.type === "checkbox") {
    return (
      <label className="flex min-h-11 items-center gap-3 font-medium text-ink">
        <input type="checkbox" name={field.name} defaultChecked={value === "1"} className="h-5 w-5 accent-brand" /> {field.label}
      </label>
    );
  }
  if (field.type === "textarea" || field.type === "select") {
    return (
      <label className="block font-medium text-ink">
        {field.label}
        {field.type === "textarea" ? (
          <textarea name={field.name} defaultValue={value} rows={field.rows} required={field.required} className="field mt-1.5 font-normal" />
        ) : (
          <select name={field.name} defaultValue={value || field.options?.[0]?.value} className="field mt-1.5 font-normal">
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
        {field.hint && <span className="mt-1 block text-[0.92rem] font-normal text-ink-3">{field.hint}</span>}
      </label>
    );
  }
  const isNumber = field.type === "number";
  return (
    <TextInput
      label={field.label}
      hint={field.hint}
      name={field.name}
      defaultValue={value}
      required={field.required}
      type={isNumber ? "number" : "text"}
      min={isNumber ? 0 : undefined}
      step={isNumber ? 1 : undefined}
    />
  );
}

export function StatusForm({ action, statuses, value, label }: { action: (data: FormData) => Promise<void>; statuses: readonly string[]; value: string; label: string }) {
  return (
    <form action={action} className="flex items-center gap-2">
      <select key={value} name="status" defaultValue={value} aria-label={label} className="h-11 rounded-[10px] border border-line bg-paper px-3 text-ink first-letter:uppercase">
        {statuses.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <Button type="submit" variant="line" className="px-4">
        Update
      </Button>
    </form>
  );
}

/** One amount in taka with its own save button. */
export function AmountForm({ action, name, label, value }: { action: Action; name: string; label: string; value: string }) {
  const [state, submit, isPending] = useActionState(action, {});
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => submit(data));
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <label className="flex items-center gap-2 whitespace-nowrap font-medium text-ink">
        {label}
        <input name={name} type="number" inputMode="numeric" min={0} max={100000000} step={1} defaultValue={value} className="field w-36 font-normal" />
      </label>
      <Button type="submit" variant="line" disabled={isPending} className="px-4">
        {isPending ? "Saving…" : "Save price"}
      </Button>
      <span aria-live="polite" className={state.error ? "font-medium text-danger" : "font-medium text-ok"}>
        {state.error ?? state.ok}
      </span>
    </form>
  );
}

/** Asks a second time in the page itself before deleting for good. */
export function DeleteButton({ action, name }: { action: () => Promise<void>; name: string }) {
  const [isAsking, setIsAsking] = useState(false);
  if (!isAsking) {
    return (
      <Button variant="line" onClick={() => setIsAsking(true)} className="text-danger hover:border-danger hover:bg-[#fdecea]">
        Delete
      </Button>
    );
  }
  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <p className="font-medium text-ink">Delete “{name}” for good?</p>
      <Button type="submit" className="bg-danger hover:bg-[#8f1d17]">
        Yes, delete
      </Button>
      <Button variant="line" onClick={() => setIsAsking(false)}>
        Keep it
      </Button>
    </form>
  );
}
