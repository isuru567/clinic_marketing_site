import * as S from "@/components/sections";
import LeadForm from "@/components/ui/LeadForm";
import { Heading } from "@/components/ui";
export const metadata = { title: "Contact", description: "Contact us for your clinic." };
export default function Page() {
  return <><section className="section bg-section"><div className="wrap max-w-2xl"><Heading as="h1" title="Contact us" text="Fields marked * are required." /><LeadForm type="contact" /></div></section></>;
}
