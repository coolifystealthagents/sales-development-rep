import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "prospect-research": "Identify the right buyer",
  "list-building-enrichment": "Complete a target account list",
  "outreach-operations": "Coordinate approved outreach",
  "crm-hygiene": "Clean up CRM records",
  "meeting-coordination": "Prepare a meeting handoff",
  "sequence-quality-review": "Check a sequence before launch"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Pick the stage that needs coverage.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Pipeline desk · Example</small><h2>The route to a qualified meeting</h2><p>See where research ends, outreach begins, and your account executive takes ownership.</p></div>
      <ol className="pipeline"><li><small>Research</small><b>Account brief</b><span>Confirm the buyer and account fit.</span></li><li><small>Outreach</small><b>Contact record</b><span>Log the reply and buying signal.</span></li><li><small>Handoff</small><b>Meeting brief</b><span>Give the seller context before the call.</span></li></ol>
    </section>
  );
}
