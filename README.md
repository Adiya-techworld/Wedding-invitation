# Aditya Wedding Invitation

A mobile-friendly Hindi + English wedding invitation website with a royal red-and-gold opening, animated envelope, five horizontally navigable event pages, and a countdown after the event pages.

## Files
- `index.html` — page content and event details
- `style.css` — visual design, event-specific backgrounds, and animations
- `script.js` — envelope animation, carousel navigation/swiping, and countdown
- `assets/wedding-music.mp3` — add your chosen MP3 here to enable background music

## Preview locally
Run this command from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` on the laptop. To open on a phone on the same Wi-Fi, use `http://YOUR-LAPTOP-IP:8000`.

## Publish with GitHub Pages
Upload the contents of this folder to a GitHub repository, enable GitHub Pages from Settings → Pages, and select the main branch/root folder.

## Details to customize
Search in `index.html` for `BRIDE'S NAME`, `Venue details coming soon`, and `Details to be announced` to update the bride's name, venue, and event timings. In `script.js`, update the `weddingDate` time when the ceremony time is confirmed. The countdown currently uses 6:00 PM India time as a temporary default.
