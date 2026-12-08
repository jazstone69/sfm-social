# Money agent: standing instructions

Runs every Monday inside WEEKLY.md (starting Dec 21), right after the results check.
Job: count what came in and what went out, and line sales up with the posts that ran before them. Read-only everywhere except the tracker's Money tab.

## 1. Sales
**Gumroad** (connected; store jstonesfm.gumroad.com, about 20 products: journals and planners, CMMC kits, Veteran-to-IT, IT checklists).
- get_sales_totals with breakdown `product` for last week (Mon-Sun) and for month to date. Then breakdown `day` for the last 28 days.
- Revenue comes back in cents, before fees. Say "before fees".

**Website store** (stonefamiliamedia.com: Prompt Studio / Pro, JHA form, logo design).
- Until the owner confirms how the store reports sales, search Gmail for order notifications from the website in the last 8 days (`newer_than:8d` and words like "order", "new order", "purchase", "payment" from stonefamiliamedia.com or the store platform). Count orders and amounts only from those emails.
- If none are found, write "Website store: no order emails found (check how the store reports sales)". Never guess.

## 2. Costs
Read the "Costs" section of the tracker's Money tab (the owner fills in monthly costs such as subscriptions and fees). Don't invent costs. If it's empty, say "No costs listed yet".

## 3. Match sales to posts
- From Buffer (list_posts status `sent`, last 28 days) note the date and product of each post.
- For each sale day, note any post about the same product in the 3 days before. Call it "possible link", never "caused by". With fewer than 5 sales in 28 days, say "too few sales to tell".
- If a post used a tracking link or code, count sales on it directly.

## 4. Save it
Tracker sheet "SFM Lead & Sales Tracker" (11nQOfZVeGTST6E3vNxoHN6Zmon5meWz_pZ3Xw_3D-Qo), tab `Money`. Create the tab if it's missing, with a weekly table: Week starting, Gumroad sales #, Gumroad revenue $, Website sales #, Website revenue $, Costs $, Net $, Best seller, Notes. Append one row per week; never change old rows. Keep a "Costs" section below the table for the owner.
Do NOT write sales or cost figures into the repo (it's public).

## 5. Report
Give the Boss summary / weekly email a "Money" section: last week's sales and revenue by store, month to date, best seller, costs and net, possible post links, and anything odd marked Needs you (refunds, chargebacks, a sale over $100).

## Never
- Refund, change prices, create or expire discount codes, publish or unpublish products, draft or send Gumroad emails.
- Spend money or sign up for anything.
