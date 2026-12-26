# A Christmas Wonderland for Avuu

## Run locally
`dist/index.html` works by double-click. Keep photos.js and photos/ beside it.
To rebuild after editing src/: `npm install` then `node build.mjs`.

## Add your photos
1. Copy pictures (under ~500 KB each is best) into `photos/` and `dist/photos/`.
2. In `photos.js` (and `dist/photos.js`): set `main.src`, and add one `{src:'photos/1.jpg', caption:''}` line per wall photo, up to 20.  `back` holds the two frames beside the main photo. Set `secret.src` for the hidden frame.
3. The current photos are stored inside `photos.js`, so they show on double-click. Photos added as file paths need `npx serve dist` or hosting.

## Deploy
Open https://app.netlify.com/drop and drag the `dist` folder onto the page. Send her the link.
Sign in to keep the site. Vercel or GitHub Pages also work. Anyone with the link can see the photos.

## Edit the words
Letter, note from Babu, surprise messages, captions: `src/config.js`, then rebuild.

## Files
src/world.js village · rooms.js museum and workshop · characters.js · controls.js joystick/camera · main.js camera, interactions, finale · spots.js shops, tickets, coins, secret spots · moments.js hug/kiss/rides · ui.js letter and pop-ups · audio.js synth music · pdf.js · save.js progress

## Features
Intro flyover, walking couple holding hands, WASD/arrows/drag/joystick/pinch, collisions, village with Ferris wheel, market, train, lake and bridge, Santa's sleigh, museum with a main photo, up to 20 wall photos and viewer, Santa, sealed letter with PDF, shops, ride tickets, wallet, 5 surprises with counter, finale with fireworks, crackers, hearts, snapshot, music/SFX volume, low/medium/high graphics, saved progress.

## Testing done
Automated run in headless Chromium at a 390x780 phone size: every location and surprise, no console errors.
NOT tested on a real iPhone or Android phone, and frame rate and sound were not checked there.

## Differences from the brief
Stylised low-poly, not Unreal-level realism (all shapes built in code, no downloaded models). Plain JavaScript + Three.js instead of React/TypeScript/GSAP/GLTF. Music is synthesised carols (public domain tunes), not a recorded orchestra. Doors use a fade transition instead of swinging open.

---
# Two-player online mode

## Run on your computer
    npm ci
    npm run build
    npm start          # http://localhost:8080
Two phones on the same Wi-Fi can open http://YOUR-COMPUTER-IP:8080 (allow Node through the firewall).

## Put it online (needed to play from two different places)
Netlify Drop cannot run this mode: it needs the Node server.
1. Create a GitHub repository (choose Private, your photos are inside) and upload this folder.
2. On https://render.com choose New > Blueprint and select the repository. `render.yaml` has the settings.
3. Open the address Render gives you.

Free Render services sleep after 15 minutes without traffic and take about a minute to wake. Rooms are kept in memory, so sleep, restart or redeploy ends them: create a new room.
Anyone with the address can see the photos.

## Database and environment
No database. The only setting is `PORT` (see `.env.example`); Render sets it itself.

## Test with two devices
1. Phone A: PLAY TOGETHER > Create as Adiii. Tap the "Avuu: offline" button at the top right, copy the link, send it.
2. Phone B (ideally on mobile data): open the link > JOIN OUR ROOM > Join room.
3. Check: each sees the other walk; Emote; Jump; a quick message; Hug when close; Tag, Chase Me, Hide and Seek.
4. Turn Phone B's internet off for 10 seconds, then on: she should return in the same room.

Automated test (two separate headless browsers): `python3 tests/multiplayer_test.py` (needs Python Playwright).

## Controls
WASD / arrows walk, Shift sprint, Space jump (twice for double), C crouch, E or Enter interact, R emotes, M map.
Phone: left joystick, right-side drag to look, and the on-screen buttons.
