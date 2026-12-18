# GemJam AI Designer

A step-by-step jewelry designer for GemJam clients. Clients enter their details and sizes, choose a piece, stones, cuts, settings, parts and a gold plating colour (white, yellow or rose on sterling silver 925), confirm the design, generate a 3D product sheet, and send the order to GemJam for pricing.

It is a static site with no build step, server or database:

```
index.html          welcome page (step 1)
pages/              one HTML page per design step, in order:
  details, piece, style, main-stone, side-stones,
  setting, parts, plating, confirm, send
css/                base, header, main, preview, sheet styles
js/
  config.js         GemJam settings (the GJ block) and tiny helpers
  drawing.js        SVG drawing kit and part icons
  data.js           catalogue data (types, stones, cuts, settings...)
  pieces.js         per-piece pages: counts, side-stone placements and settings for each piece type
  rules.js          build rules: what can really be made (hides impossible options)
  state.js          design state, saving and page URLs
  ui-helpers.js     card/chip builders and size lists
  steps.js          the design steps (each names its page)
  summary.js        summary rows and order text
  render.js         rendering the current step and navigation
  sending.js        sending the order, optional AI description
  three-model.js    three.js 3D model builder (confirm and send pages only)
  sheet.js          product sheet UI and image export (confirm and send pages only)
  main.js           startup: works out which page it is on
```

`tools/audit.js` tests the build rules: run `node tools/audit.js` to check that nothing the pages offer is impossible to build.

Every page shares the same CSS and scripts. The design is kept in `localStorage`, so it carries from page to page. A page can only be opened once the steps before it are done; otherwise it sends the visitor back to the furthest step reached.

The scripts are plain (non-module) scripts that share one global scope, so load order in `index.html` matters.

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub, for example `gemjam-designer`.
2. Upload all the files and folders from this folder (`index.html`, `pages/`, `css/`, `js/`, `README.md`, `.nojekyll`) to the repository.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/gemjam-designer/`.

## Receiving orders by email

Orders are sent to **gemjem925@gmail.com** through FormSubmit (formsubmit.co), a free form-to-email service.

- The **first** order sent from the live site triggers a confirmation email from FormSubmit to gemjem925@gmail.com. Click its activation link once. Every order after that arrives automatically.
- If an order can't be sent automatically, the client sees buttons to send it by email or WhatsApp, or to copy it.

## Your settings

Edit the `GJ` block in `js/config.js`:

```js
const GJ={
 email:'gemjem925@gmail.com',
 whatsapp:'201099168364',   // digits only, with country code
 instagram:'https://www.instagram.com/gemjam99/',
 menu:'',                   // add your menu / catalogue link here
 cgtrader:'https://www.cgtrader.com/3d-print-models/jewelry'
};
```

## Notes

- The 3D product sheet loads three.js from cdn.jsdelivr.net, so it needs an internet connection.
- The "AI designer's notes" and the "Download PNG" button only work when the page is opened inside Claude. On GitHub Pages, the notes are written automatically from the client's choices, and clients save the sheet image by long-pressing (phone) or right-clicking (PC).
- Client progress is saved in their own browser, so they can come back and finish later.
