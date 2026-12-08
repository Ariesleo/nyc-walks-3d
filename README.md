# NYC Walks in 3D

This is a one-page website that flies through your trip to New York (the overnight bus on Jan 5) and your four NYC walking days (Jan 6 to 9, 2027) on a night-time 3D map of Manhattan. It has real 3D buildings, a gold route that follows real streets, numbered gold pins, a photo card at every stop, and a distance counter, like the reel you liked.

It also has two sample cities, Chicago and San Francisco, with two walking days each. You pick a city from the side menu.

The site is two files: `index.html` (the page) and `config.js` (your token and settings). There's nothing to install or build.

---

## 1. Get a free Mapbox token (about 5 minutes)

The 3D city, the night lighting and the walking routes all come from Mapbox, so the page needs a Mapbox key, which Mapbox calls a "token".

1. Sign up at https://account.mapbox.com/auth/signup/
2. Open https://account.mapbox.com/access-tokens/
3. Copy the **Default public token**. It starts with `pk.`

Use the `pk.` token only. Never put a secret token (one that starts with `sk.`) in a website.

## 2. Put the token in config.js

Open `config.js` and paste your token between the quotes on this line:

```js
  mapboxToken: "",
```

(If you leave it empty, the page asks for a token the first time it opens and keeps it in that browser only.)

On GitHub Pages, keep it empty and use a repository secret instead, as described in step 4. That way the token isn't in your repo's files.

## 3. Try it on your computer

