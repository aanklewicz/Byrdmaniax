# Byrdmaniax

A personal catalogue of studio albums by The Byrds and their members.

It follows eleven musicians from the band's 1964–1973 line-ups, including Gram Parsons, who toured with The Byrds and helped shape `Sweetheart of the Rodeo`.

The catalogue includes Byrds albums, solo records and studio work with other bands, including CSN, CSNY, Crosby & Nash, the Flying Burrito Brothers, Manassas, the Desert Rose Band and Firefall. It focuses on acts with a Byrd in the line-up and includes selected archival studio releases.

## Privacy

The catalogue code uses no analytics, cookies, or browser storage. **Apple Music** and **Discogs** links open those services in a new tab.

## What's in it

- **Album pages.** Each one has the release and recording dates, studio, label, producer, length and chart peaks. You also get a few paragraphs on the record, the tracklist by side with songwriters (and lead vocals where known), and the personnel. Every Byrd in the personnel links to their page.
- **Member pages.** Each has a bio, key facts, the bands they were in with years, their studio albums grouped by band, and their guest spots on other albums in the catalogue.
- **Albums.** You can filter by any combination of Byrds, by decade or by act. Pick two or more Byrds to see the albums they made together, and tick "Include guest spots" to count guest appearances too.
- **Bands.** Every act in the catalogue, with coloured dots showing which Byrds played in it.
- **Timeline.** Each Byrd's studio albums plotted by release year. Hover over or focus an act in the legend to highlight its albums.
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
data/parsons-white-fbb.js        Gram Parsons, Flying Burrito Brothers, Kentucky Colonels, Muleskinner, Gene Parsons, Parsons Green
data/battin-clarke-kelley-york.js  Skip Battin, NRPS, Firefall, Rising Sons, John York
data/media.js       Cover image paths and Apple Music / Discogs links for each album
covers/             Album artwork served with the site
```

Each data script adds entries to the shared `window.BYRDS` object.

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

Selected references for the line-up, biography and discography corrections:

- The [Rock & Roll Hall of Fame’s Gram Parsons profile](https://rockhall.com/inductees/gram-parsons/) and [Gram Parsons estate timeline](https://gramparsons.com/index.php?page=timeline) cover Parsons’ induction and early bands. The [National Park Service history of Joshua Tree](https://www.govinfo.gov/content/pkg/GOVPUB-I29-PURL-gpo58677/pdf/GOVPUB-I29-PURL-gpo58677.pdf#page=208) covers the aftermath of his death.
- The [Clarence White biography](https://www.burritobrother.com/byrds.htm) and [history of the late Byrds](https://en.wikipedia.org/wiki/The_Byrds#Later_The_Byrds_(1968–1973)) cover the touring line-ups. The [Smithsonian Folkways notes for Pete Seeger](https://folkways-media.si.edu/docs/folkways/artwork/SFW40111.pdf#page=4) and the [Association for Cultural Equity notes](https://www.culturalequity.org/sites/default/files/2022-02/POPULAR%20SONGBOOK%20booklet.pdf#page=5) document selected Byrds track credits.
- [Meridian Green’s discography](https://meridiangreen.com/music/) and the [Fledg’ling edition credits](https://www.mainlynorfolk.info/folk/records/juliandawson.html) document Gene Parsons’ collaborations. [Global Recording Artists](https://www.gragroup.com/artists/johnyork.html), [Yukiko Matsuyama’s discography](https://yukikomatsuyama.bandcamp.com/album/creme-brulee) and [John York’s 2025 release listing](https://music.apple.com/us/album/not-quite-5/1823523120) document York’s releases.
- The Discography of Bluegrass Sound Recordings lists the original LPs for [Down Home Praise](https://www.ibiblio.org/hillwilliam/BGdiscography/?albumid=22319&v=fullrecord) and [Ever Call Ready](https://www.ibiblio.org/hillwilliam/BGdiscography/?albumid=2547&v=fullrecord). The [CMA’s 1989 awards record](https://cmaawards.com/news/year-category/1989/) and the [Country Music Hall of Fame and Museum’s 2022 concert listing](https://www.countrymusichalloffame.org/western-edge-opening-weekend-events) document the Desert Rose Band’s history.
