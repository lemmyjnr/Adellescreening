# Adelle Screening & Testing Services LLC Website

Built with Next.js App Router, TypeScript, Tailwind CSS, and Resend server-side email delivery.

## Local Setup
1. Copy `.env.example` to `.env.local` and fill in your Resend credentials.
2. Add your 7 photos into `public/assets/images/hero/` and `public/assets/images/services/`.
3. Run `npm install` then `npm run dev` and open `http://localhost:3000`.

## Deployment (Vercel + HTTPS)
1. Push this repository to GitHub under a client-controlled account.
2. Import the repository into Vercel and add the 4 environment variables from `.env.example`.
3. Connect the client's custom domain in Vercel -> Settings -> Domains (HTTPS is provisioned automatically).

## Updating Content
All business details, services, FAQs, and copy live in the `siteContent` object at the top of `src/components/AdelleWebsite.jsx`.

## Client Ownership & Aftercare
Adelle retains full ownership of the domain, hosting, Resend account, and GitHub repository with no hidden lockouts. If any issue arises after launch, we explain what happened, what needs fixing, and any applicable cost before starting chargeable work.