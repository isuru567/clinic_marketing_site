import Link from "next/link";
import { Check, HeartHandshake, Gauge, ShieldCheck, Headset } from "lucide-react";
import { features, solutions, faqs } from "@/lib/content";
import { site } from "@/config/site";
import { Heading, Photo, Reveal } from "@/components/ui";
import Dashboard from "./Dashboard";

export function Hero() {
  return <section className="section bg-gradient-to-b from-light to-page">
    <div className="wrap grid items-center gap-12 lg:grid-cols-2"><Reveal>
      <p className="mb-4 inline-block rounded-full border border-line bg-page px-4 py-1 text-sm text-primary">Next-Generation Clinic Management System</p>
      <h1 className="text-4xl font-bold tracking-tight text-navy md:text-6xl">A Smarter Way to Manage Your Clinic</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">Manage appointments, patient records, consultations, billing, and reports with one powerful platform designed for modern healthcare.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/request-demo" className="btn">Request a Demo</Link><Link href="/features" className="btn-alt">Explore Features</Link></div>
      <ul className="mt-8 flex flex-wrap gap-5 text-sm">{["Secure & Reliable", "Cloud Based", "Easy to Use"].map(x => <li key={x} className="flex gap-1"><Check size={18} className="text-success" />{x}</li>)}</ul>
    </Reveal><Reveal>
      <Photo src={site.images.doctor} alt="Doctor in a clinic" className="ml-auto h-72 w-4/5" />
      <div className="relative -mt-20 mr-4"><Dashboard /></div>
    </Reveal></div>
  </section>;
}
export function Trust() {
  const items = [[HeartHandshake, "Better Patient Care", "History is ready when you need it."], [Gauge, "Operational Efficiency", "Less paperwork at the front desk."], [ShieldCheck, "Secure & Reliable", "Controlled access to clinic data."], [Headset, "Dedicated Support", "Help with setup and daily use."]] as const;
  return <section className="border-y border-line py-10"><div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{items.map(([I, t, d]) => <div key={t} className="flex gap-3"><I className="shrink-0 text-primary" /><div><h2 className="font-semibold">{t}</h2><p className="text-sm text-muted">{d}</p></div></div>)}</div></section>;
}
export function Features({ as }: { as?: "h1" }) {
  return <section className="section"><div className="wrap"><Heading as={as} title="Everything You Need in One System" text="A complete solution to manage your clinic efficiently and provide better patient care." />
    <Reveal><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{features.map(f => <article key={f.title} className="card"><f.icon className="mb-4 text-primary" /><h3 className="font-semibold">{f.title}</h3><p className="mt-2 text-sm text-muted">{f.text}</p></article>)}</div></Reveal>
    {!as && <p className="mt-8 text-center"><Link href="/features" className="btn-alt">View all features</Link></p>}</div></section>;
}
export function WhyUs({ as }: { as?: "h1" }) {
  const Title = as ?? "h2";
  return <section className="section bg-section"><div className="wrap grid items-center gap-12 lg:grid-cols-2">
    <Photo src={site.images.reception} alt="Clinic reception area" className="h-96" />
    <Reveal><Title className="text-3xl font-bold text-navy md:text-4xl">Designed for Modern Healthcare</Title><p className="mt-4 text-muted">Our clinic management platform helps healthcare professionals simplify daily operations and focus more on patient care.</p>
      <ul className="my-6 grid gap-3 sm:grid-cols-2">{["Easy-to-Use Interface", "Centralized Patient Information", "Efficient Appointment Management", "Secure Data Management", "Real-Time Information Access", "Suitable for Different Clinic Sizes"].map(x => <li key={x} className="flex gap-2 text-sm"><Check size={18} className="shrink-0 text-success" />{x}</li>)}</ul>
      <Link href={as ? "/contact" : "/about"} className="btn">{as ? "Talk to us" : "Learn More"}</Link></Reveal>
  </div></section>;
}
export function Preview() {
  return <section className="section bg-navy"><div className="wrap"><h2 className="mb-10 text-center text-3xl font-bold text-page md:text-4xl">Powerful Dashboard at Your Fingertips</h2><Reveal><Dashboard /></Reveal></div></section>;
}
export function Steps() {
  return <section className="section"><div className="wrap"><Heading title="Getting Started Is Simple" /><ol className="grid gap-8 md:grid-cols-3">{[["Request a Demo", "Tell us about your clinic."], ["Get Started", "We help you set up your team."], ["Manage Your Clinic", "Run daily work from one system."]].map(([t, d], i) => <li key={t} className="border-l-2 border-primary pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pl-0"><span className="text-2xl font-bold text-primary">0{i + 1}</span><h3 className="mt-2 font-semibold">{t}</h3><p className="text-muted">{d}</p></li>)}</ol></div></section>;
}
export function Solutions({ as }: { as?: "h1" }) {
  return <section className="section bg-section"><div className="wrap"><Heading as={as} title="Perfect for Every Healthcare Practice" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{solutions.map(s => <article key={s.id} id={s.id} className="card scroll-mt-20"><Photo src={s.image} alt={s.title} className="mb-4 h-36" /><h3 className="font-semibold">{s.title}</h3><p className="my-2 text-sm text-muted">{s.text}</p><Link href={as ? "/request-demo" : `/solutions#${s.id}`} className="text-sm font-semibold text-primary">{as ? "Request a demo" : "Learn More"}</Link></article>)}</div></div></section>;
}
export function Testimonials() {
  return <section className="section"><div className="wrap"><Heading title="Trusted by Healthcare Professionals" text="Sample layout. These are placeholders, not real customer reviews." /><div className="grid gap-5 md:grid-cols-3">{["Doctor", "Clinic manager", "Receptionist"].map(r => <figure key={r} className="card border-dashed"><blockquote className="text-muted">[Placeholder] Real feedback from a {r.toLowerCase()} will appear here.</blockquote><figcaption className="mt-4 font-semibold">{r} name</figcaption></figure>)}</div></div></section>;
}
export function CTA() {
  return <section className="bg-gradient-to-r from-navy to-primary py-16 text-center text-page"><div className="wrap"><h2 className="text-3xl font-bold">Ready to Transform Your Clinic?</h2><p className="my-4">Discover how our clinic management system can simplify your daily operations.</p><Link href="/request-demo" className="btn-alt">Request a Demo</Link></div></section>;
}
export function FAQ({ as }: { as?: "h1" }) {
  return <section className="section"><div className="wrap max-w-3xl"><Heading as={as} title="Frequently Asked Questions" />{faqs.map(([q, a]) => <details key={q} name="faq" className="border-b border-line py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-muted">{a}</p></details>)}</div></section>;
}
