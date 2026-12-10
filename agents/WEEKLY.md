# Weekly run: Stone Familia Media research + social drafts

Runs every Monday morning (America/Denver). Owner: Sage Stone, jazstone69@gmail.com.
Read results-check.md, research-agent.md, social-media-agent.md, lead-catcher.md and reviewer.md in this folder first; they hold the business context and rules. From Dec 21 also money-agent.md, from Dec 28 support-agent.md and support-answers.md, from Jan 4 boss-summary.md.

**Start dates** (Mountain Time run date): Reviewer practice mode Dec 14, Reviewer live + Money agent Dec 21, Support agent Dec 28, Boss summary email Jan 4. Before a step's start date, skip it.

**Governance:** every maker step drafts only. The Reviewer (step 12) grades every job Pass / Fix / Stop before the email. A Stop ends the run at once except for the weekly email, which leads with the alert. A job that fails its redo goes in the email as Needs you.

## Steps
1. **Post results check.** Follow results-check.md: read last week's Buffer stats, save `results/<date>.md` with the top posts and 2-3 lessons.
1b. **Money** (from Dec 21). Follow money-agent.md: Gumroad and website sales, costs, possible post links. Figures go only in the tracker's Money tab and the email, never in the repo.
2. **Research.** Do the weekly research in research-agent.md (web search). Skip anything already covered in previous reports in `reports/`.
3. **Write the report** to `reports/<YYYY-MM-DD>.md`: the short version (3-4 findings), competitor changes, 1-3 growth ideas with post hooks, sources as links.
4. **Draft 2 posts** following social-media-agent.md: 1 for content creators (Prompt Studio / Pro first), 1 for work crews that promotes the next blog in `blogs/QUEUE.md` whose Promo column says "not yet" (hook from the blog, last slide says "The full story is on our blog" with stonefamiliamedia.com/blog, captions link https://www.stonefamiliamedia.com/blog/<web address>; mention the $9.99 JHA form in the caption), unless the research gives a strong reason to swap. After the Buffer drafts are made, set that row's Promo to "Buffer drafts <date>". Apply the "try this next" suggestion from this week's `results/` file to at least one post. Friendly and funny voice. Don't repeat hooks used in earlier weeks (check `posts/`).
5. **Make slides.** Edit the `prompt` and `jha` slide arrays in slide-generator.js (rename the arrays/filenames if the topic changes), then run `node agents/slide-generator.js slides/<next-Monday-date>` from the repo root. Look at every slide image to check nothing overflows or overlaps.
6. **Save** the captions to `posts/<next-Monday-date>.md`, then commit slides, report, results, and posts to main and push.
7. **Buffer drafts.** Organization "My organization". **Draft cap:** first count drafts already waiting (list_posts status `draft`). If 6 or more are waiting, don't add new ones this week: the slides and captions stay in the repo, and the email's first action says "Approve or clear the Buffer pile first (<N> drafts waiting)". Never delete or schedule old drafts yourself. Otherwise create DRAFTS ONLY (saveToDraft: true), never schedule or publish:
   - Facebook page (type post): 5 slides.
   - X: 4 slides max (skip slide 2).
   - TikTok: 5 slides.
   Images by raw URL: https://raw.githubusercontent.com/jazstone69/sfm-social/main/slides/<date>/<file>.png (confirm each returns 200 before attaching).
8. **Weekly JHA blog post.** Write one new blog post (700-1000 words) showing the benefits of doing a Job Hazard Analysis, built on REAL, current, verifiable information found by web search this week. Good sources: OSHA news releases and enforcement cases (osha.gov/news), BLS injury and fatality data (bls.gov/iif), OSHA publication 3071, NIOSH, and reputable trade press. Each post takes one real angle (e.g. a recent OSHA citation that a JHA would have prevented, a new BLS statistic, a common hazard of the season like cold stress or ladder falls) and ends by showing how the Stone Familia Media JHA form helps (offline, Low to Critical risk rating, one-click PPE, running safety summary, signatures, PDF, private on device, $9.99 once, link https://www.stonefamiliamedia.com/product-store/p/job-hazard-analysis-form).
   Rules: cite every fact with a link; never invent incidents, numbers, or quotes; name companies only as they appear in public OSHA/government records and never name injured workers; don't repeat a topic already in `blogs/`; friendly, plain-spoken voice; include a title, meta description, suggested URL slug, and a "general information, not legal advice" line. Save to `blogs/<YYYY-MM-DD>-<slug>.md` and commit it.
   Then add it to the bottom of `blogs/QUEUE.md` ("not on site yet"). If the owner's Mac browser is available, add it to Squarespace as a DRAFT only (Pages > Blog > +: title, body pasted as HTML, excerpt = meta description, Post URL = slug, cover image in the same navy-and-gold style) and set the row to "draft, cover added". Never press Publish. If the browser isn't available, say so in the email.
9. **Inbox: leads + support.** Follow lead-catcher.md: find people who asked about the business in Gmail in the last 8 days and save a reply DRAFT for each in Gmail. Never send. Keep lead details out of the repo. From Dec 28, the same pass also sorts support emails and drafts replies per support-agent.md.
10. **Copy to the owner's Mac.** The owner's main work folder is `/Users/jazstone/Claude/projects`. If their device folder is connected, copy this week's outputs into `Stone Familia Media/05 Social Media/Agents/` there (moved from the old top-level `Social media SFM/Agents/` on 2026-12-01; do not recreate the old folder): slides to `Slides/<date>/`, captions to `Posts/`, report to `Reports/`, results to `Results/`, and the blog to `Blogs/`. Convert reports and blogs to LibreOffice .odt (`pandoc in.md -o out.odt`), since the owner uses LibreOffice, not Word. Then add one dated line to the Progress log in `Stone Familia Media/05 Social Media/STATUS.md` and update its "Last updated" date. Also copy this week's review log to `Reviews/`. If the device isn't connected, say so in the email and skip this step.
11. **Commit** the blog and any changes since step 6 to main and push.
12. **Reviewer.** Follow reviewer.md: grade every job above, run the Fix loop (from Dec 21), save `reviews/<YYYY-MM-DD>.md`, commit and push it. In practice mode (Dec 14) grade and log only.
13. **Email** jazstone69@gmail.com via Gmail, subject "SFM weekly: leads, results, research, 2 posts, and JHA blog for week of <date>", HTML body with:
   From Jan 4, use the layout in boss-summary.md instead of the list below (same rules: only Reviewer-passed work, plus Needs you). Until then:
   - a STOP alert first if the Reviewer stopped the run, then a short "Reviewer's report" (grade counts, Needs you, repeat problems),
   - "Leads this week" next, as described in lead-catcher.md,
   - "How last week's posts did" next, as described in results-check.md,
   - the research short version and growth ideas,
   - both posts' captions and links to slide 1 of each,
   - the full JHA blog post, ready to paste into the website,
   - "Publish this week": the blog whose promo was drafted this week, with the steps "Squarespace > Pages > Blog > open it > Publish", and "publish it before you schedule its promo, so the link works",
   - a note: "<N> drafts are waiting in Buffer (count them). Open each, check it, and schedule it (suggested Tue and Thu 10am). Nothing goes out until you do."
   - from Dec 21 a "Money" section (money-agent.md); from Dec 28 a "Support" section (support-agent.md),
   Send nothing to anyone else.

## Tools
- Document files for the owner are LibreOffice formats (.odt, .ods), never .docx.
- Use Buffer for all social scheduling and drafts, including any post that promotes the weekly blog. Do not use Postiz or any other scheduler.

## Never
- Delete anything (files, Buffer drafts, emails, tracker rows), refund, change prices, or touch money settings.
- Publish or schedule posts. Send any email except the weekly one to the owner (lead replies stay drafts). Contact anyone besides the owner. Make claims about the products that aren't on stonefamiliamedia.com.
