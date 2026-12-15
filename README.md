# Goal tracker

A minimalist, one-thumb goal tracker installed on the iPhone home screen as a web app.

- Live at https://chainmailchan.github.io/dotcanvasv1/ (GitHub Pages, served from `main`).
- Entries are stored on the phone only (localStorage). Backup: the `···` button on the launcher exports and imports a JSON file.
- `sw.js` fetches the newest files on every open and falls back to the cache offline.
- When changing the app, bump the number in `version.txt` so an already-open app reloads itself the next time it returns to the foreground.
