# Akihero's Christening Website

A responsive, dependency-free event website for **Akihero Calex Niya Leynes** and his christening on **Sunday, December 6, 2026 at 11:00 AM**.

## Features
- Editorial-style responsive design with mobile navigation
- Live countdown using the Philippines time zone (UTC+8)
- Event details with the supplied Google Maps links
- Ninong and Ninang lists (19 ninang, 11 ninong)
- Photo gallery using the supplied family photos
- Accessible landmarks, descriptive image alt text, reduced-motion support, and basic social sharing metadata

## Run locally
No build step or package installation is required. Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example, `akihero-christening`).
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then click **Save**.
6. GitHub will publish the site at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

A GitHub Actions workflow is also included at `.github/workflows/pages.yml` for deployment through GitHub Pages Actions.

## Personalize before publishing
- Confirm the exact spelling/capitalization of all godparents' names.
- The church and reception are linked to the Google Maps URLs provided in the event notes. Add venue names or street addresses if you'd like them displayed.
- Add RSVP contact details if you want guests to RSVP online. No RSVP contact was included in the supplied materials.

## Futuristic edition
- Dark neon-blue theme, animated particle network, aurora, grid floor, 3D-tilt hero photo, scroll reveals.
- Background music (`assets/music.mp3`) tries to autoplay on load. Browsers often block sound until the first tap, so an "Enter" screen appears when blocked; any tap/key/scroll starts the music. A floating button mutes/unmutes.
- Hero uses `assets/hero-face.jpg` (square face crop); gallery photos have per-image focal points so faces stay visible.
