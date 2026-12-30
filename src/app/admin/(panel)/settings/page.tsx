import { AdminForm, TextInput } from "@/components/admin/forms";
import { SETTING_FIELDS } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/store";
import { passwordAction, saveSettings } from "../../actions";

export default async function SettingsPage() {
  await requireAdmin();
  const settings = await getSettings();
  return (
    <>
      <h1 className="text-3xl">Settings</h1>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border border-line bg-paper p-6 sm:p-8">
          <h2 className="mb-5 text-xl">Website details</h2>
          <AdminForm action={saveSettings} submitLabel="Save settings">
            {SETTING_FIELDS.map((f) => (
              <TextInput key={f.name} label={f.label} hint={"hint" in f ? f.hint : undefined} name={f.name} defaultValue={settings[f.name]} />
            ))}
          </AdminForm>
        </section>
        <section className="rounded-xl border border-line bg-paper p-6 sm:p-8">
          <h2 className="mb-5 text-xl">Change your password</h2>
          <AdminForm action={passwordAction} submitLabel="Change password">
            <TextInput label="Current password" name="current" type="password" autoComplete="current-password" required />
            <TextInput label="New password" name="next" type="password" autoComplete="new-password" minLength={10} required hint="At least 10 characters." />
          </AdminForm>
        </section>
      </div>
    </>
  );
}
