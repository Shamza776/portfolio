# Sharleen Jamoza – Backend Developer & AI Engineer portfolio

Plain HTML/CSS/JS. No build step. This is the `backend` branch. Keep it separate from `main`.

```
index.html      page layout and static text
styles.css      all styling (navy + amber)
app.js          renders project cards; edit PROFILE links at the top
projects.json   ALL projects. Add one entry here to add a card
```

## Your details
- Links (email, GitHub, LinkedIn) are in `PROFILE` at the top of `app.js`.
- Optional: real screenshots. Save e.g. `assets/mwalimu.png` and set `"image": "assets/mwalimu.png"` on that project. Without an image the card shows a drawn mock-up.

## Add a project
Copy an entry in `projects.json`, change the fields, and set `"status"`:
- `"live"` → full featured card with Live Demo + GitHub buttons
- `"planned"` → small "Under development" card in the "Under development" section

To promote M-PESA Analyzer when it ships: change its status to `"live"`, add `features`, `demo`, `github`, `note`.

## Preview locally
`fetch()` needs a server, so don't double-click index.html. Run one of:
- `npx serve .`
- `python -m http.server`

## Deploy
This branch has its own Vercel project. From this folder: `npx vercel@latest deploy --prod`.
