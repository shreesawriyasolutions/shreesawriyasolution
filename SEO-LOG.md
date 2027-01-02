# SEO Log – shreesawriyasolutions.in

Running log of SEO work, so the same thing isn't done twice. Newest at the bottom.

## 2026-11-02 – Indexing fixes
- Footer links to all public pages on every public page (internal linking).
- FAQ section added to booking.html (page was too thin to index).
- Custom 404.html (noindex) added.
- card.html marked noindex and removed from sitemap.

## 2026-11-02 – Page speed: photo compression
- Research: searches like "mobile repair Assandh" show almost no strong local competitor websites; results are mostly unrelated directories. Many local listings spell the town "Asandh".
- Change: resized gallery and Our Works photos to max 1600px and recompressed them. Total photo weight went from about 10.7 MB to about 1.8 MB. work1.png (1.3 MB photo) converted to work1.jpg (174 KB) and our-works.json updated.
- Added alt text to the header logo on index.html.
- Why: home page loads these photos on mobile data; faster pages rank better and fewer visitors leave.

### Ideas for future days
- Future photos: keep them under about 300 KB (max 1600px wide) before adding to gallery/ or our-works/.
- Mention the "Asandh" spelling once naturally (e.g. address line) so both spellings match.
- Service structured data (Service / OfferCatalog) on iphone-repair and android-repair pages, matching visible content.
- Hindi and Punjabi versions of the booking FAQ.
- Owner actions: Google Business Profile weekly photo/post, ask happy customers for Google reviews, consistent name-address-phone on Justdial/IndiaMART.

## 2026-11-02 – Photo framing (Gallery + Our Works)
- Every gallery/our-works photo is now a 1600x1000 (16:10) JPEG matching the carousel frame. Photos that weren't 16:10 are shown whole on a dimmed, blurred copy of themselves (no text or faces cut off), instead of black bars.
- New photos should be framed the same way (16:10, about 1600x1000, under about 300 KB) before adding them.

