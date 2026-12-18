import { createClient } from "@supabase/supabase-js";

const reply = (message: string, status = 200) => Response.json({ message }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return reply("Invalid request.", 400);
  if (body.website) return reply("Invalid request.", 400); // spam honeypot

  const get = (k: string) => String(body[k] ?? "").trim().slice(0, k === "message" ? 3000 : 200);
  const type = body.type === "demo" ? "demo" : "contact";
  const keys = ["name", "email", "phone", "country", "clinic_name", "clinic_type", "doctors", "message"];
  const lead: Record<string, string> = Object.fromEntries(keys.map(k => [k, get(k)]));
  const required = type === "demo" ? keys.slice(0, 7) : ["name", "email", "phone", "message"];
  if (required.some(k => !lead[k]) || !/^\S+@\S+\.\S+$/.test(lead.email)) return reply("Fill in all required fields with a valid email.", 400);

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, MAIL_TO, MAIL_FROM } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return reply("The form is not connected yet, so nothing was sent. Please email us instead.", 503);

  const { error } = await createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).from("leads").insert({ ...lead, type });
  if (error) { console.error(error); return reply("Your request was not saved. Please try again.", 500); }

  if (RESEND_API_KEY && MAIL_TO) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: MAIL_FROM || "onboarding@resend.dev",
        to: MAIL_TO,
        reply_to: lead.email,
        subject: `New ${type} request from ${lead.name}`,
        text: `New ${type === "demo" ? "demo request" : "contact message"} received.

         Name: ${lead.name}
         Email: ${lead.email}
         Phone: ${lead.phone}
         ${type === "demo" ? `Country: ${lead.country}
         Clinic: ${lead.clinic_name} (${lead.clinic_type})
         Doctors: ${lead.doctors}
          ` : ""}
         Message:
            ${lead.message || "-"}`,
      }),
    }).catch(() => null);
    if (!res?.ok) console.error("Email failed", res?.status, await res?.text());
  } else console.warn("Email not configured; lead saved only.");

  return reply("Thank you. We received your request.");
}
