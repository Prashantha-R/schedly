This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
schedly/
│
├── app/
│   ├── layout.js
│   ├── globals.css
│   └── page.js
│
├── components/
│   ├── Navbar.js
│   ├── Sidebar.js
│   └── Loader.js
│
├── lib/
│   ├── db.js
│   ├── auth.js
│   ├── session.js
│   └── googleCalendar.js
│
├── models/
│   ├── User.js
│   ├── Availability.js
│   └── Booking.js
│
├── utils/
│   ├── formatDate.js
│   ├── timezone.js
│   ├── generateSlots.js
│   └── validateBooking.js
│
├── middleware.js
├── .env.local
├── jsconfig.json
├── package.json
└── README.md
# Schedly

A Calendly-like scheduling platform built with Next.js, Tailwind CSS, MongoDB, and Google Calendar integration.

## Features
- User registration and login
- Availability management
- Public scheduling links
- Timezone support
- Booking creation
- Google Calendar integration

## Tech Stack
- Next.js
- Tailwind CSS
- MongoDB
- Mongoose
- JWT Authentication
- Google Calendar API

## Setup
1. Clone the repo
2. Install dependencies
3. Add `.env.local`
4. Run `npm run dev`

## Deployment
Deploy easily using Vercel.
---Part 2---