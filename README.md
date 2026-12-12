# Lexie Martin-Browne, LCSW

Static Astro site for a Chicago therapy and clinical supervision practice. Use Node 22.23.4+ and npm 9.6.5+.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Deploy `dist/` to a static host with directory indexes. Confirm the `site` origin in `astro.config.mjs` and `public/robots.txt` before launch. The sitemap and canonical URLs use the current www domain. The site has no intake database, analytics scripts, or third-party font requests.

### Contact form

The form checks required fields in the browser and lets the visitor review and edit a draft. It does not submit to a server. The visitor must send the message in their email app or copy the details into an email to the practice address in `src/practice.ts`. This is for administrative inquiries only, not clinical intake.

Use `/contact/#supervision` or `/contact/#therapy` to preselect the relevant fields. Check that switching topics excludes the previous topic's fields from the draft, phone replies require a number, and general questions require a message. Test with fictional data and stop before sending.

## Rebuild plan

### Design principles

- **One practice, two ways in.** The [original home](https://www.martinbrownelcsw.com/home) leads with Lexie's portrait and personal welcome. Keep that human introduction, but name both services before asking the visitor to read a bio. Give supervision the first, filled action and therapy the adjacent action. Keep both visible without a menu, timed slide, or quiz.
- **Use a quiet blue palette.** Pair navy `#183754` headings with blue `#285C89` controls, white reading areas and pale blue `#EFF6FB` sections. Use upright Newsreader for headings and DM Sans for body text and controls. Keep the portrait free of text and let the headings describe the services directly.
- **Demonstrate clinical fit.** Use real training, a verifiable license number, and examples of clinical questions. Distinguish EMDR training from certification. Never imply a caseload, number of supervisees, success rate, guaranteed hours, or available appointment without confirmation.
- **Keep interactions low-pressure.** Use direct links, keyboard-friendly disclosures and topic-specific form fields. Don't collect clinical details, transmit topic selections to analytics, or use pop-ups, autoplay, or retargeting.

### Search and content strategy

| Visitor intent | Primary destination | Next step |
| --- | --- | --- |
| Individual and group clinical supervision, LCSW supervision Chicago, LCPC supervision Illinois | `/clinical-supervision-illinois/` | Compare supervision formats and license paths, check state rules, ask about openings |
| Chicago therapist, Illinois telehealth, trauma, OCD or individual therapy | `/services/` | Understand the approach, check `/fees-insurance/`, ask about therapy |
| Lexie's training, experience and location | `/about/`, `/contact/` | Check credentials, email, call or get directions |

Keep one substantial supervision page until the two professions have enough distinctive material to warrant separate guides. Possible additions: a checklist for arranging outside supervision with an employer and a guide to the first supervision meeting. Have Lexie review each for clinical accuracy and date any regulatory guidance. Avoid near-duplicate city pages.

### Before publication

1. Get Lexie's approval of the first-person copy, education, work history, license, portrait use, individual fee and insurance list. Check that directory listings and directions match the new office address in `src/practice.ts`.
2. Ask Lexie for fees, openings, virtual/in-person options, documentation process and employer coordination requirements for individual and group supervision. Publish confirmed specifics in place of the inquiry-only FAQ. Do not infer these from therapy policies.
3. Review current [social work rules](https://ilga.gov/commission/jcar/admincode/068/068014700000200R.html), [counseling rules](https://www.ilga.gov/commission/jcar/admincode/068/068013750B01300R.html), and [IDFPR license status](https://idfpr.illinois.gov/checklicense.html). Recheck when requirements change.
4. Configure permanent host redirects from `/home` and `/home/` to `/`, and normalize the existing `/services`, `/fees-insurance` and `/contact` paths to their slash variants. Astro includes a static `/home/` fallback. Check old links, canonical URLs, mobile navigation, the two contact paths, and the live sitemap after DNS cutover.

### After launch

- Verify the domain in Google Search Console, submit `/sitemap-index.xml`, inspect the supervision and therapy pages, and confirm indexing. Align the practice name, address, phone and service descriptions on eligible business and clinician profiles. Ask relevant training programs and professional directories to link directly to the supervision page where appropriate.
- Compare 28-day windows for supervision searches, clicks and qualified inquiries, separately tracking therapy inquiries to catch any decline. Use aggregate counts, not identifiable information. Search rankings depend on competition, relevance and reputation; publishing a page alone cannot guarantee placement.

### Source notes

Practice details and portrait come from the existing site, including [services](https://www.martinbrownelcsw.com/services) and [fees](https://www.martinbrownelcsw.com/fees-insurance). The draft biography also draws on Lexie's [professional history](https://www.linkedin.com/in/lexie-martin-browne-msw-lcsw-1b0313143) and [Psychology Today profile](https://www.psychologytoday.com/us/therapists/lexie-martin-browne-chicago-il/868556). The [water texture](https://images.unsplash.com/photo-1518837695005-2083093ee35b) is from [Unsplash](https://unsplash.com/license).