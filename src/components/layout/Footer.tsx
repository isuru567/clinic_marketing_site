import Link from "next/link";
import { Logo } from "./Navbar";
import { site } from "@/config/site";

export default function Footer() {
  const cols = {
    "Quick Links": [["Home", "/"], ["Features", "/features"], ["Pricing", "/pricing"], ["About", "/about"], ["Contact", "/contact"]],
    Solutions: [["Clinics", "/solutions#clinics"], ["Medical Centres", "/solutions#medical-centres"], ["Multi-Specialty Practices", "/solutions#multi-specialty"]],
    Support: [["FAQ", "/faq"], ["Help Centre", "/faq"], ["Contact Support", "/contact"]],
  };
  return <footer className="bg-navy pt-16 pb-8 text-sm text-page">
    <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
      <div><Logo /><p className="mt-3 opacity-75">{site.tagline}</p></div>
      {Object.entries(cols).map(([h, links]) => <div key={h}><h2 className="mb-3 font-semibold">{h}</h2>{links.map(([l, u]) => <Link key={l} href={u} className="block py-1 opacity-75 hover:opacity-100">{l}</Link>)}</div>)}
      <div><h2 className="mb-3 font-semibold">Contact</h2><p className="opacity-75">{site.email}<br />{site.phone}<br />{site.address}</p><div className="mt-3 flex flex-wrap gap-3">{site.social.map(s => <a key={s.label} href={s.href}>{s.label}</a>)}</div></div>
    </div>
    <p className="wrap mt-10 opacity-60">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
  </footer>;
}
