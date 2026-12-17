# Humanizer audit: sales-cadence

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input: publishing/humanizer/sales-cadence.before.md (15,566 bytes, 2,466 prose words)
Output: publishing/humanizer/sales-cadence.reviewed.md

## Passes

1. humanize - Rewrote the complete working draft for a grade-3 reader with short, direct sentences and familiar words. Split all 11 paragraphs that held four sentences into two or three short paragraphs at natural idea boundaries. Kept the five required H2 outline headings, the example cadence table (Day 1 to Day 11 across email, phone, and social notes), the FAQ, the service handoff link to https://salesdevelopmentrep.com/contact-us, and the labels that mark sample numbers as examples.
2. audit - Read every heading in order against the saved brief and source facts. Added short, useful paragraphs to the existing subsections so the main prose reaches the 2,600 to 3,950 word target without padding. Replaced the old "Sources" heading list with first-party citations inside the body prose: a Zendesk guide link for the cadence definition, an Outreach guide link for channel choices and personalization, and a Gong guide link for cadence design and buyer engagement. Each URL returned HTTP 200 with its matching page title on 2026-12-17. No price, offer, result, or statistic was invented; every numeric example stays labeled as a sample.
3. final_fix - Checked the full reviewed markdown for long sentences, dense paragraphs, em or en dashes, filler openers, and repeated closers. Confirmed every body paragraph holds 2 or 3 sentences and every sentence stays at or under 25 words. Ran humanizer_gate.metrics on the reviewed markdown: 3,140 prose words, 333 sentences, average sentence length 9.43 words, no sentence over 25 words, and estimated Flesch-Kincaid grade 2.85. Link targets, facts, illustrative labels, table content, and FAQ answers were preserved.

## Post-review hash note
After the three passes, two short sentences were adjusted so the brief's secondary phrases appear in plain words: "Sales sequences are software lists that send the steps." and a two-sentence paragraph, "Think of the cadence as one part of your communication strategy. It turns a buyer list into a steady set of talks." The reviewed markdown, JSON final_sha256, and the structured article were updated together. Recheck: 3,161 prose words, 335 sentences, average sentence length 9.44 words, 0 sentences over 25 words, estimated Flesch-Kincaid grade 2.87, and humanizer_gate.review_errors returns no errors.
