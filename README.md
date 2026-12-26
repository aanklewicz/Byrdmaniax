# Byrdmaniax

A personal, offline catalogue of The Byrds and every studio album made by the people who flew with them.

It covers the band's eleven members. That's the ten who were officially in The Byrds between 1964 and 1973, plus Gram Parsons. McGuinn has always called Gram a hired sideman, but he was announced, photographed and toured as a Byrd, so he's in.

For each of those eleven people, the catalogue follows their studio albums across their careers: The Byrds, their solo records, and every band they belonged to. So it includes CSN, CSNY, Crosby & Nash, the Flying Burrito Brothers, Manassas, the Desert Rose Band, Firefall and more. It leaves out acts with no Byrd as a member, such as the Stills–Young Band. It also leaves out live albums and compilations.

## Running it

Open `index.html` in any browser:

```bash
open index.html
```

You don't need a server, a build step or an internet connection. Everything is plain HTML, CSS and JavaScript loaded straight from disk.

## Privacy

The site has no analytics and no cookies. It doesn't use `localStorage`, and it makes no network requests while you browse. Cover images are stored in the project, not loaded from other sites. The only time anything goes out to the internet is when you click an **Apple Music** or **Discogs** button on an album page, which opens that site in a new tab.

## What's in it

- **Album pages.** Each one has the release and recording dates, studio, label, producer, length and chart peaks. You also get a few paragraphs on the record, the tracklist by side with songwriters (and lead vocals where known), and the personnel. Every Byrd in the personnel links to their page.
- **Member pages.** Each has a bio, key facts, the bands they were in with years, their studio albums grouped by band, and their guest spots on other albums in the catalogue.
- **Albums.** You can filter by any combination of Byrds, by decade or by act. Pick two or more Byrds to see the albums they made together, and tick "Include guest spots" to count guest appearances too.
- **Bands.** Every act in the catalogue, with coloured dots showing which Byrds played in it.
- **Timeline.** Each Byrd's studio albums plotted across six decades. Hover over an act in the legend to highlight it everywhere it appears.
- **Home.** A chart of who was in the band when from 1964 to 1973, a "drop the needle" random-song card, and a shelf of the twelve Byrds albums.
- **Search.** Press `/` to search songs, songwriters, albums, people and session musicians.

## Layout

```
index.html          Page shell; loads the data files, then the app
css/style.css       Styles, with light and dark modes
js/app.js           The whole app: hash-based router and views
data/core.js        The eleven Byrds, the line-ups, and the data schema (see header comment)
data/byrds.js       The Byrds' 12 studio albums
data/mcguinn-clark.js            McGuinn and Gene Clark solo work, Dillard & Clark, McGuinn, Clark & Hillman
data/crosby.js                   Crosby solo, CSN, CSNY, Crosby & Nash, CPR
data/hillman.js                  Hillman solo, Manassas, SHF, Desert Rose Band, Hillman & Pedersen, and others
data/parsons-white-fbb.js        Gram Parsons, Flying Burrito Brothers, Kentucky Colonels, Muleskinner, Gene Parsons
data/battin-clarke-kelley-york.js  Skip Battin, NRPS, Firefall, Rising Sons, John York
data/media.js       Cover image paths and Apple Music / Discogs links for each album
covers/             Locally stored album artwork, one file per album id
```

Each data file is a plain script that adds to a shared `window.BYRDS` object, which is why the site works straight from disk.

## Editing the data

To fix a fact, open the data file for that album's act and edit the entry. Album ids, the `group` field and `member` ids must match existing entries. Use the person ids from `data/core.js`, and put `guest: true` on players who weren't members of that album's act.

To check everything after an edit:

```bash
node -e "global.window={};['core','byrds','mcguinn-clark','crosby','hillman','parsons-white-fbb','battin-clarke-kelley-york'].forEach(f=>require('./data/'+f+'.js'));const B=window.BYRDS;const ids=B.albums.map(a=>a.id);console.log(B.albums.length,'albums; duplicate ids:',ids.filter((x,i)=>ids.indexOf(x)!==i))"
```

## Accuracy

The album data was compiled mostly from Wikipedia, MusicBrainz and AllMusic, with liner-note transcriptions from sites such as Sessiondays. Some parts are less reliable than others:

- Lead vocals are the shakiest field. Some were filled in without a source, and many tracks leave them blank.
- The McGuinn, Clark & Hillman albums and John York's records have thin personnel credits.
- Some chart peaks and track lengths are missing or conflict between sources.

Where sources disagreed, the album page says so in a "Liner note" box.

Where no real cover was found, the album shows a generated pattern instead. Where no exact Apple Music or Discogs match was found, its button runs a search on that site instead.
