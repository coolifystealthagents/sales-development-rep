# Humanizer audit: lead-qualification-sales

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input: publishing/humanizer/lead-qualification-sales.before.md (15,433 bytes)
Output: publishing/humanizer/lead-qualification-sales.reviewed.md (16,105 bytes)

## Passes

1. humanize - Rewrote the complete working draft for a grade-3 reader with short, direct sentences, contractions where they sound natural, and familiar words. Split longer paragraphs at natural idea boundaries. Changed headings to sentence case. Replaced heavier phrasing such as "Good qualification saves money, time, and energy" with "Good checks save time and money." Kept the five sheet H2 outline headings, all H3 subsections, the qualification checklist table, the inline contact-us link, and the ten-question FAQ.
2. audit - Read every heading in order against brief CM21 and checked each factual claim against the named first-party source. Confirmed the 28% weekly selling figure is attributed to Salesforce and its State of Sales Report, the two main qualification tests and scoring definition match the Salesforce lead qualification article, the firmographic/behavioral/negative scoring inputs match the Highspot guide, and the poor-data challenge and nurture recommendations match the LinkedIn lead qualification page. Checked that the example pass rule, the "half to three in four" share, and the checklist table are clearly labelled as examples, not measured data. Confirmed the required internal link to https://salesdevelopmentrep.com/contact-us is present in the service handoff subsection, no em dashes appear, and plain markdown tables are used for the checklist. Word count after this pass: 2,499 prose words, which sits inside the brief's 2,350-3,500 word target.
3. final_fix - Added eight inline source links beside the already-attributed Salesforce, Highspot, and LinkedIn claims so readers can verify each first-party source directly. Link text preserves the original words and factual claims; no claim was removed or softened. Also split the 17 remaining paragraphs that still ran to four or five sentences (16 body paragraphs and 1 FAQ answer) into two paragraphs of two or three sentences at natural sentence boundaries, without changing any words, links, or facts. Verified with Node Intl.Segmenter that all 100 body and FAQ paragraphs are now three sentences or fewer. Re-ran humanizer_gate.metrics on the final file: 2,499 prose words, 255 sentences, average 9.8 words per sentence, estimated Flesch-Kincaid grade 3.77, zero sentences over 25 words, zero em dashes. humanizer_gate.review_errors returns no errors against lib/december19-blog.ts, whose paragraph splits match the reviewed Markdown.

## Factual preservation

All names, figures, definitions, and examples from the working draft remain. The 28% Salesforce figure stays attributed and is not presented as a guarantee for any team. Sample checklist pass rules and tracking figures stay labelled as examples. The service handoff still links to https://salesdevelopmentrep.com/contact-us.
