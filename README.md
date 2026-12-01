# Cerberus website

Static site, no build step. Pages: index, downloads, manual, features, privacy, terms, security, support. Downloads links to the Cerberus_beta GitHub releases; fill in the SHA-256 and signing fingerprint on downloads.html after the first beta build. Assets: cerberus_manual.pdf (the user manual; replace it with each new edition under this exact name, the app links to it),  style.css, theme.js (light/dark toggle; dark is the default, the choice is kept in the visitor's browser), dog.svg and dog-light.svg (hero art, white and black lines, red eyes), logomark-dark.svg and logomark-light.svg (navbar shield with the dog head), favicon.svg, bg.svg and bg-light.svg (fixed backgrounds), fonts/ (Orbitron and Manrope, SIL OFL).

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
