# coupdefoud.re

The Coup de Foudre website: plain HTML, one stylesheet (`styles.css`) and one script (`site.js`). There is no build step. Pushing to `main` publishes to https://www.coupdefoud.re through GitHub Pages.

- GitHub Pages serves `donate.html` at `/donate`, so internal links leave off `.html`.
- The header and footer are repeated in every page. Change them everywhere.
- `new-page`, `contact-us`, `welcome`, `art`, `build` and `play` redirect old Squarespace addresses.
- Photos in `images/` are the full-size originals; `-1200.jpg` files are smaller copies for `srcset`.
- Fonts are Jost and Figtree, self-hosted under the Open Font License.

## Not connected yet

The contact form, newsletter sign-up and donations have no backend, so their pages say they are unavailable. To turn one on, replace the `.notice` block in `contact.html`, `index.html` or `donate.html`.
