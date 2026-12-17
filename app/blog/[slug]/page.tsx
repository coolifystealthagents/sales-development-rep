import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
import { TopicVisual } from '@/components/TopicVisual';
import { ArticleSidebar } from '@/components/ArticleSidebar';
import { MobileToc } from '@/components/MobileToc';
import { BlogCard } from '@/components/BlogCard';

const displayPublishedDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
const idFor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      nodes.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link) {
        const [, label, href] = link;
        nodes.push(/^https?:\/\//.test(href)
          ? <a key={key++} href={href} rel="noopener noreferrer">{label}</a>
          : <Link key={key++} href={href}>{label}</Link>);
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderTable(block: string): ReactNode {
  const lines = block.trim().split('\n').map(line => line.trim()).filter(Boolean);
  const cells = (line: string) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
  const headers = cells(lines[0] ?? '');
  const rows = lines.slice(2).map(cells);
  return (
    <div className="article-table-wrap">
      <table>
        <thead>
          <tr>{headers.map((header, index) => <th key={index} scope="col">{renderInline(header)}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const articleBanners = {
  top: {
    eyebrow: 'Start with a clear handoff',
    heading: 'Need a steady flow of qualified talks?',
    body: 'Bring the workflow, current owner, and known exceptions. We will help shape a focused first handoff.',
    cta: 'Plan a consultation',
  },
  middle: {
    eyebrow: 'Keep the handoff clean',
    heading: 'Make every lead note easy to reuse.',
    body: 'Share how your team hands leads from the first talk to the closer so the next step stays clear.',
    cta: 'Talk through the handoff',
  },
  bottom: {
    eyebrow: 'Build a role that fits',
    heading: 'Turn the SDR guidance into a controlled role.',
    body: 'Start with one queue and the facts your team already tracks. We will help define the first review point.',
    cta: 'Plan a consultation',
  },
} as const;

function ArticleBanner({ position }: { position: 'top' | 'middle' | 'bottom' }) {
  const banner = articleBanners[position];
  return (
    <aside className="article-banner" data-article-banner={position} data-owner-banner={position}>
      <div className="article-banner-panel">
        <span className="article-banner-eyebrow">{banner.eyebrow}</span>
        <h3>{banner.heading}</h3>
        <p>{banner.body}</p>
      </div>
      <Link className="button article-banner-cta owner-sheet-banner-button" data-banner-cta={position} href="/contact-us">{banner.cta}</Link>
    </aside>
  );
}

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  const metaTitle = post?.metaTitle ?? post?.title ?? '';
  return post ? {
    title: metaTitle,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', title: metaTitle, description: post.description, publishedTime: post.publishedAt, images: post.thumbnail ? [post.thumbnail] : undefined },
  } : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();
  const related = blogPosts.filter(item => item.slug !== post.slug).slice(0, 3);
  const faqHeading = post.faqHeading ?? 'Common questions';
  const headings = [...post.sections.map(section => ({ id: idFor(section.heading), label: section.heading })), { id: idFor(faqHeading), label: faqHeading }];
  return (
    <main className="article-page">
      <header className="page-hero article-hero owner-split-hero">
        <div>
          <p className="eyebrow">Blog / {post.category}</p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <p className="meta">{site.name} Editorial Team · Published <time dateTime={post.publishedAt}>{displayPublishedDate(post.publishedAt)}</time> · {post.readTime}</p>
        </div>
        {post.thumbnail
          ? <Image className="article-thumbnail" src={post.thumbnail} alt={`${post.title} article cover`} width={1200} height={630} priority />
          : <TopicVisual title={post.title} seed={post.slug} intake={post.category.toUpperCase()} process="FIELD TEST" output="GUIDE" />}
      </header>
      <section className="content-wrap article-layout">
        <MobileToc items={headings} />
        <article className="prose">
          <ArticleBanner position="top" />
          {post.sections.map((section, index) => (
            <section key={section.heading}>
              <h2 id={idFor(section.heading)}>{section.heading}</h2>
              {section.paragraphs.map(paragraph => paragraph.trim().startsWith('|')
                ? <div key={paragraph.slice(0, 40)}>{renderTable(paragraph)}</div>
                : <p key={paragraph}>{renderInline(paragraph)}</p>)}
              {section.subsections?.map(subsection => (
                <div key={subsection.heading} className="prose-subsection">
                  <h3 id={idFor(subsection.heading)}>{subsection.heading}</h3>
                  {subsection.paragraphs.map(paragraph => paragraph.trim().startsWith('|')
                    ? <div key={paragraph.slice(0, 40)}>{renderTable(paragraph)}</div>
                    : <p key={paragraph}>{renderInline(paragraph)}</p>)}
                </div>
              ))}
              {index === 2 && <ArticleBanner position="middle" />}
            </section>
          ))}
          <section>
            <h2 id={idFor(faqHeading)}>{faqHeading}</h2>
            {post.faq.map(item => (
              <div key={item.q} className="faq-item">
                <h3 id={idFor(item.q)}>{item.q}</h3>
                {(Array.isArray(item.a) ? item.a : [item.a]).map(paragraph => <p key={paragraph}>{renderInline(paragraph)}</p>)}
              </div>
            ))}
          </section>
          <ArticleBanner position="bottom" />
        </article>
        <ArticleSidebar headings={headings} kind="guide" relatedHref={post.internalService} sources={[post.source]} />
      </section>
      <section className="section">
        <div className="section-heading"><p className="eyebrow">Related field notes</p><h2>Continue building the system.</h2></div>
        <div className="article-grid">{related.map(item => <BlogCard key={item.slug} href={`/blog/${item.slug}`} title={item.title} description={item.description} headingLevel="h3" />)}</div>
      </section>
    </main>
  );
}
