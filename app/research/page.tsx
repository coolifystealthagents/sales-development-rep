import type { Metadata } from 'next';
import { researchPosts } from '@/lib/content';
import { TopicVisual } from '@/components/TopicVisual';
import { BlogCard } from '@/components/BlogCard';
import { HeroPhoto } from '@/components/HeroPhoto';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Source-led research on sales development operations, evidence, and review controls.',
  alternates: { canonical: '/research' },
};

export default function ResearchPage() {
  return <main className="research-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/sales-prospect-contact-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(196, 58, 49);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/sales-prospect-contact-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Arial Black', 'Arial Black', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Sales prospect contact: 96.8% of service sales reps report constant contact</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/how-to-compare-sales-development-providers-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(196, 58, 49);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/how-to-compare-sales-development-providers-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Arial Black', 'Arial Black', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">How to compare sales development providers</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/sales-pipeline-management-solutions\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(196, 58, 49);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/sales-pipeline-management-solutions.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Arial Black', 'Arial Black', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Sales development: Did the meeting make the calendar?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/sales-development-capacity-planning\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:#193446;padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/sales-development-capacity-planning.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Arial Black', 'Arial Black', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Sales planning in job ads for team managers</strong><span>Read the study &rarr;</span></span></a></div>"}} />
    <header className="page-hero split-hero">
      <div>
        <p className="eyebrow">Research library</p>
        <h1>Evidence for more inspectable pipeline operations.</h1>
        <p>Source-led briefs that turn public guidance and operating patterns into questions your revenue team can test.</p>
      </div>
      <HeroPhoto role="research" alt="Person seated at a computer with dashboards on screen"/>
    </header>
    <section className="content-wrap">
      <div className="index-intro">
        <h2>Review the evidence library</h2>
        <p>Methods, limitations, findings, and source links remain visible so interpretation does not outrun the observation.</p>
      </div>
      <div className="article-grid editorial-index">
        {researchPosts.map(post => <BlogCard
          key={post.slug}
          href={`/research/${post.slug}`}
          title={post.title}
          description={post.summary}
          headingLevel="h2"
          media={post.thumbnail ? <img src={post.thumbnail} width="1200" height="630" alt=""/> : <TopicVisual compact title={post.title} seed={post.slug}/>}
          category={post.cluster}
          meta={<><time dateTime={post.publishedAt}>{post.publishedAt}</time> · Research brief</>}
          linkLabel="Review the brief"
        />)}
      </div>
    </section>
  </main>;
}
