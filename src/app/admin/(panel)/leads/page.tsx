import { StatusForm } from "@/components/admin/forms";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/db";
import { LEAD_STATUSES, formatDate } from "@/lib/store-types";
import { setLeadStatus } from "../../actions";

export default async function LeadsPage() {
  await requireAdmin();
  const leads = await all("SELECT * FROM leads ORDER BY id DESC LIMIT 200");
  const subscribers = await all("SELECT email, created_at FROM subscribers ORDER BY id DESC LIMIT 500");
  return (
    <>
      <h1 className="text-3xl">Messages</h1>
      {leads.length === 0 && <p className="mt-4">No messages yet. The contact form sends them here.</p>}
      <ul className="mt-6 space-y-4">
        {leads.map((l) => (
          <li key={String(l.id)} className="rounded-xl border border-line bg-paper p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl">{String(l.name)}</h2>
                <p>
                  {l.company ? `${String(l.company)}, ` : ""}{formatDate(String(l.created_at))}. Budget: {String(l.budget)}
                </p>
                <a href={`mailto:${String(l.email)}`} className="font-medium text-brand hover:underline">
                  {String(l.email)}
                </a>
              </div>
              <StatusForm action={setLeadStatus.bind(null, Number(l.id))} statuses={LEAD_STATUSES} value={String(l.status)} label={`Status of the message from ${String(l.name)}`} />
            </div>
            <p className="mt-4 whitespace-pre-line rounded-[10px] bg-mist px-4 py-3 text-ink">{String(l.scope)}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl">News list ({subscribers.length})</h2>
      {subscribers.length === 0 && <p className="mt-3">Emails from the form at the bottom of the home page come here.</p>}
      {subscribers.length > 0 && (
        <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-paper px-6">
          {subscribers.map((s) => (
            <li key={String(s.email)} className="flex flex-wrap justify-between gap-x-6 py-3">
              <span className="break-all font-medium text-ink">{String(s.email)}</span> {formatDate(String(s.created_at))}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
