# TYCOS MUSIC

A static artist and link sharing page for Tycos. No build, package installation or external font service is required.

## Preview

Open `index.html` directly, or run `python3 -m http.server 8080 --bind 127.0.0.1` in the project folder and visit [localhost](http://127.0.0.1:8080/). Share copies the current page URL, so local previews copy a local address.

## Editing

- In `index.html`, edit the artist information under `#artist`, the six destinations under `#music`, and the email address under `#bookings`. If changing social URLs, update the matching links under `#visuals` and in the footer too.
- The biography uses the alternate marble bust. To use a genuine portrait, put the photo in `assets/` and update the image source, dimensions and alternative text inside `.portrait`.
- `styles.css` contains the palette, lettering, layout, responsive breakpoints and animations. `share.js` handles the mobile menu, copy dialog and optional motion.
- The runtime files are `index.html`, `styles.css`, `share.js`, `favicon.svg` and the complete `assets/` directory. Keep their relative paths intact.

Cinzel, Cormorant Garamond and Manrope are bundled under the SIL Open Font License. See `assets/fonts/` for the license files. Platform marks belong to their respective owners.
