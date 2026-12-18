const stats = [["Appointments", "24"], ["Patients", "1,280"], ["Revenue (LKR)", "186,500"]];
const bars = [45, 62, 50, 78, 66, 90, 72];
export default function Dashboard() {
  return <div className="flex overflow-hidden rounded-2xl border border-line bg-page text-left text-xs text-ink shadow-2xl">
    <aside className="hidden w-36 shrink-0 space-y-3 bg-navy p-4 text-page sm:block">{["Overview", "Appointments", "Patients", "Billing", "Reports"].map((x, i) => <p key={x} className={i ? "opacity-60" : "font-bold"}>{x}</p>)}</aside>
    <div className="min-w-0 flex-1 space-y-3 bg-section p-4">
      <div className="flex flex-wrap justify-between gap-2"><b className="text-sm">Dashboard overview</b><span className="rounded-full bg-light px-2 py-1 text-primary">Demonstration data</span></div>
      <div className="grid grid-cols-3 gap-2">{stats.map(([l, v]) => <div key={l} className="rounded-xl bg-page p-3"><p className="truncate text-muted">{l}</p><b className="text-base">{v}</b></div>)}</div>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="rounded-xl bg-page p-3"><b>Revenue, last 7 days</b><div className="mt-3 flex h-24 items-end gap-2" role="img" aria-label="Sample revenue chart">{bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-secondary" />)}</div></div>
        <div className="rounded-xl bg-page p-3"><b>Upcoming appointments</b>{[["09:00", "Patient A"], ["09:30", "Patient B"], ["10:15", "Patient C"]].map(([t, n]) => <p key={t} className="mt-3 flex justify-between"><span>{n}</span><span className="text-primary">{t}</span></p>)}</div>
      </div>
      <div className="rounded-xl bg-page p-3"><b>Recent patient activity</b><p className="mt-2 text-success">Patient D: invoice paid</p><p className="mt-1 text-muted">Patient E: prescription added</p></div>
    </div>
  </div>;
}