Open a terminal in this folder and run one of these:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open the address it prints (for example http://localhost:3000 or http://localhost:8000).

It's better to use a small local server like this than to double-click the file, because some browsers block map requests from `file://` pages. Don't open it from a file preview (like the one in Claude): previews block the map.

## 4. Put it online (pick one)

**Netlify Drop (easiest, no account setup needed to start)**
1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. Netlify gives you a link like `https://something.netlify.app`.

**GitHub Pages** (how this site is published)
1. Make a new public repository and push all the files, including `.github/workflows/deploy.yml`.
2. In the repository, go to Settings, then Secrets and variables, then Actions, and add a repository secret named `MAPBOX_TOKEN` with your `pk.` token.
3. Go to Settings, then Pages, and set Source to "GitHub Actions".
4. Every push to `main` now publishes the site. The workflow adds the token to `config.js` in the published copy only. Your site appears at `https://<your-username>.github.io/<repo-name>/` a minute or two after each push. You can follow progress in the repository's Actions tab.

**Vercel** works too: run `npx vercel` in this folder and follow the prompts.

## 5. Lock your token to your site (important)

Anyone can read a token that sits inside a website. To stop other sites from using yours:

1. Go to https://account.mapbox.com/access-tokens/ and click your token (or create a new public token just for this site).
2. Under **URL restrictions**, add your site's address, for example `https://something.netlify.app`, and `http://localhost:8000` if you still want to test on your computer.
3. Save.

---

## How to use the page

- **City menu**: the first button in the top row (with the three lines) opens a side menu with New York, Chicago and San Francisco. Pick one and the camera flies across the country to it. The page remembers your last city, and each city has its own link: add `#nyc`, `#chicago` or `#sf` to the site address.
- **Chicago and San Francisco** are sample tours of the classic sights, with suggested times and no dates. Their tips stay general (free or paid, where to look) and don't list prices or opening hours, so check those before you go.
- **Day chips** along the top: pick Getting there (the rideshare and overnight bus from Ohio), All days, or Day 1 to 4. The page opens on Day 1, and All days covers only the four days in Manhattan. The sample cities have All days, Day 1 and Day 2.
- **Start the walk**: the camera flies along the route and stops at each place with a photo card. It moves on by itself after a few seconds.
- **Controls** at the bottom: back, play or pause, next, and Overview.
- **Tap a gold pin** to jump straight to that stop. Each pin shows the stop's name above its number. When names would overlap, the less important one fades out until there's room; the current stop's name is gold and always shows.
- **On a phone**, the stop card is a slim strip at the bottom so the 3D city stays in view, and the distance counter sits at the top right. Tap the strip (or its arrow) for the full card with the photo, details and Directions; that pauses the tour. Tap the arrow again to shrink it.
- **Keyboard**: right and left arrows move between stops, Space plays or pauses, Esc goes back to the overview.
- **Directions** on a card opens Google Maps walking directions to that stop.
- You can drag the map at any time. Right-drag (or drag with two fingers) tilts and turns it.

## Things you can change

These settings are in `config.js`:

| Setting | What it does |
|---|---|
| `theme` | `"default"` is the reel's look: a navy night city with warm lit windows. `"monochrome"` is black and grey, and `"faded"` is a softer version of default. |
| `snow` | `true` adds light snow on laptops and desktops, in New York and Chicago only (never in San Francisco). Set it to `false` to turn it off. |
| `maxPixelRatio` | How sharp the map is on high-resolution screens. Change `2` to `1` if the fly-through feels choppy. |

Each city's days are lists inside `index.html`: `NYC_DAYS` (your trip), `CHI_DAYS` and `SF_DAYS`. Each stop looks like this:

```js
{n:"Times Square", ll:[40.7580,-73.9855], t:"12:00 PM", dur:"45 min",
 wiki:"Times Square", sub:"Billboards that never sleep",
 gtk:"Free. Cheese slice at Joe's Pizza", d:"Joe's Pizza is at 1435 Broadway and 40th St."}
```

- `ll` is latitude, then longitude. You can copy both from Google Maps by right-clicking a spot.
- `wiki` is the Wikipedia article the photo comes from.
- `gtk` is the red "Good to know" line.
- `via` (optional) adds points the route has to pass through, and `mode:"f"` marks a ferry ride, which is drawn as a dashed blue line. The Getting there stops are in `NYC_TRIP`, just below the NYC days, where `mode:"car"` is the rideshare (gold) and `mode:"bus"` is the bus (white-blue).
- The landmark names on the map (the dark labels without numbers) are in `NYC_LABS`, `CHI_LABS` and `SF_LABS`.
- The `CITIES` list ties each city together: its name, its days, the photo and text in the side menu, the overview's text, the camera's heading (`brg`), and whether it snows. To add a city, add its days and labels, then add an entry to `CITIES`.

## Where things come from

- **3D buildings, landmarks and night lighting**: the Mapbox Standard map style.
- **Walking routes**: the Mapbox Directions API (walking). Getting there uses the driving profile instead, and its bus leg is an approximate highway route, not the bus's exact roads. Each browser saves the routes after the first visit, so a returning visitor doesn't ask for them again. If a route request fails, the page draws a straight line for that stretch instead.
- **Photos**: the main image of each place's Wikipedia article, using only freely licensed photos. Each card credits the photographer and license and links to the photo's page. If no photo is found, the card shows the stop number instead.
- **Distances**: measured along the routes Mapbox returns, so they're real walking distances.

## Cost

Mapbox's pricing page lists the first 50,000 web map loads each month as free. Directions requests have their own free amount. Check https://www.mapbox.com/pricing for the current numbers and any limits on your account. A personal trip site uses only a tiny fraction of this. Each new visitor loads the map once and makes about 24 route requests for New York, plus about 12 for each other city they open.

## If something goes wrong

| What you see | What to do |
|---|---|
| Clicking Start does nothing, or the page says "Open it from a web address instead" | The file is open inside a preview (for example the file preview in Claude, or a phone's file viewer). Previews block the outside map data, and some block buttons too. Open it with Netlify Drop or a local server (steps 3 and 4). |
| The "One step before takeoff" token box | The token in `config.js` is empty, or `config.js` wasn't uploaded next to `index.html`. Paste your `pk.` token there, or paste it into the box. The box checks the token with Mapbox and tells you if something's wrong with it. |
| "Mapbox didn't accept that token" | The token was copied incompletely, or your site's address isn't in the token's URL restrictions. |
| A plain list instead of a map | The browser can't run 3D maps (it needs WebGL 2). Try an up-to-date Chrome, Edge, Safari or Firefox. |
| Routes are straight lines | Route requests failed, usually because of the token's URL restrictions. Fix them, then clear the site's data in your browser so it asks again. |

## Good to know

- This page can't run inside a Claude artifact, because artifacts block outside map data. It has to be hosted somewhere like Netlify or GitHub Pages.
- **Speed:** the city's walking routes and photos are requested at once when it opens, the city appears as soon as it can be drawn, and routes and photos are saved in the browser, so later visits are faster. The 3D city itself is the heaviest part. If it feels slow on a laptop, set `maxPixelRatio` to `1` and `snow` to `false` in `config.js`.
- It was tested with a stand-in for Mapbox, which covers the tour logic, cards, counter and controls. The real 3D render was not previewed before it was handed over, so open it once yourself and check how it looks.
