# TYCOS MUSIC

A music and artwork landing page with six links, a record sleeve, the Ice theme and a share dialog. It uses plain HTML, CSS and JavaScript. All artwork and icons are included.

## Preview

Open `index.html` in your browser. To test sharing with a local URL, run `python3 -m http.server 8080 --bind 127.0.0.1` in this directory and open [the local page](http://127.0.0.1:8080/). The Share button copies the current address, so use the published site when sending links to listeners.

## Upload to GitHub

1. Extract the ZIP. Create a repository such as `tycosmusic`. Choose **Private** if you only want to store the source.
2. Upload the extracted files together to the repository root. Confirm that `index.html` appears at the top level beside `styles.css`, `share.js`, `favicon.svg` and `tycos.webp`.
3. Commit your changes.

## Optional publishing

If you want a public page, open **Settings → Pages** in a repository that supports GitHub Pages. Choose **Deploy from a branch**, select your branch (usually `main`) and choose **/(root)**. Save, then use the URL GitHub shows after deployment. Check the site's visibility before sharing.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit your page

- To change a destination, find its existing URL in `index.html` and replace the value inside the corresponding `href` quotes. Commit the edited file.
- To change the theme, replace `page Ice` with `page Acid`, `page Orchid` or `page Amber` in `index.html`.
- To update the sleeve, replace `tycos.webp` with a square WebP using the same filename.
- This static edition is independent of the hosted owner editor. Changes made in one copy do not affect the other.

## Credits

The share, play, close and link icons come from Lucide. See `LUCIDE-LICENSE.txt`. Platform names and marks belong to their respective owners.
