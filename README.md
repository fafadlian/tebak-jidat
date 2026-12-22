# Tebak Jidat

*Tebak kata ala Indonesia.* A Heads Up–style party game for phones with Indonesian word decks. It runs in the browser, with no app to install.

One player holds the phone to their forehead with the screen facing their friends. The friends give clues without saying the word. **Tilt the screen down for correct, up to skip.** You get as many as you can before the timer runs out.

<p>
  <img src="docs/home.png" alt="Home screen with the deck cards" width="260">
  <img src="docs/play.png" alt="A word during a round" width="520">
</p>

## Decks

| Deck | Words | What's in it |
|---|---|---|
| Makanan & Jajanan | 89 | Dishes, street snacks, kue, drinks |
| Kota & Tempat Wisata | 88 | Cities, islands, landmarks, tourist spots |
| Merek Lokal | 104 | Food and drink, toiletries, apps, banks, shops |
| Politik | 115 | Current and past figures, parties, political terms |
| Pop Culture | 140 | Singers, celebrities, bands, songs, sinetron, films, viral moments |
| Karakter: Agama, Mitos & Legenda | 82 | Religious figures, folklore, wayang, ghosts, world myths |
| Karakter: Anime & Kartun | 68 | Anime, Indonesian and Malaysian cartoons, animated films |
| Karakter: Film & Serial | 91 | Live-action films, streaming series, superheroes, horror |
| Hewan | 88 | Pets, farm animals, wildlife, sea creatures, insects |
| Profesi | 84 | Jobs from dokter to tukang parkir |
| Tebak Gerakan | 86 | Actions to mime without talking, phone on the table |
| Campur Semua | all | Every deck mixed together |

Word lists were put together in December 2026. Within a deck, words aren't repeated across rounds until most of the deck has been played. This is remembered in the browser.

## How to play

1. Open the page on a phone and pick a deck.
2. On iPhone, allow motion access when asked. The browser only asks after a tap.
3. Hold the phone sideways on your forehead, screen facing out. The countdown starts on its own once the phone is upright.
4. **Tilt down = Benar**, **tilt up = Lewati**. Bring the phone back upright between words.
5. When time is up, you get the score and a list of every word.

**Tap mode:** if motion sensors aren't available, or *Kontrol → Ketuk* is chosen, tap the **bottom half** for correct and the **top half** to skip. If the phone's rotation lock keeps the page in portrait, the **Putar layar** button turns the game screen sideways.

**Table mode:** decks marked `cara: "meja"` are for miming. The phone lies on the table, the person miming sees the word, and the group guesses. **Swipe up = Benar**, **swipe down = Lewati**. Tilt and the *Kontrol* setting are ignored for these decks. In *Campur Semua* their words are played on the forehead like any other.

Settings: round length of 60, 90 or 120 seconds, and tilt or tap controls.

## Run it

It's a static site: plain HTML, CSS and JavaScript, with no build step and no dependencies apart from a Google Font.

- **Locally:** open `index.html` in a browser. On a phone, tilt only works over HTTPS, so test tilt on the deployed site.
- **GitHub Pages:** go to *Settings → Pages → Build and deployment*, choose *Deploy from a branch*, then `main` and `/ (root)`. The site is then served at `https://<user>.github.io/tebak-jidat/`.

## Add words or decks

All words are in [`words.js`](words.js). Each deck looks like this:

```js
makanan: {
  nama: "Makanan & Jajanan",          // card title
  deskripsi: "Dari rendang sampai cilok", // small text on the card
  kata: [
    "Rendang",
    "Nasi Goreng",
    // one word or phrase per line, in quotes, followed by a comma
  ]
},
```

- **Add words:** add lines to a deck's `kata` list. Duplicates are removed when the game loads.
- **Add a deck:** copy a block, give it a new key (for example `hewan`), and fill in `nama`, `deskripsi` and `kata`. It shows up as a new card automatically and is included in *Campur Semua*. To give it its own icon, add an SVG under the same key in the `IC` object in `game.js`. Otherwise it gets a generic card icon.

- **Make it a table deck:** add `cara: "meja",` under `deskripsi` to play it with the phone on the table and swipes instead of tilt.

## Files

```
index.html   page layout and styles
game.js      game logic: decks, tilt detection, timer, scoring
words.js     all word lists
docs/        screenshots for this README
```

## How tilt detection works

The browser reports the phone's orientation as `beta` and `gamma`. From those, the game works out which way the screen is facing: `cos(beta)·cos(gamma)` is +1 when the screen faces the ceiling, −1 when it faces the floor, and 0 when it's upright. Past −0.6 counts as correct and past +0.6 counts as skip. The phone has to come back near upright before the next answer counts. This works whichever way the phone is turned sideways, and it avoids the jump in `gamma` that happens when a phone is held vertical.
