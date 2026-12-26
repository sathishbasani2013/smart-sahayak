# AV TOOL – Your Everyday Digital Assistant

A responsive, static website with 69 browser-based tools. Built using HTML, CSS and vanilla JavaScript. No login or backend is required.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or preferably run a local static server:
   - Python: `python -m http.server 8080`
   - Open `http://localhost:8080`
3. Internet is required to load the PDF/QR libraries from their CDNs and to use live currency conversion.

## Deploy to Cloudflare Pages using GitHub
**Protect your existing live website first.** Do not replace the current production branch or root folder until you have tested this project on a separate branch or preview deployment.

1. Download and extract this ZIP on your computer.
2. In your GitHub repository `sathishbasani2013/smart-sahayak`, create a new branch such as `av-tool-test`.
3. Upload the extracted project files and folders to that branch (keep `index.html` at the project root).
4. In Cloudflare Pages, connect the GitHub repository and select the test branch for a preview project/deployment.
5. Build settings:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` (or the repository root, depending on the Cloudflare Pages setup screen)
6. Test the preview URL on desktop and mobile. Try each category and tool, especially PDF tools with sample files.
7. Only after approval, merge the tested branch into the production branch or change the production deployment branch. Keep a copy of the old site so you can roll back.

## Included folders
- `index.html` – page structure and third-party library references
- `assets/css/styles.css` – responsive design and brand styling
- `assets/js/app.js` – tool catalogue, language switcher and tool logic
- `_headers` – basic browser security headers

## Tool notes and limitations
- Image conversion and resizing use the browser Canvas API. JPEG target size is best-effort because browser encoders cannot guarantee an exact KB size.
- PDF tools use `pdf-lib`; PDF-to-images uses PDF.js; text-to-PDF uses jsPDF; QR generation uses QRCode.js. These libraries are loaded from public CDNs, so an internet connection is needed.
- PDF compression re-saves the document with pdf-lib. It cannot guarantee a smaller file for every PDF, particularly already-optimized or image-heavy files.
- Currency conversion uses the public `open.er-api.com` endpoint. Rates are indicative and may be delayed; this is not a financial or transaction service.
- Money and loan calculators are estimates. Confirm actual terms, fees, taxes and rates with the relevant institution.
- Most file processing happens locally in the browser. Currency conversion contacts a public rates endpoint. No analytics, login, database or file upload endpoint is included.
- Some browsers restrict clipboard access on non-secure local pages. Use localhost or HTTPS.

## Troubleshooting
- If a library is still loading, wait a few seconds and retry.
- If a PDF is password-protected, unlock it before processing.
- Use modern Chrome, Edge or Firefox. Large PDFs/images may need significant device memory.
- This is a static front-end project; there is no admin panel or server-side storage.

## License
Project source is provided for your use. Third-party libraries remain subject to their respective licenses.
