"use client";
import { useState } from "react";

export default function LeadForm({ type }: { type: "demo" | "contact" }) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setStatus(null);
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), type }) });
      const data = await res.json();
      setStatus({ ok: res.ok, text: data.message });
      if (res.ok) form.reset();
    } catch { setStatus({ ok: false, text: "Could not send. Check your connection and try again." }); }
    setBusy(false);
  }
  const input = (name: string, label: string, kind = "text", required = true) => <label key={name} className="text-sm font-medium">{label}{required && <span className="text-danger"> *</span>}<input className="field" name={name} type={kind} required={required} maxLength={200} min={kind === "number" ? 1 : undefined} /></label>;
  return <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
    {input("name", "Full Name")}{input("email", "Email Address", "email")}{input("phone", "Phone Number", "tel")}
    {type === "demo" && <>{input("country", "Country")}{input("clinic_name", "Clinic Name")}
      <label className="text-sm font-medium">Clinic Type<span className="text-danger"> *</span><select className="field" name="clinic_type" required defaultValue=""><option value="" disabled>Select</option>{["Small / Medium Clinic", "Medical Centre", "Multi-Specialty Clinic", "Specialist Practice"].map(o => <option key={o}>{o}</option>)}</select></label>
      {input("doctors", "Number of Doctors", "number")}</>}
    <label className="text-sm font-medium sm:col-span-2">Message{type === "contact" && <span className="text-danger"> *</span>}<textarea className="field" name="message" rows={4} maxLength={3000} required={type === "contact"} /></label>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
    <button className="btn sm:col-span-2" disabled={busy}>{busy ? "Sending…" : type === "demo" ? "Request a Demo" : "Send message"}</button>
    {status && <p role="status" className={`sm:col-span-2 ${status.ok ? "text-success" : "text-danger"}`}>{status.text}</p>}
  </form>;
}
