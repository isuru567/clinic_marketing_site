import * as S from "@/components/sections";
import LeadForm from "@/components/ui/LeadForm";
import { Heading } from "@/components/ui";
export const metadata = { title: "Request a Demo", description: "Request a demo for your clinic." };
export default function Page() {
  return <><section className="section bg-section"><div className="wrap max-w-2xl"><Heading as="h1" title="Request a demo" text="Fields marked * are required." /><LeadForm type="demo" /></div></section></>;
}
