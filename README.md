# Cerberus website

Static site served by GitHub Pages from `main`. All downloads are in `downloads/`, so nobody has to visit GitHub.

- **New app version:** put the file in `downloads/`, delete the old one, change its name and version in the pages, then run `python3 tools/build.py`. It stamps every download button and hash with the real size and SHA-256. `dl.js` shows the percentage in the button and refuses a file that doesn't match.
- **Manual:** `manual.html` is the only copy of the text; `manual.js` adds the device switch, search, tour and checklist. After editing, run `node tools/make-manual-pdf.js` to rebuild `cerberus_manual.pdf` (the app links to that exact name), then `tools/build.py` again.
- `cerberus_windows_guide.pdf` is the Windows-only edition of the same text, made by the same script.
- `img/app-*.webp` are real screens from Cerberus for Linux with sample items, 510 x 870. The tour's tap areas in `manual.js` are measured on them.
- `style.css`, `theme.js` (light/dark), `dog*.svg`, `logomark-*.svg`, `favicon.svg`, `fonts/` (SIL OFL).

## Publish on GitHub Pages
1. Create a NEW PUBLIC repo named `cerberus` (keep the app source repo private).
2. Put the contents of this folder at the repo root and push to `main`.
3. Repo Settings > Pages > Source: "Deploy from a branch" > `main` / `/ (root)` > Save.
4. After a minute the site is at https://petedjenkinsauthor.github.io/cerberus/
   Privacy policy URL for Play: https://petedjenkinsauthor.github.io/cerberus/privacy.html

Termux:
```
git clone https://github.com/peteDJenkinsAuthor/cerberus.git
cp -r site/. cerberus/ && cd cerberus
git add -A && git commit -m "Cerberus site" && git push
```
