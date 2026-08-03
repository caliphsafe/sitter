# Guardian Circle — 43 Build

A customer-ready front-end prototype for a local babysitter marketplace.

## Included
- Parent-facing sitter discovery homepage
- Search, filters, rate slider, sorting, and responsive sitter cards
- Sitter onboarding form
- Booking and deposit/payment summary
- Parent dashboard
- Sitter dashboard
- Safety center
- Responsive mobile navigation
- Local SVG artwork and profile imagery
- No package-lock.json and no build step

## Open locally
Open `index.html` in a browser.

## Deploy on Vercel
1. Upload the full folder to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Other
4. Build command: leave blank
5. Output directory: leave blank
6. Deploy

## Production services still required
This prototype intentionally does not contain live credentials or backend services. A production version should connect:
- Supabase for authentication, profiles, sitter data, bookings, messages, reviews, and row-level security
- Stripe Connect for marketplace payments, platform fees, sitter onboarding, payout controls, refunds, and disputes
- A background-screening provider
- Transactional email and SMS provider
- Mapping/geolocation provider
- Object storage for profile photos and credential uploads
- Customer support and moderation workflows

## Payment structure recommendation
Use a clearly disclosed platform booking fee rather than describing the company's revenue as a sitter's "down payment." Example:
- Care subtotal: $96
- Platform service fee: $12
- Parent pays $24 at booking
- Remaining $84 is charged/released after completion
- Sitter receives the agreed care amount, less any clearly disclosed sitter-side fee

Actual fund timing, escrow language, money-transmission rules, cancellations, chargebacks, payout timing, and wage classification require legal and payment-provider review before launch.
