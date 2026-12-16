# Humanizer audit: sales-development-reps

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input: publishing/humanizer/sales-development-reps.before.md
Output: publishing/humanizer/sales-development-reps.reviewed.md

## Passes

1. humanize — Rewrote the complete draft for a grade-3 reader using casual, direct sentences and familiar words. Split dense four-sentence paragraphs at natural idea boundaries so each body paragraph holds one idea in 2–3 short sentences. Replaced jargon and long words where meaning stayed the same: company -> firm, process -> flow, technical and scientific products -> tech and science products, message on a social site -> send a note on a social site, and "easy to" phrasing -> plain verbs.
2. audit — Read every heading in order against the source facts and link targets. Confirmed all required sections remain present: Role and Responsibilities of Sales Development Representatives, What an SDR Does All Day, Where SDRs Fit on a Sales Team, A Simple Day in the Role, Why the Role Matters, Current Job Market Trends for SDRs, Skills and Qualifications Required, Career Growth Opportunities in Sales Development, Tips for Success as an SDR, Common SDR Interview Questions, and every interview question subheading. Checked that inline links still point to https://salesdevelopmentrep.com/contact-us, the BLS wholesale and manufacturing sales representatives page, and the O*NET OnLine 41-4012.00 profile. Checked that the illustrative 20-meetings example stays clearly labeled as an example.
3. final_fix — Tightened remaining long sentences and merged sentences that read like fragments while keeping each paragraph within the 2–3 sentence rule and keeping the simple voice. Updated the on-the-job training line to match the verified BLS OOH statement ("some firms train new sales reps for up to a year") instead of the earlier unverified "weeks or months" wording. Preserved every statistic and source date context: 1,571,400 jobs in 2025, little or no change 2025–2035, about 123,400 openings each year, median wages $76,460 group, $72,080 nontechnical, $104,920 technical, sales managers $148,270 in May 2025, O*NET constant contact 100%, daily phone talks 100%, email about 80% per day, high school diploma for nontechnical roles and bachelor's degree for technical or scientific roles.

## Enforcement check

Ran humanizer_gate.metrics on the final reviewed markdown: 1280 words, 123 sentences, average sentence length 10.41 words, estimated Flesch-Kincaid grade 3.86, and 0 sentences over 25 words. These pass the gate limits (average <= 12, grade <= 3.9, no sentence over 25 words).

## Preservation note

No facts, figures, source links, contact link, or required FAQ questions were removed or invented. The only factual correction was aligning the training-duration sentence with the verified BLS OOH wording.

## Revision recheck (2026-12-16)

Rendering-only repair for audit-feedback.json commit ab59598e7e1ce4d3068098c325640cd7aa33505e. No article sentences, headings, links, FAQ items or facts changed; publishing/humanizer/sales-development-reps.reviewed.md and its final_sha256 def82806238999456571162da540d95393f8b9342d14c9768c12c7c28b35741b are unchanged. Re-ran humanizer_gate.review_errors on reviewed.md and lib/december15-blog.ts: both return []. Metrics remain 1280 words, 123 sentences, average 10.41 words, estimated grade 3.86, 0 sentences over 25 words. The fix moves heading anchor ids onto the H2 elements for the desktop ToC audit and renders the mobile ToC as a native details/nav disclosure so mobile rendered ToC checks can resolve the six section headings.
