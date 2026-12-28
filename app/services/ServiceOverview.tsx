import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import data from './service-overview-data.json';
import directory from './optimized-directory.json';
import styles from './service-overview.module.css';

import { ServiceIcon, type ServiceIconName } from '@/components/ServiceIcons';

const workflowIcons: ServiceIconName[] = ['list', 'filter', 'checks', 'expand'];

export default function ServiceOverview({ extra, breadcrumb, scopeNote }: { extra?: ReactNode; breadcrumb?: ReactNode; scopeNote?: ReactNode }) {
  const count = directory.reduce((total, group) => total + group.items.length, 0);
  return (
    <div className={styles.page}>
      <section className={styles.heroBand} aria-labelledby="services-heading">
        <div className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.heroCopy}>
            {breadcrumb}
            <h1 id="services-heading">{data.heading}</h1>
            <p>{data.intro}</p>
            <div className={styles.actions}>
              <a id={data.directoryId || undefined} className={styles.button} href="#service-directory">Explore services <span aria-hidden="true">↓</span></a>
              <Link id={data.heroId || undefined} className={styles.secondary} href="/contact-us">{data.heroLabel} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <Image className={styles.heroImage} src={data.hero.src} alt={data.hero.alt} width={data.hero.width} height={data.hero.height} preload unoptimized sizes="(max-width: 850px) calc(100vw - 36px), 44vw" />
        </div>
      </section>

      <section id="service-directory" className={`${styles.wrap} ${styles.directory}`} aria-labelledby="directory-heading" data-service-directory="complete">
        <span id="service-workflows" aria-hidden="true" />
        <span id="additional-services" aria-hidden="true" />
        <span id="service-catalog" aria-hidden="true" />
        <span id="mapped-service-catalog" aria-hidden="true" />
        <span id="services-directory" aria-hidden="true" />
        <span id="service-menu" aria-hidden="true" />
        <span id="services" aria-hidden="true" />
        <span id="workflow-directory" aria-hidden="true" />
        <div className={styles.sectionHeader}>
          <h2 id="directory-heading">{data.directory}</h2>
          <p>{data.dirIntro} {count} services to explore.</p>
        </div>
        <nav className={styles.categoryNav} aria-label="Service categories">
          {directory.map((group, index) => <a key={group.name} href={`#catalog-group-${index + 1}`}>{group.name}</a>)}
        </nav>
        {directory.map((group, index) => (
          <section key={group.name} id={`catalog-group-${index + 1}`} className={styles.group} aria-labelledby={`group-heading-${index + 1}`}>
            <span id={`service-category-${index}`} aria-hidden="true" />
            <h3 id={`group-heading-${index + 1}`}>{group.name}</h3>
            <ul className={styles.cards}>
              {group.items.map(service => (
                <li key={service.path}>
                  <Link href={service.path} prefetch={false} className={styles.serviceCard}>
                    <span className={styles.thumbnail}><Image src={service.image} alt="" width={288} height={192} unoptimized sizes="96px" /></span>
                    <span className={styles.cardCopy}><strong>{service.title}</strong><span>{service.description}</span></span>
                    <span className={styles.arrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section className={styles.scope} aria-labelledby="scope-heading">
        <div className={`${styles.wrap} ${styles.scopeLayout}`}>
          <div className={styles.sectionHeader}>
            <h2 id="scope-heading">{data.scopeTitle}</h2><p>{data.scopeIntro}</p>{scopeNote}{data.scopeCtaId && <Link id={data.scopeCtaId} className={styles.secondary} href="/contact-us">Book a Free Consultation ↗</Link>}
          </div>
          <div className={styles.scopePanels}>
            {data.scope.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.workflow}`} aria-labelledby="workflow-heading">
        <div className={styles.sectionHeader}><h2 id="workflow-heading">How we get started</h2><p>Agree on a practical first assignment and a clear review process.</p></div>
        <ol className={styles.steps}>
          {data.workflow.map(([title, body], index) => (
            <li key={title}>
              <span className={styles.icon}><ServiceIcon name={workflowIcons[index]} /></span>
              <h3>{title}</h3><p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className={`${styles.wrap} ${styles.faqLayout}`}>
          <div className={styles.sectionHeader}><h2 id="faq-heading">Frequently asked questions</h2><p>{data.faqIntro}</p></div>
          <div className={styles.questions}>
            {data.faq.map(([title, body]) => <details key={title}><summary>{title}<span aria-hidden="true" /></summary><p>{body}</p></details>)}
          </div>
        </div>
      </section>
      {extra && <div className={`${styles.wrap} ${styles.extra}`}>{extra}</div>}
      <section className={styles.closing} aria-label="Consultation">
        <div className={`${styles.wrap} ${styles.closingLayout}`}>
          <div><h2>{data.close[0]}</h2><p>{data.close[1]}</p></div>
          <Link id={data.ctaId || undefined} className={styles.closingButton} href="/contact-us">{data.ctaLabel} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
