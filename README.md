# Creative Portfolio Template

A bilingual portfolio built with HTML, CSS and vanilla JavaScript. It includes a landing page, an About page, personal and professional galleries, project detail pages, a shop and a contact form.

## Preview and publish

1. Open `index.html` in a browser to preview. To serve it locally, run `python -m http.server 8000` from this folder and open `http://localhost:8000`.
2. Commit the contents of this folder at the root of your GitHub repository, including `.nojekyll`.
3. In the repository's **Settings → Pages**, select **Deploy from a branch** and choose your default branch and **/ (root)**.

Page links use hashes such as `#/artwork` and `#/contact` so they work under a GitHub Pages repository path and can be opened directly.

## Deploy to Cloudflare Workers

1. Upload the contents of this template to your GitHub repository root. Keep `index.html` and `wrangler.jsonc` at the same level, preserve the `fonts/` folder, and include the dotfiles `.assetsignore` and `.nojekyll`.
2. In Cloudflare **Workers & Pages**, create a **Worker** from your GitHub repository. Use `buildweb` for the Worker name or set `name` in `wrangler.jsonc` to match your chosen Worker name.
3. Set the production branch to `main` (or your default branch), keep **Root directory** at `/`, leave **Build command** empty, and use `npx wrangler deploy` for **Deploy command**. The included Wrangler configuration publishes the static assets from the repository root.
4. Deploy and open the Worker URL. Future commits to the connected production branch trigger another deployment.

## Make it yours

- Edit `config.js` to set your brand, bilingual text, services, contact options and footer links. Each social link takes a `label` and a `url`.
- Add your own images and videos to an `assets/` folder. Use paths relative to `index.html`, such as `assets/cover.webp`. Set `logo`, `homeMedia`, `namecard` and `showreel` as needed.
- Replace the three example entries in `projects`. Use unique IDs, set `group` to `personal` or `professional`, and choose a category from the corresponding list. Add `cover` and detail media such as `{ type: "image", src: "assets/detail.webp", caption: { en: "Detail", cn: "细节" } }`. Update `homeGallery` with the IDs you want to feature.
- Add shop items in `shop-products.js`. Each item takes `name: { en: "Product", cn: "商品" }`, an optional `cover` path, and a `url` pointing to your own storefront.
- Edit the page description in `index.html` and the colors in `palette.css`.

## Contact form

The template starts in demo mode. **Send Message** validates the inputs and shows a status locally. To enable delivery, set `formEndpoint` in `config.js` to a form endpoint you control. It must accept a multipart POST and return JSON. If it is hosted on a different origin, enable requests from your deployed site's origin. Keep service credentials in your backend.

The Inter and Barlow Condensed font licenses are included in `fonts/`.
