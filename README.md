# Akihero's Christening Website

A responsive, dependency-free event website for **Akihero Calex Niya Leynes** and his christening on **Sunday, December 6, 2026 at 11:00 AM**.

## What changed in this version
- Faces are no longer cropped: the hero uses a face-centered crop (assets/hero-face.jpg) and every other photo has a focal point (--fp on the <img> in index.html).
- Dark, futuristic look: starfield with shooting stars, glowing orbit ring, glass panels, cursor glow, 3D tilt on cards and photos, scroll reveals, glowing countdown.
- Background music (assets/music.mp3, an original soft lullaby loop) with a play/pause button and equalizer.
- Autoplay: the page tries to play on load. Browsers block sound until a person interacts, so a "Tap to enter" screen starts the music with one tap.
- To use your own song, replace assets/music.mp3 with your file of the same name.

## Features
- Editorial-style responsive design with mobile navigation
- Live countdown using the Philippines time zone (UTC+8)
- Event details with the supplied Google Maps links
- Ninong and Ninang lists from the supplied event notes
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
