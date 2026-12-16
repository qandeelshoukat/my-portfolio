# Qandeel Shaukat — Portfolio

A responsive single-page portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

1. Install Node.js (20.19+ or 22.12+ recommended).
2. From this project directory, run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.
5. Run `npm run preview` to preview the production build locally.

## Personalize before publishing

- Update the email, GitHub, and LinkedIn placeholders in `src/data/portfolioData.js`.
- Add actual repository/demo links to the project data in that same file.
- The navbar, mobile menu, and hero download buttons use the PDF in `public/resume/DevOps Engr..pdf`. Keep that filename or update the three download paths in `src/App.jsx` if you rename it.
- Add a professional profile image or project screenshots if available. Project illustrations are intentional CSS placeholders, not screenshots.
- Connect the contact form to a trusted server-side email service before claiming that it sends messages. Until then, it validates input only and clearly reports that no message was sent.
- Add credential verification URLs when available.
- Place certificate images in `public/certifications/` using the filenames in `src/data/portfolioData.js` (JPG placeholders are already configured). Select a certificate card to preview the image in the site.

## Deployment

Build with `npm run build`, then deploy the generated `dist/` folder to a static host such as Azure Static Web Apps, Vercel, or Netlify. Configure the host to serve `index.html` for the root route.
