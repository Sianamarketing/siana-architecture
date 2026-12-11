-- Weekly metric pieces, days 2-7, scheduled 2026-12-12 through 2026-12-17.
-- Each row is inserted as status = 'draft'. Publishing is a later edit of
-- that column plus a redeploy. This does not change any other post.
-- On conflict, a row that is already published keeps that status so a
-- repeated apply cannot take a live piece back offline.
-- Cover alt is not a posts column. It is registered from the slug in
-- src/lib/practiceCover.ts. The alt for each piece is noted above its insert.
-- This does not run on a Vercel merge. It is applied to the production
-- database (project ewxeskasseihayxhqums) with the pull request.

-- cover_alt: Bar chart of average years to architecture licensure in 2025: Hispanic or Latino 13.5, all new architects 12.3, women 11.7, Asian candidates 11.3
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'How Long Does It Take to Become an Architect: 2026 Report',
  'how-long-does-it-take-to-become-an-architect',
  'Siana Architecture',
  'News',
  'Reads NCARB''s 2025 and 2026 licensure reports to time each step to an architecture license, from degree to exam, by group and cohort.',
  $body_how_long_does_it_take_to_become_an_architect$<p>Siana Architecture&#39;s analysts read NCARB&#39;s 2026 edition of NCARB by the Numbers, which reports 2025 data on every candidate who earned a US architecture license, and compared it with the 2025 edition. The data covers nearly 3,500 new architects, just over 39,000 active candidates, and the 2012 starting cohort tracked through 2025. It answers how long does it take to become an architect at each step: degree, experience, and exam, beginning with the full timeline.</p>
<h2>Key Findings</h2>
<ul><li>The average new architect in 2025 took 12.3 years to earn a license, about 4 months less than in 2024, according to NCARB.</li><li>Candidates who finished the Architectural Experience Program in 2025 took a median of 4.3 years, 6 months faster than in 2024.</li><li>The median time to pass all six divisions of the ARE fell to 2 years in 2025, a record low for the computerized exam.</li><li>Women completed the path in 11.7 years on average, more than a year faster than men.</li><li>Of candidates who opened an NCARB Record in 2012, 46% were licensed by 2025, 17% were still active, and 37% had stopped.</li></ul>
<h2>How Long Does It Take to Become an Architect, Step by Step</h2>
<p>Licensure in most US jurisdictions has three parts: education, experience, and examination. Candidates often overlap them, so the steps do not add up to the total.</p>
<h3 id="how-long-does-it-take-to-become-an-architect">The Time to Become an Architect by Licensure Step - 2025</h3><div data-report="how-long-does-it-take-to-become-an-architect"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="how-long-does-it-take-to-become-an-architect"><thead><tr><th>Step</th><th>Time</th><th>Measure</th><th>Source</th></tr></thead><tbody><tr><td>Earn an accredited degree (B.Arch or M.Arch path)</td><td>5 to 7 years</td><td>Typical range</td><td>NCARB, NBTN 2026 Competency</td></tr><tr><td>Complete the Architectural Experience Program (AXP)</td><td>4.3 years</td><td>Median, 2025 completers</td><td>NCARB, NBTN 2026 Competency</td></tr><tr><td>Pass the six-division ARE</td><td>2 years</td><td>Median, 2025 completers</td><td>NCARB, NBTN 2026 Examination</td></tr><tr><td>AXP and ARE combined</td><td>7.3 years</td><td>Average, 2025</td><td>NCARB, NBTN 2026 State of Licensure</td></tr><tr><td>Full path to licensure</td><td>12.3 years</td><td>Average, 2025 new architects</td><td>NCARB, NBTN 2026 State of Licensure</td></tr></tbody></table></div></div>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">NBTN 2026 State of Licensure</a>, <a href="https://www.ncarb.org/nbtn2026/competency">Competency</a>, and <a href="https://www.ncarb.org/nbtn2026/examination">Examination</a>. Compiled by Siana Architecture.</p>
<p><a href="/data/how-long-does-it-take-to-become-an-architect.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>The experience program is the longest single step after school, at more than twice the median time spent on the exam.</li><li>In 2025, 59% of candidates took at least one ARE division while still completing the AXP, which is why AXP plus ARE (7.3 years) is shorter than a strict sequence would suggest.</li><li>NCARB reports that the best time to take a division is within 3 months of finishing the related experience area; most candidates wait a year or more.</li></ul>
<h2>Time to Licensure Is Falling</h2>
<p>NCARB&#39;s two most recent editions both report shorter timelines. Policy changes on exam expiration and experience reporting explain part of the drop.</p>
<h3>The Average Time to Earn an Architecture License - 2024 and 2025</h3>
<table class="metric-data-table"><thead><tr><th>Measure</th><th>2024</th><th>2025</th><th>Source</th></tr></thead><tbody><tr><td>Full path to licensure</td><td>12.9 years (as first reported in NBTN 2025)</td><td>12.3 years</td><td>NCARB NBTN 2025 and 2026</td></tr><tr><td>AXP completion (median)</td><td>About 4.8 years</td><td>4.3 years</td><td>NCARB NBTN 2026</td></tr><tr><td>ARE completion (median)</td><td>About 2.3 years</td><td>2 years</td><td>NCARB NBTN 2026</td></tr><tr><td>New architects</td><td>Close to 3,600</td><td>Nearly 3,500</td><td>NCARB NBTN 2025 and 2026</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2025/state-of-licensure">NBTN 2025 State of Licensure</a> and <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">NBTN 2026 State of Licensure</a>. 2024 AXP and ARE values are derived by Siana Architecture from NCARB&#39;s stated changes.</p>
<p>We found that:</p>
<ul><li>NCARB&#39;s 2026 edition describes 2025 as 4 months faster than 2024, which implies a revised 2024 figure near 12.6 years. NCARB revises past figures as candidates backdate experience.</li><li>The November 2025 AXP reporting change gave over 20,000 candidates extra credit, averaging nearly 380 hours each, and made over 700 candidates AXP complete at once.</li><li>NCARB warns that removing time limits could lengthen average timelines in future years.</li></ul>
<h2>Time to Licensure by Gender and Race</h2>
<p>NCARB reports the average path length for each demographic group. Women and Asian candidates finish fastest.</p>
<h3>The Average Time to Become an Architect by Group - 2025</h3>
<table class="metric-data-table"><thead><tr><th>Group</th><th>Average time to licensure</th></tr></thead><tbody><tr><td>All new architects</td><td>12.3 years</td></tr><tr><td>Women</td><td>11.7 years</td></tr><tr><td>Men</td><td>More than 12.7 years (over a year longer than women)</td></tr><tr><td>Asian candidates</td><td>11.3 years</td></tr><tr><td>White candidates</td><td>About 12.1 years (nearly 10 months longer than Asian candidates)</td></tr><tr><td>Hispanic or Latino candidates</td><td>About 13.5 years</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/demographics">NBTN 2026 Demographics</a>. Approximate values follow NCARB&#39;s own wording.</p>
<p>We found that:</p>
<ul><li>The gap between the fastest and slowest groups is about 2.2 years.</li><li>NCARB notes that men and white candidates often start reporting experience while still in school, which slows their measured AXP time.</li><li>Related pay data for the licensed profession is in our <a href="/practice/architect-salary-by-state">Architect Salary by State: 2026 Report</a>.</li></ul>
<h2>How Many Candidates Finish</h2>
<p>The path is long enough that many candidates leave it. NCARB tracks the 2012 cohort because 12 to 13 years is the typical length.</p>
<h3>The Outcomes for Candidates Who Started in 2012 - Status in 2025</h3>
<table class="metric-data-table"><thead><tr><th>Status</th><th>Share of 2012 cohort</th></tr></thead><tbody><tr><td>Became licensed</td><td>46%</td></tr><tr><td>Still working toward a license in 2025</td><td>17%</td></tr><tr><td>Stopped pursuing a license</td><td>37%</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">NBTN 2026 State of Licensure</a>.</p>
<p>We found that:</p>
<ul><li>White candidates in the 2012 cohort were licensed at 54%, against 32% for candidates of color.</li><li>Men were licensed at 48% and women at 44%; 39% of women and 35% of men had stopped.</li><li>Of candidates who left, 39% did so after finishing either the AXP or the ARE, usually the AXP.</li></ul>
<h2>Education Paths and Shortcuts</h2>
<p>Most jurisdictions require a degree from a NAAB-accredited program, and that degree takes 5 to 7 years. Two routes can shorten or change that step.</p>
<h3>The Education Facts Behind Architecture Licensure - 2024-2025 School Year and 2025</h3>
<table class="metric-data-table"><thead><tr><th>Measure</th><th>Value</th><th>Source</th></tr></thead><tbody><tr><td>Students in NAAB-accredited programs</td><td>More than 36,000 (up 9%)</td><td>NCARB NBTN 2026 Competency</td></tr><tr><td>Graduates in 2024-2025</td><td>Over 11,000</td><td>NCARB NBTN 2026 Competency</td></tr><tr><td>New architects without a NAAB-accredited degree</td><td>13% (up 2 points)</td><td>NCARB NBTN 2026 Competency</td></tr><tr><td>IPAL programs</td><td>32 programs at 27 colleges</td><td>NCARB NBTN 2026 Competency</td></tr><tr><td>Students enrolled in IPAL</td><td>Over 800</td><td>NCARB NBTN 2026 Competency</td></tr><tr><td>Jurisdictions with multiple paths to initial licensure</td><td>19 of 55</td><td>NCARB NBTN 2026 Competency</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/competency">NBTN 2026 Competency</a>.</p>
<p>We found that:</p>
<ul><li>The Integrated Path to Architectural Licensure (IPAL) lets students earn experience and take the ARE during school.</li><li>53% of 2025&#39;s new architects held both an accredited and a non-accredited degree, often a four-year degree followed by a Master of Architecture.</li><li>Exam results by school are in our <a href="/practice/are-pass-rates-by-school">ARE Pass Rates by School: 2026 Report</a>.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>How many years does it take to become a licensed architect?</h3>
<p>The average new architect in 2025 took 12.3 years, counting education, experience, and the exam, according to NCARB.</p>
<h3>How long does the AXP take?</h3>
<p>Candidates who completed the AXP in 2025 took a median of 4.3 years. The program requires 3,740 hours across six experience areas.</p>
<h3>How long does it take to pass the ARE?</h3>
<p>The median 2025 completer took 2 years from first to last division, and more than 1,000 candidates finished in a year or less.</p>
<h3>Can I become an architect without an accredited degree?</h3>
<p>In some jurisdictions. 13% of new architects in 2025 did not hold a NAAB-accredited degree, and 19 of 55 jurisdictions offered multiple paths to initial licensure.</p>
<h2>Requesting a Copy of This Report</h2>
<p>How long does it take to become an architect? NCARB&#39;s 2025 data puts the average at 12.3 years, with about 4.3 years in the experience program and 2 years on the exam. Timelines are getting shorter, but more than a third of candidates leave the path before licensure. Students can shorten the process by overlapping the AXP and ARE, testing soon after each experience area, and checking whether an IPAL program or an alternate path is open in their state.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report on December 11, 2026 from NCARB by the Numbers 2026 (2025 data) and the 2025 edition (2024 data). NCARB reports medians as its averages in most sections. Where NCARB gives only a change, we derived the prior-year value and label it as derived. The 3,740-hour AXP requirement comes from NCARB&#39;s experience requirements page.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;How Long Does It Take to Become an Architect: 2026 Report.&quot; Original analysis of NCARB data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/how-long-does-it-take-to-become-an-architect">https://www.sianaarchitecture.com/practice/how-long-does-it-take-to-become-an-architect</a></li><li>NCARB, Washington, DC. &quot;NBTN 2026: State of Licensure.&quot; Published June 2026. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">https://www.ncarb.org/nbtn2026/state-of-licensure</a></li><li>NCARB. &quot;NBTN 2026: Building Toward Competency.&quot; Published June 2026. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2026/competency">https://www.ncarb.org/nbtn2026/competency</a></li><li>NCARB. &quot;NBTN 2026: Examination.&quot; Published June 2026. Accessed December 10, 2026. <a href="https://www.ncarb.org/nbtn2026/examination">https://www.ncarb.org/nbtn2026/examination</a></li><li>NCARB. &quot;NBTN 2026: Demographics.&quot; Published June 2026. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2026/demographics">https://www.ncarb.org/nbtn2026/demographics</a></li><li>NCARB. &quot;NBTN 2025: State of Licensure.&quot; Published 2025. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2025/state-of-licensure">https://www.ncarb.org/nbtn2025/state-of-licensure</a></li><li>NCARB. &quot;Experience Requirements&quot; (AXP hours). Accessed December 11, 2026. <a href="https://www.ncarb.org/gain-axp-experience/experience-requirements">https://www.ncarb.org/gain-axp-experience/experience-requirements</a></li></ol>$body_how_long_does_it_take_to_become_an_architect$,
  '2026-12-12',
  'draft',
  'How Long Does It Take to Become an Architect? 2026 Report',
  'How long does it take to become an architect? NCARB 2025 data: 12.3 years on average, 4.3 years for the AXP, 2 years for the ARE, plus gaps by group.',
  'resource',
  '/practice/how-long-does-it-take-to-become-an-architect/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/how-long-does-it-take-to-become-an-architect/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;

