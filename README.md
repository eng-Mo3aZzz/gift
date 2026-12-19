# Salma In Bloom

Create a beautiful, elegant, romantic, interactive one-page surprise website dedicated to Salma Hossam.

The website is a personal appreciation gift from Moaz Mohamed to Salma, celebrating her intelligence, hard work, dedication, and academic excellence.

IMPORTANT: The experience must be visually stunning but SIMPLE. Do not create multiple pages, navigation menus, dashboards, or unnecessary sections.

DESIGN DIRECTION:
- Feminine, dreamy, elegant, soft and luxurious.
- Color palette: blush pink, baby pink, ivory cream, soft lavender, and rose gold.
- Beautiful typography combining elegant serif headings with clean readable text.
- Soft glowing particles, subtle sparkles, delicate shadows, and smooth transitions.
- Mobile-first responsive design.
- Avoid cartoonish graphics, emojis as flower replacements, and generic templates.

SCENE 1 — THE GREETING:

Show a beautiful minimal screen with a soft cream and pink gradient background.

Display the following text with a smooth typing or fade-in animation:

"Hello Lomy! ♡"

Then reveal:

"This gift is for you because you are the smartest girl I know, and one of the most amazing minds in the world."

Add a beautiful button:

"Open Your Surprise ♡"

Use subtle floating petals and tiny glowing particles in the background.

When the button is clicked, smoothly transition to the next scene.

SCENE 2 — THE FLOWER BOUQUET:

This is the most important visual part of the website.

Display a breathtaking, realistic, luxurious flower bouquet in the center of the screen.

BOUQUET REQUIREMENTS:
- Soft blush pink roses.
- Beautiful white roses.
- Delicate pink peonies.
- Tiny white baby's breath flowers.
- Elegant cream and pastel pink wrapping paper.
- A beautiful satin pink ribbon tied around the bouquet.

The flowers should look realistic, detailed, premium, and professionally arranged.

Do NOT use emoji flowers or simple flat illustrations.

The bouquet should have a subtle floating animation, with gentle movement and a few falling petals.

Add soft lighting and magical sparkles around it.

SCENE 3 — THE ENVELOPE AND BUTTERFLY:

A small elegant cream-colored envelope should appear attached to the bouquet's ribbon.

A delicate lavender-pink butterfly enters the scene and gently flies around the bouquet.

The butterfly eventually lands on the envelope.

Display a small elegant label:

"Click Here ♡"

Make the envelope interactive.

When clicked:
- The butterfly gently flies away.
- The envelope opens with a realistic unfolding animation.
- A beautiful certificate emerges from the envelope.
- Transition smoothly to the final scene.

SCENE 4 — THE CERTIFICATE:

Display an elegant luxury certificate in the center.

Certificate design:
- Warm ivory paper.
- Thin rose-gold decorative borders.
- Delicate floral corner decorations.
- Small elegant golden seal.
- Beautiful serif typography.
- Sophisticated academic award aesthetic.

CERTIFICATE CONTENT:

CERTIFICATE OF EXCELLENCE

THE BRILLIANT MIND AWARD

Proudly Presented To

SALMA HOSSAM

In Recognition of Outstanding Intelligence,
Dedication, Hard Work & Academic Excellence.

Awarded to an extraordinary mind
with a bright future ahead.

SPECIAL TITLE:

"Future Artificial Intelligence Engineer"

Presented By:
Moaz Mohamed

Date:
Automatically display the current date.

Add a beautiful handwritten-style signature reading:

"Moaz Mohamed"

Add subtle decorative stars, tiny flowers, and golden details around the certificate.

FINAL TOUCHES:

- A soft celebratory confetti animation when the certificate appears.
- Gentle background music with an optional mute/unmute button.
- A button to replay the surprise.
- A button to download the certificate as a high-quality image or PDF.
- Smooth animations throughout the entire experience.
- Ensure every interactive element works properly.

TECHNICAL REQUIREMENTS:

- Build the complete functional website.
- Use React and clean, maintainable components.
- Make the experience fully responsive, especially on mobile phones.
- Optimize animations for smooth performance.
- Do not use placeholder images for the final bouquet.
- Use high-quality realistic flower imagery or generated floral assets.
- Make sure all text is spelled correctly.
- Do not add unnecessary content or sections.

THE MOST IMPORTANT THING:

The website should feel like opening a beautifully wrapped personal gift.

The experience should be emotional, elegant, feminine, magical, and memorable.

Keep it minimal. Every visual detail must have a purpose.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploying to GitHub Pages

The site is prerendered to plain static files (no server needed).

1. Push this project to a GitHub repository (branch `main`).
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes the site at
   `https://<user>.github.io/<repo>/`.

Local static build (use your repo name as the base path):

```sh
BASE_PATH=/<repo> bun run build:pages   # output in .output/public
```

Put the song at `public/its-you.mp3`.
