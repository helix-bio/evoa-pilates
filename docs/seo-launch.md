# EVOA launch: SEO, GEO and AEO plan

Site: https://www.evoapilates.com. Local business: Pilates studio, 4743 Banning, Houston, TX 77027.
Plan written 11 December 2026, from a render audit of every page, checks on the live site and the Next.js 16 docs.

SEO = being found in Google and Bing. GEO = being cited by AI answers (ChatGPT, Perplexity, AI Overviews, Copilot, Claude).
AEO = being the direct answer to a question.

**Status:** section 3 is done in the code and checked on a local build (11 December 2026). It reaches the live site once it is
committed, pushed and `COMING_SOON` is removed. Sections 4 and 5 are still open.

## 1. Where the site stood

| Area | Finding | Severity |
|---|---|---|
| Crawl | No `robots.txt`, no `sitemap.xml` (both 404 on live) | P0 |
| Crawl | Whole site redirects to `/coming-soon` (`COMING_SOON=1`) | P0, launch switch |
| Indexing | No canonical on any page except `/coming-soon` | P0 |
| Indexing | `/coming-soon` is indexed and would turn into a dead `noindex` page at launch | P0 |
| Indexing | `evoa-pilates.vercel.app` serves a duplicate of the site | P1 |
| Content in HTML | FAQ answers and class descriptions only exist after a click: crawlers saw one answer per page and one class description | P0 |
| On page | Titles like "About \| EVOA" carry no service or city. Three descriptions over 155 characters | P1 |
| On page | Home mentions "Pilates" twice and "Houston" twice | P1 |
| On page | Inner H1s are brand lines only ("Find your hour.") | P1 |
| Sharing | No share image, no Open Graph tags on any main page | P1 |
| Schema | No structured data on any main page | P1 |
| Trust | Bracket blanks in the Terms, "to be confirmed" phone, social links to platform home pages | P0 |
| Branding | The favicon was the default Vercel triangle, which Google would show beside every result | P0 |
| Speed | Below-the-fold images preloaded; several 600 to 800 KB JPGs | P2 |
| Images | Filenames with spaces and "ChatGPT Image ..." | P2 |
| AI crawlers | Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot all get 200 on live: nothing is blocking them | OK |

## 2. Keywords by page

One intent per page, so pages do not compete. No volume data was available (the Semrush account has no API units left);
these are chosen from search intent. Check them against Search Console after four weeks.

| Page | Main intent |
|---|---|
| `/` | Pilates studio in Houston, reformer and mat |
| `/classes` | Mat and reformer Pilates classes in Houston |
| `/pricing` | Pilates membership and class prices in Houston |
| `/schedule` | Pilates class schedule, Houston |
| `/about` | Houston Pilates studio, who and why |
| `/contact` | Address, directions, hours |

Nearby competition seen in search (77027 and River Oaks): Method Pilates, LineStudio, Boost, JETSET, Club Pilates.
EVOA does not yet appear anywhere outside its own domain, so the off-site list in section 4 matters as much as the code.

## 3. Code work

**Crawl and indexing**
1. `robots.ts`: allow everything except `/api/`, name the sitemap. While coming soon, the same file stays valid.
2. `sitemap.ts`: eight public pages after launch, only `/coming-soon` before.
3. After launch, permanent redirects: `/coming-soon` to `/`, plus likely typed or old addresses
   (`/terms`, `/terms-of-service`, `/privacy`, `/membership`).
4. Canonical address on every page.
5. `noindex` on `/account` (a login screen).
6. `noindex` header on any `*.vercel.app` host.

**Page signals**
7. Titles of 60 characters or fewer with service and city; descriptions of 155 or fewer.
8. Keyword in each inner H1, by making the small label above the headline part of the H1.
9. Open Graph and Twitter tags on every page, with a 1200 x 630 share image for each main page, none saying "Opening soon".

**Structured data** (only facts the site shows)
10. Home and Contact: `ExerciseGym` (name, address, map, email, classes). Home: `WebSite`.
11. Inner pages: `BreadcrumbList`. Pages with FAQs: `FAQPage`, built from the same text visitors read.

**Answer and AI readiness**
12. Every FAQ answer and class description present in the HTML even while closed.
13. Direct 40 to 60 word answers for "Where is EVOA Pilates?" and "What classes does EVOA offer?".
14. "Houston" and "Pilates" used naturally in the home and About copy.

**Quality and speed**
15. Fill or remove the Terms blanks; remove the phone line until a number exists; social names without links.
16. Lazy-load images below the fold, convert the heavy JPGs to WebP, give images plain descriptive filenames.
17. Web app manifest, Apple touch icon, browser theme colour.
18. Remove the temporary font chooser from Home.
19. EVOA favicon and app icons, drawn from the EVOA PILATES logo: its "EV" letters side by side on a transparent background for the browser tab (green, cream in dark mode), the full logo on cream for the large icons.

## 4. Off-site work (needs the owner's accounts)

Launch day:
1. Vercel: delete `COMING_SOON`, check `NEXT_PUBLIC_SITE_URL=https://www.evoapilates.com`, `KIT_API_KEY`, `KIT_FORM_ID`, redeploy.
2. Search Console: submit `https://www.evoapilates.com/sitemap.xml`, request indexing for the home, classes, pricing and contact pages.
3. Bing Webmaster Tools: import from Search Console (Bing also feeds Copilot and ChatGPT search).

First two weeks:
4. Google Business Profile: the biggest single lever for "pilates near me". Category "Pilates studio", the same name,
   address and website as here. Use real photographs; the site's current imagery looks generated and should not be used there.
5. Apple Business Connect, Bing Places, Yelp. Same name, address and phone everywhere.
6. Create the social profiles, then put their links back in the footer and into the structured data (`sameAs`).

Ongoing:
7. Ask members for Google reviews. Never publish invented ones, and never mark site testimonials up as reviews.
8. Local mentions: neighbourhood guides, Houston fitness roundups, partner businesses.

## 5. Waiting on the client

| Item | Why it matters |
|---|---|
| Phone number | Local ranking and trust; add to site, schema and Business Profile together |
| Opening date and confirmed hours | Hours are left out of the structured data until confirmed |
| Waiver text | The Terms say it is accepted before the first class; EVOA has to supply the wording |
| Real photographs | Business Profile, and trust on the site |
| Real instructor names and bios | The strongest expertise signal a studio has; no `Person` markup until then |
| Confirmed prices | Shown on the site; left out of structured data until confirmed |

## 6. Not doing, and why

- **llms.txt and "AI schema"**: Google says they are not needed for its AI features, and there is no solid evidence other engines use them.
- **Review or rating markup**: there are no real reviews yet.
- **Analytics**: none is installed. Search Console covers search. Add Vercel Analytics or GA4 if visits and sign-ups should be measured; the privacy policy already mentions analytics.
- **Blog**: worth it later (first-class guide, mat versus reformer, prenatal) only if someone will write real, expert posts.

## 7. How to measure

Baseline at launch: zero. Check at 2, 4 and 12 weeks: pages indexed (target all eight), impressions and clicks for brand and
"pilates houston" queries, Business Profile views and direction requests, and referrals from AI assistants once analytics exists.
Spot-check monthly: ask ChatGPT, Perplexity and Google AI Mode "reformer Pilates studio near Banning Street Houston" and note whether EVOA is named.
