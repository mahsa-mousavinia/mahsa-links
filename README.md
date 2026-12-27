# Mahsa Mousavinia

Mobile-first contact page built with React and Vite.

## Local development

Use Node.js 24 and run:

    npm ci
    npm run dev

## Project structure

- src/features/contact/ContactPage.jsx renders the contact card.
- src/features/contact/contacts.js holds the four destinations.
- src/global.css sets the page defaults.
- src/features/contact/contact.css styles the contact card.
- src/assets/images contains the profile photo and cover image.
- src/shared/icons contains reusable React SVG components.

## Deployment

Push this directory as the root of a GitHub repository. Import that repository into Vercel using the Vite preset, build command npm run build and output directory dist.

The phone number and email address are public when deployed.
