# BDM Learning Hub

Interactive learning site for Business Data Management, Weeks 1–12 (no separate Week 4; it is merged into Week 3):
concepts, formulas, worked examples, visuals, quizzes, question bank and cheat sheet.

Plain static site (HTML + CSS + JS), no build step.

## Host on GitHub Pages
1. Create a new public repository on GitHub (e.g. `bdm-learning-hub`).
2. Upload everything in this folder to the repository root (`index.html` must be at the top level),
   via **Add file → Upload files**, then **Commit changes**.
3. Go to **Settings → Pages**, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, and **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/bdm-learning-hub/`.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` here and visit http://localhost:8000.

Progress is saved in your browser's localStorage (per device/browser).