-- cover_alt: Bar chart of the eight states with the most private architectural services establishments in 2025, led by California with 4,262
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'Number of Architecture Firms by State: 2026 Report',
  'number-of-architecture-firms-by-state',
  'Siana Architecture',
  'News',
  'Combines BLS QCEW establishment counts for 2020, 2024, and 2025 with Census size classes to map architecture offices in every state.',
  $body_number_of_architecture_firms_by_state$<p>Siana Architecture&#39;s analysts pulled the 2025 annual averages for NAICS 541310, Architectural Services, from the Bureau of Labor Statistics Quarterly Census of Employment and Wages and set them beside the 2020 and 2024 counts and the Census Bureau&#39;s 2023 size breakdown. The files count 29,991 private architecture establishments employing 201,705 people in 2025, up 19.7% in establishments since 2020. This report gives the number of architecture firms by state, how fast each state has grown, and how small most offices are, starting with the full state table.</p>
<h2>Key Findings</h2>
<ul><li>The US had 29,991 private architectural services establishments in 2025, up from 29,855 in 2024 and 25,060 in 2020.</li><li>Average annual pay at these establishments was $110,780 in 2025, up 19.9% from $92,414 in 2020.</li><li>California (4,262), New York (2,686), and Florida (2,293) have the most establishments; the top five states hold 42% of the state total.</li><li>Delaware grew fastest from 2020 to 2025 (+113.3%), followed by Idaho (+80.7%) and Rhode Island (+61.9%).</li><li>In the Census Bureau&#39;s 2023 count, 64% of architecture establishments had fewer than 5 employees and 81% had fewer than 10.</li></ul>
<h2>Number of Architecture Firms by State in 2025</h2>
<p>QCEW counts every establishment that pays unemployment insurance, so it covers nearly all employer offices. A firm with offices in three states counts once in each, which makes establishments the closest public measure of where architecture practices operate.</p>
<h3 id="number-of-architecture-firms-by-state">The Number of Architecture Firms by State - 2025</h3><div data-report="number-of-architecture-firms-by-state"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="number-of-architecture-firms-by-state"><thead><tr><th>State</th><th>Establishments</th><th>Employment</th><th>Employees per establishment</th><th>Average annual pay</th><th>Establishment change 2020-2025</th></tr></thead><tbody><tr><td>Alabama</td><td>292</td><td>1,636</td><td>5.6</td><td>$102,488</td><td>+26.4%</td></tr><tr><td>Alaska</td><td>44</td><td>293</td><td>6.7</td><td>$91,521</td><td>+10.0%</td></tr><tr><td>Arizona</td><td>722</td><td>3,673</td><td>5.1</td><td>$102,939</td><td>+24.7%</td></tr><tr><td>Arkansas</td><td>238</td><td>1,484</td><td>6.2</td><td>$95,717</td><td>+33.7%</td></tr><tr><td>California</td><td>4,262</td><td>28,174</td><td>6.6</td><td>$123,571</td><td>+10.1%</td></tr><tr><td>Colorado</td><td>1,032</td><td>5,538</td><td>5.4</td><td>$109,022</td><td>+17.0%</td></tr><tr><td>Connecticut</td><td>365</td><td>1,792</td><td>4.9</td><td>$113,432</td><td>+39.8%</td></tr><tr><td>Delaware</td><td>64</td><td>197</td><td>3.1</td><td>$103,402</td><td>+113.3%</td></tr><tr><td>District of Columbia</td><td>244</td><td>3,135</td><td>12.8</td><td>$137,141</td><td>+8.0%</td></tr><tr><td>Florida</td><td>2,293</td><td>11,975</td><td>5.2</td><td>$102,879</td><td>+24.1%</td></tr><tr><td>Georgia</td><td>863</td><td>5,742</td><td>6.7</td><td>$112,608</td><td>+33.4%</td></tr><tr><td>Hawaii</td><td>212</td><td>1,057</td><td>5.0</td><td>$108,621</td><td>+20.5%</td></tr><tr><td>Idaho</td><td>271</td><td>1,168</td><td>4.3</td><td>$102,121</td><td>+80.7%</td></tr><tr><td>Illinois</td><td>1,111</td><td>8,670</td><td>7.8</td><td>$112,215</td><td>-0.4%</td></tr><tr><td>Indiana</td><td>353</td><td>2,408</td><td>6.8</td><td>$100,514</td><td>+21.3%</td></tr><tr><td>Iowa</td><td>174</td><td>1,109</td><td>6.4</td><td>$100,603</td><td>+28.9%</td></tr><tr><td>Kansas</td><td>208</td><td>1,456</td><td>7.0</td><td>$91,455</td><td>+23.1%</td></tr><tr><td>Kentucky</td><td>230</td><td>1,221</td><td>5.3</td><td>$99,977</td><td>+40.2%</td></tr><tr><td>Louisiana</td><td>385</td><td>1,863</td><td>4.8</td><td>$83,325</td><td>+21.1%</td></tr><tr><td>Maine</td><td>175</td><td>774</td><td>4.4</td><td>$104,375</td><td>+22.4%</td></tr><tr><td>Maryland</td><td>455</td><td>2,794</td><td>6.1</td><td>$107,465</td><td>+17.6%</td></tr><tr><td>Massachusetts</td><td>926</td><td>7,417</td><td>8.0</td><td>$120,712</td><td>+10.5%</td></tr><tr><td>Michigan</td><td>601</td><td>4,113</td><td>6.8</td><td>$110,781</td><td>+29.2%</td></tr><tr><td>Minnesota</td><td>434</td><td>3,768</td><td>8.7</td><td>$118,442</td><td>+19.6%</td></tr><tr><td>Mississippi</td><td>148</td><td>659</td><td>4.5</td><td>$92,125</td><td>+32.1%</td></tr><tr><td>Missouri</td><td>466</td><td>4,227</td><td>9.1</td><td>$105,587</td><td>+15.9%</td></tr><tr><td>Montana</td><td>216</td><td>1,054</td><td>4.9</td><td>$100,839</td><td>+29.3%</td></tr><tr><td>Nebraska</td><td>142</td><td>1,456</td><td>10.3</td><td>$106,017</td><td>+26.8%</td></tr><tr><td>Nevada</td><td>228</td><td>1,294</td><td>5.7</td><td>$115,454</td><td>+41.6%</td></tr><tr><td>New Hampshire</td><td>140</td><td>549</td><td>3.9</td><td>$110,010</td><td>+53.8%</td></tr><tr><td>New Jersey</td><td>809</td><td>5,032</td><td>6.2</td><td>$105,467</td><td>+10.7%</td></tr><tr><td>New Mexico</td><td>174</td><td>862</td><td>5.0</td><td>$81,782</td><td>+18.4%</td></tr><tr><td>New York</td><td>2,686</td><td>22,039</td><td>8.2</td><td>$118,395</td><td>+6.8%</td></tr><tr><td>North Carolina</td><td>917</td><td>5,164</td><td>5.6</td><td>$105,877</td><td>+31.0%</td></tr><tr><td>North Dakota</td><td>62</td><td>349</td><td>5.6</td><td>$93,820</td><td>+34.8%</td></tr><tr><td>Ohio</td><td>757</td><td>5,810</td><td>7.7</td><td>$98,224</td><td>+20.9%</td></tr><tr><td>Oklahoma</td><td>284</td><td>1,903</td><td>6.7</td><td>$90,390</td><td>+30.3%</td></tr><tr><td>Oregon</td><td>516</td><td>2,955</td><td>5.7</td><td>$99,893</td><td>+38.0%</td></tr><tr><td>Pennsylvania</td><td>862</td><td>6,767</td><td>7.9</td><td>$102,419</td><td>+17.0%</td></tr><tr><td>Rhode Island</td><td>136</td><td>564</td><td>4.1</td><td>$91,567</td><td>+61.9%</td></tr><tr><td>South Carolina</td><td>448</td><td>2,130</td><td>4.8</td><td>$106,056</td><td>+34.5%</td></tr><tr><td>South Dakota</td><td>54</td><td>334</td><td>6.2</td><td>$87,377</td><td>+5.9%</td></tr><tr><td>Tennessee</td><td>485</td><td>3,414</td><td>7.0</td><td>$111,431</td><td>+37.4%</td></tr><tr><td>Texas</td><td>2,126</td><td>18,038</td><td>8.5</td><td>$112,700</td><td>+22.0%</td></tr><tr><td>Utah</td><td>391</td><td>2,198</td><td>5.6</td><td>$95,294</td><td>+36.2%</td></tr><tr><td>Vermont</td><td>129</td><td>414</td><td>3.2</td><td>$92,904</td><td>+37.2%</td></tr><tr><td>Virginia</td><td>648</td><td>4,258</td><td>6.6</td><td>$111,042</td><td>+23.4%</td></tr><tr><td>Washington</td><td>731</td><td>5,667</td><td>7.8</td><td>$108,103</td><td>+22.0%</td></tr><tr><td>West Virginia</td><td>49</td><td>224</td><td>4.6</td><td>$77,988</td><td>+19.5%</td></tr><tr><td>Wisconsin</td><td>377</td><td>2,678</td><td>7.1</td><td>$102,167</td><td>+46.7%</td></tr><tr><td>Wyoming</td><td>60</td><td>208</td><td>3.5</td><td>$98,079</td><td>+15.4%</td></tr></tbody></table></div></div>
<p>Source: U.S. Bureau of Labor Statistics, <a href="https://data.bls.gov/cew/data/api/2025/a/industry/541310.csv">QCEW 2025 annual averages for NAICS 541310</a> and <a href="https://data.bls.gov/cew/data/api/2020/a/industry/541310.csv">2020 annual averages</a>, private ownership. Ratios and change compiled by Siana Architecture.</p>
<p><a href="/data/number-of-architecture-firms-by-state.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>The 50 states and DC add up to 29,995 establishments; the national figure of 29,991 also includes Puerto Rico, the Virgin Islands, and establishments with no fixed state.</li><li>The typical office is small: the national average is 6.7 employees per establishment.</li><li>Establishments grew in 50 of 51 jurisdictions between 2020 and 2025.</li></ul>
<h2>The States With the Most Architecture Firms</h2>
<p>The ten largest states by establishment count are listed below with their share of the national total. These states also hold most of the profession&#39;s licensed architects.</p>
<h3>The Top 10 States by Number of Architecture Establishments - 2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>State</th><th>Establishments</th><th>Share of US</th><th>Employment</th><th>Average annual pay</th></tr></thead><tbody><tr><td>1</td><td>California</td><td>4,262</td><td>14.2%</td><td>28,174</td><td>$123,571</td></tr><tr><td>2</td><td>New York</td><td>2,686</td><td>9.0%</td><td>22,039</td><td>$118,395</td></tr><tr><td>3</td><td>Florida</td><td>2,293</td><td>7.6%</td><td>11,975</td><td>$102,879</td></tr><tr><td>4</td><td>Texas</td><td>2,126</td><td>7.1%</td><td>18,038</td><td>$112,700</td></tr><tr><td>5</td><td>Illinois</td><td>1,111</td><td>3.7%</td><td>8,670</td><td>$112,215</td></tr><tr><td>6</td><td>Colorado</td><td>1,032</td><td>3.4%</td><td>5,538</td><td>$109,022</td></tr><tr><td>7</td><td>Massachusetts</td><td>926</td><td>3.1%</td><td>7,417</td><td>$120,712</td></tr><tr><td>8</td><td>North Carolina</td><td>917</td><td>3.1%</td><td>5,164</td><td>$105,877</td></tr><tr><td>9</td><td>Georgia</td><td>863</td><td>2.9%</td><td>5,742</td><td>$112,608</td></tr><tr><td>10</td><td>Pennsylvania</td><td>862</td><td>2.9%</td><td>6,767</td><td>$102,419</td></tr></tbody></table>
<p>Source: BLS QCEW 2025 annual averages, NAICS 541310, private. Shares compiled by Siana Architecture.</p>
<p>We found that:</p>
<ul><li>California alone has 14.2% of all US architecture establishments.</li><li>The highest average pay of any state is in District of Columbia ($137,141).</li><li>Pay at architecture establishments covers every role, from principals to administrative staff. For architect pay alone, see our <a href="/practice/architect-salary-by-state">Architect Salary by State: 2026 Report</a>.</li></ul>
<h2>Fastest Growing States for Architecture Firms, 2020-2025</h2>
<p>Five years of QCEW data show where new offices opened. The table lists the ten states with the largest percentage gain in establishments.</p>
<h3>The Fastest Growing States by Architecture Establishments - 2020-2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>State</th><th>Establishments 2020</th><th>Establishments 2025</th><th>Change</th></tr></thead><tbody><tr><td>1</td><td>Delaware</td><td>30</td><td>64</td><td>+113.3%</td></tr><tr><td>2</td><td>Idaho</td><td>150</td><td>271</td><td>+80.7%</td></tr><tr><td>3</td><td>Rhode Island</td><td>84</td><td>136</td><td>+61.9%</td></tr><tr><td>4</td><td>New Hampshire</td><td>91</td><td>140</td><td>+53.8%</td></tr><tr><td>5</td><td>Wisconsin</td><td>257</td><td>377</td><td>+46.7%</td></tr><tr><td>6</td><td>Nevada</td><td>161</td><td>228</td><td>+41.6%</td></tr><tr><td>7</td><td>Kentucky</td><td>164</td><td>230</td><td>+40.2%</td></tr><tr><td>8</td><td>Connecticut</td><td>261</td><td>365</td><td>+39.8%</td></tr><tr><td>9</td><td>Oregon</td><td>374</td><td>516</td><td>+38.0%</td></tr><tr><td>10</td><td>Tennessee</td><td>353</td><td>485</td><td>+37.4%</td></tr></tbody></table>
<p>Source: BLS QCEW 2020 and 2025 annual averages, NAICS 541310, private. Change compiled by Siana Architecture.</p>
<p>We found that:</p>
<ul><li>Delaware added 34 establishments over five years.</li><li>The slowest-growing jurisdictions were Illinois (-0.4%), South Dakota (+5.9%), and New York (+6.8%).</li><li>National growth slowed to 0.5% in 2025, from 2.5% in 2024.</li></ul>
<h2>Architecture Firms by Size</h2>
<p>The Census Bureau&#39;s County Business Patterns groups establishments by number of employees. The 2023 edition is the latest; Census has not set a date for 2024 data.</p>
<h3>The Size Distribution of US Architecture Establishments - 2023</h3>
<table class="metric-data-table"><thead><tr><th>Employees</th><th>Establishments</th><th>Share of establishments</th></tr></thead><tbody><tr><td>1 to 4</td><td>14,512</td><td>63.6%</td></tr><tr><td>5 to 9</td><td>4,011</td><td>17.6%</td></tr><tr><td>10 to 19</td><td>2,315</td><td>10.2%</td></tr><tr><td>20 to 49</td><td>1,337</td><td>5.9%</td></tr><tr><td>50 to 99</td><td>403</td><td>1.8%</td></tr><tr><td>100 to 249</td><td>153</td><td>0.7%</td></tr><tr><td>250 to 499</td><td>7</td><td>0.0%</td></tr><tr><td>500 to 999</td><td>0</td><td>0.0%</td></tr><tr><td>1,000 or more</td><td>0</td><td>0.0%</td></tr></tbody></table>
<p>Source: U.S. Census Bureau, <a href="https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip">County Business Patterns 2023, state file</a>, NAICS 541310, summed across states by Siana Architecture. Census counts 22,805 establishments with paid employees in 2023; size classes sum to 22,738 because a few state cells are withheld.</p>
<p>We found that:</p>
<ul><li>Offices with 1 to 4 employees are the largest group, at 63.6% of all establishments.</li><li>Only 160 establishments (0.7%) had 100 or more employees.</li><li>Small studios dominate our <a href="/d/architects">architect directory</a> as well, from single-principal practices to small partnerships.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>How many architecture firms are there in the US?</h3>
<p>BLS counts 29,991 private architectural services establishments in 2025. The Census Bureau counts 22,805 establishments with paid employees in 2023. Neither count includes sole practitioners without employees.</p>
<h3>Which state has the most architecture firms?</h3>
<p>California has the most, with 4,262 establishments in 2025, followed by New York and Florida.</p>
<h3>How big is a typical architecture firm?</h3>
<p>In 2023, 64% of establishments had fewer than 5 employees. The 2025 national average was 6.7 employees per establishment.</p>
<h3>Is an establishment the same as a firm?</h3>
<p>No. An establishment is a single physical office, so a firm with several offices counts more than once. For most small practices, one establishment equals one firm.</p>
<h2>Requesting a Copy of This Report</h2>
<p>The number of architecture firms by state grew in 50 of 51 jurisdictions between 2020 and 2025, reaching 29,991 establishments nationally. The largest markets remain California, New York, and Florida, while the fastest growth came in Delaware, Idaho, and Rhode Island. Firms planning a new office, and suppliers sizing a sales territory, can use the state table to compare market size, pay levels, and growth side by side.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report on December 11, 2026. State counts come from BLS QCEW annual averages for private establishments in NAICS 541310 (Architectural Services), which excludes landscape architecture (541320) and interior design (541410). Size classes come from the Census Bureau&#39;s 2023 County Business Patterns. QCEW and CBP use different methods and reference periods, so their totals differ.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;Number of Architecture Firms by State: 2026 Report.&quot; Original analysis of BLS QCEW and Census CBP data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/number-of-architecture-firms-by-state">https://www.sianaarchitecture.com/practice/number-of-architecture-firms-by-state</a></li><li>U.S. Bureau of Labor Statistics, Washington, DC. &quot;QCEW Open Data: 2025 Annual Averages, NAICS 541310.&quot; Accessed December 11, 2026. <a href="https://data.bls.gov/cew/data/api/2025/a/industry/541310.csv">https://data.bls.gov/cew/data/api/2025/a/industry/541310.csv</a></li><li>U.S. Bureau of Labor Statistics. &quot;QCEW Open Data: 2024 Annual Averages, NAICS 541310.&quot; Accessed December 11, 2026. <a href="https://data.bls.gov/cew/data/api/2024/a/industry/541310.csv">https://data.bls.gov/cew/data/api/2024/a/industry/541310.csv</a></li><li>U.S. Bureau of Labor Statistics. &quot;QCEW Open Data: 2020 Annual Averages, NAICS 541310.&quot; Accessed December 11, 2026. <a href="https://data.bls.gov/cew/data/api/2020/a/industry/541310.csv">https://data.bls.gov/cew/data/api/2020/a/industry/541310.csv</a></li><li>U.S. Census Bureau, Suitland, MD. &quot;County Business Patterns 2023&quot; (state file, released June 26, 2025). Accessed December 11, 2026. <a href="https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip">https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip</a></li><li>U.S. Census Bureau. &quot;County Business Patterns Data&quot; (release status for 2024 data). Accessed December 11, 2026. <a href="https://www.census.gov/programs-surveys/cbp/data.html">https://www.census.gov/programs-surveys/cbp/data.html</a></li></ol>$body_number_of_architecture_firms_by_state$,
  '2026-12-13',
  'draft',
  'Number of Architecture Firms by State: 2026 Report',
  'Number of architecture firms by state from BLS QCEW 2025 data: 29,991 US establishments, state counts, pay, five-year growth, and firm size.',
  'resource',
  '/practice/number-of-architecture-firms-by-state/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/number-of-architecture-firms-by-state/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;

