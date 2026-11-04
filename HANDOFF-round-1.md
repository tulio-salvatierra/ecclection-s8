# Handoff: Ecclection round 1 updates (for Codex)

Branch: `round-1-updates` (keep working here; do not merge to `main`, which deploys ecclection.com).
Client: Julie, Ecclection (variety/vintage shop, Portage Park, Chicago). Agreed price for this round: one-time $99 (founding-client rate), covering everything below plus one round of tweaks after she sees the preview. Anything new after that gets a quote first.
Owner: Tulio (Cicero Web Studio). He reviews the Vercel preview of this branch before anything goes to Julie or to `main`.

## Stack and rules

- Next.js App Router, Tailwind, deployed on Vercel. Every push to this branch builds a preview (project `v0-ecclection`).
- Verify with `npx next build` before each push. It must pass.
- Store hours and contact info live ONLY in `lib/constants.ts` (`BUSINESS_INFO`). Never hardcode them anywhere else.
- Social links: `SOCIAL_URLS` in `lib/constants.ts` (Instagram, Facebook, TikTok are already there).
- Scroll fades: add class `fade-in` to an element inside a component that calls `useFadeAnimation(ref)` (`app/hooks/useFadeAnimtion.ts`, filename typo is real). Only the outermost `fade-in` animates; nested ones move with their parent. Don't put `fade-in` on above-the-fold content expecting a fade; it's intentionally left static.
- Brand font = Pirata One via `.font-brand`. Body = Raleway.
- Commit messages: plain English, what changed and why. Keep commits small (one task or a few related ones each).
- Copy below is Julie's own words. Keep her voice and wording; fix only obvious typos (noted per item). Don't add marketing language.

## Already done on this branch

1. Removed homepage sections: We Are Ecclection, Meet the Artists, More Than a Store.
2. Deleted the About page; `/about` 301-redirects to `/` (`next.config.mjs`); removed from menu, footer, sitemap, llms.txt.
3. Hours updated: Wed–Thu 11–5, Fri 11–7, Sat–Sun 11–5.
4. Metadata price "starting at $1" → "starting at just 95 cents". "Cool Clothing Corner" typo fixed.
5. Background: irises recolored deep pink (Julie picked this option); served as `public/ecclection-bg.webp` (0.5 MB). Removed a leftover 26.7 MB hero-video preload.
6. Font flash fixed (Pirata One + Raleway preloaded; Pirata uses `display: block`).
7. Scroll fades rewritten: 0.45s, 16px, IntersectionObserver, in order, respects reduced motion.

## Remaining tasks (do all of these)

### A. Header: `components/sections/Header.tsx`
Menu links centered and in ALL CAPS (desktop and mobile menu). Same words as now.

### B. Hero: `components/sections/Hero.tsx`
Headline stays "Step Into Ecclection". Replace the intro paragraph with Julie's text below, tightened to roughly 50–60% of its length while keeping her voice and her signature phrases ("whimsical treasure trove", "from the beautiful to the bizarre, the practical to the peculiar", "always something you didn't know you needed"). Julie approved tightening. Put the full original text in the commit message so Tulio can compare.

Julie's text (typos fixed: "a collection" → "Ecclection", "Trobe" → "trove", "Americana", "spiritual finds", "gadgets"):
> Step into Ecclection, a whimsical treasure trove nestled in Chicago's Portage Park neighborhood, where there's always something unexpected waiting to be discovered! Lose yourself in an ever-changing collection of affordable local art, rescued and vintage treasures, Americana, science and surplus salvage, funky fashions, unique jewelry, pretty shiny things, quirky gifts, seasonal home decor, oils, incense, spiritual finds, curious oddities, and all sorts of fun little gidgets, gadgets and goodies! From the beautiful to the bizarre, the practical to the peculiar, Ecclection is a fun, funky and friendly little shop celebrating creativity, sustainability, individuality and community. There is truly something for everyone, and always something you didn't know you needed!

### C. Influencers: `components/sections/Influencers.tsx`
Keep the existing video. Replace the copy with, in this order:
> **Help our little shop grow!**
> Ecclection is a small, independent, woman-owned, funky little corner shop with big love for art, community, and all things wonderfully unusual!
>
> We believe small businesses make neighborhoods more interesting, colorful, and connected. If you love what we're doing, please help us spread the word! Tell your friends, bring someone new in, share us on social media, or simply stop in and say hello. Every little bit of support means the world to us!
>
> **Calling all local influencers and content creators!**
> Have a following and a love for unique finds, vintage treasures, local art, or quirky little places? We'd love to collaborate! We're happy to offer merchandise in exchange for some creative social media love and exposure.
>
> Help us keep our little corner of Portage Park weird, wonderful, affordable, and thriving!
>
> **Shop small. Share the love. Keep it funky!**
>
> Get in touch: ecclectionchicago@gmail.com

