import ServiceOverview from "./ServiceOverview";
import type { Metadata } from "next";
import Image from "next/image";
import "./services.css";

export const metadata: Metadata = { title: 'Sales development support services', description: 'Explore specialist remote roles for prospect research, list quality, outreach operations, CRM hygiene, meeting coordination, and sequence review.', alternates: { canonical: '/services' } };

export default function ServicesPage() {
  return <main data-typography-page="services"><ServiceOverview extra={<section className="section team-band services-team-band"><figure className="services-team-visual"><Image src="/images/stealth-agents-team-bacolod.jpg" alt="Official StealthAgents team in Bacolod" width={953} height={540}/><figcaption className="services-team-plate"><Image src="/images/stealth-agents-logo-black.png" alt="StealthAgents" width={149} height={50}/><span>Official team, Bacolod</span></figcaption></figure><div><p className="eyebrow">Managed service support</p><h2>A real team behind the staffing layer.</h2><p>StealthAgents supports candidate matching and managed remote staffing while your organization defines systems, permitted access, commercial authority, and acceptance standards.</p></div></section>}/></main>;
}
