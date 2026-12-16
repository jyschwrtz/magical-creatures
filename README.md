# Little Creature Lab

A tiny, browser-only creature creator made with HTML, CSS, and vanilla JavaScript. No build step, account, backend, or external service is needed.

## Try it

Open `index.html` in a browser. Choose a body shape and color; body shape changes both the head and torso, and outfits are sized to match. Mix and match legs, arms, wings, eyes, ears, magical type, horns, tails, hair, body patterns, accessories, clothes, and mouth. Creatures can have two or four legs and arms, two or four eyes, and one or two tails. Choose short or long hair, add spots or stars, try a crown or glasses, or dress up in a T-shirt, wizard robe, tutu, or banana suit. Use **Randomize** near the top of the settings to create a surprise combination. The preview stays in view while you scroll through the settings on a desktop. Click a saved creature's card to load it, or select **Remove** to delete it. Type a name and select **Save my creature**. Saved creatures stay in that browser using `localStorage`, so they are not shared across browsers or devices.

## How it works

- **HTML** (`index.html`) gives the page its structure: the choice buttons, name box, creature drawing, and collection.
- **CSS** (`styles.css`) makes the page colorful and responsive. The creature itself is an SVG drawing, so it stays crisp as the screen changes size.
- **JavaScript** (`app.js`) listens for button clicks, updates the drawing, and saves the collection in browser storage.

The creature's choices are kept together in the `creature` object in `app.js`. To add a body shape, add another path to `shapePaths` and another choice button in `index.html`. Most other features work the same way: a choice button updates the matching part of the SVG drawing. The browser stores only the choices and name—not an image—so the drawing can be recreated whenever the page opens.

## A note for grown-ups

Browser storage is convenient for a family project, but it is local to this browser profile. Clearing browser data also clears the collection.
