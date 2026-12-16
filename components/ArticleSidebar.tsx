'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Heading = { id: string; label: string };

export function ArticleSidebar({ headings, kind, relatedHref, sources = [] }: { headings: Heading[]; kind: string; relatedHref: string; sources?: { label: string; url: string }[] }) {
  const [active, setActive] = useState(headings[0]?.id ?? '');
  useEffect(() => {
    const nodes = headings.map(item => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-110px 0px -62% 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [headings]);
  const showServiceLink = relatedHref !== '/contact-us' && sources.length >= 0;
  return (
    <aside className="article-sidebar" aria-label={`${kind} companion`}>
      <div className="sidebar-scroll">
        <div className="sidebar-toc-card">
          <p className="eyebrow">Inside this {kind}</p>
          <nav className="toc" aria-label="On this page">
            {headings.map(item => (
              <a key={item.id} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined} href={`#${item.id}`}>{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="sidebar-support">
          <p className="eyebrow">Need a clear next step?</p>
          <h3>Turn the guidance into a controlled handoff.</h3>
          <p>Bring the workflow, current owner, and known exceptions. We will help shape a focused first handoff.</p>
          <Link className="sidebar-cta-button" href="/contact-us">Plan a consultation</Link>
          {showServiceLink && <Link className="sidebar-related-link" href={relatedHref}>Explore the related service</Link>}
        </div>
      </div>
    </aside>
  );
}
