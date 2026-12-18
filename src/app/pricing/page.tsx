import * as S from "@/components/sections";
import Link from "next/link";
import { Heading } from "@/components/ui";
export const metadata = { title: "Pricing", description: "Request pricing for your clinic." };
export default function Page() {
  return <><section className="section"><div className="wrap max-w-xl text-center"><Heading as="h1" title="Pricing that fits your clinic" text="The price depends on your number of doctors and the modules you need." /><Link href="/request-demo" className="btn">Request pricing</Link></div></section><S.FAQ /></>;
}