## 2026-11-03 – Service structured data + one business identity
- Research: searched "iPhone repair Asandh Karnal" and "mobile repair training Karnal Haryana chip level". Results are still mostly unrelated forums and IndiaMART training listings (Delhi/other cities); no strong local repair website ranks for Assandh. Training searches are dominated by IndiaMART, so a consistent IndiaMART/Justdial listing would help.
- Change: added Service JSON-LD (with an OfferCatalog of the diagnosis categories already shown on the page, no prices) to iphone-repair.html and android-repair.html. Added the same "@id" (https://shreesawriyasolutions.in/#business) to the LocalBusiness block on every public page (and the Course provider on training.html), so Google treats them as one business instead of five separate ones. Service provider points to that @id.
- Sitemap lastmod updated for iphone-repair and android-repair.
- Why: helps Google understand exactly which repairs the shop does on each page and connect them to the one business/Maps listing.

### Ideas for future days
- Mention the "Asandh" spelling once naturally (still pending).
- postalCode in the address JSON-LD (verify the PIN with the owner first; don't guess).
- Hindi/Punjabi versions of the booking FAQ.
- Visible FAQ on training.html (only from facts already on the page) + FAQPage JSON-LD.

## 2026-11-04 – Training page FAQ
- Research: searched "mobile repairing course Karnal Assandh chip level training". Results are all IndiaMART, coursetakers.com and institutes in other cities; no local training centre in Assandh/Karnal ranks with its own page. Course pages that rank answer basic questions (who can join, what you learn, how to ask about fees).
- Change: added a visible "Mobile Repair Training – FAQ" section on training.html (5 questions: location, joining without experience, which level for technicians, iPhone training, how to ask about fees/duration/timings) plus matching FAQPage JSON-LD. Every answer uses only facts already on the site (no fees, durations, batch timings or certificates invented). Location answer mentions "Asandh" spelling once (pending idea done). FAQ links to iphone-repair and android-repair pages.
- Sitemap lastmod for training.html set to 2026-11-04.
- Why: gives the thin-on-text training page real answers for "mobile repair course Karnal/Assandh" style searches and helps Google understand the course levels.

### Ideas for future days
- If the owner shares course duration/fees/batch timings or certificate details, add them to the training page and FAQ (only with his confirmation).
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.
- training.html has no language switcher; consider later only if the owner wants it.
- Owner action idea: IndiaMART listing for the training (training searches are dominated by IndiaMART), same name-address-phone.

## 2026-11-05 – Breadcrumb structured data
- Research: searched "mobile phone repair shop Assandh Karnal" and "Android mobile repair near Assandh Safidon Jind". Results are still directory pages (Flipkart service pages, explurger, ueni, Google Sites listings) — no strong local repair website. The site already has the best on-page local signals; the gap is off-site (Google Business Profile, reviews, listings).
- Change: added BreadcrumbList JSON-LD (Home > page) to iphone-repair.html, android-repair.html, training.html and booking.html. Matches the visible Home/back link on each page. No visible content changed, so sitemap lastmod not touched.
- Why: lets Google show "shreesawriyasolutions.in › iPhone Repair in Assandh" style breadcrumbs in results and makes the site structure clearer.

### Ideas for future days
- H1 on iphone-repair/android-repair is generic ("Complete iPhone Repair Solutions"); a local H1 like "iPhone Repair in Assandh" would help, but it needs matching data-en/data-hi/data-pa text — only do it carefully (or with owner OK) since it touches the language switcher text.
- Short visible intro paragraph on android-repair.html naming brands (Samsung, Vivo, Oppo, etc. are already in og:description) — also needs hi/pa translations.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.

## 2026-11-06 – Local H1 headings on repair pages
- Research: searched "mobile repair shop Assandh Karnal" and "phone screen replacement battery replacement Karnal Panipat". Results are still Flipkart city pages, explurger/ueni/Quikr directory listings and unrelated Assandh service centres (trucks, cars, bikes). No local repair website competes; on-page local signals matter, plus off-site listings.
- Change: H1 on iphone-repair.html "Complete iPhone Repair Solutions" → "iPhone Repair in Assandh"; on android-repair.html "Complete Android Repair Solutions" → "Android Phone Repair in Assandh". Updated data-en/data-hi/data-pa together (हिंदी: "असंध में आईफोन/एंड्रॉयड फोन रिपेयर", ਪੰਜਾਬੀ: "ਅਸੰਧ ਵਿੱਚ ਆਈਫੋਨ/ਐਂਡਰਾਇਡ ਫੋਨ ਰਿਪੇਅਰ"); switcher code untouched. H1 now matches each page's title tag.
- Sitemap lastmod for both pages set to 2026-11-06.
- Why: the H1 is the strongest on-page heading; generic "Complete ... Solutions" said nothing about the place. Now page title, H1 and breadcrumb all point to the same local search.

### Ideas for future days
- Short visible intro paragraph on android-repair.html naming brands (Samsung, Vivo, Oppo, etc. are in og:description) — needs hi/pa translations.
- Add width/height to the header logo <img> on subpages (avoids layout shift).
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.

## 2026-11-07 – Brand names visible on Android page
- Research: searched "mobile repair shop Assandh Karnal" and "Samsung Vivo Oppo mobile repair Karnal Assandh". Results are still Flipkart city pages, Cashify Karnal stores, brand service-centre lists (gsmspecs) and directory listings (explurger, ueni, Quikr). Brand + town searches ("Vivo repair Karnal") are a real pattern, but our page only named the brands in og/twitter meta (not visible to Google as page text).
- Change: added one short visible line under the hero on android-repair.html: "We repair Samsung, OnePlus, Xiaomi, Vivo, Oppo and Realme phones at our shop in Assandh, Karnal." with data-en/data-hi/data-pa translations (same brand list already in the page's og:description; nothing new claimed). Switcher code untouched.
- Sitemap lastmod for android-repair.html set to 2026-11-07.
- Why: brand names in visible text let the page match "Samsung/Vivo/Oppo repair Assandh/Karnal" searches.

### Ideas for future days
- Add width/height to the header logo <img> on subpages (avoids layout shift) — still pending.
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.

## 2026-11-08 – Page speed: small logo file
- Research: searched "mobile repair shop Assandh Karnal" again. Same picture as before: Flipkart city pages, explurger/ueni/Quikr/Google Sites listings and unrelated Assandh vehicle service centres. No local repair website competes, so speed and off-site listings are the main levers.
- Change: logo.png is 500x500 / 97 KB but is shown at only 34–64 px. Added logo-128.png (128x128, about 12 KB, sharp on 2x screens) and used it for every visible logo <img> (navbar, footer, index splash) on the 5 public pages. Added width="36" height="36" to the navbar logo on the 4 subpages (pending idea; avoids layout shift). logo.png kept as-is for favicon, og:image, twitter:image and JSON-LD logo/image.
- No visible text changed, so sitemap lastmod not touched.
- Why: saves about 85 KB on every page load on mobile data; faster first paint helps mobile rankings.

### Ideas for future days
- Favicon/apple-touch-icon still point to the 97 KB logo.png; a small favicon (e.g. 48px/180px) could be added later.
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.

## 2026-11-09 – Small favicon and apple-touch-icon
- Research: searched "mobile repair Panipat Kaithal Assandh shop". Same picture: Flipkart city pages, IndiaMART directory, Cashify stores, explurger/ueni/bino.bot listings. No local repair website competes; speed and off-site listings remain the main levers.
- Change: favicon and apple-touch-icon on the 5 public pages pointed to the 97 KB, 500x500 logo.png. Added favicon-48.png (48x48, ~3 KB; Google wants favicons in multiples of 48px) and apple-touch-icon.png (180x180 on white, ~13 KB), and pointed the <link rel="icon"> / <link rel="apple-touch-icon"> tags to them with sizes. logo.png kept for og:image, twitter:image and JSON-LD. Admin pages untouched.
- No visible text changed, so sitemap lastmod not touched.
- Why: saves another ~85 KB download per new visitor on mobile data and gives Google a correctly sized favicon for search results.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.

## 2026-11-10 – Local title and meta description on training page
- Research: searched "mobile repair shop Assandh Karnal iPhone repair" and "mobile repairing course Karnal". Repair results are the same Flipkart city pages and explurger/ueni/Google Sites listings. Course results are coursetakers.com, careers360 and Udemy pages; no local Karnal/Assandh training page ranks. People search "mobile repairing course + city", but training.html was the only public page whose title had no place name.
- Change: training.html title/og:title/twitter:title "Chip-Level Mobile Repair Training | Shree Sawriya Solutions" → "Mobile Repairing Course in Assandh, Karnal | Shree Sawriya Solutions". Meta description rewritten to name Assandh, Karnal and the four courses already shown on the page (basic, Android, iPhone hardware, advanced chip-level). Nothing new claimed; H1, visible text and JSON-LD unchanged.
- Sitemap lastmod not touched (no visible content change).
- Why: title is the strongest ranking/click signal; it now matches the real search wording ("mobile repairing course", page already uses "Basic Mobile Repairing Course") plus the town.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere (index mentions iPhone 12 in a review/text only).
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.
- Owner action idea: IndiaMART/Justdial listing for the training with the same name-address-phone.

## 2026-11-10 (later, owner request) – Google Business Profile link
- Owner says the Google Business Profile is now verified and shared its link: https://g.page/r/CcHxO3bTgz8UEBE/
- Change: index.html "Write a Review on Google" button now opens the direct review form (https://g.page/r/CcHxO3bTgz8UEBE/review) instead of the Maps place page, so customers get the star/review box in one tap. Added the g.page link to LocalBusiness "sameAs" JSON-LD. Button text, translations and the live reviews script untouched.
- Owner told what to fill in the profile (categories, services, description from site facts, photos, review link to customers, weekly posts).

## 2026-11-11 – FAQPage structured data on booking page
- Research: searched "mobile repair shop Assandh Karnal screen replacement". Same picture as before: Flipkart city pages (Karnal, Panipat), explurger/ueni/Google Sites listings and unrelated shops; no local repair website competes. Off-site signals (Google Business Profile, reviews, listings) remain the main lever.
- Change: booking.html already had a visible 5-question "Free Phone Diagnosis – FAQ" (added 2026-11-02) but no FAQPage JSON-LD. Added FAQPage JSON-LD generated directly from the visible questions/answers (same wording, links stripped). No visible content changed; form, WhatsApp buttons and switcher untouched; sitemap lastmod not touched.
- Why: helps Google understand the page's answers (free diagnosis, brands, timings, location in Assandh, Karnal) and makes the booking page consistent with training.html, which already has FAQPage markup. Note: Google shows FAQ rich results only for a few site types now, so this is mainly for understanding, not a guaranteed snippet.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-12 – Local title and meta description on booking page
- Research: searched "mobile repair shop Assandh Karnal". Same picture: Flipkart city pages (Karnal), Quikr Karnal, explurger/ueni/Google Sites listings and unrelated Assandh vehicle service centres. No local repair website competes; on-page local signals plus Google Business Profile/reviews remain the levers.
- Change: booking.html was the only public page whose title had no place name ("Book a Mobile Repair Appointment"). Title/og:title/twitter:title → "Free Phone Diagnosis & Repair Booking in Assandh | Shree Sawriya Solutions" (matches the page's H1 "FREE Phone Diagnosis"). Meta description rewritten from page facts (free diagnosis, Salwan Chowk, Assandh, Karnal, date/time slot, WhatsApp booking); og/twitter descriptions "Assandh, Haryana" → "Assandh, Karnal". Nothing new claimed; visible text, form, WhatsApp button, switcher and JSON-LD untouched.
- Sitemap lastmod not touched (no visible content change).
- Why: all 5 public pages now carry a local keyword in the title; "free phone diagnosis Assandh" / "mobile repair booking Assandh" now match the title.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi versions of the booking FAQ.
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-13 – Hindi/Punjabi translations for the booking FAQ
- Research: searched "iPhone battery replacement Karnal Assandh shop". Results are Flipkart's Karnal repair page, Apple support pages and shops in other countries/cities; no local repair website competes. On-page basics (local titles on all 5 pages, JSON-LD, small images) are done, so today went to a long-pending usability item for local Hindi/Punjabi-speaking visitors.
- Change: the visible "Free Phone Diagnosis – FAQ" on booking.html (heading, 5 questions, 5 answers) was English-only, so the page's हिंदी/ਪੰਜਾਬੀ switcher left it in English. Added data-en/data-hi/data-pa to each element (same facts as the English text; site's existing spellings for असंध/ਅਸੰਧ and brand names used). The answer with links was split into small spans so the iPhone/Android repair links stay working after switching. English text is byte-for-byte the same on screen (checked in headless Chromium: EN identical, HI/PA translate, links kept). Switcher code, form, WhatsApp button and FAQPage JSON-LD untouched.
- Sitemap lastmod not touched (default English content unchanged).
- Why: visitors who read Hindi/Punjabi now get the whole booking page in their language, which helps them book instead of bouncing.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Check other public pages for English-only blocks the switcher misses (training FAQ?).
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-14 – Course structured data matches the 4 visible courses
- Research: searched "mobile repairing course Assandh Karnal Panipat chip level training institute". Results are IndiaMART seller pages, coursetakers.com, careers360, MRMTTI and Delhi institutes; no Karnal/Assandh training website ranks. Also checked whether training.html could get Hindi/Punjabi text like booking.html: the page has no language switcher at all, so that would be a big change (and touches the switcher) — skipped.
- Change: training.html had one Course JSON-LD named "Advanced Chip-Level Mobile Repair & Microsoldering Course" that does not match any course name on the page (and mentioned BGA in its description). Replaced it with an ItemList of the 4 courses shown on the page (Basic Mobile Repairing, Android Mobile Repairing, iPhone Hardware Repair, Advanced Chip-Level Repair), names and descriptions copied word-for-word from the visible course cards, provider = the same LocalBusiness (@id #business, url now the home page). No fees, duration or dates added (not on the site). FAQPage and Breadcrumb JSON-LD and all visible content untouched.
- Sitemap lastmod not touched (no visible content change).
- Why: structured data should match visible content; now Google sees each real course by its real name, which helps "android mobile repairing course" / "iPhone repair course" searches connect to this page.

### Ideas for future days
- Similar visible model line on iphone-repair.html only if the site already names iPhone models somewhere.
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi for training.html would need a switcher there — ask owner first; it is a bigger job.
- Owner action idea: IndiaMART/Justdial listing for the training with the same name-address-phone (IndiaMART course listings show up for course searches).

## 2026-11-15 – Local meta description on home page
- Research: searched "mobile phone repair Jind Safidon Assandh shop". Results are explurger/ueni/Google Sites/IndiaMART listings and a Samsung service centre page; no local repair website competes. Checked all 5 public pages: every <img> has alt text and size, internal links between pages are in place, so on-page basics are done.
- Change: index.html meta description still read "…in Assandh, Haryana. Explore phone repair, accessories…" (no Karnal, no address, no free diagnosis, no hours). Rewrote it from facts already visible on the page: "Mobile repair shop at Salwan Chowk, Assandh (Karnal): iPhone, Android & chip-level repair, free diagnosis, accessories, repair training. Open daily 9 AM–8 PM." (158 chars). og:description/twitter:description updated the same way (Assandh, Haryana → Salwan Chowk, Assandh, Karnal; free phone diagnosis added). Title, visible text, JSON-LD, switcher, WhatsApp and reviews untouched.
- Sitemap lastmod not touched (no visible content change).
- Why: the home page is the page Google shows for brand and "mobile repair Assandh" searches; the snippet now matches the subpages (which already name Karnal) and gives the searcher the address, free diagnosis and daily hours, which should lift clicks.

### Ideas for future days
- postalCode in address JSON-LD (verify PIN with owner).
- Hindi/Punjabi for training.html would need a switcher there — ask owner first; it is a bigger job.
- Home "About Us" lede "Trusted since years in Assandh" is awkward English, but it is visible text with translations; only fix with owner OK.
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-16 – Home page services in structured data
- Research: searched "mobile repair shop Assandh Karnal" and "mobile repairing near Assandh Gharaunda Nissing Karnal shop". Same picture: Flipkart city pages (Karnal, Panipat), dnb.com/explurger/ueni/Google Sites/bino.bot listings and unrelated Assandh vehicle service centres. No local repair website competes.
- Checked the gallery photos as a possible LocalBusiness "image": they are training/certificate photos at other institutes, not the shop, so NOT used. A real shop-front/counter photo would be a good addition later.
- Change: index.html LocalBusiness JSON-LD now has a "hasOfferCatalog" listing the 7 services shown in the visible "Our Services" section (iPhone Repair, Android Repair, Chip-Level Repair, Second-Hand Smartphones, Accessories, Chip-Level Training, Doorstep Delivery). Names and descriptions were generated straight from the visible data-en text (word-for-word); url added for the three that link to their own page. No price fields added. LocalBusiness description "Assandh, Haryana" → "Salwan Chowk, Assandh, Karnal (Haryana)". Visible content, switcher, WhatsApp, reviews untouched; sitemap lastmod not touched.
- Why: the main business entity (@id #business) now tells Google all its services in one place and links to the service pages, so searches like "second hand phone Assandh" or "chip level repair Karnal" connect to the business.
- Note: the home page "Get Directions" button uses maps.app.goo.gl/BjYoa9JeiDTkPhtt6 while JSON-LD uses maps.app.goo.gl/r9f8K1coYFswbRP39. Could not open Google Maps from this run to check both go to the same pin; verify with the owner before changing anything.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → use as LocalBusiness image + og:image.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-17 – Local meta descriptions on the iPhone and Android repair pages
- Research: searched "iPhone screen repair Karnal Assandh shop". Results are Flipkart city pages (Karnal, Panipat), a Cashify store in Karnal, bino.bot/ueni/Google Sites listings and out-of-area shops; no local repair website competes.
- Change: iphone-repair.html and android-repair.html were the last public pages whose meta description had no Karnal, no Salwan Chowk and no "free diagnosis" (iPhone one said "Assandh, Haryana… Contact us to discuss"). Rewrote meta description + og/twitter description on both from facts already visible on each page (fault categories shown in the diagnosis grid, brand list, address in footer, "Book your free diagnosis" CTA). Lengths 152/160 chars. Title, visible text, JSON-LD, switcher, WhatsApp untouched; sitemap lastmod not touched.
- Why: all 5 public pages now have snippets naming Salwan Chowk, Assandh, Karnal and the free diagnosis, so "iPhone repair Karnal" / "Samsung repair Assandh" searchers see the place and a reason to click.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- On-page basics are now largely complete; future days may often be "no change" unless the owner sends photos/facts.
- Owner action idea: Justdial/IndiaMART listing with the same name-address-phone.

## 2026-11-18 – One business URL in structured data on all pages
- Research: searched "mobile repair Assandh Karnal shop". Same picture as before: Flipkart city pages (Karnal, Panipat), dnb.com/explurger/ueni/Google Sites/bino.bot listings; no local repair website competes.
- Found: iphone-repair.html, android-repair.html and booking.html each declare the same LocalBusiness (@id #business) as index.html, but gave it a different "url" (the subpage itself) and said "Assandh, Haryana" without Karnal/Salwan Chowk. One business with 4 different URLs is a mixed signal.
- Change: on those 3 pages the LocalBusiness "url" is now the home page (same as index.html and training.html), and the JSON-LD description location reads "Salwan Chowk, Assandh, Karnal (Haryana)", matching index.html and the footer address. Service JSON-LD, visible text, switcher, form, WhatsApp untouched. Sitemap lastmod not touched (no visible change).
- Why: Google now sees one consistent business entity (same name, address, phone, URL) across the site, which supports the Google Business Profile match for local searches.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- Home "About" text and the hero chip say "Assandh, Haryana" (visible, translated) — only change with owner OK.
- On-page basics are done; many future days should be "no change".

## 2026-11-19 – Smaller owner photo on the home page (page speed)
- Research: searched "mobile repair training institute Karnal Panipat Kaithal chip level course". Results are IndiaMART category/seller pages, coursetakers.com, careers360, MRMTTI and out-of-state institutes; still no Karnal/Assandh training website competing. On-page text/structured data is done (see earlier entries), so today went to speed.
- Found: the new "About Me" photo (owner.jpeg, added 2026-11-18) was 886×1132 px and 187 KB, but it is shown at most 340 px wide (CSS max-width) on index.html and 130 px round on card.html. It was the heaviest image on any public page.
- Change: re-saved owner.jpeg at 680×869 px (2× the 340 px display width, same aspect ratio as the width/height attributes 600×767), progressive JPEG quality 84 → 50 KB (−73%). Checked visually: sharp, same crop. No HTML change; alt text, lazy loading, switcher, WhatsApp, reviews untouched. Sitemap lastmod not touched.
- Why: smaller page weight on mobile data helps Core Web Vitals / mobile speed, which Google uses for local mobile results.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image.
- Owner photo could later go into JSON-LD as founder (Person "Ankush") — visible on the page; small, safe structured-data add.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- Owner action idea: IndiaMART listing for the training (IndiaMART dominates course searches) with the same name-address-phone.

## 2026-11-20 – Founder (Ankush) in home page structured data
- Research: searched "mobile repair Assandh Salwan Chowk". Results are IndiaMART seller pages, Flipkart city pages (Panipat, Chandigarh), Cashify, ueni/Google Sites/github.io shop sites from other towns; still no local Assandh repair website competing.
- Change: index.html LocalBusiness JSON-LD (@id #business) now has a "founder" Person: name "Ankush" (owner photo alt text + card.html "FOUNDER & EXPERT TECHNICIAN"), jobTitle "Professional Mobile Repair Technician" (visible About Me heading), image owner.jpeg, knowsAbout = the six skills listed word-for-word in the visible About Me text. No years/certificates/awards added to JSON-LD. Visible content, switcher, WhatsApp, reviews untouched; sitemap lastmod not touched.
- Why: ties the real expert to the business entity (E-E-A-T), and helps searches for "Ankush mobile repair Assandh" connect to the site and the Google Business Profile.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- Structured data and on-page basics are now done on all 5 public pages; expect mostly "no change" days unless the owner sends new photos/facts.
- Owner action idea: IndiaMART listing for the training with the same name-address-phone.

## 2026-11-21 – "Karnal" in home, iPhone and Android page titles
- Research: searched "mobile repairing course Assandh Karnal". Results are careers360/collegedunia/coursetakers/Udemy, IndiaMART category pages and the Flipkart Karnal repair page; no local repair or training website competes. Reviewed structured data on all 5 public pages: complete (LocalBusiness, Service catalogues, Course, FAQPage, Breadcrumbs).
- Found: training.html title already says "Assandh, Karnal", but index.html, iphone-repair.html and android-repair.html titles said only "Assandh". People in the district search "iPhone repair Karnal" / "mobile repair Karnal"; Assandh is in Karnal district and the footer/meta descriptions already say "Assandh, Karnal".
- Change: title + og:title + twitter:title on those 3 pages → "Mobile Repair Shop in Assandh, Karnal | …", "iPhone Repair in Assandh, Karnal | …", "Android Phone Repair in Assandh, Karnal | …". H1s, visible text, JSON-LD, switcher, WhatsApp, reviews untouched. Sitemap lastmod not touched (no visible content change).
- Why: the title is the strongest on-page signal; all 5 public page titles now carry the same "Assandh, Karnal" location as the address, so they can match district-level searches without any doorway page.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image.
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).
- On-page work is essentially complete; expect mostly "no change" days unless the owner sends new photos/facts.

## 2026-11-22 – No site change (audit only)
- Research: searched "mobile repair shop Assandh". Same picture: Flipkart city pages (Panipat, Chandigarh, Gurgaon), IndiaMART seller pages, ueni/Google Sites/dnb listings, Cashify; no local Assandh repair website competes.
- Audit: all 5 public pages have local titles (Assandh, Karnal), local meta descriptions, canonical, one H1, JSON-LD (LocalBusiness/Service/Course/FAQPage/Breadcrumb), alt text and width/height on images; internal links all resolve; robots.txt points to sitemap. Only images without loading="lazy" are the small above-the-fold logos (correct).
- Change: none — nothing clearly worthwhile left without new facts/photos from the owner.

### Ideas for future days
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png on all pages).
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-11-23 – Descriptive alt text for each Gallery and Our Works photo
- Research: searched "mobile repair shop near Assandh Jind Safidon". Same picture: IndiaMART seller pages, dnb.com listings, Flipkart city pages, explurger; no local repair website competes.
- Found: all 10 carousel photos on the home page (5 Gallery, 5 Our Works) got the same generic alt text from JS ("…Mobile Repair Work in Assandh"), even the training/certificate photos. Google Images and screen readers could not tell what each photo shows.
- Change: gallery.json and our-works.json entries can now be {"src","alt"} objects (plain strings still work, with the old fallback alt). Wrote one alt per photo describing only what is visible: Z Flip 5 touch fix (middle flex), front camera water-damage before/after, A15 chip work, AirPods opened on the bench, iPhone 13 Pro Max green display before/after, and the Kewal Mobile / We FixIt training photos. Named "Ankush" only on the 2 photos where he is clearly the owner from owner.jpeg (one certificate reads "Mr. Ankush"); the others are not named. Gallery fallback alt now says "training photo". Tested in Chromium: all 10 alts render, carousels and dots work, no JS errors. Images, lazy loading, switcher, WhatsApp, reviews untouched. Sitemap lastmod not touched (no visible content change).
- Why: real work photos with specific alt text (model + fault + Assandh) can show in Google Images for searches like "iPhone 13 Pro Max green display repair" and add relevance to the home page.
- Note for the owner: when adding new photos to gallery.json/our-works.json, use {"src": "...", "alt": "what the photo shows"}; a plain filename still works.

### Ideas for future days
- Carousel photos are 1600×1000 at 125–240 KB; could re-encode (same size, progressive, q≈80) to save ~30–40% on mobile data.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- Confirm the two Google Maps links point to the same place.
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-11-24 – No site change (checked image weight and carousel layout shift)
- Research: searched "iPhone repair Karnal Panipat chip level repair shop". Results are Flipkart city pages (Karnal, Panipat), Cashify stores (Kunjpura Rd Karnal, Panipat), IndiaMART chip-level category pages, ueni/github.io/Google Business sites from other towns; still no Assandh/Karnal repair website competing.
- Checked the idea from 2026-11-23 (re-encode carousel photos): the 10 photos are already progressive JPEG at about quality 80; re-encoding at q80 saves only 1.8% (1869 → 1836 KB). Not worth a commit.
- Checked layout shift: `.frame .slides{aspect-ratio:16/10}` already reserves carousel space before gallery.json/our-works.json load (measured in Chromium with slowed JSON/images: carousel height is set before photos arrive, CLS ≈ 0.01 on mobile, 0 on desktop; #contact anchor lands correctly).
- Tried to confirm the two Google Maps short links (r9f8K1… in JSON-LD/hasMap vs BjYoa9… on the home contact button) point to the same place; maps.app.goo.gl is blocked from this environment, so still unverified.
- Change: none.

### Ideas for future days
- Optional: smaller 800 px copies + srcset for the carousel photos (would roughly halve mobile image bytes), only if it can be done without making the owner's gallery.json workflow harder.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- Confirm the two Google Maps links point to the same place (needs owner or a browser).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-11-25 – No site change (audit: structured data fields, lazy loading, noindex)
- Research: searched "mobile screen replacement Assandh Karnal" and "shreesawriyasolutions.in". Results are Flipkart city pages (Karnal, Panipat), Cashify, Quikr Karnal, IndiaMART, and small shop sites from other towns (vercel/odoo/github.io/Google Sites); no Assandh repair website competes. The site's own domain did not show in this (non-Google) search index — not something an on-page change fixes; Google Search Console / Business Profile are the levers there.
- Audit: every public page has JSON-LD that parses; all admin pages and 404 still noindex; robots.txt + sitemap fine; carousel photos already lazy-load after the first; owner photo and map iframe lazy. Checked possible JSON-LD additions: `geo` needs exact coordinates (Maps links can't be opened from here, so not verifiable); `areaServed` towns beyond Assandh/Karnal are not on the visible site, so adding them would be invented.
- Change: none.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).
- If the owner confirms nearby towns he serves (e.g. customers from Safidon/Jind/Panipat side), add one honest visible line + matching areaServed — no town pages.

## 2026-12-03 – No site change (checked the 3 new Our Works photos)
- Research: searched "mobile repair Assandh" and "iPhone back glass replacement Karnal". Results are Flipkart city pages (Chandigarh, Gurgaon), IndiaMART, Cashify, Google Sites/odoo/ueni/github.io shops from other towns and Apple support pages; still no Assandh/Karnal repair website competing.
- Checked the owner's new Our Works items (iPhone back glass replacement, Redmi FRP lock, iPhone 14 Pro Max upper swap): each already has a specific alt text in our-works.json; images are 1600×1000 like the others. Back two are progressive ~230 KB; the upper-swap photo is baseline 288 KB — re-encoding at q80 would save only ~43 KB on a lazy-loaded slide, not worth a lossy re-save.
- Noted: "FRP" is already listed under Android → Software; "back glass replacement" is not in the iPhone page's diagnosis list (it only appears as an Our Works photo). Not added — the list categories are faults, and adding a new service line should be confirmed by the owner first.
- Change: none.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-12-04 – "Storage upgrade" line on the iPhone page (Storage / NAND)
- Research: searched "iPhone storage upgrade 64GB to 256GB Karnal Haryana". Results are Apple Community threads, GSMArena news, buying guides and retailer pages (Reliance Digital, Croma, Vijay Sales, Cashify, Grest); no local shop page offers this service, so a clear line on our page can match the search.
- Found: the owner added a real Our Works job on 2026-12-03 (iPhone 11 Pro storage upgrade 64GB → 256GB, alt text already specific), but iphone-repair.html's "Storage / NAND" card did not mention storage upgrade — only faults and "NAND replacement/repair related issues". Also checked the new Sawriya Sahayak chat bot: loaded with defer on public pages, no effect on noindex/structured data.
- Change: one list item in the Storage / NAND card, all 3 languages: "Storage upgrade (e.g. 64GB to 256GB)" / "स्टोरेज अपग्रेड (जैसे 64GB से 256GB)" / "ਸਟੋਰੇਜ ਅਪਗ੍ਰੇਡ (ਜਿਵੇਂ 64GB ਤੋਂ 256GB)". The example is the exact job in the owner's own photo; no price, time or warranty added. Sitemap lastmod for iphone-repair.html → 2026-12-04. JSON-LD, WhatsApp buttons, switcher, reviews untouched.
- Why: "iPhone storage upgrade" is a niche chip-level service people search for; the shop has proof of doing it, and the page now says so in text Google can read (not only in a carousel photo).

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-12-05 – No site change (audit only)
- Research: searched "mobile repairing course Karnal Haryana chip level training". Results are IndiaMART institute/category pages (Jaipur and other cities), course-info sites (Careers360, CollegeDekho, Collegedunia), Udemy and TSSC syllabus PDFs; no Assandh/Karnal training website competes. training.html already has a local title/meta (Assandh, Karnal), Course ×4 + FAQPage + Breadcrumb JSON-LD.
- Audit: no commits since 2026-12-04; JSON-LD on all 5 public pages parses, one H1 each, no internal link to a missing file, admin pages + 404 still noindex, sitemap lastmods current.
- Change: none — nothing clearly worthwhile without new facts/photos from the owner.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-12-06 – No site change
- Research: searched "mobile phone repair Assandh Karnal water damage dead phone repair". Results are Flipkart city pages (Karnal, Panipat and others), Vijay Sales blog, Scribd, a Canadian repair chain; no Assandh/Karnal repair website competes.
- Checked: water/liquid damage and dead-phone repair already have their own cards on iphone-repair.html and android-repair.html and are mentioned on the home page. No commits since 2026-12-05, so nothing new to audit.
- Change: none — still waiting on owner-only facts (shop photo, map pin, PIN code, back glass service).

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-12-07 – No site change
- Research: searched "mobile repair shop Assandh Kaithal Panipat battery replacement charging port". Results are Flipkart city pages (Panipat, Karnal and others), IndiaMART Panipat/Faridabad categories, ueni/odoo/Google Sites/github.io shops from other towns; no Assandh/Karnal repair website competes.
- Checked: battery and charging-port repair are already covered on index.html, iphone-repair.html, android-repair.html and booking.html. Quick audit: JSON-LD on all 5 public pages parses, no internal link to a missing file, admin pages + 404 still noindex, sitemap.xml valid. No site commits since 2026-12-04.
- Change: none — still waiting on owner-only facts.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).

## 2026-12-08 – Accurate home page lastmod in sitemap.xml
- Research: searched "mobile repair Jind Safidon chip level iPhone repair shop". Results are IndiaMART seller/category pages (Gurgaon and others), Flipkart city pages (Jammu, Chandigarh), github.io/Google Sites shops from other towns, job listings; no Assandh/Karnal/Jind repair website competes.
- Audit: compared sitemap lastmod with git history. The home page still said 2026-11-02, but its visible content changed after that: 3 new Google reviews in the reviews section (2026-11-05) and the three info panels changed from h3 to h2 headings (2026-11-13). Later commits only touched head/meta, JSON-LD, alt text or added scripts (chat bot), which past entries treat as not changing lastmod. Other 4 pages: no visible text change since their lastmod.
- Change: sitemap.xml lastmod for https://shreesawriyasolutions.in/ → 2026-11-13. No HTML changed.
- Why: Google only trusts lastmod if it is accurate; a stale date on the most important page can slow recrawling of new content.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).
- When the owner adds new reviews to the home page, bump the home lastmod the same day.

## 2026-12-09 – Home page lastmod → 2026-12-08 (review section changed)
- Research: searched "mobile repair shop Assandh Karnal reviews". Results are Flipkart city pages (Karnal, Panipat, Faridabad), Quikr Karnal, ueni/explurger/magicpin listings and D&B profiles; no Assandh/Karnal repair website competes. Directory listings (Justdial, magicpin, IndiaMART) show up a lot, so consistent NAP on those still matters.
- Found: commit ac0b31a (2026-12-08) removed three non-Google placeholder reviews (Rahul Sharma, Priya Verma, Amit Kumar) from the home page reviews section — a visible content change. Checked: no JSON-LD Review/aggregateRating or other file still references them. Remaining reviews on the page are the real Google ones.
- Change: sitemap.xml lastmod for https://shreesawriyasolutions.in/ → 2026-12-08. No HTML changed. Validated: sitemap XML parses, JSON-LD on all 5 public pages parses, no internal link to a missing file.
- Why: keeps lastmod accurate so Google recrawls the home page and drops the old review text from its cache/snippets.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image (currently logo.png).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-10 – No site change (audit only)
- Research: searched "iPhone Face ID repair Karnal Assandh". Results are Apple support pages, Apple Community threads, tech news (MacRumors, iMore, Tom's Guide), Cashify and a Dutch repair shop, plus the Flipkart Karnal page; no Assandh/Karnal repair website competes. Face ID repair is already named on iphone-repair.html (title/meta, diagnosis list).
- Audit: no site commits since 2026-12-08. JSON-LD on all 5 public pages parses, sitemap.xml valid, no internal link to a missing file, admin pages + 404 still noindex. All 5 pages have canonical, og:* and twitter:* tags.
- Noted (not changed): twitter:card is "summary_large_image" but og/twitter image is the square 500x500 logo.png, so X/Twitter crops it. Doesn't affect Google; better fixed together with a real 16:10 shop photo than by switching to "summary" now.
- Change: none.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-11 – No site change (audit only)
- Research: searched "mobile screen replacement Assandh Karnal shop". Results are Flipkart city pages (Karnal, Panipat, Faridabad), IndiaMART sellers, Cashify, Quikr Karnal, magicpin/ueni/explurger listings and vercel/github.io/odoo/Google Sites shops from other towns; no Assandh/Karnal repair website competes.
- Audit: no site commits since 2026-12-08. JSON-LD on all 5 public pages parses; every img has alt + width; titles 58–78 chars, all with Assandh/Karnal; every public page links to the other 4 and back to home.
- Change: none — on-page SEO is in good shape; next real gains need owner-only facts or off-site work (Google reviews, GBP posts/photos, directory NAP).

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-12 – No site change (audit only)
- Research: searched "mobile repairing course Karnal Kaithal chip level training institute". Results are IndiaMART category/seller pages (other cities), careers360/collegedunia/collegedekho course explainers, coursetakers and a Delhi classified; no Karnal/Kaithal/Assandh training-centre website competes. Training searches are still dominated by IndiaMART, so an IndiaMART listing with the same name-address-phone remains the main off-site lever.
- Audit: no site commits since 2026-12-08. Titles/meta descriptions on all 5 public pages carry the right local keyword (Assandh, Karnal) and the service. All page scripts are deferred. Only below-the-fold images without loading="lazy" are the tiny footer logos (same cached logo-128.png as the header), so lazy-loading them would gain nothing.
- Change: none.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-13 – No site change (audit only)
- Research: searched "mobile phone water damage repair Assandh Panipat Karnal". Results are Flipkart city pages (Karnal, Panipat and others), Cashify/Vijay Sales/iService blog posts and foreign repair chains; no Assandh/Karnal repair website competes.
- Checked: water / liquid damage repair is already a named section on iphone-repair.html and android-repair.html and listed on index.html. No site commits since 2026-12-08. JSON-LD on all 5 public pages parses, sitemap.xml valid, no internal link to a missing file.
- Change: none — on-page SEO is in good shape; next gains need owner-only facts or off-site work.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-14 – No site change (audit only)
- Research: searched "mobile repair shop Kaithal Jind battery replacement charging port". Results are Flipkart city pages (Karnal, Panipat, Faridabad and others), Google Sites/odoo/github.io shops from other towns, ueni, D&B and IndiaMART Faridabad; no Assandh/Karnal/Kaithal/Jind repair website competes. Charging-port and battery work is already named on index, iphone-repair, android-repair and booking pages.
- Audit: no site commits since 2026-12-08. JSON-LD on all 5 public pages parses, sitemap.xml valid, no internal link to a missing file.
- Change: none — on-page SEO is in good shape; next gains need owner-only facts or off-site work (Google reviews, GBP posts/photos, directory NAP).

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-15 – No site change (audit only)
- Research: searched "mobile repair shop Asandh Karnal" (the other local spelling). Results are Flipkart city pages (Karnal, Panipat), Quikr Karnal, D&B profiles, ueni/explurger listings, a Cashify Karnal store page and IndiaMART sellers; no Assandh/Asandh repair website competes. "Asandh" is already mentioned once on training.html.
- Considered: an FAQ section on iphone-repair.html / android-repair.html. Skipped — Google now shows FAQ rich results only for a few authoritative sites, the pages already cover each service with its own card, and a new section would need careful 3-language text for little gain.
- Audit: no site commits since 2026-12-08. JSON-LD on all 5 public pages parses, sitemap.xml valid, no internal link to a missing file, admin pages + 404 still noindex.
- Change: none.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-16 – No site change (audit only)
- Research: searched "mobile repair Assandh Karnal motherboard IC repair dead phone". Results are Flipkart city pages (Karnal, Panipat and others), job listings, a github.io shop from another town, IndiaMART chip-level category and foreign repair shops; no Assandh/Karnal repair website competes. Chip-level / dead-phone repair is already covered on index, iphone-repair and android-repair pages.
- Audit: no site commits since 2026-12-08. JSON-LD on all 5 public pages parses, one H1 each, every img has alt, no internal link to a missing file, robots.txt points to the sitemap. Re-checked sitemap lastmods against git history: booking.html's only later changes (2026-11-13 hi/pa FAQ translations, 2026-11-18 mobile.css link, 2026-12-03 chat bot script) don't change the default English content, so 2026-11-02 stays. The "Storage upgrade" line (2026-12-04) is covered by the existing "Storage / NAND" item in the iPhone OfferCatalog.
- Change: none. On-page SEO has been stable for over a week; remaining gains are owner-only facts or off-site work.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-17 – No site change (audit only)
- Research: searched "mobile repair shop Safidon Jind iPhone screen replacement". Results are IndiaMART sellers, Flipkart city pages (Jammu, Gurgaon, Faridabad), odoo/ueni/github.io/Google Sites shops from other towns and a Cashify city picker; no Safidon/Jind/Assandh repair website competes. Also searched the brand name "Shree Sawriya Solutions Assandh": the search tool returned only unrelated "Sawariya" businesses (D&B, IndiaMART, realestateindia) — this search engine is not Google, but it shows the brand has almost no off-site mentions yet (directory listings with the same name-address-phone would help).
- Audit: no site commits since 2026-12-08. All 5 public pages parse with balanced tags, one H1 each, JSON-LD parses, no internal link to a missing file, sitemap.xml valid; admin pages + 404 still noindex.
- Change: none.

### Ideas for future days
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner confirms the exact pin from his Google Business Profile.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (fixes the square-logo crop too).
- postalCode in address JSON-LD (verify PIN with owner).
- When new Google reviews are added to the home page, bump the home lastmod the same day.

## 2026-12-18 – No site change (audit only)
- Research: searched "mobile repair shop Munak Gharaunda Karnal phone repair". Results are Flipkart city pages (Karnal, Panipat and others), Quikr Karnal, D&B, worldorgs, explurger/ueni listings, a Cashify Karnal store page and IndiaMART sellers (Panipat and others); no Assandh/Karnal-area repair website competes.
- Audit: no site commits since 2026-12-08. All 5 public pages parse with balanced tags, one H1 each, JSON-LD parses, no internal link to a missing file, sitemap.xml valid; admin pages + 404 still noindex.
- Change: none.

### Ideas for future days
- Unchanged from 2026-12-17 (all need owner-only facts: back glass service, GBP map pin/geo, shop photo, PIN code; bump home lastmod when reviews change).

## 2026-12-19 – No site change (audit only)
- Research: searched "mobile repairing course Panipat Jind chip level training". Results are IndiaMART category/seller pages (other cities), careers360/collegedunia/collegedekho explainers, coursetakers, freshersworld and a Delhi classified; no Panipat/Jind/Karnal-area training-centre website competes.
- Reviewed owner's 2026-12-18 commit (PR #8): readability/contrast CSS on index, booking and training, plus removal of the first-visit language popup on index.html (the dialog markup stays but is `hidden`). Good for users and for Google (no full-screen interstitial on first load). Visible text/content unchanged, so sitemap lastmods stay.
- Audit: all 5 public pages parse with balanced tags, one H1 each, JSON-LD parses, no internal link to a missing file, sitemap.xml valid; admin pages + 404 still noindex.
- Change: none.

### Ideas for future days
- Unchanged from 2026-12-17 (all need owner-only facts: back glass service, GBP map pin/geo, shop photo, PIN code; bump home lastmod when reviews change).

## 2026-12-19 – Facebook link, PIN code, schema polish (PR, not merged)
- Owner asked for website SEO. Audit: titles/meta/canonical/OG/Twitter/JSON-LD/sitemap/robots already in good shape on all 5 public pages; Search Console verification tag already on home page.
- Verified from the owner's own Facebook Page ("Shree sawriya solutions"): profile URL https://www.facebook.com/profile.php?id=61596899079414 and postal code 132039 in the Page location. Page hours there show closing 9:00 PM while the site says 8:00 PM, and Page email is Info@ while site uses support@ — owner to confirm which is right; site hours/email NOT changed.
- Change (branch seo/facebook-pin-schema, PR only): Facebook link added to every footer and to LocalBusiness sameAs; postalCode 132039 in all address JSON-LD and footer address; email added to LocalBusiness schema; @type adds MobilePhoneStore; og:locale en_IN + og:image:alt on all pages; theme-color added to the 4 pages missing it; owner name "Ankush" now visible in About Me heading/intro (en/hi/pa). Sitemap lastmods bumped to 2026-12-19.
- Still owner-only: geo lat/long from GBP pin, shop photo for og:image, confirm PIN/hours/email, Google reviews/GBP posts (off-site).

## 2026-12-19 – Closing time 9 PM + both emails (owner confirmed)
- Owner confirmed: PIN 132039 correct; shop closes 9:00 PM (site said 8 PM, Facebook Page said 9 PM — 9 PM is right); both support@ and info@shreesawriyasolutions.in work.
- Change: closing time 8 PM → 9 PM everywhere (schema closes 21:00, hours table, meta description, FAQ/booking/training text en/hi/pa, open/closed badge text + logic h<21, chatbot bot.js en/hi/pa); booking form gained an 08:00–09:00 PM slot. Both emails (support@ first, then info@) in every footer, card.html contact, and LocalBusiness schema email array.

## 2026-12-20 – No site change (audit only)
- Research: searched "mobile phone repair Assandh Karnal open Sunday" — results are Flipkart city pages (Karnal, Panipat), Quikr Karnal, Cashify store pages, IndiaMART sellers, explurger/magicpin listings and an odoo shop from another town; no Assandh/Karnal repair website competes. Searched the domain "shreesawriyasolutions.in": the search tool (not Google) returns only unrelated "Shreeya"/"Shree" IT companies — still almost no off-site mentions of the brand.
- Reviewed the 2026-12-19 changes (PR #9 Facebook/PIN/schema, PR #10 9 PM closing + both emails, PR #11 "timings may vary" note): no leftover 8 PM text on the 5 public pages or bot.js; schema closes 21:00 everywhere; booking FAQPage answer text is all visible on the page (the note sits in its own paragraph just after the answer), so it's fine.
- Audit: all 5 public pages parse with balanced tags, one H1 each, every img has alt, JSON-LD parses, no internal link to a missing file, sitemap.xml valid (all lastmods 2026-12-19, correct); admin pages + 404 still noindex.
- Change: none.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- If the owner confirms back glass / body replacement is a regular iPhone service, add one honest line (all 3 languages) on iphone-repair.html.
- Off-site: same name-address-phone on Justdial/IndiaMART/Facebook; ask happy customers for Google reviews; bump home lastmod when reviews on the page change.

## 2026-12-21 – iPhone "Back Glass" service card
- Research: searched "iPhone back glass replacement Karnal Assandh shop". Results are Apple support, foreign chains (Asurion, iSmash, Mobile Klinik), Cashify city pickers, IndiaMART/Flipkart part listings and a Flipkart Karnal repair page; no Assandh/Karnal repair website targets back glass.
- Gap: back glass replacement was already shown on the site (Our Works photo "iPhone broken back glass replacement – before and after", added 2026-12-01; chatbot lists back glass among iPhone services and offers a "Back glass" fault option), but iphone-repair.html had no back glass section, so the page couldn't rank for it. Earlier logs waited for owner confirmation; the shop's own before/after job on the home page is enough to list it as a service (no price/time/warranty claims added).
- Change: iphone-repair.html — new card 20 "Back Glass" (en/hi/pa: cracked/broken back glass, back glass replacement) with a WhatsApp Book Now button in the same format as the other cards; "Back Glass Replacement" added to the Service OfferCatalog JSON-LD. Sitemap lastmod for iphone-repair.html → 2026-12-21.
- Checks: tags balanced, JSON-LD parses, sitemap.xml valid, no missing internal links, card opens in a headless browser with no JS errors.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews; add "back glass replacement" to GBP services; bump home lastmod when reviews on the page change.

## 2026-12-22 – Course anchors + unique Course URLs in training schema
- Research: searched "mobile repair Kaithal Pundri Assandh phone repair shop". Results are bino.bot, D&B profiles, Flipkart city pages (Karnal, Panipat, Chandigarh), inrdeals service-centre lists, IndiaMART and ueni; no Assandh/Karnal-area repair or training website competes.
- Gap: all four Course items in training.html's ItemList JSON-LD used the same url (training.html), and the course cards had no anchors, so Google can't tell the courses apart by URL and nothing could link straight to one course. The home page "Advanced Chip-Level Repair Course" slide's Enroll Now went to the top of training.html.
- Change: ids course-basic / course-android / course-iphone / course-chip-level on the 4 course cards; each Course url now training.html#<id>; home slide Enroll Now → training.html#course-chip-level; site.css .course-card scroll-margin-top:96px so the sticky navbar doesn't cover the card. No visible text changed, so sitemap lastmods stay.
- Checks: tags balanced (index, training), JSON-LD parses, sitemap.xml valid, no missing internal links, anchor opens in a headless browser with no JS errors.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- training.html has no sameAs/LocalBusiness block of its own (provider is inline) — could add Facebook sameAs to the provider if useful.
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews; bump home lastmod when reviews on the page change.

## 2026-12-23 – Android "Foldable Phones (Flip / Fold)" service card
- Research: searched "mobile phone repair Nissing Karnal Assandh charging port speaker repair". Results are Flipkart city pages (Karnal, Panipat and others), odoo/Google Sites shops from other towns; no Assandh/Karnal-area repair website competes.
- Audit: image alt text, width/height and lazy loading already fine on all public pages (carousel images get alt from gallery.json/our-works.json and lazy after the first).
- Gap: the home page Our Works shows a real foldable job ("Samsung Galaxy Z Flip 5 touch not working – middle flex replaced"), but android-repair.html had no foldable section, so the page couldn't rank for Flip/Fold repair searches. Same approach as the 2026-12-21 back glass card.
- Change: android-repair.html — new card 24 "Foldable Phones (Flip / Fold)" (en/hi/pa: Z Flip/Fold touch not working, middle (hinge) flex cable fault, middle flex replacement) with a WhatsApp Book Now button in the same format; "Foldable Phone (Galaxy Z Flip / Fold) Repair" added to the OfferCatalog JSON-LD. No price/time/warranty claims. Sitemap lastmod android-repair.html → 2026-12-23.
- Checks: tags balanced, JSON-LD parses, sitemap.xml valid, no missing internal links, card opens in a headless browser with no JS errors.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Our Works also shows AirPods repair and an iPhone 11 Pro storage upgrade; AirPods is not listed on any service page — only add if the owner confirms it's a regular service (one photo of AirPods opened isn't a finished job).
- iphone-repair.html / android-repair.html have no FAQ; a short visible FAQ (free diagnosis, open daily 9–9, WhatsApp booking — facts already on site) + FAQPage JSON-LD could help.
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews; add "foldable phone repair" to GBP services.

## 2026-12-24 – iPhone repair FAQ + FAQPage schema
- Research: searched "iPhone repair near Assandh Karnal free checkup same day". Results are Flipkart city pages (Karnal, Panipat and others), Cashify (city picker + Karnal Kunjpura Rd store), Quikr Karnal, icareservice and mHeal press releases, an odoo shop from another town; no Assandh/Karnal repair website has an iPhone FAQ.
- Gap: iphone-repair.html had no FAQ, so it had no question-style text for searches like "iPhone repair in Assandh", "free iPhone check-up", "iPhone motherboard repair".
- Change: iphone-repair.html — new visible FAQ section (#iphone-faq, en/hi/pa, same style as booking.html's FAQ) just before the CTA, 4 questions: where to get iPhone repaired in Assandh (address + services already listed as cards), free diagnosis (pay only if you go ahead — same as booking FAQ), chip-level / logic board work (Power/Dead, SMC, NAND, CPU cards), timings 9 AM–9 PM + how to book (with the "timings may vary" note) and a link to booking.html. Matching FAQPage JSON-LD in head (text identical to the visible English answers). No prices, times, warranties or new services. Sitemap lastmod iphone-repair.html → 2026-12-24.
- Checks: tags balanced, one H1, JSON-LD parses, sitemap.xml valid, no missing internal links, section renders in a headless browser with no JS errors.

### Ideas for future days
- Same short FAQ (en/hi/pa) + FAQPage JSON-LD on android-repair.html, using only facts already on the site (brands from booking FAQ, foldable card, free diagnosis, timings).
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews (ideally mentioning "iPhone repair Assandh"); bump home lastmod when reviews on the page change.

## 2026-12-25 – Android repair FAQ + FAQPage schema
- Research: searched "Samsung Vivo Oppo mobile repair shop Assandh Karnal". Results are Flipkart city pages (Karnal, Panipat, Chandigarh and others), Cashify (city picker + Karnal stores), IndiaMART sellers (Mobile Mart Karnal and others), a Google Sites shop from another town and gsmspecs "Vivo service centers in Karnal"; no Assandh/Karnal repair website has an Android FAQ.
- Gap: android-repair.html had no FAQ (the idea from 2026-12-24), so no question-style text for "Android / Samsung / Vivo / Oppo repair in Assandh", "free mobile check-up", "Z Flip / Fold repair".
- Change: android-repair.html — new visible FAQ section (#android-faq, en/hi/pa, same style as the iPhone FAQ) just before the CTA, 5 questions: where to get Android repaired in Assandh (address + brands from the meta description + fault types already listed as cards), free diagnosis (same as booking FAQ), chip-level work (Power/Dead, PMIC, CPU/RAM, eMMC/UFS, Short/Leakage, Qualcomm/MediaTek/Exynos/Unisoc cards) with an internal link to chip-level-repair.html, Galaxy Z Flip/Fold (foldable card), timings 9 AM–9 PM + how to book (with "timings may vary" note) and link to booking.html. Matching FAQPage JSON-LD in head (text identical to visible English answers). No prices, times, warranties or new services. Sitemap lastmod android-repair.html → 2026-12-25.
- Checks: tags balanced, one H1, JSON-LD parses, sitemap.xml valid, no missing internal links, section renders in a headless browser (Hindi switch works) with no JS errors.

### Ideas for future days
- chip-level-repair.html (added in PR #16) is not in this log's audits yet — check its title/meta, schema and that it's in sitemap.xml; maybe a short FAQ there too.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image (shop-video.jpg poster now exists on the home page — could be considered if the owner is happy with it as the share image).
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews (ideally mentioning the phone brand + "Assandh").

## 2026-12-26 – VideoObject schema for the home page shop video
- Research: searched "mobile repairing course Karnal Panipat Haryana institute". Results are careers360/collegedunia/collegedekho course explainers, IndiaMART training sellers, Flipkart Karnal/Panipat repair pages and foreign institutes; no Karnal/Panipat-area repair training website competes.
- Audit: chip-level-repair.html (the idea from 2026-12-25) is already complete — in sitemap.xml, local title/meta, canonical, LocalBusiness + Service + BreadcrumbList + FAQPage JSON-LD, visible FAQ, linked from all public pages. Nothing to change there. training.html is English-only (no language switcher) by design.
- Gap: the "See Our Shop" video on index.html (added 2026-12-24, 1:02 min, poster shop-video.jpg) had no structured data, so Google can't show it as a video result / video thumbnail for the shop.
- Change: index.html — VideoObject JSON-LD in head: name, description (same as the visible lede "A 1-minute look at our Assandh shop and repair work"), thumbnailUrl, contentUrl, uploadDate (= commit date the video was added), duration PT1M2S (from ffprobe), publisher → #business. No visible text changed, so sitemap lastmods stay.
- Checks: tags balanced, all JSON-LD parses, sitemap.xml valid, no missing internal links.

### Ideas for future days
- shop-video.jpg poster (162 KB) could be recompressed/WebP to save bytes; video already preload="none".
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Owner could upload the same shop video to Google Business Profile and YouTube (YouTube URL could later go into sameAs/embedUrl).
- Off-site: same name-address-phone on Justdial/IndiaMART; ask happy customers for Google reviews.

## 2026-12-27 – Local H1 on the training page
- Research: searched "mobile repair shop Safidon Jind Assandh screen replacement" and "mobile repairing institute Karnal chip level course". Results are IndiaMART sellers, Flipkart city pages (Karnal, Panipat and others), coursetakers/careers360/collegedunia course lists, odoo/Google Sites shops from other towns; no Assandh/Karnal-area repair or training website competes.
- Audit: images in gallery/ and our-works/ (and shop-video.jpg) are already ~q80 progressive 1600×1000; recompressing saved only ~7% total, so left as is. Hours: owner confirmed 9 PM closing on 2026-12-19 (site is right; the scheduled-task prompt still says 8 PM).
- Gap: training.html's H1 "Mobile Repair & Chip-Level Training" was the only public-page H1 without a place name (2026-11-06 made iPhone/Android H1s local; booking/chip-level/home already name Assandh). Title says "Mobile Repairing Course in Assandh, Karnal" but the H1 didn't match.
- Change: training.html H1 → "Mobile Repair & Chip-Level Training" + small third line "in Assandh, Karnal" (inline-styled <small>, half size, so the mobile hero stays tidy). Also escaped the bare "&" as &amp;. training.html is English-only (no switcher), so no hi/pa text needed. Sitemap lastmod training.html → 2026-12-27.
- Checks: tags balanced, all 3 JSON-LD blocks parse, sitemap.xml valid, no missing internal links, H1 renders at 390px and 1280px with no JS errors.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- WebP versions of carousel photos would save more than JPEG recompression, but needs <picture> support in the gallery/our-works carousel JS — only if done carefully.
- Off-site: same name-address-phone on Justdial/IndiaMART (IndiaMART shows up for "mobile repairing institute Karnal" — a training listing there could help); ask happy customers/students for Google reviews.

## 2026-12-28 – No site change (checked the new home page FAQ from PR #18)
- Research: searched "mobile repair shop Assandh Karnal" and "phone water damage repair Karnal Panipat dead phone repair". Results are still Flipkart city pages (Karnal, Panipat and others), Quikr Karnal, Cashify Karnal store, D&B/ueni/explurger/IndiaMART listings and generic water-damage blogs; no Assandh/Karnal-area repair website competes.
- Audit: PR #18 (merged this morning) added a home page FAQ (#faq, en/hi/pa, 6 questions) + FAQPage JSON-LD and set home lastmod → 2026-12-27; it wasn't in this log yet. Checked: all 6 JSON-LD answers match the visible English text exactly, FAQ links (booking.html, training.html) exist. All 6 public pages: tags balanced, every JSON-LD block parses, canonical/og/twitter tags present, internal links resolve, sitemap.xml valid.
- Decision: every public page now has a local title, local H1, meta description, FAQ + FAQPage schema and breadcrumbs, and the site has changed 8 days in a row. Nothing clearly worthwhile left on-page today, so no change — letting Google recrawl.

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Biggest remaining lever is off-site: Google reviews mentioning the repair + "Assandh"; same name-address-phone on Justdial/IndiaMART (IndiaMART ranks for "mobile repairing institute Karnal").

## 2026-12-29 – No site change (audit only)
- Research: searched "mobile repair Kaithal Jind Panipat iPhone screen battery replacement shop" and "shreesawriyasolutions.in". Results are still Flipkart city pages (Panipat, Karnal and others), IndiaMART/ueni/D&B listings, odoo/Google Sites shops from other towns, mHeal press releases and a bino.bot Kaithal directory; no Assandh/Karnal-area repair website competes. The brand-domain search (US engine) doesn't show the site yet — nothing on-page to fix for that.
- Audit: no commits since yesterday's check. All 6 public pages have local titles (58–78 chars), meta descriptions (152–176 chars), one H1, og:image; LocalBusiness has hasMap; robots.txt allows all + sitemap; 404.html is noindex.
- Decision: nothing clearly worthwhile on-page; no change (letting Google recrawl the recent FAQ/H1 work).

### Ideas for future days
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- booking.html title is 78 chars (may be cut in results); could shorten only if Search Console shows it matters.
- Off-site is the main lever now: Google reviews mentioning the repair + "Assandh"; same name-address-phone on Justdial/IndiaMART.

## 2026-12-30 – No site change (checked the Sunday-hours update from PR #19)
- Research: searched "mobile repair shop Assandh Sunday open". Results are explurger/IndiaMART/ueni/D&B listings, Google Sites/odoo shops from other towns and unrelated news; no Assandh/Karnal-area repair website competes.
- Audit: PR #19 (merged last night by the owner) changed hours to Mon–Sat 9 AM–9 PM, Sun 9 AM–7 PM; it wasn't in this log yet. Checked all 6 public pages + bot.js: openingHoursSpecification (two blocks) on every page, home meta description, hours table, open/closed badge (Sunday closes 19:00), booking Sunday slot disabling, and every FAQ answer (visible en/hi/pa + FAQPage JSON-LD) all say the same hours; no "every day 9–9" text left. All pages: tags balanced, one H1, all JSON-LD parses, internal links resolve, sitemap.xml valid (lastmods already → 2026-12-29).
- Note: the scheduled-task prompt still says "open every day 9 AM–8 PM"; the site (owner's own edits) is the source of truth: Mon–Sat 9–9, Sun 9–7.
- Decision: nothing clearly worthwhile on-page; no change.

### Ideas for future days
- Owner should set the same hours in Google Business Profile (Sunday 9 AM–7 PM) so Google, the site and schema agree.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Off-site: Google reviews mentioning the repair + "Assandh"; same name-address-phone (and hours) on Justdial/IndiaMART.

## 2026-12-31 – No site change (audit only)
- Research: searched "mobile repair training course Assandh Karnal chip level". Results are careers360/collegedunia/collegedekho explainers, IndiaMART training category pages and sellers from other cities, coursetakers/udemy and a mobfixer press item; no Assandh/Karnal-area training website competes.
- Audit: no commits since yesterday's check. All 6 public pages have local titles, 3–4 JSON-LD blocks each, no <img> without alt. training.html has ItemList of 4 Course items (name, description, url, provider) + FAQPage + BreadcrumbList. Google's Course-list rich result now also wants offers/hasCourseInstance (fees, mode, duration) — the site doesn't state these, so they can't be added without inventing facts.
- Decision: nothing clearly worthwhile on-page; no change.

### Ideas for future days
- If the owner publishes course fees/duration/batch mode on training.html, add `offers` + `hasCourseInstance` (courseMode "Onsite", location) to the Course items for Course rich results.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Off-site: Google reviews mentioning the repair + "Assandh"; same name-address-phone (and hours) on Justdial/IndiaMART.

## 2027-01-01 – Page speed: stop loading the expired Diwali script on public pages
- Research: searched "Apple Watch glass repair Karnal Panipat Assandh" (the new Our Works poster from 2026-12-31 shows an Apple Watch glass change). Results are Bangalore repair shops (fixkart, Fixcare), Apple/iCare service pages, blogs and Flipkart Karnal/Panipat city pages; no Karnal-area shop ranks for watch repair.
- Audit: new Our Works image has a local alt text. All 6 public pages: logos have width/height, scripts are deferred. Found diwali.js (10.9 KB) still requested on every public page although its own date check turned it off after 10 Nov 2026 — a wasted request on every page load.
- Change: removed the `<script src="diwali.js" defer>` line from index, iphone-repair, android-repair, training, booking and chip-level-repair (the file's own comment says this is how to remove it). diwali.js/diwali.css files kept, and card.html/track.html (admin) not touched, so the theme can be reused next Diwali. No visible change, so sitemap lastmods stay.
- Checks: tags balanced, all JSON-LD parses, sitemap.xml valid, no missing internal links, all 6 pages load in a headless browser with no JS errors.

### Ideas for future days
- Apple Watch / AirPods repair: photos exist in Our Works, but no page text says the shop repairs them. If the owner confirms these are regular services, add a short line/card on iphone-repair.html (and Service schema) — not before.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Shop photo (front/counter, 16:10, <300 KB) from the owner → LocalBusiness image + og:image/twitter:image.
- Off-site: Google reviews mentioning the repair + "Assandh"; same name-address-phone (and hours) on Justdial/IndiaMART.

## 2027-01-02 – No site change (audit only)
- Research: searched "mobile phone battery charging port repair Assandh Karnal shop". Results are Flipkart city pages (Karnal, Panipat and others), Canadian/US repair chains (Mobile Klinik, Asurion), generic how-to blogs and ueni/Google Sites shops from other towns; no Assandh/Karnal-area repair website competes.
- Audit: no commits since yesterday's Diwali-script removal. All 6 public pages keep their local titles; every <img> has alt + width/height; owner.jpeg (50 KB) is lazy; shop video is preload="none"; bot.js (72 KB) is deferred; no missing files among home page resources; sitemap lastmods unchanged (2026-12-29).
- Decision: nothing clearly worthwhile on-page; no change.

### Ideas for future days
- bot.js is the largest script (72 KB) on every public page; could later load it on first interaction/idle instead of at page load — only if the chat bot keeps working exactly the same.
- Apple Watch / AirPods repair line + Service schema only if the owner confirms these are regular services.
- `geo` (lat/long) in LocalBusiness JSON-LD once the owner shares the exact Google Business Profile map pin.
- Off-site: Google reviews mentioning the repair + "Assandh"; same name-address-phone (and hours) on Justdial/IndiaMART.
