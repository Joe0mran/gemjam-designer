# GemJam AI Designer

A step-by-step jewelry designer for GemJam clients. Clients enter their details and sizes, choose a piece, stones, cuts, settings, parts and a gold plating colour (white, yellow or rose on sterling silver 925), confirm the design, generate a 3D product sheet, and send the order to GemJam for pricing.

The whole app is one file, `index.html`. It needs no server or database.

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub, for example `gemjam-designer`.
2. Upload all the files from this folder (`index.html`, `README.md`, `.nojekyll`) to the repository.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/gemjam-designer/`.

## Receiving orders by email

Orders are sent to **gemjem925@gmail.com** through FormSubmit (formsubmit.co), a free form-to-email service.

- The **first** order sent from the live site triggers a confirmation email from FormSubmit to gemjem925@gmail.com. Click its activation link once. Every order after that arrives automatically.
- If an order can't be sent automatically, the client sees buttons to send it by email or WhatsApp, or to copy it.

## Your settings

Near the top of the script in `index.html`, edit the `GJ` block:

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