-- cover_alt: Bar chart of the eight highest median wages for interior designers by state in May 2025, led by the District of Columbia at $98,450
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'Interior Designer Salary by State: 2026 Report',
  'interior-designer-salary-by-state',
  'Siana Architecture',
  'News',
  'Draws on BLS OEWS May 2025 and May 2024 wage files to compare interior designer pay and jobs across states and metro areas, with a CSV.',
  $body_interior_designer_salary_by_state$<p>For this report, our analysts merged two years of Bureau of Labor Statistics wage files for interior designers, May 2024 and May 2025, with the May 2025 metro-area release. The combined dataset covers 52 states and territories and 71,500 wage and salary jobs, and it puts interior designer salary by state between $43,740 in Mississippi and $98,450 in District of Columbia. The full state table comes first.</p>
<h2>Key Findings</h2>
<ul><li>The US median annual wage for interior designers was $67,190 in May 2025, with a mean of $74,540, across 71,500 jobs.</li><li>The District of Columbia ($98,450) and Wyoming ($96,100) top the state medians; California leads large states at $80,230.</li><li>Median pay rose in 40 of 48 states with both years published, with a median change of +5.7%.</li><li>California, Florida, Texas, New York, and Georgia hold 30,750 jobs, 43% of the national total.</li><li>Nationally, an interior designer&#39;s median equals 68% of the architect median, and no state reaches parity.</li></ul>
<h2>Interior Designer Salary by State in 2025</h2>
<p>BLS releases interior designer wages for every state except Idaho and Nevada, where employment is published without a median. The table adds the change from May 2024 for each state.</p>
<h3 id="interior-designer-salary-by-state">The Interior Designer Salary by State - May 2025</h3><div data-report="interior-designer-salary-by-state"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="interior-designer-salary-by-state"><thead><tr><th>State</th><th>Employment</th><th>Median annual wage</th><th>Mean annual wage</th><th>10th percentile</th><th>90th percentile</th><th>Median change vs May 2024</th></tr></thead><tbody><tr><td>Alabama</td><td>620</td><td>$61,050</td><td>$62,200</td><td>$32,560</td><td>$103,030</td><td>+6.6%</td></tr><tr><td>Alaska</td><td>40</td><td>$63,320</td><td>$73,320</td><td>$44,980</td><td>$114,740</td><td></td></tr><tr><td>Arizona</td><td>1,600</td><td>$61,460</td><td>$69,240</td><td>$48,380</td><td>$97,850</td><td>-3.9%</td></tr><tr><td>Arkansas</td><td>740</td><td>$69,990</td><td>$80,310</td><td>$45,390</td><td>$137,160</td><td>+9.9%</td></tr><tr><td>California</td><td>8,500</td><td>$80,230</td><td>$89,740</td><td>$50,940</td><td>$131,770</td><td>+3.7%</td></tr><tr><td>Colorado</td><td>2,300</td><td>$78,390</td><td>$86,940</td><td>$48,830</td><td>$133,810</td><td>+7.8%</td></tr><tr><td>Connecticut</td><td>630</td><td>$67,330</td><td>$71,730</td><td>$44,320</td><td>$117,610</td><td>+13.2%</td></tr><tr><td>Delaware</td><td>190</td><td>$60,360</td><td>$64,670</td><td>$48,770</td><td>$86,890</td><td>+9.3%</td></tr><tr><td>District of Columbia</td><td>620</td><td>$98,450</td><td>$102,040</td><td>$66,930</td><td>$140,870</td><td>+24.5%</td></tr><tr><td>Florida</td><td>7,410</td><td>$60,860</td><td>$65,980</td><td>$39,050</td><td>$96,930</td><td>+1.1%</td></tr><tr><td>Georgia</td><td>3,050</td><td>$71,760</td><td>$78,660</td><td>$45,190</td><td>$123,820</td><td>+16.1%</td></tr><tr><td>Hawaii</td><td>270</td><td>$63,780</td><td>$73,680</td><td>$45,930</td><td>$121,480</td><td>+5.2%</td></tr><tr><td>Idaho</td><td>350</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Illinois</td><td>2,570</td><td>$76,290</td><td>$85,520</td><td>$44,620</td><td>$131,990</td><td>+15.1%</td></tr><tr><td>Indiana</td><td>1,020</td><td>$62,580</td><td>$65,460</td><td>$40,860</td><td>$94,750</td><td>+3.3%</td></tr><tr><td>Iowa</td><td>510</td><td>$58,040</td><td>$68,360</td><td>$39,510</td><td>$118,770</td><td>+0.4%</td></tr><tr><td>Kansas</td><td>400</td><td>$61,090</td><td>$66,910</td><td>$43,040</td><td>$94,380</td><td>+12.3%</td></tr><tr><td>Kentucky</td><td>490</td><td>$59,240</td><td>$63,620</td><td>$38,690</td><td>$97,470</td><td>+18.0%</td></tr><tr><td>Louisiana</td><td>350</td><td>$60,610</td><td>$59,410</td><td>$37,500</td><td>$81,280</td><td>+6.1%</td></tr><tr><td>Maine</td><td>230</td><td>$63,830</td><td>$64,440</td><td>$34,280</td><td>$93,840</td><td>+16.6%</td></tr><tr><td>Maryland</td><td>1,440</td><td>$65,070</td><td>$70,600</td><td>$45,850</td><td>$99,330</td><td>-8.1%</td></tr><tr><td>Massachusetts</td><td>1,580</td><td>$80,110</td><td>$83,670</td><td>$52,230</td><td>$123,100</td><td>+3.8%</td></tr><tr><td>Michigan</td><td>1,930</td><td>$59,340</td><td>$62,180</td><td>$32,800</td><td>$97,400</td><td>-5.4%</td></tr><tr><td>Minnesota</td><td>1,220</td><td>$73,270</td><td>$72,420</td><td>$41,280</td><td>$103,010</td><td>+9.2%</td></tr><tr><td>Mississippi</td><td>330</td><td>$43,740</td><td>$57,000</td><td>$31,660</td><td>$88,710</td><td>-0.9%</td></tr><tr><td>Missouri</td><td>1,010</td><td>$59,610</td><td>$67,280</td><td>$44,360</td><td>$103,440</td><td>+1.3%</td></tr><tr><td>Montana</td><td>290</td><td>$61,770</td><td>$63,500</td><td>$31,540</td><td>$86,070</td><td>+16.0%</td></tr><tr><td>Nebraska</td><td>430</td><td>$64,870</td><td>$70,220</td><td>$43,840</td><td>$100,200</td><td>+11.3%</td></tr><tr><td>Nevada</td><td>590</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>New Hampshire</td><td>300</td><td>$64,140</td><td>$64,750</td><td>$38,330</td><td>$97,070</td><td>+5.8%</td></tr><tr><td>New Jersey</td><td>1,670</td><td>$74,020</td><td>$79,580</td><td>$46,890</td><td>$134,780</td><td>+10.0%</td></tr><tr><td>New Mexico</td><td>90</td><td>$60,850</td><td>$70,320</td><td>$41,480</td><td>$90,540</td><td>+20.7%</td></tr><tr><td>New York</td><td>5,340</td><td>$75,580</td><td>$75,510</td><td>$35,990</td><td>$125,620</td><td>+2.6%</td></tr><tr><td>North Carolina</td><td>2,610</td><td>$61,400</td><td>$66,260</td><td>$39,870</td><td>$100,450</td><td>+15.5%</td></tr><tr><td>North Dakota</td><td>160</td><td>$59,190</td><td>$60,190</td><td>$39,100</td><td>$84,960</td><td>+4.5%</td></tr><tr><td>Ohio</td><td>2,180</td><td>$61,410</td><td>$70,070</td><td>$47,080</td><td>$103,530</td><td>+4.6%</td></tr><tr><td>Oklahoma</td><td>490</td><td>$68,520</td><td>$69,220</td><td>$38,460</td><td>$105,380</td><td>+31.2%</td></tr><tr><td>Oregon</td><td>1,030</td><td>$66,350</td><td>$76,170</td><td>$48,570</td><td>$104,040</td><td>+3.3%</td></tr><tr><td>Pennsylvania</td><td>1,820</td><td>$62,400</td><td>$67,890</td><td>$44,470</td><td>$97,820</td><td>-3.5%</td></tr><tr><td>Puerto Rico</td><td>130</td><td>$32,150</td><td>$36,410</td><td>$27,650</td><td>$46,520</td><td></td></tr><tr><td>Rhode Island</td><td>550</td><td>$58,100</td><td>$67,150</td><td>$50,270</td><td>$99,990</td><td>-4.9%</td></tr><tr><td>South Carolina</td><td>940</td><td>$63,790</td><td>$67,970</td><td>$40,720</td><td>$101,360</td><td>+7.3%</td></tr><tr><td>South Dakota</td><td>150</td><td>$65,220</td><td>$74,170</td><td>$46,650</td><td>$124,490</td><td>+5.0%</td></tr><tr><td>Tennessee</td><td>1,530</td><td>$63,660</td><td>$68,480</td><td>$40,240</td><td>$101,460</td><td>+8.4%</td></tr><tr><td>Texas</td><td>6,450</td><td>$65,160</td><td>$72,090</td><td>$39,430</td><td>$103,850</td><td>+5.7%</td></tr><tr><td>Utah</td><td>1,110</td><td>$61,740</td><td>$66,290</td><td>$48,130</td><td>$96,590</td><td>+2.6%</td></tr><tr><td>Vermont</td><td>110</td><td>$63,870</td><td>$72,660</td><td>$43,600</td><td>$136,150</td><td>+2.8%</td></tr><tr><td>Virginia</td><td>1,550</td><td>$62,560</td><td>$70,840</td><td>$43,230</td><td>$100,030</td><td>-5.9%</td></tr><tr><td>Washington</td><td>1,330</td><td>$76,570</td><td>$81,360</td><td>$48,050</td><td>$109,820</td><td>-3.7%</td></tr><tr><td>West Virginia</td><td>90</td><td>$49,800</td><td>$54,150</td><td>$38,130</td><td>$77,510</td><td>+10.4%</td></tr><tr><td>Wisconsin</td><td>1,200</td><td>$62,740</td><td>$70,280</td><td>$35,740</td><td>$99,940</td><td>+2.2%</td></tr><tr><td>Wyoming</td><td>90</td><td>$96,100</td><td>$89,250</td><td>$21,290</td><td>$145,600</td><td>+27.9%</td></tr></tbody></table></div></div>
<p>Source: U.S. Bureau of Labor Statistics, <a href="https://www.bls.gov/oes/special-requests/oesm25st.zip">OEWS May 2025 state estimates</a> and <a href="https://www.bls.gov/oes/special-requests/oesm24st.zip">May 2024 state estimates</a>, SOC 27-1025. Blank cells were not released by BLS. Change column compiled by Siana Architecture.</p>
<p><a href="/data/interior-designer-salary-by-state.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>Only 14 of 49 jurisdictions with a published median pay above the national median of $67,190, because a few large, high-wage states weigh heavily on the US figure.</li><li>Oklahoma (+31.2%) and Wyoming (+27.9%) posted the largest one-year gains; Maryland (-8.1%) and Virginia (-5.9%) had the largest declines.</li><li>8 states saw the median fall, against 40 that rose, which points to broad wage growth in 2025.</li></ul>
<h2>Highest and Lowest Paying States for Interior Designers</h2>
<p>The ranking below sets the ten highest state medians against the five lowest. The gap column shows each state&#39;s distance from the US median.</p>
<h3>The Highest and Lowest Median Wages for Interior Designers by State - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>State</th><th>Median annual wage</th><th>Employment</th><th>Gap to US median</th></tr></thead><tbody><tr><td>1</td><td>District of Columbia</td><td>$98,450</td><td>620</td><td>+46.5%</td></tr><tr><td>2</td><td>Wyoming</td><td>$96,100</td><td>90</td><td>+43.0%</td></tr><tr><td>3</td><td>California</td><td>$80,230</td><td>8,500</td><td>+19.4%</td></tr><tr><td>4</td><td>Massachusetts</td><td>$80,110</td><td>1,580</td><td>+19.2%</td></tr><tr><td>5</td><td>Colorado</td><td>$78,390</td><td>2,300</td><td>+16.7%</td></tr><tr><td>6</td><td>Washington</td><td>$76,570</td><td>1,330</td><td>+14.0%</td></tr><tr><td>7</td><td>Illinois</td><td>$76,290</td><td>2,570</td><td>+13.5%</td></tr><tr><td>8</td><td>New York</td><td>$75,580</td><td>5,340</td><td>+12.5%</td></tr><tr><td>9</td><td>New Jersey</td><td>$74,020</td><td>1,670</td><td>+10.2%</td></tr><tr><td>10</td><td>Minnesota</td><td>$73,270</td><td>1,220</td><td>+9.0%</td></tr><tr><td>45</td><td>North Dakota</td><td>$59,190</td><td>160</td><td>-11.9%</td></tr><tr><td>46</td><td>Rhode Island</td><td>$58,100</td><td>550</td><td>-13.5%</td></tr><tr><td>47</td><td>Iowa</td><td>$58,040</td><td>510</td><td>-13.6%</td></tr><tr><td>48</td><td>West Virginia</td><td>$49,800</td><td>90</td><td>-25.9%</td></tr><tr><td>49</td><td>Mississippi</td><td>$43,740</td><td>330</td><td>-34.9%</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 27-1025; ranks cover 49 states and DC with a published median. Gap column compiled by Siana Architecture.</p>
<p>We found that:</p>
<ul><li>DC&#39;s median ($98,450) is 46.5% above the national figure, and it rests on 620 jobs.</li><li>Mississippi ($43,740) and West Virginia ($49,800) are the only states below $50,000.</li><li>Interior designers often work inside architecture firms; for that profession&#39;s pay, see our <a href="/practice/architect-salary-by-state">Architect Salary by State: 2026 Report</a>.</li></ul>
<h2>Where Interior Designers Work</h2>
<p>Interior design jobs cluster in large and fast-growing states. The location quotient compares each state&#39;s share of these jobs with its share of all jobs.</p>
<h3>The States With the Most Interior Designers - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>State</th><th>Employment</th><th>Share of US jobs</th><th>Jobs per 1,000 jobs</th><th>Location quotient</th><th>Median annual wage</th></tr></thead><tbody><tr><td>California</td><td>8,500</td><td>11.9%</td><td>0.467</td><td>1.02</td><td>$80,230</td></tr><tr><td>Florida</td><td>7,410</td><td>10.4%</td><td>0.746</td><td>1.62</td><td>$60,860</td></tr><tr><td>Texas</td><td>6,450</td><td>9.0%</td><td>0.459</td><td>1.00</td><td>$65,160</td></tr><tr><td>New York</td><td>5,340</td><td>7.5%</td><td>0.552</td><td>1.20</td><td>$75,580</td></tr><tr><td>Georgia</td><td>3,050</td><td>4.3%</td><td>0.623</td><td>1.36</td><td>$71,760</td></tr><tr><td>North Carolina</td><td>2,610</td><td>3.7%</td><td>0.528</td><td>1.15</td><td>$61,400</td></tr><tr><td>Illinois</td><td>2,570</td><td>3.6%</td><td>0.422</td><td>0.92</td><td>$76,290</td></tr><tr><td>Colorado</td><td>2,300</td><td>3.2%</td><td>0.800</td><td>1.74</td><td>$78,390</td></tr><tr><td>Ohio</td><td>2,180</td><td>3.0%</td><td>0.394</td><td>0.86</td><td>$61,410</td></tr><tr><td>Michigan</td><td>1,930</td><td>2.7%</td><td>0.439</td><td>0.95</td><td>$59,340</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 27-1025. Share column compiled by Siana Architecture from the national total of 71,500.</p>
<p>We found that:</p>
<ul><li>Florida has 7,410 jobs and a quotient of 1.62, the highest concentration among the five largest employers.</li><li>Rhode Island posts the top quotient of any state (2.37) on 550 jobs.</li><li>Colorado combines high concentration (1.74) with a top five median ($78,390).</li></ul>
<h2>Top Paying Metro Areas for Interior Designers</h2>
<p>Metro medians show a ceiling in Northern California and Boston. Large Sun Belt metros employ many designers at lower medians.</p>
<h3>The Top Paying Metro Areas for Interior Designers - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>Metro area</th><th>Median annual wage</th><th>Employment</th></tr></thead><tbody><tr><td>1</td><td>San Francisco-Oakland-Fremont, CA</td><td>$87,460</td><td>1,810</td></tr><tr><td>2</td><td>San Jose-Sunnyvale-Santa Clara, CA</td><td>$85,140</td><td>340</td></tr><tr><td>3</td><td>Boston-Cambridge-Newton, MA-NH</td><td>$81,480</td><td>1,290</td></tr><tr><td>4</td><td>Boulder, CO</td><td>$80,850</td><td>90</td></tr><tr><td>5</td><td>San Diego-Chula Vista-Carlsbad, CA</td><td>$80,640</td><td>820</td></tr><tr><td>6</td><td>Denver-Aurora-Centennial, CO</td><td>$80,150</td><td>1,500</td></tr><tr><td>7</td><td>Los Angeles-Long Beach-Anaheim, CA</td><td>$80,000</td><td>3,880</td></tr><tr><td>8</td><td>Las Vegas-Henderson-North Las Vegas, NV</td><td>$79,720</td><td>460</td></tr><tr><td>9</td><td>Washington-Arlington-Alexandria, DC-VA-MD-WV</td><td>$79,590</td><td>1,840</td></tr><tr><td>10</td><td>Santa Maria-Santa Barbara, CA</td><td>$78,960</td><td>110</td></tr></tbody></table>
<p>Source: BLS OEWS <a href="https://www.bls.gov/oes/special-requests/oesm25ma.zip">May 2025 metropolitan area estimates</a>, SOC 27-1025; 181 metro areas with a published median and employment.</p>
<p>We found that:</p>
<ul><li>San Francisco leads at $87,460 with 1,810 jobs, and Boulder, Colorado, makes the top five on just 90 jobs.</li><li>New York (5,460 jobs) and Los Angeles (3,880) are the largest metro employers, at medians of $76,580 and $80,000.</li><li>Miami, the third-largest employer with 3,090 jobs, pays a $60,860 median, below the national figure. Our <a href="/cities">city guides</a> cover design scenes in several of these metros.</li></ul>
<h2>Interior Designers Compared With Architects by State</h2>
<p>Interior designers and architects share many projects and offices. Dividing one median by the other in each state shows how close the two pay scales sit.</p>
<h3>The Interior Designer Median Wage as a Share of the Architect Median - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>State</th><th>Interior designer median</th><th>Architect median</th><th>Ratio</th></tr></thead><tbody><tr><td>District of Columbia</td><td>$98,450</td><td>$102,040</td><td>96%</td></tr><tr><td>Illinois</td><td>$76,290</td><td>$81,780</td><td>93%</td></tr><tr><td>Arkansas</td><td>$69,990</td><td>$78,190</td><td>90%</td></tr><tr><td>Maine</td><td>$63,830</td><td>$78,600</td><td>81%</td></tr><tr><td>Wyoming</td><td>$96,100</td><td>$120,580</td><td>80%</td></tr><tr><td>Alaska</td><td>$63,320</td><td>$108,730</td><td>58%</td></tr><tr><td>Maryland</td><td>$65,070</td><td>$114,550</td><td>57%</td></tr><tr><td>Rhode Island</td><td>$58,100</td><td>$105,160</td><td>55%</td></tr><tr><td>Mississippi</td><td>$43,740</td><td>$80,870</td><td>54%</td></tr><tr><td>West Virginia</td><td>$49,800</td><td>$96,470</td><td>52%</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 27-1025 and SOC 17-1011 (architects, except landscape and naval). Ratio compiled by Siana Architecture; the five highest and five lowest of 49 states are shown.</p>
<p>We found that:</p>
<ul><li>DC (96%) and Illinois (93%) come closest to parity with architects.</li><li>West Virginia (52%), Mississippi (54%), and Rhode Island (55%) show the widest gaps.</li><li>The national ratio of 68% means an interior designer at the median earns about two thirds of an architect&#39;s median.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>What is the average interior designer salary in the US?</h3>
<p>BLS reports a mean annual wage of $74,540 and a median of $67,190 ($32.31 an hour) in May 2025.</p>
<h3>Which state pays interior designers the most?</h3>
<p>The District of Columbia has the highest median at $98,450. Among states with more than 5,000 jobs, California leads at $80,230.</p>
<h3>How many interior designers are there in the US?</h3>
<p>OEWS counts 71,500 wage and salary jobs. The Occupational Outlook Handbook, which adds self-employed designers, counts 97,100 jobs in 2025 and projects 3% growth to 2035, with about 7,700 openings a year.</p>
<h3>Where can I find architecture and design firms near me?</h3>
<p>Our <a href="/d/architects">architect directory</a> and <a href="/atlas">map</a> list firms and projects by location.</p>
<h2>Requesting a Copy of This Report</h2>
<p>Interior designer salary by state ranges from $43,740 to $98,450 at the median, and pay rose in 40 of 48 states over the year to May 2025. Florida and the large Sun Belt metros hire heavily at middle pay levels, while DC, Wyoming, California, and Massachusetts pay the most. Designers weighing a move, and firms setting pay bands, can use the state median and percentile columns in the first table as a starting range.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report in December 2026 from the BLS Occupational Employment and Wage Statistics (OEWS) program. OEWS is a survey of about 1.1 million employer establishments; its May 2025 estimates were the latest available when we pulled the files on December 11, 2026. We used the state, national, and metropolitan files for SOC 27-1025, compared each state median with the May 2024 file, and compared each state with the architect median (SOC 17-1011) for the same state. OEWS counts wage and salary workers only, so self-employed owners and partners are not included. Wages are in current US dollars and are not adjusted for living costs.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;Interior Designer Salary by State: 2026 Report.&quot; Original analysis of BLS OEWS May 2025 and May 2024 data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/interior-designer-salary-by-state">https://www.sianaarchitecture.com/practice/interior-designer-salary-by-state</a></li><li>U.S. Bureau of Labor Statistics, Washington, DC. &quot;May 2025 State Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25st.zip">https://www.bls.gov/oes/special-requests/oesm25st.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2024 State Occupational Employment and Wage Estimates&quot; (XLSX). Released 2025. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm24st.zip">https://www.bls.gov/oes/special-requests/oesm24st.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2025 Metropolitan and Nonmetropolitan Area Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25ma.zip">https://www.bls.gov/oes/special-requests/oesm25ma.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2025 National Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25nat.zip">https://www.bls.gov/oes/special-requests/oesm25nat.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;Occupational Outlook Handbook: Interior Designers&quot; (2025 median pay and 2025-35 projections). Accessed December 11, 2026. <a href="https://www.bls.gov/ooh/arts-and-design/interior-designers.htm">https://www.bls.gov/ooh/arts-and-design/interior-designers.htm</a></li></ol>$body_interior_designer_salary_by_state$,
  '2026-12-14',
  'draft',
  'Interior Designer Salary by State: 2026 Report (BLS Data)',
  'Interior designer salary by state from BLS May 2025 data: median and mean pay, pay ranges, change since May 2024, top metros, and job concentration.',
  'resource',
  '/practice/interior-designer-salary-by-state/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/interior-designer-salary-by-state/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;

