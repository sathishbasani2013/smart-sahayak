# SMART SAHAYAK – Starter Website

A responsive, static starter project for Cloudflare Pages. It includes a multilingual (English/Telugu/Hindi) homepage and 10 browser-based image tools.

## Included tools
1. JPG Compressor
2. JPEG to target KB
3. PNG Compressor
4. Image Resizer
5. JPG to PNG
6. PNG to JPG
7. WEBP to JPG
8. JPG to WEBP
9. Signature Resizer
10. Passport Photo Sheet

## Run locally
Open `index.html` in a modern browser. For a more realistic local server, use VS Code Live Server or:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages (free static hosting)
1. Create a GitHub account and a new repository.
2. Upload all files and folders in this project to the repository root.
3. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
4. Select the repository.
5. Framework preset: None. Build command: leave blank. Build output directory: `/` (or the repository root as requested by the dashboard).
6. Deploy. Cloudflare will provide a `*.pages.dev` address.

You can also use Cloudflare Pages direct upload by uploading the static site files, but Git integration makes future updates easier.

## Important before public launch
- Replace the placeholder contact email on `contact.html`.
- Review and complete Privacy Policy, Terms, Disclaimer and About pages.
- Add a real support/contact method.
- Test every tool on current Android, iOS and desktop browsers.
- Check image output quality and large-file memory usage.
- Add a cookie/consent notice if analytics or advertising technologies require it in the regions you serve.
- Apply for AdSense only after the site has useful original content, navigation and policy pages. Approval and earnings are not guaranteed.

## Technical notes
- The first version uses vanilla HTML/CSS/JavaScript and browser Canvas APIs.
- Image files are processed locally by the browser; there is no upload endpoint or database.
- JPEG/WebP output support varies by browser.
- A target file size is best-effort, not guaranteed. Reducing dimensions may be necessary.
- The passport sheet is a general printable layout, not a guarantee of compliance with any country's official photo specifications.
- Word/Excel/PowerPoint to PDF and advanced PDF conversion are not included in this first image-tools release.