Show the email as visible, selectable text (a mailto link is fine as well).

### D. Come Find Us: `components/sections/Contact.tsx`
- Keep the current wording. Add "What are you waiting for?" as a lead line.
- Address, hours, phone and email in **bold** (still pulled from `BUSINESS_INFO`).
- Add: "Fun finds starting at just 95 cents!" and "In-store shopping only. No online shop or phone orders." (both lost with the removed sections).
- Add a line under hours: "Holiday hours coming soon!" (Julie will send them).
- Add a social line with links: "Follow us on Instagram, Facebook and TikTok for current specials, updates and events!" (Julie wants the site as intro/info; social is where news lives.)

### E. Donations / barter note
Short block at the bottom of the Curated Treasures section (`components/sections/Products.tsx`), Julie's words (typo fixed):
> We don't buy items outright, but we're open to bartering and gladly accept donations of items that fit our vibe and are too cool to toss. And of course, leather jackets & purses, gold and silver are always welcome!

### F. Instagram photos on the homepage
New section after Press & Reviews: a static grid of 6–8 photos from `public/carousel/` (15 shop photos there), each linking to `SOCIAL_URLS.instagram`, heading like "Peek inside" plus a "Follow @ecclectionchicago" button. Use `next/image`, lazy-loaded, square crops. NO live Instagram feed/API (needs tokens and upkeep; decided against).

### G. Press & Reviews: `components/sections/Review.tsx`
- Fix Block Club date: line ~65 `date: "March 2024"` → `"November 2023"`.
- Chamber of Commerce video (Portage Park Chamber intro, ~100k views): WAITING on Julie's link. Leave a commented placeholder entry; don't invent a URL.

### H. Events page: `app/events/page.tsx`
The page still says "bi-monthly" in metadata (line ~49), headings (~157, ~163) and structured event data. Change to monthly Third Thursdays everywhere, including the JSON-LD schedule (every 3rd Thursday, 6–9 PM, no event in January). Main copy, Julie's words (typos fixed):
> **Third Thursdays at Ecclection!**
> Good art, good company, and a little bit of everything in between! Join us every third Thursday of the month (except January) from 6 to 9 PM for a fun, funky, and friendly neighborhood gathering! Meet our local artists and artisans, meet your neighbors, enjoy complimentary snacks and beverages, browse unique treasures, have human conversations & share some laughs!
>
> Also enjoy event-only discounts, raffles, occasional door prizes, and surprise goodies. You never quite know what little something extra we might have up our sleeves!

### I. Resources page: `app/resources/page.tsx`
Julie: "less wording and mostly local options." Cut intro/explanatory text to a sentence or two per group. Keep Portage Park / Northwest Side orgs and food pantries; drop most national links. Fix: SHIFT is listed under Food Security (move it to the right group), and the counseling center description is garbled (rewrite to one plain sentence from its name/site, or remove the description).

### J. Typography (site-wide)
Julie: funky font ONLY on the "Ecclection" name; all other wording in straight, thick lettering. Apply site-wide: keep `.font-brand` (Pirata One) for the logo wordmark and the word "Ecclection" in the hero headline; switch other headings/buttons to a heavy sans (Raleway 800/900 is already the body family; add the weight in `app/layout.tsx`). Do this as its own commit so Tulio can review/revert it separately.

### K. Pink accents
Use the background's deep pink (sample the irises in `public/ecclection-bg.webp`, roughly `#a3235f`) as an accent in 2–3 small places only: the "Featured" tags in Review.tsx and primary button hover states. Not more.

### L. Cleanup
`components/sections/StoreHoursTicker.tsx` hardcodes old hours and is imported but not rendered in `app/layout.tsx`. Delete the component and the import.

## Open items (not yours to decide; leave as-is and list them in your final summary)

- Chamber video URL: waiting on Julie.
- Artist rental spaces ("from $20/month", was in Meet the Artists): Tulio is asking Julie whether to mention it anywhere. Don't add it.
- Holiday hours: Julie will send them; only the "coming soon" line for now.

## When done

1. `npx next build` passes; push to `round-1-updates`.
2. Reply with: the Vercel preview URL for the last commit, a list of what changed per task (A–L), the tightened hero text next to the original, and the open items above.
3. Don't merge, don't email or message the client.
