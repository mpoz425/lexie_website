# Lexie Martin-Browne, LCSW

## Edit the website

**[Open the website editor](https://app.pagescms.org/github/mpoz425/lexie_website/main/)** or choose a shortcut below. Sign in with GitHub, then edit the labeled fields. You don't need to edit code.

| I want to change… | Open |
| --- | --- |
| Office address, map, phone, name, credentials or portrait | [Office & photo](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/practice) |
| Welcome text and service summaries | [Home](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/home) |
| Bio, license number, education or training | [About Me](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/about) |
| Individual or group supervision, license requirements or FAQs | [Clinical Supervision](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/supervision) |
| Who I work with or therapy approaches | [Therapy](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/therapy) |
| Session price, length or accepted insurance | [Fees & Insurance](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/fees) |
| Contact introduction, button or thank-you message | [Contact](https://app.pagescms.org/github/mpoz425/lexie_website/main/file/contact) |

**Before you save:** Treat everything here as public, including uploaded photos. Never include client information or inquiry messages. To replace the portrait, upload a new photo in **Office & photo**, select it and update its description. Don't delete the current photo first.

**Save publishes your change** to GitHub's `main` branch. If Vercel is connected to `main` with automatic deployments enabled, the website updates after the build finishes. Refresh the page and check your change. To correct a mistake, edit and save again. For older wording, open the relevant [content file](content/) on GitHub and select **History**.

### One-time setup for the repository owner

1. [Sign in to Pages CMS](https://app.pagescms.org/) with GitHub. Install the Pages CMS GitHub App for **only** `mpoz425/lexie_website`.
2. Open `lexie_website` on `main`. The editor reads [`.pages.yml`](.pages.yml) automatically. Open **Home** and check the existing text.
3. Accounts with GitHub write access can sign in directly. For someone who only edits content, use **Collaborators** in Pages CMS to invite them by email instead of granting repository write access. Share the editor link above.

The CMS needs no Vercel secrets. Inquiry delivery, form validation and email credentials stay outside the editor.

## Development

Astro site for a Chicago therapy and clinical supervision practice. The six public pages are prerendered; `/api/contact/` runs as a Vercel function. Use Node 22.23.4+ and npm 9.6.5+.

```sh
npm ci
npm run check
npm test
npm run build
npm run dev
```

Deploy the repository with Vercel's Astro preset and default build/output settings. Remove any hardcoded static `dist/` output override: the Astro adapter produces `.vercel/output` including the function. Confirm the `site` origin in `astro.config.mjs` and `public/robots.txt` before launch.

### Contact form

1. [Verify a sending domain in Resend](https://resend.com/domains) using the DNS records Resend provides. Create a [sending-only API key](https://resend.com/api-keys) for that domain.
2. Under Vercel → Project Settings → Environment Variables, set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` for Production. The latter is a plain address on the verified domain, e.g. `inquiries@martinbrownelcsw.com`. Neither variable should be public. Leave credentials unset in untrusted previews.
3. Redeploy. Set a Vercel Firewall rate limit for `POST /api/contact/` before directing public traffic to the form. With the practice's approval, use fictional details for a smoke test and confirm receipt in Lexie's inbox. The recipient is fixed in `src/practice.ts`; Reply-To is the visitor's address.

`npm test` uses a mock provider and sends no email. For development, see `.env.example`. Without sender credentials the endpoint returns 503, the form keeps entries for retry and shows the office number. A success means Resend accepted the message, not that it reached the inbox. Retries of an unchanged submission reuse the same delivery key. The form never sends automated replies to visitors.

Use `/contact/#supervision` and `/contact/#therapy` to preselect the relevant fields. The server checks the required fields again and sends a branded HTML email with a plain-text alternative. The application does not log or store inquiry bodies. Vercel, Resend and the receiving mailbox process the data; review the practice's privacy requirements, vendor terms, retention and tracking settings before enabling real submissions. Even a general inquiry can include health information. This form is not for clinical intake.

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

1. Get Lexie's approval of the first-person copy, education, work history, license, portrait use, individual fee and insurance list. Check that directory listings and directions match the office address in `content/practice.json`.
2. Ask Lexie for fees, openings, virtual/in-person options, documentation process and employer coordination requirements for individual and group supervision. Publish confirmed specifics in place of the inquiry-only FAQ. Do not infer these from therapy policies.
3. Review current [social work rules](https://ilga.gov/commission/jcar/admincode/068/068014700000200R.html), [counseling rules](https://www.ilga.gov/commission/jcar/admincode/068/068013750B01300R.html), and [IDFPR license status](https://idfpr.illinois.gov/checklicense.html). Recheck when requirements change.
4. Configure permanent host redirects from `/home` and `/home/` to `/`, and normalize the existing `/services`, `/fees-insurance` and `/contact` paths to their slash variants. Astro includes a static `/home/` fallback. Check old links, canonical URLs, mobile navigation, the two contact paths, and the live sitemap after DNS cutover.

### After launch

- Verify the domain in Google Search Console, submit `/sitemap-index.xml`, inspect the supervision and therapy pages, and confirm indexing. Align the practice name, address, phone and service descriptions on eligible business and clinician profiles. Ask relevant training programs and professional directories to link directly to the supervision page where appropriate.
- Compare 28-day windows for supervision searches, clicks and qualified inquiries, separately tracking therapy inquiries to catch any decline. Use aggregate counts, not identifiable information. Search rankings depend on competition, relevance and reputation; publishing a page alone cannot guarantee placement.

### Source notes

Practice details and portrait come from the existing site, including [services](https://www.martinbrownelcsw.com/services) and [fees](https://www.martinbrownelcsw.com/fees-insurance). The draft biography also draws on Lexie's [professional history](https://www.linkedin.com/in/lexie-martin-browne-msw-lcsw-1b0313143) and [Psychology Today profile](https://www.psychologytoday.com/us/therapists/lexie-martin-browne-chicago-il/868556). The [water texture](https://images.unsplash.com/photo-1518837695005-2083093ee35b) is from [Unsplash](https://unsplash.com/license).