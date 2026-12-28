# DIRI TEL/IT Services website

Bilingual (English and French) corporate site built with Next.js, TypeScript and Tailwind CSS.

## Run
    npm install
    cp .env.example .env.local
    npm run dev

Checks: `npm run typecheck`, `npm run build`, `npm test` (after a build).

## Where to edit
| What | File |
| --- | --- |
| Page text | `src/content/ui.ts` |
| Services | `src/content/services.ts` |
| Articles | `src/content/articles.ts` |
| Contact details, social links, keys | Environment variables (`.env.example`) |

## Forms
Enquiries are sent by Resend. Set `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` (an address on a domain verified in Resend). Until then the forms tell the visitor the message could not be sent. Set both Turnstile keys for stronger spam protection. The built-in rate limit is per server instance only.

## Deploy on Netlify (current host)
Import the repository in Netlify; `netlify.toml` holds the build settings. Add environment variables under the project settings and redeploy. `main` is the published site. The free plan has a monthly credit limit.

## Deploy on Vercel (later, Pro plan)
1. Import the repository as a new project (Pro plan: the free plan does not allow commercial use).
2. Add the environment variables for Production and Preview.
3. Pushes to other branches create preview links; `main` is production.
4. Add the domain, set `NEXT_PUBLIC_SITE_URL`, set `SITE_LIVE=true` for Production only, redeploy.
5. Verify the domain in Google Search Console and submit `/sitemap.xml`.

Variables starting with `NEXT_PUBLIC_` are read at build time, so redeploy after changing them. Never commit `.env` files.

## Before launch
- [ ] Contact details, address and social links
- [ ] Domain and email delivery, with a real test enquiry received
- [ ] Owner review of all English and French text and the three articles
- [ ] Vision, mission and values approved
- [ ] Only services that can be delivered are listed
- [ ] Real project photographs; replace or remove project placeholders
- [ ] Privacy notice and data protection filings checked by a local lawyer (Law No. 2024/017)

## Maintenance
Monthly: apply dependency updates on a branch (`npm outdated`, `npm audit`), check the preview, send a test enquiry.

Email delivery settings are managed in the host, not in this repository.