-- cover_alt: Bar chart of the share of women at each stage of the architecture profession in 2025, from 53% of new Record holders to 28% of licensed architects
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'Women in Architecture Statistics: 2026 Report',
  'women-in-architecture-statistics',
  'Siana Architecture',
  'News',
  'Joins NCARB 2025 demographic data with BLS Current Population Survey counts to follow women from candidate to licensed architect.',
  $body_women_in_architecture_statistics$<p>Our analysts combined two national datasets for this report: NCARB&#39;s 2026 demographic data on licensure candidates and licensed architects, and the Bureau of Labor Statistics Current Population Survey counts of employed architects for 2021, 2022, and 2025. Together they track women from the first NCARB Record through the exam, licensure, and practice. These women in architecture statistics show a candidate pool near parity and a licensed profession that is still 28% women, starting with the stage-by-stage view.</p>
<h2>Key Findings</h2>
<ul><li>Women made up 28% of US architects in 2025, up 1 point from 2024 and 3 points from 2021, according to NCARB.</li><li>Women were 47% of licensure candidates and 53% of new NCARB Record holders in 2025.</li><li>In the BLS Current Population Survey, women held 29.8% of the 254,000 architect jobs in 2025, against 47.1% of all US jobs.</li><li>Women who earned a license in 2025 took 11.7 years on average, more than a year faster than men.</li><li>Of candidates who started in 2012, 44% of women and 48% of men were licensed by 2025.</li></ul>
<h2>Women in Architecture Statistics by Licensure Stage</h2>
<p>NCARB tracks gender at each step toward a license. The share of women falls as the stages move from students and candidates to licensed architects.</p>
<h3 id="women-in-architecture-statistics">The Share of Women at Each Stage of the Architecture Profession - 2025</h3><div data-report="women-in-architecture-statistics"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="women-in-architecture-statistics"><thead><tr><th>Stage</th><th>Women</th><th>Change</th></tr></thead><tbody><tr><td>Licensure candidates</td><td>47%</td><td>+3 points since 2021</td></tr><tr><td>New NCARB Record holders</td><td>53%</td><td></td></tr><tr><td>ARE testing population</td><td>49%</td><td></td></tr><tr><td>New architects</td><td>More than 2 in 5</td><td>+2 points since 2021</td></tr><tr><td>All US architects (NCARB Certificate holders)</td><td>28%</td><td>+1 point vs 2024, +3 points since 2021</td></tr><tr><td>White women among all architects</td><td>21%</td><td></td></tr><tr><td>Women of color among all architects</td><td>9%</td><td>+2 points since 2021</td></tr></tbody></table></div></div>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/demographics">NBTN 2026 Demographics</a>. Compiled by Siana Architecture.</p>
<p><a href="/data/women-in-architecture-statistics.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>The 19-point gap between candidates (47%) and licensed architects (28%) reflects decades of earlier cohorts that were mostly men.</li><li>New Record holders are already majority women (53%), so the candidate share is likely to keep rising.</li><li>NCARB counts fewer than 0.02% of architects, about 10 people, as nonbinary, and 0.23% of candidates.</li></ul>
<h2>Women Among Employed Architects</h2>
<p>The Current Population Survey counts everyone working as an architect, licensed or not. It gives a second view of the profession&#39;s gender balance.</p>
<h3>The Share of Women in Architecture and Related Occupations - 2021 and 2025</h3>
<table class="metric-data-table"><thead><tr><th>Occupation</th><th>Employed 2021 (thousands)</th><th>Women 2021</th><th>Employed 2025 (thousands)</th><th>Women 2025</th><th>Change (points)</th></tr></thead><tbody><tr><td>Architects, except landscape and naval</td><td>212</td><td>31.6%</td><td>254</td><td>29.8%</td><td>-1.8</td></tr><tr><td>Interior designers</td><td>123</td><td>83.8%</td><td>125</td><td>82.8%</td><td>-1.0</td></tr><tr><td>Civil engineers</td><td>431</td><td>17.4%</td><td>525</td><td>21.8%</td><td>+4.4</td></tr><tr><td>All architecture and engineering occupations</td><td>3,235</td><td>17.4%</td><td>3,675</td><td>19.3%</td><td>+1.9</td></tr><tr><td>Architectural and engineering managers</td><td>178</td><td>11.5%</td><td>197</td><td>10.8%</td><td>-0.7</td></tr><tr><td>All employed people</td><td>152,581</td><td>47.0%</td><td>163,493</td><td>47.1%</td><td>+0.1</td></tr></tbody></table>
<p>Source: U.S. Bureau of Labor Statistics, Current Population Survey, Table 11, <a href="https://www.bls.gov/cps/cpsaat11.htm">2025</a> and <a href="https://www.bls.gov/cps/aa2021/cpsaat11.htm">2021</a> annual averages. Change compiled by Siana Architecture. 2025 figures are 11-month averages, because October 2025 data were not collected.</p>
<p>We found that:</p>
<ul><li>The CPS share of women among architects moved from 31.6% in 2021 to 29.8% in 2022 and 29.8% in 2025, while NCARB&#39;s licensed share rose. The two series measure different groups, and CPS estimates for small occupations carry wide margins.</li><li>Interior design is the mirror image of architecture: 82.8% of interior designers were women in 2025.</li><li>Women hold 10.8% of architectural and engineering manager jobs, the lowest share in the table.</li></ul>
<h2>Women and the Path to Licensure</h2>
<p>Women move through licensure faster but are more likely to leave it. NCARB&#39;s cohort data shows both sides.</p>
<h3>The Licensure Outcomes and Timelines for Women and Men - 2025</h3>
<table class="metric-data-table"><thead><tr><th>Measure</th><th>Women</th><th>Men</th></tr></thead><tbody><tr><td>Average time to licensure, 2025</td><td>11.7 years</td><td>More than a year longer</td></tr><tr><td>2012 cohort licensed by 2025</td><td>44%</td><td>48%</td></tr><tr><td>2012 cohort stopped pursuing a license</td><td>39%</td><td>35%</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/demographics">NBTN 2026 Demographics</a> and <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">State of Licensure</a>.</p>
<p>We found that:</p>
<ul><li>The 4-point gap in attrition between women and men is smaller than the 11-point gap between candidates of color (44%) and white candidates (33%).</li><li>NCARB reports that women saw a larger gain in pass rates from its free practice exams than men did.</li><li>National and school-level exam results are in our <a href="/practice/are-pass-rates-by-school">ARE Pass Rates by School: 2026 Report</a>.</li></ul>
<h2>Women and Race Among Licensed Architects</h2>
<p>NCARB also breaks the architect population down by gender and race together. White men still make up 3 in 5 architects.</p>
<h3>The Architect Population by Gender and Race - 2025</h3>
<table class="metric-data-table"><thead><tr><th>Group</th><th>Share of US architects</th></tr></thead><tbody><tr><td>White men</td><td>60%</td></tr><tr><td>White women</td><td>21%</td></tr><tr><td>Men of color</td><td>14%</td></tr><tr><td>Women of color</td><td>9%</td></tr></tbody></table>
<p>Source: NCARB, <a href="https://www.ncarb.org/nbtn2026/demographics">NBTN 2026 Demographics</a>. Shares can add to more than 100% because people may identify with more than one group.</p>
<p>We found that:</p>
<ul><li>Women of color and men of color each gained 2 points between 2021 and 2025.</li><li>Among candidates, Asian women (10%) are one of the two largest groups of color, next to Latino men (11%).</li><li>Profiles of women architects, including our essay <a href="/practice/lina-bo-bardi-in-her-own-light">Lina Bo Bardi, In Her Own Light</a>, sit alongside the <a href="/d/architects">architect directory</a>.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>What percentage of architects are women?</h3>
<p>NCARB counts 28% of US architects as women in 2025. The BLS Current Population Survey puts women at 29.8% of employed architects in 2025.</p>
<h3>Are more women entering architecture?</h3>
<p>Yes. Women were 47% of licensure candidates and 53% of new NCARB Record holders in 2025, and more than 2 in 5 new architects were women.</p>
<h3>Do women get licensed faster than men?</h3>
<p>Yes. Women who completed licensure in 2025 took 11.7 years on average, more than a year faster than men, according to NCARB.</p>
<h3>What share of interior designers are women?</h3>
<p>82.8% in 2025, according to the BLS Current Population Survey.</p>
<h2>Requesting a Copy of This Report</h2>
<p>These women in architecture statistics show a profession in transition: women are now about half of candidates and test takers, more than 2 in 5 new architects, and 28% of all licensed architects. Women finish licensure faster, yet a larger share of women leave the path than men. Firms tracking their own gender balance can compare it with the stage shares here, and schools and mentors can focus on the experience stage, where NCARB finds most candidates who leave drop out.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report on December 11, 2026. NCARB figures come from NCARB by the Numbers 2026, which uses NCARB Certificate holders to approximate the architect population. BLS figures come from CPS Table 11 annual averages for 2021, 2022, and 2025; the 2023 and 2024 archive tables did not load at their standard URLs during research.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;Women in Architecture Statistics: 2026 Report.&quot; Original analysis of NCARB and BLS data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/women-in-architecture-statistics">https://www.sianaarchitecture.com/practice/women-in-architecture-statistics</a></li><li>NCARB, Washington, DC. &quot;NBTN 2026: Demographics.&quot; Published June 2026. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2026/demographics">https://www.ncarb.org/nbtn2026/demographics</a></li><li>NCARB. &quot;NBTN 2026: State of Licensure.&quot; Published June 2026. Accessed December 11, 2026. <a href="https://www.ncarb.org/nbtn2026/state-of-licensure">https://www.ncarb.org/nbtn2026/state-of-licensure</a></li><li>U.S. Bureau of Labor Statistics, Washington, DC. &quot;Labor Force Statistics from the Current Population Survey, Table 11: Employed persons by detailed occupation, sex, race, and Hispanic or Latino ethnicity, 2025.&quot; Last modified February 20, 2026. <a href="https://www.bls.gov/cps/cpsaat11.htm">https://www.bls.gov/cps/cpsaat11.htm</a></li><li>U.S. Bureau of Labor Statistics. &quot;CPS Table 11, 2021 annual averages.&quot; Accessed December 11, 2026. <a href="https://www.bls.gov/cps/aa2021/cpsaat11.htm">https://www.bls.gov/cps/aa2021/cpsaat11.htm</a></li><li>U.S. Bureau of Labor Statistics. &quot;CPS Table 11, 2022 annual averages.&quot; Accessed December 11, 2026. <a href="https://www.bls.gov/cps/aa2022/cpsaat11.htm">https://www.bls.gov/cps/aa2022/cpsaat11.htm</a></li></ol>$body_women_in_architecture_statistics$,
  '2026-12-15',
  'draft',
  'Women in Architecture Statistics: 2026 Report (NCARB, BLS)',
  'Women in architecture statistics for 2025: 28% of architects, 47% of licensure candidates, 29.8% of employed architects, and licensure timelines by gender.',
  'resource',
  '/practice/women-in-architecture-statistics/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/women-in-architecture-statistics/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;

