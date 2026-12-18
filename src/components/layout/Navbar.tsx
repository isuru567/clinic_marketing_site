"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, HeartPulse, ChevronDown } from "lucide-react";
import { nav, solutions } from "@/lib/content";
import { site } from "@/config/site";

export function Logo() {
  return <Link href="/" className="flex items-center gap-2 text-xl font-bold">
    {site.logo ? <Image src={site.logo} alt="" width={36} height={36} /> : <span className="rounded-xl bg-primary p-1.5 text-page"><HeartPulse size={22} /></span>}{site.name}
  </Link>;
}
export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="sticky top-0 z-50 border-b border-line bg-page/95 text-navy backdrop-blur">
    <div className="wrap flex h-16 items-center justify-between">
      <Logo />
      <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b border-line bg-page p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-0 lg:p-0`}>
        {nav.map(([label, href]) => <div key={href} className="group relative">
          <Link href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={`flex items-center gap-1 py-1 text-sm font-medium hover:text-primary ${path === href ? "text-primary" : ""}`}>{label}{label === "Solutions" && <ChevronDown size={14} />}</Link>
          {label === "Solutions" && <div className="hidden w-60 rounded-xl border border-line bg-page p-2 shadow-lg lg:absolute lg:group-focus-within:block lg:group-hover:block">
            {solutions.map(s => <Link key={s.id} href={`/solutions#${s.id}`} className="block rounded-lg p-2 text-sm hover:bg-light">{s.title}</Link>)}
          </div>}
        </div>)}
        <a href={site.loginUrl} className="text-sm font-medium">Login</a>
        <Link href="/request-demo" onClick={close} className="btn text-center text-sm">Request a Demo</Link>
      </nav>
    </div>
  </header>;
}