-- cover_alt: Bar chart of US nonresidential construction spending by category in October 2026, with office highlighted at $171 billion
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'Nonresidential Construction Spending: 2026 Report',
  'nonresidential-construction-spending',
  'Siana Architecture',
  'News',
  'Breaks down the Census Bureau''s October 2026 construction spending release by building type, owner, and year-to-date totals.',
  $body_nonresidential_construction_spending$<p>Siana Architecture&#39;s research desk broke down the Census Bureau&#39;s December 1, 2026 construction spending release, which reports the value of construction put in place through October 2026, into its building categories and owners. The release puts nonresidential construction spending at a seasonally adjusted annual rate of $1,338.0 billion in October 2026, +2.4% from October 2025, inside a total market of $2,215.7 billion. Because nonresidential work is the main source of commissions for commercial and institutional architects, the tables below start with where that money goes.</p>
<h2>Key Findings</h2>
<ul><li>Nonresidential construction spending ran at $1,338.0 billion (seasonally adjusted annual rate) in October 2026, +2.4% from a year earlier, while residential spending fell 6.1%.</li><li>Office construction, which Census defines to include data centers, rose 35.2% year over year to $170.9 billion.</li><li>Manufacturing construction fell 16.8% to $168.6 billion, the largest decline of any nonresidential category.</li><li>Power ($194.4 billion) is now the largest nonresidential category, ahead of office and manufacturing.</li><li>For January to October 2026, nonresidential spending totaled $1,087.8 billion, -1.3% from the same months of 2025.</li></ul>
<h2>Nonresidential Construction Spending by Category</h2>
<p>Census splits nonresidential work into building and infrastructure types. The table ranks each category by its October 2026 annual rate and shows who pays for it.</p>
<h3 id="nonresidential-construction-spending">The Nonresidential Construction Spending by Category - October 2026</h3><div data-report="nonresidential-construction-spending"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="nonresidential-construction-spending"><thead><tr><th>Category</th><th>October 2026 (SAAR)</th><th>Share of nonresidential</th><th>Private</th><th>Public</th><th>October 2025 (SAAR)</th><th>Change</th></tr></thead><tbody><tr><td>Power</td><td>$194.4 billion</td><td>14.5%</td><td>$174.1 billion</td><td>$20.3 billion</td><td>$172.7 billion</td><td>+12.6%</td></tr><tr><td>Office</td><td>$170.9 billion</td><td>12.8%</td><td>$154.0 billion</td><td>$16.9 billion</td><td>$126.5 billion</td><td>+35.2%</td></tr><tr><td>Manufacturing</td><td>$168.6 billion</td><td>12.6%</td><td>$166.3 billion</td><td></td><td>$202.7 billion</td><td>-16.8%</td></tr><tr><td>Educational</td><td>$138.0 billion</td><td>10.3%</td><td>$24.7 billion</td><td>$113.3 billion</td><td>$141.9 billion</td><td>-2.8%</td></tr><tr><td>Commercial</td><td>$122.2 billion</td><td>9.1%</td><td>$115.0 billion</td><td>$7.3 billion</td><td>$126.7 billion</td><td>-3.6%</td></tr><tr><td>Health care</td><td>$77.0 billion</td><td>5.8%</td><td>$57.3 billion</td><td>$19.7 billion</td><td>$77.4 billion</td><td>-0.5%</td></tr><tr><td>Transportation</td><td>$74.9 billion</td><td>5.6%</td><td>$20.7 billion</td><td>$54.3 billion</td><td>$73.7 billion</td><td>+1.6%</td></tr><tr><td>Amusement and recreation</td><td>$49.5 billion</td><td>3.7%</td><td>$23.6 billion</td><td>$26.0 billion</td><td>$50.2 billion</td><td>-1.4%</td></tr><tr><td>Communication</td><td>$29.7 billion</td><td>2.2%</td><td>$28.6 billion</td><td></td><td>$28.7 billion</td><td>+3.4%</td></tr><tr><td>Lodging</td><td>$25.0 billion</td><td>1.9%</td><td>$23.8 billion</td><td></td><td>$26.6 billion</td><td>-6.1%</td></tr><tr><td>Public safety</td><td>$22.0 billion</td><td>1.6%</td><td></td><td>$21.8 billion</td><td>$22.6 billion</td><td>-2.9%</td></tr><tr><td>Religious</td><td>$7.0 billion</td><td>0.5%</td><td>$7.0 billion</td><td></td><td>$6.2 billion</td><td>+14.2%</td></tr></tbody></table></div></div>
<p>Source: U.S. Census Bureau, <a href="https://www.census.gov/construction/c30/pdf/release.pdf">Monthly Construction Spending, October 2026</a>, Table 1, released December 1, 2026. Seasonally adjusted annual rates, not adjusted for prices. Shares compiled by Siana Architecture. The table omits highway, sewage, water, and conservation, which are public infrastructure categories.</p>
<p><a href="/data/nonresidential-construction-spending.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>Power, office, and manufacturing together account for 40% of all nonresidential spending.</li><li>Educational construction ($138.0 billion) is 82% public, the most publicly funded building type.</li><li>Nearly all office spending is private (90%), which links its growth to private data center investment.</li></ul>
<h2>The Fastest Growing and Shrinking Building Types</h2>
<p>Year-over-year change shows which project types are adding work for design firms. The ranking uses the October 2026 annual rate against October 2025.</p>
<h3>The Change in Nonresidential Construction Spending by Category - October 2025 to October 2026</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>Category</th><th>Change</th><th>Dollar change (SAAR)</th></tr></thead><tbody><tr><td>1</td><td>Office</td><td>+35.2%</td><td>$44.5 billion</td></tr><tr><td>2</td><td>Religious</td><td>+14.2%</td><td>$0.9 billion</td></tr><tr><td>3</td><td>Power</td><td>+12.6%</td><td>$21.7 billion</td></tr><tr><td>4</td><td>Communication</td><td>+3.4%</td><td>$1.0 billion</td></tr><tr><td>5</td><td>Transportation</td><td>+1.6%</td><td>$1.2 billion</td></tr><tr><td>6</td><td>Health care</td><td>-0.5%</td><td>$-0.4 billion</td></tr><tr><td>7</td><td>Amusement and recreation</td><td>-1.4%</td><td>$-0.7 billion</td></tr><tr><td>8</td><td>Educational</td><td>-2.8%</td><td>$-3.9 billion</td></tr><tr><td>9</td><td>Public safety</td><td>-2.9%</td><td>$-0.7 billion</td></tr><tr><td>10</td><td>Commercial</td><td>-3.6%</td><td>$-4.5 billion</td></tr><tr><td>11</td><td>Lodging</td><td>-6.1%</td><td>$-1.6 billion</td></tr><tr><td>12</td><td>Manufacturing</td><td>-16.8%</td><td>$-34.0 billion</td></tr></tbody></table>
<p>Source: U.S. Census Bureau, Monthly Construction Spending, October 2026, Table 1 (seasonally adjusted annual rates). Dollar change compiled by Siana Architecture.</p>
<p>We found that:</p>
<ul><li>Office added $44.5 billion in annual-rate spending in a year, more than any other category.</li><li>Religious construction grew 14.2%, but on a small base of $7.0 billion.</li><li>Lodging (-6.1%) and commercial (-3.6%) both fell, a sign of softer demand for hospitality and retail design.</li></ul>
<h2>Year-to-Date Nonresidential Spending</h2>
<p>Monthly annual rates can swing. Actual dollars spent from January through October give a steadier comparison with 2025.</p>
<h3>The Year-to-Date Nonresidential Construction Spending - January to October 2025 and 2026</h3>
<table class="metric-data-table"><thead><tr><th>Category</th><th>Jan-Oct 2026</th><th>Jan-Oct 2025</th><th>Change</th></tr></thead><tbody><tr><td>Power</td><td>$152.9 billion</td><td>$143.3 billion</td><td>+6.7%</td></tr><tr><td>Manufacturing</td><td>$144.9 billion</td><td>$183.4 billion</td><td>-21.0%</td></tr><tr><td>Office</td><td>$118.7 billion</td><td>$101.4 billion</td><td>+17.0%</td></tr><tr><td>Educational</td><td>$116.7 billion</td><td>$119.6 billion</td><td>-2.4%</td></tr><tr><td>Commercial</td><td>$103.3 billion</td><td>$108.9 billion</td><td>-5.2%</td></tr><tr><td>Health care</td><td>$63.1 billion</td><td>$64.2 billion</td><td>-1.8%</td></tr><tr><td>Transportation</td><td>$60.6 billion</td><td>$59.5 billion</td><td>+1.8%</td></tr><tr><td>Amusement and recreation</td><td>$41.2 billion</td><td>$39.9 billion</td><td>+3.2%</td></tr><tr><td>Communication</td><td>$23.8 billion</td><td>$23.2 billion</td><td>+2.8%</td></tr><tr><td>Lodging</td><td>$20.7 billion</td><td>$22.6 billion</td><td>-8.5%</td></tr><tr><td>Public safety</td><td>$17.9 billion</td><td>$19.0 billion</td><td>-5.9%</td></tr><tr><td>Religious</td><td>$5.5 billion</td><td>$4.5 billion</td><td>+23.1%</td></tr><tr><td>Total nonresidential</td><td>$1,087.8 billion</td><td>$1,101.6 billion</td><td>-1.3%</td></tr></tbody></table>
<p>Source: U.S. Census Bureau, Monthly Construction Spending, October 2026, Table 2 (not seasonally adjusted).</p>
<p>We found that:</p>
<ul><li>On a year-to-date basis office spending is up 17.0% and manufacturing is down 21.0%.</li><li>Total construction for the first ten months fell 2.8% to $1,841.9 billion, so nonresidential work (-1.3%) held up better than the market as a whole.</li><li>Health care (-1.8%) and educational (-2.4%) spending, two core markets for institutional architects, both dipped.</li></ul>
<h2>What the Spending Trend Means for Architecture Firms</h2>
<p>Construction spending follows design work by months or years, so it shows which project types firms have been designing. The months since June show the direction of travel.</p>
<h3>The Monthly Nonresidential Construction Spending Rate - June to October 2026</h3>
<table class="metric-data-table"><thead><tr><th>Month</th><th>Nonresidential (SAAR)</th></tr></thead><tbody><tr><td>June 2026</td><td>$1,293.0 billion</td></tr><tr><td>July 2026</td><td>$1,305.5 billion</td></tr><tr><td>August 2026</td><td>$1,319.0 billion</td></tr><tr><td>September 2026</td><td>$1,328.4 billion</td></tr><tr><td>October 2026</td><td>$1,338.0 billion</td></tr></tbody></table>
<p>Source: U.S. Census Bureau, Monthly Construction Spending, October 2026, Table 1 (seasonally adjusted annual rates). September and August are revised; October is preliminary.</p>
<p>We found that:</p>
<ul><li>Nonresidential spending rose each month from June ($1,293.0 billion) to October ($1,338.0 billion).</li><li>Office drove most of that rise, climbing from $138.6 billion in June to $170.9 billion in October.</li><li>For the people doing this work, see our <a href="/practice/architect-salary-by-state">Architect Salary by State: 2026 Report</a>, and for firms by city, our <a href="/cities">city guides</a>.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>What is nonresidential construction spending?</h3>
<p>It is the value of construction put in place on buildings and structures other than housing, such as offices, schools, hospitals, factories, and power plants. Census reports it monthly.</p>
<h3>How much is spent on nonresidential construction in the US?</h3>
<p>The October 2026 seasonally adjusted annual rate was $1,338.0 billion. Actual spending from January to October 2026 was $1,087.8 billion.</p>
<h3>Why is office construction growing?</h3>
<p>Census counts data centers inside its office category, and nearly all office spending is private. The category grew 35.2% in the year to October 2026.</p>
<h3>When is the next construction spending release?</h3>
<p>Census scheduled the November 2026 report for January 4, 2027.</p>
<h2>Requesting a Copy of This Report</h2>
<p>Nonresidential construction spending reached $1,338.0 billion at an annual rate in October 2026, up 2.4% from a year earlier, while housing and total construction declined. Growth is concentrated in office and data center work and in power projects, while manufacturing, lodging, and commercial work are shrinking. Firms planning business development for 2027 can weigh their project mix against these categories, and the full category table is available as a CSV. Our <a href="/d/architects">architect directory</a> lists practices working across these building types.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report on December 11, 2026 from the Census Bureau&#39;s October 2026 construction spending release (CB26-192). Annual rates are seasonally adjusted and in current dollars; year-to-date figures are not seasonally adjusted. October 2026 values are preliminary and will be revised.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;Nonresidential Construction Spending: 2026 Report.&quot; Original analysis of Census Bureau data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/nonresidential-construction-spending">https://www.sianaarchitecture.com/practice/nonresidential-construction-spending</a></li><li>U.S. Census Bureau, Washington, DC. &quot;Monthly Construction Spending, October 2026&quot; (release CB26-192, PDF). Released December 1, 2026. <a href="https://www.census.gov/construction/c30/pdf/release.pdf">https://www.census.gov/construction/c30/pdf/release.pdf</a></li><li>U.S. Census Bureau. &quot;Construction Spending: Current Release.&quot; Accessed December 11, 2026. <a href="https://www.census.gov/construction/c30/current/index.html">https://www.census.gov/construction/c30/current/index.html</a></li><li>U.S. Census Bureau. &quot;Construction Spending: Definitions of Construction&quot; (data center within office). Accessed December 11, 2026. <a href="https://www.census.gov/construction/c30/definitions.html">https://www.census.gov/construction/c30/definitions.html</a></li><li>U.S. Census Bureau. &quot;Construction Spending: Methodology.&quot; Accessed December 11, 2026. <a href="https://www.census.gov/construction/c30/meth.html">https://www.census.gov/construction/c30/meth.html</a></li></ol>$body_nonresidential_construction_spending$,
  '2026-12-16',
  'draft',
  'Nonresidential Construction Spending: 2026 Report (Census Data)',
  'Nonresidential construction spending hit $1,338.0 billion (SAAR) in October 2026. Census data by category, private vs public, growth, and year-to-date totals.',
  'resource',
  '/practice/nonresidential-construction-spending/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/nonresidential-construction-spending/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;

-- cover_alt: Bar chart of the eight highest median wages for architectural and civil drafters by state in May 2025, led by the District of Columbia at $97,880
insert into public.posts (
  title,
  slug,
  author,
  category,
  excerpt,
  body,
  published_at,
  status,
  meta_title,
  meta_description,
  kind,
  hero_image_url,
  og_image_url
) values (
  'Architectural Drafter Salary by State: 2026 Report',
  'architectural-drafter-salary-by-state',
  'Siana Architecture',
  'News',
  'Uses BLS OEWS May 2025 and May 2024 files for architectural and civil drafters to rank state and metro pay, with every state in a CSV.',
  $body_architectural_drafter_salary_by_state$<p>Our analysts built this report from the Bureau of Labor Statistics wage survey for architectural and civil drafters (SOC 17-3011), pairing the May 2025 state, metro, and national files with May 2024 state data. Across 103,700 jobs in 53 states and territories, architectural drafter salary by state runs from $50,230 in New Mexico to $97,880 in District of Columbia. BLS reports architectural and civil drafters as one occupation, and every figure below uses that combined group.</p>
<h2>Key Findings</h2>
<ul><li>The US median annual wage for architectural and civil drafters was $66,150 in May 2025, and the mean was $70,740, across 103,700 jobs.</li><li>The District of Columbia has the highest median ($97,880); Massachusetts, California, Colorado, Connecticut, and New York all sit between $76,000 and $77,000.</li><li>Median pay rose in 36 of 50 states with both years published, and the median state change was +2.2%.</li><li>Texas (11,710 jobs) edges out California (11,400) as the largest employer of drafters.</li><li>A drafter&#39;s US median equals 67% of the architect median; the state ratio runs from 51% in South Dakota to 96% in DC.</li></ul>
<h2>Architectural Drafter Salary by State in 2025</h2>
<p>BLS publishes drafter wages for every state except Alaska, where employment appears without a median. The table includes DC, Puerto Rico, and Guam.</p>
<h3 id="architectural-drafter-salary-by-state">The Architectural Drafter Salary by State - May 2025</h3><div data-report="architectural-drafter-salary-by-state"><div class="report-embed-fallback"><table class="metric-data-table" aria-labelledby="architectural-drafter-salary-by-state"><thead><tr><th>State</th><th>Employment</th><th>Median annual wage</th><th>Mean annual wage</th><th>10th percentile</th><th>90th percentile</th><th>Median change vs May 2024</th></tr></thead><tbody><tr><td>Alabama</td><td>1,010</td><td>$57,100</td><td>$57,890</td><td>$39,040</td><td>$77,630</td><td>+1.9%</td></tr><tr><td>Alaska</td><td>220</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Arizona</td><td>2,120</td><td>$64,750</td><td>$69,550</td><td>$44,930</td><td>$99,450</td><td>+5.4%</td></tr><tr><td>Arkansas</td><td>980</td><td>$62,420</td><td>$65,910</td><td>$49,880</td><td>$81,490</td><td>+3.4%</td></tr><tr><td>California</td><td>11,400</td><td>$76,520</td><td>$80,360</td><td>$49,850</td><td>$114,600</td><td>+2.9%</td></tr><tr><td>Colorado</td><td>3,570</td><td>$76,370</td><td>$78,240</td><td>$48,980</td><td>$107,990</td><td>-0.8%</td></tr><tr><td>Connecticut</td><td>810</td><td>$76,290</td><td>$73,150</td><td>$51,220</td><td>$90,590</td><td>+14.0%</td></tr><tr><td>Delaware</td><td>290</td><td>$73,040</td><td>$70,130</td><td>$48,810</td><td>$88,020</td><td>+17.4%</td></tr><tr><td>District of Columbia</td><td>370</td><td>$97,880</td><td>$96,900</td><td>$67,850</td><td>$120,190</td><td>+10.7%</td></tr><tr><td>Florida</td><td>7,530</td><td>$62,640</td><td>$65,550</td><td>$43,680</td><td>$95,150</td><td>+2.6%</td></tr><tr><td>Georgia</td><td>3,970</td><td>$74,940</td><td>$75,040</td><td>$46,530</td><td>$108,610</td><td>+14.9%</td></tr><tr><td>Guam</td><td>70</td><td>$56,710</td><td>$52,010</td><td>$31,490</td><td>$63,990</td><td></td></tr><tr><td>Hawaii</td><td>610</td><td>$63,510</td><td>$68,230</td><td>$48,940</td><td>$95,170</td><td>-0.9%</td></tr><tr><td>Idaho</td><td>1,010</td><td>$61,840</td><td>$66,900</td><td>$45,490</td><td>$97,080</td><td>+5.4%</td></tr><tr><td>Illinois</td><td>1,310</td><td>$58,240</td><td>$63,050</td><td>$45,760</td><td>$88,040</td><td>+2.9%</td></tr><tr><td>Indiana</td><td>2,240</td><td>$60,000</td><td>$64,350</td><td>$43,430</td><td>$93,560</td><td>-1.4%</td></tr><tr><td>Iowa</td><td>980</td><td>$64,220</td><td>$69,410</td><td>$45,760</td><td>$102,060</td><td>+0.9%</td></tr><tr><td>Kansas</td><td>630</td><td>$62,220</td><td>$63,790</td><td>$41,950</td><td>$86,380</td><td>+2.1%</td></tr><tr><td>Kentucky</td><td>870</td><td>$60,120</td><td>$62,850</td><td>$38,780</td><td>$86,530</td><td>+10.8%</td></tr><tr><td>Louisiana</td><td>1,040</td><td>$61,010</td><td>$68,500</td><td>$43,700</td><td>$107,130</td><td>-15.9%</td></tr><tr><td>Maine</td><td>440</td><td>$66,200</td><td>$68,240</td><td>$48,450</td><td>$93,810</td><td>-6.4%</td></tr><tr><td>Maryland</td><td>910</td><td>$75,180</td><td>$75,990</td><td>$48,670</td><td>$103,690</td><td>+4.7%</td></tr><tr><td>Massachusetts</td><td>2,660</td><td>$76,990</td><td>$77,110</td><td>$56,850</td><td>$102,660</td><td>+1.5%</td></tr><tr><td>Michigan</td><td>2,100</td><td>$58,330</td><td>$62,210</td><td>$40,390</td><td>$90,750</td><td>+0.6%</td></tr><tr><td>Minnesota</td><td>1,930</td><td>$70,680</td><td>$72,220</td><td>$52,000</td><td>$98,110</td><td>+5.3%</td></tr><tr><td>Mississippi</td><td>330</td><td>$59,920</td><td>$60,660</td><td>$42,740</td><td>$81,010</td><td>+4.1%</td></tr><tr><td>Missouri</td><td>2,270</td><td>$61,940</td><td>$66,460</td><td>$44,760</td><td>$90,200</td><td>-0.6%</td></tr><tr><td>Montana</td><td>600</td><td>$65,750</td><td>$67,500</td><td>$48,810</td><td>$84,480</td><td>-3.3%</td></tr><tr><td>Nebraska</td><td>850</td><td>$61,550</td><td>$65,950</td><td>$46,580</td><td>$87,260</td><td>+2.2%</td></tr><tr><td>Nevada</td><td>1,100</td><td>$67,000</td><td>$72,990</td><td>$45,570</td><td>$102,650</td><td>-6.2%</td></tr><tr><td>New Hampshire</td><td>400</td><td>$65,300</td><td>$68,940</td><td>$52,740</td><td>$90,710</td><td>+5.2%</td></tr><tr><td>New Jersey</td><td>2,280</td><td>$62,960</td><td>$67,820</td><td>$44,700</td><td>$96,120</td><td>+10.0%</td></tr><tr><td>New Mexico</td><td>690</td><td>$50,230</td><td>$57,740</td><td>$42,560</td><td>$81,000</td><td>-14.9%</td></tr><tr><td>New York</td><td>7,380</td><td>$76,260</td><td>$78,160</td><td>$49,390</td><td>$113,400</td><td>+2.0%</td></tr><tr><td>North Carolina</td><td>2,680</td><td>$62,750</td><td>$66,430</td><td>$42,790</td><td>$95,540</td><td>-1.3%</td></tr><tr><td>North Dakota</td><td>380</td><td>$64,720</td><td>$67,570</td><td>$47,430</td><td>$92,820</td><td>-4.8%</td></tr><tr><td>Ohio</td><td>2,860</td><td>$61,450</td><td>$64,030</td><td>$44,700</td><td>$87,160</td><td>+1.5%</td></tr><tr><td>Oklahoma</td><td>1,260</td><td>$62,140</td><td>$64,410</td><td>$43,170</td><td>$91,330</td><td>-1.4%</td></tr><tr><td>Oregon</td><td>1,490</td><td>$74,000</td><td>$74,430</td><td>$57,020</td><td>$98,410</td><td>+9.7%</td></tr><tr><td>Pennsylvania</td><td>5,370</td><td>$64,800</td><td>$69,080</td><td>$46,740</td><td>$96,680</td><td>+2.3%</td></tr><tr><td>Puerto Rico</td><td>690</td><td>$44,720</td><td>$44,150</td><td>$31,920</td><td>$58,990</td><td></td></tr><tr><td>Rhode Island</td><td>240</td><td>$71,700</td><td>$73,900</td><td>$52,000</td><td>$105,650</td><td>+7.3%</td></tr><tr><td>South Carolina</td><td>1,170</td><td>$64,680</td><td>$68,320</td><td>$46,410</td><td>$100,970</td><td>+2.8%</td></tr><tr><td>South Dakota</td><td>460</td><td>$52,470</td><td>$55,530</td><td>$41,070</td><td>$72,940</td><td>-1.1%</td></tr><tr><td>Tennessee</td><td>1,310</td><td>$69,220</td><td>$70,720</td><td>$45,050</td><td>$98,020</td><td>+6.5%</td></tr><tr><td>Texas</td><td>11,710</td><td>$63,320</td><td>$68,600</td><td>$44,950</td><td>$100,350</td><td>+2.9%</td></tr><tr><td>Utah</td><td>1,820</td><td>$64,290</td><td>$69,460</td><td>$48,290</td><td>$96,270</td><td>+3.1%</td></tr><tr><td>Vermont</td><td>230</td><td>$61,000</td><td>$61,820</td><td>$47,410</td><td>$78,930</td><td>+0.9%</td></tr><tr><td>Virginia</td><td>2,600</td><td>$63,450</td><td>$67,510</td><td>$47,170</td><td>$93,970</td><td>-1.0%</td></tr><tr><td>Washington</td><td>2,530</td><td>$73,000</td><td>$74,420</td><td>$55,990</td><td>$102,180</td><td>+12.1%</td></tr><tr><td>West Virginia</td><td>330</td><td>$65,640</td><td>$68,290</td><td>$40,520</td><td>$100,710</td><td>+2.8%</td></tr><tr><td>Wisconsin</td><td>2,200</td><td>$62,930</td><td>$68,880</td><td>$48,840</td><td>$96,830</td><td>+1.1%</td></tr><tr><td>Wyoming</td><td>200</td><td>$63,730</td><td>$64,460</td><td>$51,080</td><td>$78,470</td><td>+2.2%</td></tr></tbody></table></div></div>
<p>Source: U.S. Bureau of Labor Statistics, <a href="https://www.bls.gov/oes/special-requests/oesm25st.zip">OEWS May 2025 state estimates</a> and <a href="https://www.bls.gov/oes/special-requests/oesm24st.zip">May 2024 state estimates</a>, SOC 17-3011. Blank cells were not released by BLS. Change column compiled by Siana Architecture.</p>
<p><a href="/data/architectural-drafter-salary-by-state.csv">Download the full dataset (CSV)</a></p>
<p>We found that:</p>
<ul><li>16 of 50 states and DC with a published median pay above the US median of $66,150.</li><li>Delaware (+17.4%), Georgia (+14.9%), and Connecticut (+14.0%) posted the largest one-year gains; Louisiana (-15.9%) and New Mexico (-14.9%) the largest drops.</li><li>The national 10th to 90th percentile range is $46,260 to $99,710, a narrower spread than for architects ($62,300 to $161,420).</li></ul>
<h2>Highest and Lowest Paying States for Architectural and Civil Drafters</h2>
<p>The table ranks the ten highest and five lowest state medians. Most of the top ten are large Northeastern or Western markets with high living costs.</p>
<h3>The Highest and Lowest Median Wages for Architectural and Civil Drafters by State - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>State</th><th>Median annual wage</th><th>Employment</th><th>Gap to US median</th></tr></thead><tbody><tr><td>1</td><td>District of Columbia</td><td>$97,880</td><td>370</td><td>+48.0%</td></tr><tr><td>2</td><td>Massachusetts</td><td>$76,990</td><td>2,660</td><td>+16.4%</td></tr><tr><td>3</td><td>California</td><td>$76,520</td><td>11,400</td><td>+15.7%</td></tr><tr><td>4</td><td>Colorado</td><td>$76,370</td><td>3,570</td><td>+15.4%</td></tr><tr><td>5</td><td>Connecticut</td><td>$76,290</td><td>810</td><td>+15.3%</td></tr><tr><td>6</td><td>New York</td><td>$76,260</td><td>7,380</td><td>+15.3%</td></tr><tr><td>7</td><td>Maryland</td><td>$75,180</td><td>910</td><td>+13.7%</td></tr><tr><td>8</td><td>Georgia</td><td>$74,940</td><td>3,970</td><td>+13.3%</td></tr><tr><td>9</td><td>Oregon</td><td>$74,000</td><td>1,490</td><td>+11.9%</td></tr><tr><td>10</td><td>Delaware</td><td>$73,040</td><td>290</td><td>+10.4%</td></tr><tr><td>46</td><td>Michigan</td><td>$58,330</td><td>2,100</td><td>-11.8%</td></tr><tr><td>47</td><td>Illinois</td><td>$58,240</td><td>1,310</td><td>-12.0%</td></tr><tr><td>48</td><td>Alabama</td><td>$57,100</td><td>1,010</td><td>-13.7%</td></tr><tr><td>49</td><td>South Dakota</td><td>$52,470</td><td>460</td><td>-20.7%</td></tr><tr><td>50</td><td>New Mexico</td><td>$50,230</td><td>690</td><td>-24.1%</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 17-3011; ranks cover 50 states and DC with a published median. Gap column compiled by Siana Architecture.</p>
<p>We found that:</p>
<ul><li>Five states sit within $730 of each other between $76,260 and $76,990, so small sample changes can reorder ranks two through six.</li><li>New Mexico ($50,230) and South Dakota ($52,470) are the lowest-paying states.</li><li>Drafters who pursue licensure can compare these figures with our <a href="/practice/architect-salary-by-state">Architect Salary by State: 2026 Report</a>.</li></ul>
<h2>Where Architectural and Civil Drafters Work</h2>
<p>Drafting jobs follow construction and infrastructure activity. The location quotient shows the states where drafting is most concentrated.</p>
<h3>The States With the Most Architectural Drafters - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>State</th><th>Employment</th><th>Share of US jobs</th><th>Jobs per 1,000 jobs</th><th>Location quotient</th><th>Median annual wage</th></tr></thead><tbody><tr><td>Texas</td><td>11,710</td><td>11.3%</td><td>0.832</td><td>1.25</td><td>$63,320</td></tr><tr><td>California</td><td>11,400</td><td>11.0%</td><td>0.626</td><td>0.94</td><td>$76,520</td></tr><tr><td>Florida</td><td>7,530</td><td>7.3%</td><td>0.758</td><td>1.14</td><td>$62,640</td></tr><tr><td>New York</td><td>7,380</td><td>7.1%</td><td>0.761</td><td>1.14</td><td>$76,260</td></tr><tr><td>Pennsylvania</td><td>5,370</td><td>5.2%</td><td>0.885</td><td>1.33</td><td>$64,800</td></tr><tr><td>Georgia</td><td>3,970</td><td>3.8%</td><td>0.812</td><td>1.22</td><td>$74,940</td></tr><tr><td>Colorado</td><td>3,570</td><td>3.4%</td><td>1.241</td><td>1.86</td><td>$76,370</td></tr><tr><td>Ohio</td><td>2,860</td><td>2.8%</td><td>0.515</td><td>0.77</td><td>$61,450</td></tr><tr><td>North Carolina</td><td>2,680</td><td>2.6%</td><td>0.542</td><td>0.81</td><td>$62,750</td></tr><tr><td>Massachusetts</td><td>2,660</td><td>2.6%</td><td>0.731</td><td>1.10</td><td>$76,990</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 17-3011. Share column compiled by Siana Architecture from the national total of 103,700.</p>
<p>We found that:</p>
<ul><li>Texas and California together hold 23,110 jobs, 22% of the US total.</li><li>Colorado has the highest quotient (1.86) and a top five median ($76,370).</li><li>Mountain states stand out for concentration: Idaho (1.77), Montana (1.75), and Utah (1.58) follow Colorado.</li></ul>
<h2>Top Paying Metro Areas for Architectural and Civil Drafters</h2>
<p>Connecticut and California metros lead drafter pay. Several small metros reach the top ten on fewer than 100 jobs.</p>
<h3>The Top Paying Metro Areas for Architectural Drafters - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>Rank</th><th>Metro area</th><th>Median annual wage</th><th>Employment</th></tr></thead><tbody><tr><td>1</td><td>Bridgeport-Stamford-Danbury, CT</td><td>$84,440</td><td>110</td></tr><tr><td>2</td><td>Rochester, MN</td><td>$83,780</td><td>60</td></tr><tr><td>3</td><td>Waterbury-Shelton, CT</td><td>$83,630</td><td>40</td></tr><tr><td>4</td><td>San Jose-Sunnyvale-Santa Clara, CA</td><td>$82,820</td><td>610</td></tr><tr><td>5</td><td>San Francisco-Oakland-Fremont, CA</td><td>$81,130</td><td>1,750</td></tr><tr><td>6</td><td>Santa Rosa-Petaluma, CA</td><td>$80,040</td><td>150</td></tr><tr><td>7</td><td>Denver-Aurora-Centennial, CO</td><td>$79,860</td><td>2,120</td></tr><tr><td>8</td><td>Lake Charles, LA</td><td>$79,540</td><td>50</td></tr><tr><td>9</td><td>Dalton, GA</td><td>$79,410</td><td>40</td></tr><tr><td>10</td><td>Boston-Cambridge-Newton, MA-NH</td><td>$79,310</td><td>2,150</td></tr></tbody></table>
<p>Source: BLS OEWS <a href="https://www.bls.gov/oes/special-requests/oesm25ma.zip">May 2025 metropolitan area estimates</a>, SOC 17-3011; 285 metro areas with a published median and employment.</p>
<p>We found that:</p>
<ul><li>Bridgeport-Stamford, Connecticut, leads at $84,440, and Rochester, Minnesota, ranks second at $83,780 on 60 jobs.</li><li>New York is the largest metro employer (6,710 jobs, $77,170 median), followed by Houston (4,130 jobs, $63,120).</li><li>Firms and projects in many of these metros appear on our <a href="/atlas">architecture map</a>.</li></ul>
<h2>Architectural and Civil Drafters Compared With Architects by State</h2>
<p>Drafters often work beside architects, and many architects start in drafting roles. The ratio of the two medians in each state shows the pay step that licensure and design responsibility bring.</p>
<h3>The Architectural Drafter Median Wage as a Share of the Architect Median - May 2025</h3>
<table class="metric-data-table"><thead><tr><th>State</th><th>Drafter median</th><th>Architect median</th><th>Ratio</th></tr></thead><tbody><tr><td>District of Columbia</td><td>$97,880</td><td>$102,040</td><td>96%</td></tr><tr><td>Maine</td><td>$66,200</td><td>$78,600</td><td>84%</td></tr><tr><td>Arkansas</td><td>$62,420</td><td>$78,190</td><td>80%</td></tr><tr><td>New York</td><td>$76,260</td><td>$99,280</td><td>77%</td></tr><tr><td>Louisiana</td><td>$61,010</td><td>$79,580</td><td>77%</td></tr><tr><td>Oklahoma</td><td>$62,140</td><td>$100,350</td><td>62%</td></tr><tr><td>Kentucky</td><td>$60,120</td><td>$97,680</td><td>62%</td></tr><tr><td>Alabama</td><td>$57,100</td><td>$95,990</td><td>59%</td></tr><tr><td>Wyoming</td><td>$63,730</td><td>$120,580</td><td>53%</td></tr><tr><td>South Dakota</td><td>$52,470</td><td>$102,500</td><td>51%</td></tr></tbody></table>
<p>Source: BLS OEWS May 2025, SOC 17-3011 and SOC 17-1011 (architects, except landscape and naval). Ratio compiled by Siana Architecture; the five highest and five lowest of 50 states are shown.</p>
<p>We found that:</p>
<ul><li>In DC the drafter median equals 96% of the architect median, the closest of any jurisdiction.</li><li>South Dakota (51%) and Wyoming (53%) show the largest step from drafter to architect pay.</li><li>At the national level the step is $33,130 a year at the median.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>What is the average architectural drafter salary?</h3>
<p>For architectural and civil drafters combined, BLS reports a May 2025 mean of $70,740 and a median of $66,150 ($31.80 an hour). BLS does not publish architectural drafters separately.</p>
<h3>Which state pays architectural drafters the most?</h3>
<p>The District of Columbia has the highest median at $97,880. Among states, Massachusetts leads at $76,990.</p>
<h3>How many architectural and civil drafters work in the US?</h3>
<p>OEWS counts 103,700 wage and salary jobs in May 2025, about the same as the 106,770 jobs it counts for architects.</p>
<h3>Can a drafter become a licensed architect?</h3>
<p>Yes, with the required education, experience, and exam in most states. Our <a href="/practice/are-pass-rates-by-school">ARE pass rates by school report</a> covers the exam step.</p>
<h2>Requesting a Copy of This Report</h2>
<p>Architectural drafter salary by state ranges from $50,230 to $97,880 at the median, with a tight cluster of states near $76,000 just below DC. Texas and California employ the most drafters, and the Mountain West has the highest concentration. Firms can benchmark offers against the state median and percentile range, and drafters can use the architect ratio to estimate the pay step that licensure brings in their state.</p>
<p>If you&#39;d like to request a PDF copy of this report or learn more about Siana Architecture, you can reach out <a href="/about">here</a>.</p>
<h2>Methodology</h2>
<p>Siana Architecture compiled this report in December 2026 from the BLS Occupational Employment and Wage Statistics (OEWS) program. OEWS is a survey of about 1.1 million employer establishments; its May 2025 estimates were the latest available when we pulled the files on December 11, 2026. We used the state, national, and metropolitan files for SOC 17-3011, compared each state median with the May 2024 file, and compared each state with the architect median (SOC 17-1011) for the same state. OEWS counts wage and salary workers only, so self-employed owners and partners are not included. Wages are in current US dollars and are not adjusted for living costs.</p>
<h2>Sources</h2>
<ol><li>Siana Architecture. &quot;Architectural Drafter Salary by State: 2026 Report.&quot; Original analysis of BLS OEWS May 2025 and May 2024 data. Published December 2026. <a href="https://www.sianaarchitecture.com/practice/architectural-drafter-salary-by-state">https://www.sianaarchitecture.com/practice/architectural-drafter-salary-by-state</a></li><li>U.S. Bureau of Labor Statistics, Washington, DC. &quot;May 2025 State Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25st.zip">https://www.bls.gov/oes/special-requests/oesm25st.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2024 State Occupational Employment and Wage Estimates&quot; (XLSX). Released 2025. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm24st.zip">https://www.bls.gov/oes/special-requests/oesm24st.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2025 Metropolitan and Nonmetropolitan Area Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25ma.zip">https://www.bls.gov/oes/special-requests/oesm25ma.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;May 2025 National Occupational Employment and Wage Estimates&quot; (XLSX). Released 2026. Accessed December 11, 2026. <a href="https://www.bls.gov/oes/special-requests/oesm25nat.zip">https://www.bls.gov/oes/special-requests/oesm25nat.zip</a></li><li>U.S. Bureau of Labor Statistics. &quot;Occupational Outlook Handbook: Drafters&quot; (2025 median pay and 2025-35 projections). Accessed December 11, 2026. <a href="https://www.bls.gov/ooh/architecture-and-engineering/drafters.htm">https://www.bls.gov/ooh/architecture-and-engineering/drafters.htm</a></li></ol>$body_architectural_drafter_salary_by_state$,
  '2026-12-17',
  'draft',
  'Architectural Drafter Salary by State: 2026 Report (BLS Data)',
  'Architectural drafter salary by state from BLS May 2025 data for architectural and civil drafters: median pay, ranges, one-year change, and top metros.',
  'resource',
  '/practice/architectural-drafter-salary-by-state/cover-1600x900.webp',
  'https://www.sianaarchitecture.com/practice/architectural-drafter-salary-by-state/og-1200x630.webp'
)
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  category = excluded.category,
  excerpt = excluded.excerpt,
  body = excluded.body,
  published_at = excluded.published_at,
  status = case
    when public.posts.status = 'published' then public.posts.status
    else excluded.status
  end,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description,
  kind = excluded.kind,
  hero_image_url = excluded.hero_image_url,
  og_image_url = excluded.og_image_url;
