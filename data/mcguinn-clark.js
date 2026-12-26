/*
 * Byrdmaniax — Roger McGuinn and Gene Clark outside the Byrds.
 * Solo studio albums, Dillard & Clark, McGuinn, Clark & Hillman, and Clark's duo with Carla Olson.
 * (The 1980 McGuinn–Hillman album lives in another file.)
 */
(function (B) {

  // ---------------------------------------------------------------- groups

  B.groups["mcguinn-solo"] = {
    name: "Roger McGuinn",
    type: "solo",
    years: "1973–present",
    members: ["mcguinn"],
    blurb: "After he folded the Byrds in early 1973, McGuinn cut five albums for Columbia in five years, chasing a sound of his own with Jacques Levy as his lyric partner. A long gap followed until Back from Rio (1991) put the jingle-jangle back on the radio, and since the mid-1990s he has worked as a folk song archivist, recording at home and releasing music on his own terms."
  };

  B.groups["gene-clark-solo"] = {
    name: "Gene Clark",
    type: "solo",
    years: "1966–1991",
    members: ["gene-clark"],
    blurb: "The Byrds' first great songwriter left the band in 1966 and spent the next quarter-century making records that sold poorly and aged beautifully. His solo catalogue is small, scattered across five labels, and contains at least one album, No Other, that many fans rank above anything his old band made."
  };

  B.groups["dillard-clark"] = {
    name: "Dillard & Clark",
    type: "duo",
    years: "1968–1969",
    members: ["gene-clark"],
    blurb: "Gene Clark and banjo player Doug Dillard, late of the Dillards, teamed up in 1968 with Bernie Leadon in tow and made one of the founding documents of country rock. Clark's refusal to tour meant almost nobody heard it at the time; a more traditional second album followed in 1969 before Clark drifted away."
  };

  B.groups["mcguinn-clark-hillman"] = {
    name: "McGuinn, Clark & Hillman",
    type: "band",
    years: "1977–1981",
    members: ["mcguinn", "gene-clark", "hillman"],
    blurb: "Three original Byrds reunited in 1977, first on stage and then with a Capitol deal and the Miami production team of Ron and Howard Albert. The 1979 debut went gold on the back of a top-40 single, but Clark's health and habits pulled him out during the second album, City, and McGuinn and Hillman finished the run as a duo."
  };

  B.groups["clark-olson"] = {
    name: "Gene Clark & Carla Olson",
    type: "duo",
    years: "1986–1990",
    members: ["gene-clark"],
    blurb: "Carla Olson of the Textones met Clark at the last gig by his band the Firebyrds, and the two began writing together at his house. Their 1987 album So Rebellious a Lover became the best-selling record of Clark's solo career, and a live album recorded in 1990 followed after his death."
  };

  // ---------------------------------------------------------------- people

  B.people["mcguinn"] = Object.assign(B.people["mcguinn"] || {}, {
    fullName: "James Joseph McGuinn III",
    born: "July 13, 1942, Chicago, Illinois",
    instruments: "Vocals, 12-string electric and acoustic guitar, 6-string guitar, five-string banjo",
    summary: "The jingle-jangle at the heart of the Byrds, the only member to last the whole run, and later a one-man folk archive.",
    bio: [
      "Jim McGuinn grew up in Chicago and fell for folk music as a teenager, enrolling at the Old Town School of Folk Music in 1957, where he learned five-string banjo and 12-string guitar. He was good enough, young enough, to find work almost straight away as a hired accompanist on the commercial folk circuit, backing the Limeliters and the Chad Mitchell Trio and turning up on Judy Collins sessions. From 1962 he played guitar and sang harmony for Bobby Darin, and when Darin stepped back from performing, McGuinn landed in New York's Brill Building as a staff songwriter, absorbing the craft of the pop single.",
      "The Beatles changed everything. McGuinn started playing Beatles songs in folk clubs, wound up at the Troubadour in Los Angeles, and in 1964 began working with another Beatles-struck folkie, Gene Clark. With David Crosby, Chris Hillman and Michael Clarke they became the Byrds, and McGuinn's chiming Rickenbacker 12-string on \"Mr. Tambourine Man\" in 1965 gave American rock a new sound. He took the band through raga-flavoured jet-age psychedelia, country rock and long jam-band years, outlasting every other member until he dissolved the group in 1973. Along the way, in 1967, he changed his first name to Roger on the advice of the founder of Subud, the spiritual movement he had joined in 1965.",
      "His solo career began on Columbia in 1973 with an album that pulled in Clark, Crosby, Hillman, Clarke and Bob Dylan, and continued with a new record nearly every year: Peace on You, Roger McGuinn & Band, Cardiff Rose and Thunderbyrd. Most were co-written with Jacques Levy, his lyricist since the abandoned Gene Tryp musical. The high point came after McGuinn joined Dylan's Rolling Thunder Revue in 1975 and 1976; Cardiff Rose, produced by Mick Ronson with Revue players, is the sharpest and most adventurous of his 1970s records.",
      "In 1977 he reunited with Clark and Hillman, first on stage and then on a Capitol record deal. McGuinn, Clark & Hillman went gold in 1979, but the trio frayed quickly; Clark faded out during the second album, City, and McGuinn and Hillman split in 1981 after one more album as a duo. McGuinn left Subud the year he met Camilla, whom he married in 1978 and who became his manager and frequent co-writer. Through the 1980s he toured as a solo acoustic act without a record contract.",
      "Back from Rio (1991), made for Arista with Tom Petty, members of the Heartbreakers, Crosby and Hillman, was a deliberate return to the classic Byrds sound and the most commercially successful record of his solo career. The same month, the Byrds entered the Rock and Roll Hall of Fame. In the mid-1990s McGuinn started the Folk Den, posting a traditional song online every month; the project led to Treasures from the Folk Den (2001), a Grammy-nominated album of duets with Pete Seeger, Joan Baez, Judy Collins, Odetta and others, and a long run of home-recorded, self-released albums.",
      "He has kept touring into his eighties, often alone with a pair of 12-strings and a banjo, telling the stories behind the songs. In 2018 he and Hillman marked the fiftieth anniversary of Sweetheart of the Rodeo with a tour backed by Marty Stuart and His Fabulous Superlatives, a reminder that the man most associated with the Byrds' electric jangle had been a folk musician first and last."
    ],
    bands: [
      { name: "The Limeliters (accompanist)", years: "early 1960s" },
      { name: "Chad Mitchell Trio (accompanist)", years: "early 1960s" },
      { name: "Bobby Darin's band (guitar, harmony vocals)", years: "1962–1963" },
      { name: "The Byrds", years: "1964–1973", group: "byrds" },
      { name: "Bob Dylan's Rolling Thunder Revue", years: "1975–1976" },
      { name: "Roger McGuinn & Band", years: "1975", group: "mcguinn-solo" },
      { name: "Thunderbyrd", years: "1977", group: "mcguinn-solo" },
      { name: "McGuinn, Clark & Hillman (later McGuinn–Hillman)", years: "1977–1981", group: "mcguinn-clark-hillman" },
      { name: "Solo", years: "1973–present", group: "mcguinn-solo" }
    ]
  });

  B.people["gene-clark"] = Object.assign(B.people["gene-clark"] || {}, {
    fullName: "Harold Eugene Clark",
    born: "November 17, 1944, Tipton, Missouri",
    died: "May 24, 1991, Sherman Oaks, California",
    instruments: "Vocals, guitar, harmonica, tambourine",
    summary: "The Byrds' first great songwriter, who walked away at the peak and spent twenty-five years making beautiful records almost nobody bought.",
    bio: [
      "Gene Clark was the third of thirteen children in a working family in rural Missouri. He was playing rock and roll with a local combo, Joe Meyers and the Sharks, by about fifteen, then turned to folk music, forming the Rum Runners after high school and later joining the Surf Riders in Kansas City. In August 1963 the New Christy Minstrels heard him at the Castaways Lounge and hired him on the spot. He recorded two albums with the big, clean-cut ensemble before the Beatles convinced him there was something else to do, and he quit in early 1964.",
      "In Los Angeles he found Jim McGuinn playing Beatles songs at the Troubadour, and the two became the core of the Byrds. Clark was the group's main songwriter in its first year, the author of \"I'll Feel a Whole Lot Better\", \"Set You Free This Time\" and \"She Don't Care About Time\", a co-writer of \"Eight Miles High\", and the dark-browed frontman on tambourine. But songwriting royalties made him the richest Byrd and bred resentment, and he had a crippling fear of flying. In early 1966 he left. He returned for about three weeks in October 1967 after David Crosby's sacking, but an anxiety attack on tour ended that.",
      "His solo debut, made with the Gosdin Brothers and several Byrds, came out on Columbia in the same week as Younger Than Yesterday and sank. He moved to A&M and teamed with banjo player Doug Dillard; the two Dillard & Clark albums, the first above all, helped invent country rock, though Clark's refusal to tour meant few heard them. In 1970 he married Carlie McCummings and moved north to Albion on the Mendocino coast, where he wrote the songs for White Light (1971), an acoustic, inward-looking record that Dutch critics named album of the year. A&M shelved its follow-up, which surfaced only in the Netherlands as Roadmaster.",
      "Clark rejoined the original Byrds for their 1973 Asylum reunion album, on which his songs and singing were widely seen as the highlights. David Geffen kept him on Asylum, and in 1974 Clark and producer Thomas Jefferson Kaye spent more than $100,000 on No Other, an expansive, gospel-choired, cosmic country soul record. Geffen hated it, Asylum barely promoted it, and it was deleted within two years. Clark never really recovered commercially; Two Sides to Every Story followed on RSO in 1977, and a Silverados trio and the KC Southern Band backed him on the road.",
      "The reunion with McGuinn and Hillman brought a gold album in 1979, but Clark's drinking and drug use were taking hold, and he left the trio during the City sessions. In the 1980s he worked with the Firebyrds, released Firebyrd on the small Takoma label in 1984, angered his old bandmates by touring a 1985 tribute show under the Byrds name, and found a new partnership with Carla Olson. Their So Rebellious a Lover (1987) became the best-selling record of his solo career, and his songs were embraced by the paisley underground and jangle-pop bands who were rediscovering the Byrds.",
      "Tom Petty's cover of \"I'll Feel a Whole Lot Better\" on Full Moon Fever (1989) brought Clark a royalty windfall that, by most accounts, fed a destructive binge. He stood with the other four original Byrds at the Rock and Roll Hall of Fame in January 1991, already diagnosed with throat cancer, and died that May at 46, of heart disease brought on by a bleeding ulcer, with years of addiction a contributing factor. He is buried in Tipton under a headstone that reads \"No Other\". Since then, a stream of reissues, demos and tributes has made him one of rock's most cherished lost voices."
    ],
    bands: [
      { name: "Joe Meyers and the Sharks", years: "c. 1959–1962" },
      { name: "The Rum Runners", years: "1962" },
      { name: "The Surf Riders", years: "1963" },
      { name: "The New Christy Minstrels", years: "1963–1964" },
      { name: "The Byrds", years: "1964–1966, 1967, 1973", group: "byrds" },
      { name: "Gene Clark & the Group", years: "1966" },
      { name: "Gene Clark (solo)", years: "1966–1991", group: "gene-clark-solo" },
      { name: "Dillard & Clark", years: "1968–1969", group: "dillard-clark" },
      { name: "Gene Clark and the Silverados", years: "1975" },
      { name: "KC Southern Band", years: "1977" },
      { name: "McGuinn, Clark & Hillman", years: "1977–1979", group: "mcguinn-clark-hillman" },
      { name: "The Firebyrds", years: "early 1980s" },
      { name: "The 20th Anniversary Tribute to the Byrds", years: "1985" },
      { name: "Gene Clark & Carla Olson", years: "1986–1990", group: "clark-olson" }
    ]
  });

  // ---------------------------------------------------------------- Roger McGuinn albums

  B.albums.push({
    id: "roger-mcguinn-1973",
    title: "Roger McGuinn",
    group: "mcguinn-solo",
    year: 1973,
    released: "June 1973",
    recorded: "1972–1973",
    studio: "Wally Heider Studios, Los Angeles",
    label: "Columbia",
    producer: "Roger McGuinn",
    length: "34:31",
    summary: [
      "McGuinn's first solo album arrived only months after he had wound up the Byrds and taken part in the original quintet's reunion record for Asylum. Self-produced at Wally Heider's, it is a generous, varied set: Jacques Levy collaborations left over from the Gene Tryp years and after, a Moog-driven space novelty in \"Time Cube\", sea shanties and traditional ballads, and a fine reading of David Wiffen's \"Lost My Drivin' Wheel\".",
      "The guest list reads like a family reunion. Gene Clark, David Crosby, Chris Hillman and Michael Clarke all turn up, so for a few tracks the record is effectively the original Byrds again, while Bob Dylan adds harmonica and Bruce Johnston, Spanky McFarlane, Charles Lloyd and Hal Blaine fill out the sound. McGuinn long said Byrds reunion outtakes were used here; archival digging in 2009 showed that wasn't so.",
      "Critics have been kind to it in hindsight, with AllMusic giving it four stars. It remains the most Byrds-like of McGuinn's 1970s solo records, and the best place to start."
    ],
    tracks: [
      { side: "A", n: 1, title: "I'm So Restless", writers: "Roger McGuinn, Jacques Levy", length: "3:05", lead: "Roger McGuinn" },
      { side: "A", n: 2, title: "My New Woman", writers: "Roger McGuinn, Jacques Levy", length: "3:10", lead: "Roger McGuinn" },
      { side: "A", n: 3, title: "Lost My Drivin' Wheel", writers: "David Wiffen", length: "3:27", lead: "Roger McGuinn" },
      { side: "A", n: 4, title: "Draggin'", writers: "Roger McGuinn, Jacques Levy", length: "3:36", lead: "Roger McGuinn" },
      { side: "A", n: 5, title: "Time Cube", writers: "Roger McGuinn, Bob Hippard", length: "3:15", lead: "Roger McGuinn" },
      { side: "B", n: 1, title: "Bag Full of Money", writers: "Roger McGuinn, Jacques Levy", length: "3:19", lead: "Roger McGuinn" },
      { side: "B", n: 2, title: "Hanoi Hannah", writers: "Roger McGuinn, Jacques Levy", length: "2:50", lead: "Roger McGuinn" },
      { side: "B", n: 3, title: "Stone", writers: "Spooner Oldham, Dan Penn", length: "2:59", lead: "Roger McGuinn" },
      { side: "B", n: 4, title: "Heave Away", writers: "Traditional; arr. Roger McGuinn", length: "3:03", lead: "Roger McGuinn" },
      { side: "B", n: 5, title: "M'Linda", writers: "Roger McGuinn, Jacques Levy", length: "2:42", lead: "Roger McGuinn" },
      { side: "B", n: 6, title: "The Water Is Wide", writers: "Traditional; arr. Roger McGuinn", length: "3:05", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, guitars, banjo, Moog synthesizer, harmonica, producer" },
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals", guest: true },
      { name: "David Crosby", member: "crosby", roles: "Guitars, vocals", guest: true },
      { name: "Chris Hillman", member: "hillman", roles: "Bass", guest: true },
      { name: "Michael Clarke", member: "michael-clarke", roles: "Drums", guest: true },
      { name: "Bob Dylan", roles: "Harmonica", guest: true },
      { name: "Spanky McFarlane", roles: "Vocals", guest: true },
      { name: "Bruce Johnston", roles: "Piano, vocals", guest: true },
      { name: "Jerry Cole", roles: "Guitar", guest: true },
      { name: "Buddy Emmons", roles: "Pedal steel guitar", guest: true },
      { name: "Spooner Oldham", roles: "Organ, piano", guest: true },
      { name: "David Vaught", roles: "Bass", guest: true },
      { name: "Chris Ethridge", roles: "Bass", guest: true },
      { name: "Leland Sklar", roles: "Bass", guest: true },
      { name: "John Guerin", roles: "Drums", guest: true },
      { name: "Jim Gordon", roles: "Drums", guest: true },
      { name: "Charles Lloyd", roles: "Saxophone", guest: true },
      { name: "Hal Blaine", roles: "Tambourine, percussion", guest: true },
      { name: "Jimmy Joyce Children's Chorus", roles: "Vocals on the intro to \"Stone\"", guest: true }
    ],
    notes: "\"Lost My Drivin' Wheel\" and \"Bag Full of Money\" had been recorded by the Clarence White-era Byrds in 1972; those versions stayed in the vault until the 2000 CD reissue of Farther Along. The 2004 Sundazed CD adds \"John, John\" and Jackson Browne's \"Jamaica, Say You Will\", a song the late Byrds had sung live with Clarence White on lead."
  });

  B.albums.push({
    id: "peace-on-you",
    title: "Peace on You",
    group: "mcguinn-solo",
    year: 1974,
    released: "September 1974",
    recorded: "1974",
    studio: "The Record Plant and Wally Heider Studios, Los Angeles",
    label: "Columbia",
    producer: "Bill Halverson",
    length: "35:04",
    chart: { US: "92" },
    summary: [
      "For his second solo album McGuinn handed the controls to Bill Halverson and leaned on outside songs from Charlie Rich, Al Kooper, Dan Fogelberg and Donnie Dacus, alongside a handful of new Levy collaborations. The result is a glossy, Los Angeles studio record, heavy on strings, horns and choirs, with Kooper arranging and conducting.",
      "It was the best chart showing of McGuinn's 1970s solo albums, peaking at No. 92 on the Billboard 200 in October 1974, but critics were cool; AllMusic gives it two stars. \"Gate of Horn\" shares its name with the Chicago folk club of McGuinn's youth."
    ],
    tracks: [
      { side: "A", n: 1, title: "Peace on You", writers: "Charlie Rich", length: "4:01", lead: "Roger McGuinn" },
      { side: "A", n: 2, title: "Without You", writers: "Roger McGuinn, Jacques Levy", length: "4:07", lead: "Roger McGuinn" },
      { side: "A", n: 3, title: "Going to the Country", writers: "Donnie Dacus", length: "3:17", lead: "Roger McGuinn" },
      { side: "A", n: 4, title: "(Please Not) One More Time", writers: "Al Kooper", length: "3:23", lead: "Roger McGuinn" },
      { side: "A", n: 5, title: "Same Old Sound", writers: "Roger McGuinn", length: "3:30", lead: "Roger McGuinn" },
      { side: "B", n: 1, title: "Do What You Want to Do", writers: "Donnie Dacus", length: "3:00", lead: "Roger McGuinn" },
      { side: "B", n: 2, title: "Together", writers: "Roger McGuinn, Jacques Levy", length: "3:45", lead: "Roger McGuinn" },
      { side: "B", n: 3, title: "Better Change", writers: "Dan Fogelberg", length: "3:00", lead: "Roger McGuinn" },
      { side: "B", n: 4, title: "Gate of Horn", writers: "Roger McGuinn, Jacques Levy", length: "2:45", lead: "Roger McGuinn" },
      { side: "B", n: 5, title: "The Lady", writers: "Roger McGuinn, Jacques Levy", length: "4:16", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, guitar, bass" },
      { name: "Al Kooper", roles: "Guitar, piano, clavinet, arrangements, conductor", guest: true },
      { name: "Dan Fogelberg", roles: "Guitar, vocals", guest: true },
      { name: "Donnie Dacus", roles: "Guitar, vocals", guest: true },
      { name: "Tommy Tedesco", roles: "Flamenco guitar", guest: true },
      { name: "Al Perkins", roles: "Steel guitar", guest: true },
      { name: "Paul Harris", roles: "Keyboards", guest: true },
      { name: "Leland Sklar", roles: "Bass", guest: true },
      { name: "Russ Kunkel", roles: "Drums, percussion", guest: true },
      { name: "Howard Kaylan", roles: "Vocals", guest: true },
      { name: "Mark Volman", roles: "Vocals", guest: true },
      { name: "Jorge Calderón", roles: "Vocals", guest: true },
      { name: "Brian Russell, Tim Coulter, Brenda Gordon, Brooks Hunnicutt, Paul Stallworth, William McLeish Smith, Gwendolyn Edwards", roles: "Vocals", guest: true },
      { name: "Lee Kiefer", roles: "Arranger, conductor" },
      { name: "Bill Halverson", roles: "Producer" }
    ],
    notes: "The 2004 CD reissue adds \"Rock & Roll Time\", the McGuinn–Kris Kristofferson–Bobby Neuwirth song he would re-record for Cardiff Rose."
  });

  B.albums.push({
    id: "roger-mcguinn-and-band",
    title: "Roger McGuinn & Band",
    group: "mcguinn-solo",
    year: 1975,
    released: "June 1975",
    recorded: "1975",
    studio: "Los Angeles",
    label: "Columbia",
    producer: "John Boylan",
    length: "29:25",
    chart: { US: "162" },
    summary: [
      "McGuinn's third solo record was an experiment in democracy. He hired a young touring band and, unlike on his earlier solo albums, let them write: six of the ten songs come from the players, and two of McGuinn's four, \"Lover of the Bayou\" and \"Born to Rock and Roll\", are remakes of Byrds-era songs. The cover of Dylan's \"Knockin' on Heaven's Door\" is the best-known track.",
      "Reviewers were unkind to the band's material, though the group plays with a tight, energetic punch under producer John Boylan. They spent about a year opening for the Eagles and the Doobie Brothers before McGuinn broke them up, later concluding that a band should be a benevolent dictatorship."
    ],
    tracks: [
      { side: "A", n: 1, title: "Somebody Loves You", writers: "Stephen A. Love, Allen Kemp", length: "3:17" },
      { side: "A", n: 2, title: "Knockin' on Heaven's Door", writers: "Bob Dylan", length: "3:19", lead: "Roger McGuinn" },
      { side: "A", n: 3, title: "Bull Dog", writers: "Richard Bowden", length: "1:59" },
      { side: "A", n: 4, title: "Painted Lady", writers: "Greg Attaway, David Lovelace", length: "3:08" },
      { side: "A", n: 5, title: "Lover of the Bayou", writers: "Roger McGuinn, Jacques Levy", length: "3:25", lead: "Roger McGuinn" },
      { side: "B", n: 1, title: "Lisa", writers: "Roger McGuinn", length: "1:58", lead: "Roger McGuinn" },
      { side: "B", n: 2, title: "Circle Song", writers: "David Lovelace", length: "3:04" },
      { side: "B", n: 3, title: "So Long", writers: "Richard Bowden", length: "3:13" },
      { side: "B", n: 4, title: "Easy Does It", writers: "Roger McGuinn", length: "2:41", lead: "Roger McGuinn" },
      { side: "B", n: 5, title: "Born to Rock and Roll", writers: "Roger McGuinn", length: "3:20", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, guitars" },
      { name: "Richard Bowden", roles: "Guitar, vocals" },
      { name: "Stephen A. Love", roles: "Bass, vocals" },
      { name: "David Lovelace", roles: "Keyboards, vocals" },
      { name: "Greg Attaway", roles: "Drums" },
      { name: "John Boylan", roles: "Producer" }
    ],
    notes: "Sundazed's 2004 CD adds live versions of \"Wasn't Born to Follow\" and \"Chestnut Mare\"; BGO later paired the album with Cardiff Rose on one disc."
  });

  B.albums.push({
    id: "cardiff-rose",
    title: "Cardiff Rose",
    group: "mcguinn-solo",
    year: 1976,
    released: "May 1976",
    recorded: "Early 1976",
    studio: "The Record Plant, Los Angeles",
    label: "Columbia",
    producer: "Mick Ronson",
    length: "36:06",
    summary: [
      "The Rolling Thunder Revue gave McGuinn a shot of adrenaline, and he brought the tour's spirit, and many of its players, straight into the studio. Mick Ronson produced and played nearly everything, with David Mansfield, Rob Stoner and Howie Wyeth from Dylan's band and Jacques Levy, fresh from co-writing Desire, supplying most of the lyrics.",
      "It is the most colourful record McGuinn ever made: a swashbuckling pirate yarn in \"Jolly Roger\", a trip to Camelot in \"Round Table\", a menacing reading of the murder ballad \"Pretty Polly\", Dylan's then-unreleased \"Up to Me\", and a cover of Joni Mitchell's \"Dreamland\" that beat her own version to the shops. Ronson's guitars give even the folk material a raw, almost punk edge.",
      "Critics loved it, and AllMusic rates it four and a half stars, but it did not sell. Many fans consider it McGuinn's finest solo album."
    ],
    tracks: [
      { side: "A", n: 1, title: "Take Me Away", writers: "Roger McGuinn, Jacques Levy", length: "3:00", lead: "Roger McGuinn" },
      { side: "A", n: 2, title: "Jolly Roger", writers: "Roger McGuinn, Jacques Levy", length: "4:56", lead: "Roger McGuinn" },
      { side: "A", n: 3, title: "Rock and Roll Time", writers: "Roger McGuinn, Kris Kristofferson, Bobby Neuwirth", length: "2:46", lead: "Roger McGuinn" },
      { side: "A", n: 4, title: "Friend", writers: "Roger McGuinn", length: "2:07", lead: "Roger McGuinn" },
      { side: "A", n: 5, title: "Partners in Crime", writers: "Roger McGuinn, Jacques Levy", length: "4:52", lead: "Roger McGuinn" },
      { side: "B", n: 1, title: "Up to Me", writers: "Bob Dylan", length: "5:36", lead: "Roger McGuinn" },
      { side: "B", n: 2, title: "Round Table", writers: "Roger McGuinn, Jacques Levy", length: "4:05", lead: "Roger McGuinn" },
      { side: "B", n: 3, title: "Pretty Polly", writers: "Traditional; arr. Roger McGuinn", length: "3:17", lead: "Roger McGuinn" },
      { side: "B", n: 4, title: "Dreamland", writers: "Joni Mitchell", length: "5:20", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Acoustic and electric guitars, vocals" },
      { name: "Mick Ronson", roles: "Acoustic and electric guitars, recorder, accordion, piano, organ, autoharp, percussion, vocals, producer", guest: true },
      { name: "David Mansfield", roles: "Acoustic, electric and steel guitars, mandolin, violin, banjo, organ, percussion", guest: true },
      { name: "Rob Stoner", roles: "Bass, percussion, vocals", guest: true },
      { name: "Howie Wyeth", roles: "Drums, percussion", guest: true },
      { name: "Timothy B. Schmit", roles: "Vocals", guest: true },
      { name: "Kim Hutchcroft", roles: "Saxophone", guest: true }
    ],
    notes: "The 2004 reissue adds a demo of David Bowie's \"Soul Love\", a nod to Ronson's Spiders from Mars days, and a live \"Dreamland\"."
  });

  B.albums.push({
    id: "thunderbyrd",
    title: "Thunderbyrd",
    group: "mcguinn-solo",
    year: 1977,
    released: "March 1977",
    recorded: "1976",
    studio: "Wally Heider Studios and Haji Sound, Los Angeles",
    label: "Columbia",
    producer: "Don DeVito",
    length: "37:04",
    summary: [
      "A planned second album with Mick Ronson never happened, so McGuinn put together a new road band, named it Thunderbyrd, and cut this record with Dylan's producer Don DeVito. Only four songs are McGuinn–Levy originals; the rest are covers, including Peter Frampton's \"All Night Long\", a George Jones honky-tonk number, Dylan's outtake \"Golden Loom\", and Tom Petty's \"American Girl\", which Petty had released only months earlier.",
      "Petty's song, written in a style that owed plenty to the Byrds, sounds right at home here, but the album as a whole is a straightforward rock record that pleased neither critics nor buyers. It was McGuinn's last solo album for fourteen years; by the end of 1977 he was playing with Gene Clark and Chris Hillman again."
    ],
    tracks: [
      { side: "A", n: 1, title: "All Night Long", writers: "Peter Frampton, Mick Gallagher", length: "4:19", lead: "Roger McGuinn" },
      { side: "A", n: 2, title: "It's Gone", writers: "Roger McGuinn, Jacques Levy", length: "3:57", lead: "Roger McGuinn" },
      { side: "A", n: 3, title: "Dixie Highway", writers: "Roger McGuinn, Jacques Levy", length: "3:29", lead: "Roger McGuinn" },
      { side: "A", n: 4, title: "American Girl", writers: "Tom Petty", length: "4:30", lead: "Roger McGuinn" },
      { side: "A", n: 5, title: "We Can Do It All Over Again", writers: "Barry Goldberg, Mentor Williams", length: "4:44", lead: "Roger McGuinn" },
      { side: "B", n: 1, title: "Why Baby Why", writers: "Darrell Edwards, George Jones", length: "3:48", lead: "Roger McGuinn" },
      { side: "B", n: 2, title: "I'm Not Lonely Anymore", writers: "Roger McGuinn, Jacques Levy", length: "3:07", lead: "Roger McGuinn" },
      { side: "B", n: 3, title: "Golden Loom", writers: "Bob Dylan", length: "4:07", lead: "Roger McGuinn" },
      { side: "B", n: 4, title: "Russian Hill", writers: "Roger McGuinn, Jacques Levy", length: "5:03", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, guitar" },
      { name: "Rick Vito", roles: "Guitars, dobro, harmonica, vocals" },
      { name: "Charlie Harrison", roles: "Bass, vocals" },
      { name: "Marty Grebb", roles: "Keyboards" },
      { name: "Greg Thomas", roles: "Drums, percussion" },
      { name: "Tom Scott", roles: "Saxophone solo on \"American Girl\"", guest: true },
      { name: "Bruce Barlow", roles: "Bass on \"It's Gone\" and \"Russian Hill\"", guest: true },
      { name: "Steve Forman", roles: "Percussion on \"Russian Hill\"", guest: true },
      { name: "Janis Oliver-Gill, Kristine Oliver-Arnold, Jennifer O'Neill", roles: "Backing vocals on \"We Can Do It All Over Again\"", guest: true },
      { name: "Don DeVito", roles: "Producer" }
    ],
    notes: "Rick Vito, Thunderbyrd's guitarist, wrote \"Surrender to Me\" for the McGuinn, Clark & Hillman album two years later."
  });

  B.albums.push({
    id: "back-from-rio",
    title: "Back from Rio",
    group: "mcguinn-solo",
    year: 1991,
    released: "January 8, 1991",
    recorded: "1990",
    studio: "Capitol Studios, Hollywood",
    label: "Arista",
    producer: "David Cole, Roger McGuinn",
    length: "41:44",
    chart: { US: "44" },
    summary: [
      "Fourteen years after Thunderbyrd, McGuinn returned with a major-label album designed, unapologetically, to sound like the Byrds. The Rickenbacker 12-string rings out on nearly every track, David Crosby and Chris Hillman add their voices, and Tom Petty, who had built a career partly on McGuinn's sound, co-wrote and duets on the lead single, \"King of the Hill\". Mike Campbell, Benmont Tench and Stan Lynch of the Heartbreakers are all aboard.",
      "Several songs come from McGuinn and his wife Camilla, with others supplied by Elvis Costello, Jules Shear and Dave Stewart. \"King of the Hill\" reached No. 2 on Billboard's mainstream rock chart and \"Someone to Love\" No. 12, and the album climbed to No. 44, McGuinn's best solo chart showing by far. It arrived the same month the Byrds were inducted into the Rock and Roll Hall of Fame, a fitting double celebration."
    ],
    tracks: [
      { n: 1, title: "Someone to Love", writers: "Roger McGuinn, Camilla McGuinn", length: "3:32", lead: "Roger McGuinn" },
      { n: 2, title: "Car Phone", writers: "Mike Campbell, Roger McGuinn", length: "4:33", lead: "Roger McGuinn" },
      { n: 3, title: "You Bowed Down", writers: "Elvis Costello", length: "3:52", lead: "Roger McGuinn" },
      { n: 4, title: "Suddenly Blue", writers: "Scott Cutler, Roger McGuinn, Dennis Morgan", length: "3:49", lead: "Roger McGuinn" },
      { n: 5, title: "The Trees Are All Gone", writers: "Roger McGuinn, Camilla McGuinn", length: "3:51", lead: "Roger McGuinn" },
      { n: 6, title: "King of the Hill", writers: "Roger McGuinn, Tom Petty", length: "5:27", lead: "Roger McGuinn, Tom Petty" },
      { n: 7, title: "Without Your Love", writers: "Roger McGuinn, Camilla McGuinn", length: "3:59", lead: "Roger McGuinn" },
      { n: 8, title: "The Time Has Come", writers: "Scott Cutler, Roger McGuinn", length: "3:45", lead: "Roger McGuinn" },
      { n: 9, title: "Your Love Is a Gold Mine", writers: "Roger McGuinn, Dave Stewart (with \"Back from Rio Interlude\" by McGuinn, Tom Petty, Jeff Lynne)", length: "4:06", lead: "Roger McGuinn" },
      { n: 10, title: "If We Never Meet Again", writers: "Jules Shear", length: "4:28", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Lead and backing vocals, 12-string electric and acoustic guitars, producer, mixing" },
      { name: "David Crosby", member: "crosby", roles: "Vocals, backing vocals", guest: true },
      { name: "Chris Hillman", member: "hillman", roles: "Vocals, backing vocals", guest: true },
      { name: "Tom Petty", roles: "Co-lead vocal on \"King of the Hill\", backing vocals", guest: true },
      { name: "Mike Campbell", roles: "Electric, slide and baritone guitars", guest: true },
      { name: "Benmont Tench", roles: "Organ, keyboards, Hammond B-3", guest: true },
      { name: "Stan Lynch", roles: "Drums, percussion", guest: true },
      { name: "Elvis Costello", roles: "Backing vocals", guest: true },
      { name: "Timothy B. Schmit", roles: "Backing vocals", guest: true },
      { name: "Michael Penn", roles: "Backing vocals, 12-string acoustic guitar", guest: true },
      { name: "J. Steven Soles", roles: "Backing vocals", guest: true },
      { name: "John Jorgenson", roles: "Acoustic, electric and baritone guitars, saxophone, bass, mandolin", guest: true },
      { name: "Michael Thompson", roles: "Electric and acoustic guitar", guest: true },
      { name: "George Hawkins", roles: "Bass", guest: true },
      { name: "Dan Higgins", roles: "Saxophone", guest: true },
      { name: "Stan Ridgway", roles: "Telephone voice on \"Car Phone\"", guest: true },
      { name: "Kimmy Robertson", roles: "Telephone voice", guest: true },
      { name: "David Cole", roles: "Producer, engineer, mixing, percussion, piano, acoustic guitar, MPC-60" },
      { name: "Peter Doell", roles: "Engineer" },
      { name: "Jesse Kanner", roles: "Mixing" },
      { name: "Wally Traugott", roles: "Mastering" }
    ],
    notes: "Charted strongly abroad too: No. 22 in Canada and No. 6 in Norway. The European edition came out in February 1991 with different cover art."
  });

  B.albums.push({
    id: "treasures-from-the-folk-den",
    title: "Treasures from the Folk Den",
    group: "mcguinn-solo",
    year: 2001,
    released: "2001",
    recorded: "Home and portable sessions along the US East Coast",
    studio: "Portable computer rig; guests recorded in their homes and other informal locations",
    label: "Appleseed Recordings",
    producer: "Roger McGuinn, Camilla McGuinn",
    length: "54:39",
    summary: [
      "In the mid-1990s McGuinn began posting one traditional folk song a month on his Folk Den website, worried that the songs he had learned as a teenager were slipping out of circulation. Treasures from the Folk Den re-records eighteen of them as duets and trios with folk-revival royalty: Pete Seeger, Joan Baez, Judy Collins, Odetta, Jean Ritchie, Tommy Makem, Josh White Jr. and the young English fiddler Eliza Carthy.",
      "McGuinn carried his studio with him on a laptop, taping guests in their living rooms and borrowed apartments from Florida to Maine. The result is warm and unfussy, with McGuinn's 12-string and banjo at the centre, and it closes with a short song he and Seeger made up on the spot. It was nominated for the Grammy for Best Traditional Folk Album."
    ],
    tracks: [
      { n: 1, title: "Wagoner's Lad", writers: "Traditional", length: "2:38", lead: "Roger McGuinn, with Joan Baez" },
      { n: 2, title: "Dink's Song", writers: "Traditional", length: "4:17", lead: "Roger McGuinn, with Pete Seeger and Josh White Jr." },
      { n: 3, title: "The Bonnie Ship the Diamond", writers: "Traditional", length: "2:16", lead: "Roger McGuinn, with Judy Collins" },
      { n: 4, title: "Cane Blues", writers: "Traditional; new music by Roger McGuinn", length: "3:42", lead: "Roger McGuinn" },
      { n: 5, title: "Reel", writers: "Traditional", length: "2:33" },
      { n: 6, title: "Fair Nottamun Town", writers: "Traditional; arr. Jean Ritchie", length: "3:34", lead: "Roger McGuinn, with Jean Ritchie" },
      { n: 7, title: "John the Revelator", writers: "Traditional; new music by Roger McGuinn, Camilla McGuinn", length: "2:28", lead: "Roger McGuinn, with Jean Ritchie and Odetta" },
      { n: 8, title: "Alabama Bound", writers: "Traditional", length: "3:24", lead: "Roger McGuinn, with Pete Seeger" },
      { n: 9, title: "Finnegan's Wake", writers: "Traditional", length: "2:25", lead: "Roger McGuinn, with Tommy Makem" },
      { n: 10, title: "In the Evenin'", writers: "Traditional", length: "4:13", lead: "Roger McGuinn, with Pete Seeger" },
      { n: 11, title: "Willie Moore", writers: "Traditional", length: "3:30", lead: "Roger McGuinn, with Joan Baez" },
      { n: 12, title: "The Brazos River", writers: "Traditional", length: "2:42", lead: "Roger McGuinn, with Frank and Mary Hamilton" },
      { n: 13, title: "Sail Away Lady", writers: "Traditional; arr. Odetta", length: "3:01", lead: "Roger McGuinn, with Odetta" },
      { n: 14, title: "John Riley", writers: "Traditional (credited to P. Belmonte, B. Gibson, R. Neff)", length: "3:37", lead: "Roger McGuinn, with Judy Collins" },
      { n: 15, title: "Trouble in Mind", writers: "Traditional", length: "2:42", lead: "Roger McGuinn, with Josh White Jr." },
      { n: 16, title: "Whiskey in the Jar", writers: "Traditional", length: "3:57", lead: "Roger McGuinn, with Tommy Makem" },
      { n: 17, title: "The Virgin Mary", writers: "Traditional; arr. and new lyrics by Roger McGuinn", length: "1:59", lead: "Roger McGuinn, with Odetta" },
      { n: 18, title: "Pete's Song", writers: "Pete Seeger", length: "1:41", lead: "Roger McGuinn, with Pete Seeger" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, guitar, 12-string guitar, five-string banjo, producer, mixing, mastering" },
      { name: "Pete Seeger", roles: "Vocals, 12-string guitar, five-string banjo, recorder (2, 8, 10, 18)", guest: true },
      { name: "Joan Baez", roles: "Vocals (1, 11)", guest: true },
      { name: "Judy Collins", roles: "Vocals (3, 14)", guest: true },
      { name: "Odetta", roles: "Vocals, guitar (7, 13, 17)", guest: true },
      { name: "Jean Ritchie", roles: "Vocals, dulcimer (6, 7)", guest: true },
      { name: "Josh White Jr.", roles: "Vocals, guitar (2, 15)", guest: true },
      { name: "Eliza Carthy", roles: "Fiddle (1, 5, 11)", guest: true },
      { name: "Martin Green", roles: "Accordion (5)", guest: true },
      { name: "Tommy Makem and the Makem Brothers", roles: "Vocals (9, 16)", guest: true },
      { name: "Frank and Mary Hamilton", roles: "Vocals, guitar (12)", guest: true },
      { name: "Elizabeth Spaul", roles: "Vocals (7)", guest: true },
      { name: "Camilla McGuinn", roles: "Producer, mixing" }
    ],
    notes: "Frank Hamilton was a teacher at Chicago's Old Town School of Folk Music, where the teenage Jim McGuinn learned banjo and 12-string."
  });

  B.albums.push({
    id: "limited-edition-2004",
    title: "Limited Edition",
    group: "mcguinn-solo",
    year: 2004,
    released: "April 2004",
    recorded: "c. 2003–2004, over about eight months",
    studio: "McGuinn's home studio, Orlando, Florida; one track in Nashville",
    label: "April First Productions",
    producer: "Roger McGuinn, Camilla McGuinn",
    length: "44:39",
    summary: [
      "Fans had been asking McGuinn to plug the Rickenbacker back in, and Limited Edition was his answer: a folk-rock record built around the electric 12-string, opening with a ringing cover of George Harrison's \"If I Needed Someone\" as a tribute to the late Beatle whose guitar had inspired McGuinn's own sound in 1964.",
      "After cutting that first track in a Nashville studio, McGuinn decided he could do just as well at home and recorded the rest in Orlando with Adobe Audition, for a fraction of the usual cost. The songs mix McGuinn–Camilla McGuinn originals, including \"Parade of Lost Dreams\" about the faded glamour of Hollywood Boulevard and \"Southbound 95\", whose verses borrow truckers' CB chatter, with traditional numbers. Sold at first only through his website and Amazon, it earned him more, he said, than any album he had made for a record company."
    ],
    tracks: [
      { n: 1, title: "If I Needed Someone", writers: "George Harrison", length: "3:16", lead: "Roger McGuinn" },
      { n: 2, title: "Parade of Lost Dreams", writers: "Roger McGuinn, Camilla McGuinn", length: "3:09", lead: "Roger McGuinn" },
      { n: 3, title: "Shady Grove", writers: "Traditional; arr. Roger McGuinn, Camilla McGuinn", length: "2:40", lead: "Roger McGuinn" },
      { n: 4, title: "James Alley Blues", writers: "Traditional; arr. Roger McGuinn, Camilla McGuinn", length: "2:47", lead: "Roger McGuinn" },
      { n: 5, title: "On and On", writers: "Roger McGuinn, Camilla McGuinn", length: "2:35", lead: "Roger McGuinn" },
      { n: 6, title: "Southbound 95", writers: "Roger McGuinn, Camilla McGuinn", length: "3:52", lead: "Roger McGuinn" },
      { n: 7, title: "Castanet Dance", writers: "Roger McGuinn, Camilla McGuinn", length: "3:30" },
      { n: 8, title: "Shenandoah", writers: "Traditional; arr. Roger McGuinn, Camilla McGuinn", length: "4:47", lead: "Roger McGuinn" },
      { n: 9, title: "When the Saints Go Marching In", writers: "Traditional; arr. Roger McGuinn, Camilla McGuinn", length: "3:57", lead: "Roger McGuinn" },
      { n: 10, title: "Saint James Infirmary", writers: "Traditional; arr. Roger McGuinn, Camilla McGuinn", length: "3:25", lead: "Roger McGuinn" },
      { n: 11, title: "May the Road Rise to Meet You (Back by Popular Request)", writers: "Roger McGuinn, Camilla McGuinn", length: "3:58", lead: "Roger McGuinn" },
      { n: 12, title: "Echoes (live)", writers: "Roger McGuinn", length: "3:45", lead: "Roger McGuinn" },
      { n: 13, title: "Made in China", writers: "Roger McGuinn, Camilla McGuinn", length: "2:56", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Vocals, 12-string electric and acoustic guitars, 6-string electric guitar, banjo, producer" },
      { name: "John Jorgenson", roles: "Bass, 6-string guitar", guest: true },
      { name: "Pedro Araujo", roles: "Keyboards", guest: true },
      { name: "Delyn Christian", roles: "Harmonica, backing vocals", guest: true },
      { name: "Curt Keidser", roles: "Drums", guest: true },
      { name: "Stan Lynch", roles: "Drums", guest: true },
      { name: "Bill Lee", roles: "Backing vocals", guest: true },
      { name: "Kammy Kolorado", roles: "Backing vocals", guest: true },
      { name: "Camilla McGuinn", roles: "Producer, co-writer" }
    ],
    notes: "McGuinn plays his Rickenbacker 370/12 on much of the album and an Epiphone Elitist \"Byrdland\" on \"Saint James Infirmary\" and \"James Alley Blues\". \"Made in China\" grew out of Camilla's concerns about China's treatment of baby girls and its disregard for intellectual property."
  });

  // ---------------------------------------------------------------- Gene Clark albums

  B.albums.push({
    id: "gene-clark-with-the-gosdin-brothers",
    title: "Gene Clark with the Gosdin Brothers",
    group: "gene-clark-solo",
    year: 1967,
    released: "Early 1967 (sources give January or February)",
    recorded: "August–November 1966",
    studio: "Los Angeles",
    label: "Columbia",
    producer: "Larry Marks, Gary Usher",
    summary: [
      "Clark's first record after leaving the Byrds is a remarkable, overlooked debut: pop songs, baroque psych touches from Leon Russell's string charts, and an early taste of country rock, all sung in that grave, yearning voice. Vern and Rex Gosdin, Chris Hillman's old bandmates from the bluegrass Hillmen, supply the harmonies, while Chris Hillman and Michael Clarke form much of the rhythm section and Clarence White, Glen Campbell, Doug Dillard and Van Dyke Parks drop in.",
      "Timing killed it. Columbia released it at almost the same moment as the Byrds' Younger Than Yesterday, Clark had been out of sight for a year and a half, and he would not tour. Reviews were warm, though, and later critics have hailed it as one of the first great singer-songwriter records to come out of the folk-rock boom."
    ],
    tracks: [
      { side: "A", n: 1, title: "Echoes", writers: "Gene Clark", length: "3:15", lead: "Gene Clark" },
      { side: "A", n: 2, title: "Think I'm Gonna Feel Better", writers: "Gene Clark", length: "1:32", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Tried So Hard", writers: "Gene Clark", length: "2:18", lead: "Gene Clark" },
      { side: "A", n: 4, title: "Is Yours Is Mine", writers: "Gene Clark", length: "2:25", lead: "Gene Clark" },
      { side: "A", n: 5, title: "Keep on Pushin'", writers: "Gene Clark, Bill Rinehart", length: "1:44", lead: "Gene Clark" },
      { side: "A", n: 6, title: "I Found You", writers: "Gene Clark", length: "3:00", lead: "Gene Clark" },
      { side: "B", n: 1, title: "So You Say You Lost Your Baby", writers: "Gene Clark", length: "2:07", lead: "Gene Clark" },
      { side: "B", n: 2, title: "Elevator Operator", writers: "Gene Clark, Bill Rinehart", length: "2:53", lead: "Gene Clark" },
      { side: "B", n: 3, title: "The Same One", writers: "Gene Clark", length: "3:27", lead: "Gene Clark" },
      { side: "B", n: 4, title: "Couldn't Believe Her", writers: "Gene Clark", length: "1:52", lead: "Gene Clark" },
      { side: "B", n: 5, title: "Needing Someone", writers: "Gene Clark", length: "2:03", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals, guitar, harmonica" },
      { name: "Vern Gosdin", roles: "Backing vocals", guest: true },
      { name: "Rex Gosdin", roles: "Backing vocals", guest: true },
      { name: "Chris Hillman", member: "hillman", roles: "Bass", guest: true },
      { name: "Michael Clarke", member: "michael-clarke", roles: "Drums", guest: true },
      { name: "Clarence White", member: "clarence-white", roles: "Guitar on \"Tried So Hard\", \"The Same One\" and \"Needing Someone\"", guest: true },
      { name: "Glen Campbell", roles: "Electric guitar", guest: true },
      { name: "Jerry Cole", roles: "Guitars", guest: true },
      { name: "Bill Rinehart", roles: "Guitars", guest: true },
      { name: "Doug Dillard", roles: "Electric banjo on \"Keep on Pushin'\"", guest: true },
      { name: "Leon Russell", roles: "Piano, harpsichord, string arrangements on \"Echoes\" and \"So You Say You Lost Your Baby\"", guest: true },
      { name: "Van Dyke Parks", roles: "Keyboards", guest: true },
      { name: "Jim Gordon", roles: "Drums", guest: true },
      { name: "Joel Larson", roles: "Drums (uncredited)", guest: true },
      { name: "Larry Marks", roles: "Producer" },
      { name: "Gary Usher", roles: "Producer" }
    ],
    notes: "Clarence White's session here predates his joining the Byrds by about two years. Columbia reissued the album in 1972 as Early L.A. Sessions with remixed backing tracks and re-recorded vocals, and again in 1991 as Echoes; Sundazed's 2007 CD restored the original mix and running order."
  });

  B.albums.push({
    id: "white-light",
    title: "White Light",
    group: "gene-clark-solo",
    year: 1971,
    released: "August 1971",
    recorded: "February–March 1971",
    studio: "A&M Studios and Village Recorders, Los Angeles",
    label: "A&M",
    producer: "Jesse Ed Davis",
    length: "34:34",
    summary: [
      "Written largely at Clark's new home on the Mendocino coast, White Light is the sound of a man alone with an acoustic guitar and a harmonica, framed by Jesse Ed Davis's tasteful slide guitar and a small, sympathetic band. The songs are some of the most lyrical he ever wrote, from the pilgrim's progress of \"The Virgin\" to the hushed \"Where My Love Lies Asleep\", and his reading of Dylan and Richard Manuel's \"Tears of Rage\" may outshine the Band's own.",
      "The cover simply read Gene Clark, and A&M did little with it. It sold poorly in North America but caught fire in the Netherlands, where rock critics voted it the album of the year. Its reputation has grown steadily since, and it now appears in 1001 Albums You Must Hear Before You Die."
    ],
    tracks: [
      { n: 1, title: "The Virgin", writers: "Gene Clark", length: "3:37", lead: "Gene Clark" },
      { n: 2, title: "With Tomorrow", writers: "Gene Clark, Jesse Ed Davis", length: "2:25", lead: "Gene Clark" },
      { n: 3, title: "White Light", writers: "Gene Clark", length: "3:37", lead: "Gene Clark" },
      { n: 4, title: "Because of You", writers: "Gene Clark", length: "4:02", lead: "Gene Clark" },
      { n: 5, title: "One in a Hundred", writers: "Gene Clark", length: "3:33", lead: "Gene Clark" },
      { n: 6, title: "For a Spanish Guitar", writers: "Gene Clark", length: "4:58", lead: "Gene Clark" },
      { n: 7, title: "Where My Love Lies Asleep", writers: "Gene Clark", length: "4:20", lead: "Gene Clark" },
      { n: 8, title: "Tears of Rage", writers: "Bob Dylan, Richard Manuel", length: "4:12", lead: "Gene Clark" },
      { n: 9, title: "1975", writers: "Gene Clark", length: "3:47", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals, acoustic guitar, harmonica" },
      { name: "Jesse Ed Davis", roles: "Electric and bottleneck guitar, producer, mixing", guest: true },
      { name: "John Selk", roles: "Acoustic guitar", guest: true },
      { name: "Chris Ethridge", roles: "Bass", guest: true },
      { name: "Gary Mallaber", roles: "Drums", guest: true },
      { name: "Michael Utley", roles: "Organ", guest: true },
      { name: "Ben Sidran", roles: "Piano", guest: true },
      { name: "Bobbye Hall", roles: "Congas, percussion", guest: true },
      { name: "Joe Zagarino", roles: "Engineer" },
      { name: "Baker Bigsby", roles: "Assistant engineer" }
    ],
    notes: "Track sides are not given here because sources list the album as a single sequence. \"One in a Hundred\" had first been cut by the original five Byrds; that version later surfaced on Roadmaster."
  });

  B.albums.push({
    id: "roadmaster",
    title: "Roadmaster",
    group: "gene-clark-solo",
    year: 1973,
    released: "January 1973 (Netherlands only; US CD in 1994)",
    recorded: "1970 – June 1972, several sessions",
    studio: "Los Angeles",
    label: "A&M (Netherlands)",
    producer: "Jim Dickson (tracks 1–3), Chris Hinshaw (tracks 4–11)",
    length: "39:40",
    summary: [
      "Roadmaster is not quite a planned album. A&M halted work on Clark's follow-up to White Light, and this set was later assembled from the unreleased tapes for release in the Netherlands, where White Light had been a hit with critics. Eight tracks come from an April 1972 session with Clarence White, Sneaky Pete Kleinow, Spooner Oldham, Chris Ethridge, Byron Berline and Michael Clarke; one is a Flying Burrito Brothers session; and two, \"She's the Kind of Girl\" and \"One in a Hundred\", are a long-shelved single by the original five Byrds, recorded with Jim Dickson years before the official reunion.",
      "For all its patchwork origins it plays beautifully, a relaxed, twangy country-rock record that includes Clark's first go at \"Full Circle Song\" (soon re-cut for the 1973 Byrds reunion album) and a remake of the old Byrds B-side \"She Don't Care About Time\". It stayed a Dutch import for over twenty years before an American CD release in 1994, and it is now regarded as an essential piece of the Clark story."
    ],
    tracks: [
      { n: 1, title: "She's the Kind of Girl", writers: "Gene Clark", length: "2:59", lead: "Gene Clark" },
      { n: 2, title: "One in a Hundred", writers: "Gene Clark", length: "2:45", lead: "Gene Clark" },
      { n: 3, title: "Here Tonight", writers: "Gene Clark", length: "3:29", lead: "Gene Clark" },
      { n: 4, title: "Full Circle Song", writers: "Gene Clark", length: "2:44", lead: "Gene Clark" },
      { n: 5, title: "In a Misty Morning", writers: "Gene Clark", length: "4:56", lead: "Gene Clark" },
      { n: 6, title: "Rough and Rocky", writers: "Lester Flatt, Earl Scruggs", length: "3:14", lead: "Gene Clark" },
      { n: 7, title: "Roadmaster", writers: "Freddy Weller, Spooner Oldham", length: "4:12", lead: "Gene Clark" },
      { n: 8, title: "I Really Don't Want to Know", writers: "Don Robertson, Howard Barnes", length: "4:35", lead: "Gene Clark" },
      { n: 9, title: "I Remember the Railroad", writers: "Gene Clark", length: "2:31", lead: "Gene Clark" },
      { n: 10, title: "She Don't Care About Time", writers: "Gene Clark", length: "3:37", lead: "Gene Clark" },
      { n: 11, title: "Shooting Star", writers: "Gene Clark", length: "4:38", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals, acoustic guitar, piano" },
      { name: "Roger McGuinn", member: "mcguinn", roles: "Guitar, vocals (1–2); backing vocals on the 1972 session, reportedly not in the final mix", guest: true },
      { name: "David Crosby", member: "crosby", roles: "Guitar, vocals (1–2)", guest: true },
      { name: "Chris Hillman", member: "hillman", roles: "Bass, vocals (1–3)", guest: true },
      { name: "Michael Clarke", member: "michael-clarke", roles: "Drums (all tracks)", guest: true },
      { name: "Clarence White", member: "clarence-white", roles: "Electric guitar, backing vocals (4–11)", guest: true },
      { name: "Bud Shank", roles: "Flute on \"She's the Kind of Girl\"", guest: true },
      { name: "Sneaky Pete Kleinow", roles: "Pedal steel guitar (3–11)", guest: true },
      { name: "Bernie Leadon", roles: "Guitar, vocals (3)", guest: true },
      { name: "Rick Roberts", roles: "Guitar, vocals (3)", guest: true },
      { name: "Spooner Oldham", roles: "Keyboards, backing vocals (4–11)", guest: true },
      { name: "Chris Ethridge", roles: "Bass (4–11)", guest: true },
      { name: "Byron Berline", roles: "Fiddle (4–11)", guest: true },
      { name: "Rick Clark", roles: "Backing vocals (4–11)", guest: true },
      { name: "Jim Dickson", roles: "Producer (1–3)" },
      { name: "Chris Hinshaw", roles: "Producer (4–11), engineer" }
    ],
    notes: "Compiled from sessions rather than conceived as an album. Track 3 is Clark with the Flying Burrito Brothers; tracks 1–2 are effectively the first original-Byrds reunion recordings."
  });

  B.albums.push({
    id: "no-other",
    title: "No Other",
    group: "gene-clark-solo",
    year: 1974,
    released: "September 1974",
    recorded: "April–May 1974",
    studio: "The Village Recorder, West Los Angeles",
    label: "Asylum",
    producer: "Thomas Jefferson Kaye",
    length: "43:07",
    chart: { US: "144" },
    summary: [
      "Clark wrote the songs over more than a year on the Mendocino coast, and when he and producer Thomas Jefferson Kaye got into the Village Recorder they made the most ambitious record of his life. Eight long songs are wrapped in layers of gospel choir, slide guitar, strings and swirling keyboards, played by an all-star crew from the Section, the Allman Brothers Band and beyond. It is country, soul, rock and something close to mysticism at once, from the strutting \"Life's Greatest Fool\" to the eight-minute \"Some Misunderstanding\".",
      "It cost more than $100,000, an extravagant sum, and David Geffen was furious to receive just eight tracks and nothing resembling a hit. Asylum barely promoted it, critics attacked Kaye's production, the camp back-cover photo puzzled everyone, and the album peaked at No. 144 before being deleted by 1976. By most accounts Clark never got over the rejection.",
      "Then the slow turn. Through CD reissues and word of mouth, No Other became one of rock's great cult albums, listed in 1001 Albums You Must Hear Before You Die and celebrated by a younger generation; in 2014 members of Beach House, Fleet Foxes, Grizzly Bear and others toured it as the Gene Clark No Other Band. 4AD's lavish 2019 reissue drew near-universal raves, including a 9.3 from Pitchfork. Clark's headstone in Tipton bears its title."
    ],
    tracks: [
      { side: "A", n: 1, title: "Life's Greatest Fool", writers: "Gene Clark", length: "4:44", lead: "Gene Clark" },
      { side: "A", n: 2, title: "Silver Raven", writers: "Gene Clark", length: "4:53", lead: "Gene Clark" },
      { side: "A", n: 3, title: "No Other", writers: "Gene Clark", length: "5:08", lead: "Gene Clark" },
      { side: "A", n: 4, title: "Strength of Strings", writers: "Gene Clark", length: "6:32", lead: "Gene Clark" },
      { side: "B", n: 1, title: "From a Silver Phial", writers: "Gene Clark", length: "3:40", lead: "Gene Clark" },
      { side: "B", n: 2, title: "Some Misunderstanding", writers: "Gene Clark", length: "8:09", lead: "Gene Clark" },
      { side: "B", n: 3, title: "The True One", writers: "Gene Clark", length: "3:59", lead: "Gene Clark" },
      { side: "B", n: 4, title: "Lady of the North", writers: "Gene Clark, Doug Dillard", length: "6:04", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Lead vocals, guitar" },
      { name: "Chris Hillman", member: "hillman", roles: "Mandolin", guest: true },
      { name: "Jesse Ed Davis", roles: "Guitar", guest: true },
      { name: "Danny Kortchmar", roles: "Guitar", guest: true },
      { name: "Buzz Feiten", roles: "Guitar", guest: true },
      { name: "Stephen Bruton", roles: "Guitar", guest: true },
      { name: "Jerry McGee", roles: "Guitar", guest: true },
      { name: "Ben Keith", roles: "Pedal steel guitar", guest: true },
      { name: "Leland Sklar", roles: "Bass", guest: true },
      { name: "Russ Kunkel", roles: "Drums", guest: true },
      { name: "Butch Trucks", roles: "Drums", guest: true },
      { name: "Joe Lala", roles: "Percussion", guest: true },
      { name: "Michael Utley", roles: "Keyboards", guest: true },
      { name: "Craig Doerge", roles: "Keyboards", guest: true },
      { name: "Bill Cuomo", roles: "Rheem organ", guest: true },
      { name: "Richard Greene", roles: "Violin", guest: true },
      { name: "Ted Machell", roles: "Cello", guest: true },
      { name: "Ronnie Barron, Cindy Bullens, Venetta Fields, Clydie King, Claudia Lennear, Sherlie Matthews, Timothy B. Schmit, Carlena Williams", roles: "Backing vocals", guest: true },
      { name: "Thomas Jefferson Kaye", roles: "Producer" },
      { name: "Tony Reale", roles: "Recording engineer" },
      { name: "Joe Tuzen", roles: "Assistant recording engineer" },
      { name: "Mallory Earl", roles: "Mixing engineer" },
      { name: "Steve Malcolm", roles: "Assistant mixing engineer" },
      { name: "John Dietrich", roles: "Art direction, design" },
      { name: "Linda Dietrich", roles: "Photography" }
    ],
    notes: "The UK release did not come until February 1975. The 2019 4AD super deluxe box includes three SACDs, session outtakes, and the documentary The Byrd Who Flew Alone on Blu-ray; a long-rumoured plan for a double album turned out, on inspection of the tapes, to be a myth."
  });

  B.albums.push({
    id: "two-sides-to-every-story",
    title: "Two Sides to Every Story",
    group: "gene-clark-solo",
    year: 1977,
    released: "February 1977",
    recorded: "1976",
    studio: "Fidelity Recording Studio, North Hollywood, California",
    label: "RSO",
    producer: "Thomas Jefferson Kaye",
    length: "43:58",
    summary: [
      "RSO bought out Clark's Asylum contract and reunited him with Thomas Jefferson Kaye, but this time the brief was tighter and more down to earth. The record leans toward country and bluegrass, with old friends Doug Dillard and Byron Berline, Emmylou Harris on harmony, Al Perkins and Jeff \"Skunk\" Baxter on guitars, and David Campbell's string charts.",
      "Highlights include the mournful \"Past Addresses\", the sweeping \"Silent Crusade\", a dramatic \"In the Pines\", a new version of \"Kansas City Southern\" from the Dillard & Clark days, and James Talley's dying-miner ballad \"Give My Love to Marie\". Critics found it uneven when it tries to rock, but Clark's writing and singing are as strong as ever. He went on an international promotional tour with the KC Southern Band, facing down his dread of travel, but the record sold little."
    ],
    tracks: [
      { side: "A", n: 1, title: "Home Run King", writers: "Gene Clark", length: "2:57", lead: "Gene Clark" },
      { side: "A", n: 2, title: "Lonely Saturday", writers: "Gene Clark", length: "4:04", lead: "Gene Clark" },
      { side: "A", n: 3, title: "In the Pines", writers: "Traditional; arr. Gene Clark", length: "4:22", lead: "Gene Clark" },
      { side: "A", n: 4, title: "Kansas City Southern", writers: "Gene Clark", length: "4:38", lead: "Gene Clark" },
      { side: "A", n: 5, title: "Give My Love to Marie", writers: "James Talley", length: "6:05", lead: "Gene Clark" },
      { side: "B", n: 1, title: "Sister Moon", writers: "Gene Clark", length: "5:06", lead: "Gene Clark" },
      { side: "B", n: 2, title: "Marylou", writers: "Obie Jessie, Sam Ling", length: "3:31", lead: "Gene Clark" },
      { side: "B", n: 3, title: "Hear the Wind", writers: "Gene Clark", length: "3:06", lead: "Gene Clark" },
      { side: "B", n: 4, title: "Past Addresses", writers: "Gene Clark", length: "5:22", lead: "Gene Clark" },
      { side: "B", n: 5, title: "Silent Crusade", writers: "Gene Clark", length: "4:12", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Guitar, vocals" },
      { name: "Jeff Baxter", roles: "Guitar", guest: true },
      { name: "Jerry McGee", roles: "Guitar", guest: true },
      { name: "Al Perkins", roles: "Guitar", guest: true },
      { name: "Doug Dillard", roles: "Banjo", guest: true },
      { name: "Byron Berline", roles: "Fiddle", guest: true },
      { name: "Jim Fielder", roles: "Bass", guest: true },
      { name: "Mike Utley", roles: "Keyboards", guest: true },
      { name: "Sammy Creason", roles: "Drums", guest: true },
      { name: "Emmylou Harris", roles: "Background vocals", guest: true },
      { name: "John Hartford", roles: "Background vocals", guest: true },
      { name: "Steven Soles, Daniel Moore, Matthew Moore, Pepper Watkins", roles: "Background vocals", guest: true },
      { name: "David Campbell", roles: "String arrangements", guest: true },
      { name: "Thomas Jefferson Kaye", roles: "Producer, background vocals" },
      { name: "Gary Legon", roles: "Executive producer" },
      { name: "Joel Soifer", roles: "Recording engineer" },
      { name: "Ed Caraeff", roles: "Art direction, photography" }
    ],
    notes: "High Moon Records' 2013–14 reissue came with a download of a 1975 Silverados-era concert at Ebbet's Field, Denver, among other extras."
  });

  B.albums.push({
    id: "firebyrd",
    title: "Firebyrd",
    group: "gene-clark-solo",
    year: 1984,
    released: "Late 1984",
    recorded: "c. 1982–1984",
    studio: "Different Fur Recording Studios, San Francisco; additional work at United Western Studios, Hollywood",
    label: "Takoma",
    producer: "Andy Kandanes",
    length: "33:21",
    summary: [
      "After years in the wilderness, including a spell in Hawaii, Clark came back to Los Angeles in the early 1980s and built a new band, the Firebyrds, around drummer and producer Andy Kandanes. Firebyrd was the result, released on the small Takoma label: a mix of new Clark–Kandanes songs, a Gordon Lightfoot cover, and remakes of \"Mr. Tambourine Man\" and \"I'll Feel a Whole Lot Better\" aimed squarely at listeners rediscovering the Byrds.",
      "The 1980s production has dated, but there are fine things here, especially the closing \"Blue Raven\" with Bud Shank's flute and harmony vocals from Chris Hillman and Herb Pedersen. Critics were kind; buyers were scarce. Edsel expanded it in 1995 as This Byrd Has Flown."
    ],
    tracks: [
      { side: "A", n: 1, title: "Mr. Tambourine Man", writers: "Bob Dylan", length: "5:38", lead: "Gene Clark" },
      { side: "A", n: 2, title: "Something About You Baby", writers: "Gene Clark, Andy Kandanes", length: "2:49", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Rodeo Rider", writers: "Gene Clark, Andy Kandanes", length: "3:58", lead: "Gene Clark" },
      { side: "A", n: 4, title: "Rain Song", writers: "Gene Clark, Andy Kandanes", length: "3:00", lead: "Gene Clark" },
      { side: "B", n: 1, title: "Vanessa", writers: "Alex Taylor, Thomas Jefferson Kaye", length: "3:07", lead: "Gene Clark" },
      { side: "B", n: 2, title: "If You Could Read My Mind", writers: "Gordon Lightfoot", length: "3:49", lead: "Gene Clark" },
      { side: "B", n: 3, title: "Feel a Whole Lot Better", writers: "Gene Clark", length: "2:45", lead: "Gene Clark" },
      { side: "B", n: 4, title: "Made for Love", writers: "Gene Clark", length: "3:18", lead: "Gene Clark" },
      { side: "B", n: 5, title: "Blue Raven", writers: "Gene Clark", length: "4:57", lead: "Gene Clark" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Guitar, lead vocals" },
      { name: "Chris Hillman", member: "hillman", roles: "Vocals", guest: true },
      { name: "Herb Pedersen", roles: "Harmony vocals", guest: true },
      { name: "Greg Douglass", roles: "Lead and slide guitars", guest: true },
      { name: "Brett Bloomfield", roles: "Bass", guest: true },
      { name: "David Ahlers", roles: "Keyboards, synthesizers", guest: true },
      { name: "Thomas Jefferson Kaye", roles: "Vocals, associate producer", guest: true },
      { name: "Bud Shank", roles: "Flute on \"Blue Raven\"", guest: true },
      { name: "Andy Kandanes", roles: "Drums, background vocals, producer, arranger", guest: true },
      { name: "Howard Johnston", roles: "Chief engineer" },
      { name: "Jim Dickson", roles: "Vocal recording, remix" },
      { name: "Lawrence W. Wendelken", roles: "Engineer (United Western)" }
    ],
    notes: "Former Byrds manager Jim Dickson helped record vocals and remix the album, a reunion of sorts. Track lengths here are taken from the CD reissue."
  });

  B.albums.push({
    id: "so-rebellious-a-lover",
    title: "So Rebellious a Lover",
    group: "clark-olson",
    year: 1987,
    released: "April 1987",
    recorded: "Early 1986",
    studio: "Control Center Studios, Los Angeles",
    label: "Rhino",
    producer: "Michael Huey",
    length: "44:08",
    summary: [
      "Carla Olson, singer and guitarist with the Textones, met Clark and her manager Saul Davis at the Firebyrds' final show at Madame Wong's West. A few informal writing sessions at Clark's house later, the pair were in the studio with producer and drummer Michael Huey and a tasteful band featuring Stephen McCarthy of the Long Ryders on dobro and lap steel.",
      "Their voices, Olson's bright and Clark's careworn, make a lovely contrast across new songs and well-chosen covers by Woody Guthrie, John Fogerty, Joe South and Gram Parsons. \"Gypsy Rider\" and \"Del Gato\" stand with Clark's best late songs, and Chris Hillman adds mandolin. Released by Rhino with no singles, it still became the biggest-selling album of Clark's solo career, and it is often cited as an early Americana record."
    ],
    tracks: [
      { side: "A", n: 1, title: "The Drifter", writers: "Carla Olson, Joe Read, Tom Junior Morgan", length: "4:54" },
      { side: "A", n: 2, title: "Gypsy Rider", writers: "Gene Clark", length: "4:32", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Every Angel in Heaven", writers: "Carla Olson, George Callins", length: "3:55" },
      { side: "A", n: 4, title: "Del Gato", writers: "Gene Clark, Rick Clark", length: "4:54", lead: "Gene Clark" },
      { side: "A", n: 5, title: "Deportee (Plane Wreck at Los Gatos)", writers: "Woody Guthrie, Martin Hoffman", length: "3:39" },
      { side: "B", n: 1, title: "Fair and Tender Ladies", writers: "Traditional; adapted by Gene Clark", length: "5:02" },
      { side: "B", n: 2, title: "Almost Saturday Night", writers: "John Fogerty", length: "2:37" },
      { side: "B", n: 3, title: "I'm Your Toy (Hot Burrito #1)", writers: "Gram Parsons, Chris Ethridge", length: "4:13" },
      { side: "B", n: 4, title: "Are We Still Making Love", writers: "Carla Olson", length: "3:27" },
      { side: "B", n: 5, title: "Why Did You Leave Me Today", writers: "Gene Clark", length: "3:51", lead: "Gene Clark" },
      { side: "B", n: 6, title: "Don't It Make You Want to Go Home", writers: "Joe South", length: "3:21" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Lead vocals, guitar" },
      { name: "Carla Olson", roles: "Lead vocals" },
      { name: "Chris Hillman", member: "hillman", roles: "Mandolin", guest: true },
      { name: "Otha Young", roles: "Acoustic guitar", guest: true },
      { name: "Stephen McCarthy", roles: "Dobro, lap steel guitar", guest: true },
      { name: "Ed Black", roles: "Pedal steel guitar", guest: true },
      { name: "Randy Fuller", roles: "Banjo", guest: true },
      { name: "Roscoe Beck", roles: "Bass", guest: true },
      { name: "Hans Christian", roles: "Cello", guest: true },
      { name: "Skip Edwards", roles: "Keyboards", guest: true },
      { name: "Tom Junior Morgan", roles: "Flute, piano", guest: true },
      { name: "Michael Huey", roles: "Drums, percussion, producer, mixing engineer", guest: true },
      { name: "Rick Novack", roles: "Recording engineer" },
      { name: "Saul Davis", roles: "A&R, concept" }
    ],
    notes: "Lead vocals are shared throughout; only Clark's own compositions are tagged with a lead here. The 2018 CD adds six bonus tracks. Clark and Olson's live album Silhouetted in Light, recorded in 1990, followed in 1992."
  });

  // ---------------------------------------------------------------- Dillard & Clark

  B.albums.push({
    id: "fantastic-expedition-of-dillard-and-clark",
    title: "The Fantastic Expedition of Dillard & Clark",
    group: "dillard-clark",
    year: 1968,
    released: "October 1968",
    recorded: "June – October 1, 1968",
    studio: "A&M Studios, Hollywood",
    label: "A&M",
    producer: "Larry Marks",
    length: "28:49",
    summary: [
      "After his brief, panicked return to the Byrds in late 1967, Clark signed with A&M and began jamming with Doug Dillard, who had just left his family's bluegrass band, the Dillards. With young Bernie Leadon as third writer and picker, and bass, mandolin and Dobro from David Jackson and Don Beck, they created an acoustic hybrid of bluegrass and folk rock with Clark's haunting songs at its heart.",
      "\"Train Leaves Here This Morning\" would later turn up on the Eagles' debut, sung by Leadon; \"She Darked the Sun\" and \"Out on the Side\" are among Clark's loveliest. Because Clark would not tour, the only promotion was a handful of shows at the Troubadour, and the album sold poorly. Today it is hailed as a cornerstone of country rock, and AllMusic gives it five stars."
    ],
    tracks: [
      { side: "A", n: 1, title: "Out on the Side", writers: "Gene Clark", length: "3:49", lead: "Gene Clark" },
      { side: "A", n: 2, title: "She Darked the Sun", writers: "Gene Clark, Bernie Leadon", length: "3:10", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Don't Come Rollin'", writers: "Gene Clark, Doug Dillard, Bernie Leadon", length: "2:54" },
      { side: "A", n: 4, title: "Train Leaves Here This Morning", writers: "Gene Clark, Bernie Leadon", length: "3:49", lead: "Gene Clark" },
      { side: "B", n: 1, title: "With Care from Someone", writers: "Gene Clark, Doug Dillard, Bernie Leadon", length: "3:49" },
      { side: "B", n: 2, title: "The Radio Song", writers: "Gene Clark, Bernie Leadon", length: "3:01" },
      { side: "B", n: 3, title: "Git It On Brother (Git In Line Brother)", writers: "Lester Flatt", length: "2:51" },
      { side: "B", n: 4, title: "In the Plan", writers: "Gene Clark, Doug Dillard, Bernie Leadon", length: "2:08" },
      { side: "B", n: 5, title: "Something's Wrong", writers: "Gene Clark, Doug Dillard", length: "2:57" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Guitar, harmonica, vocals" },
      { name: "Doug Dillard", roles: "Banjo, fiddle, guitar, vocals" },
      { name: "Bernie Leadon", roles: "Banjo, guitar, vocals" },
      { name: "David Jackson", roles: "Double bass" },
      { name: "Don Beck", roles: "Mandolin, Dobro" },
      { name: "Chris Hillman", member: "hillman", roles: "Mandolin (B3, B5)", guest: true },
      { name: "Andrew Belling", roles: "Electric harpsichord (B1, B2, B4)", guest: true },
      { name: "Joel Larson", roles: "Drums (A1)", guest: true },
      { name: "Larry Marks", roles: "Producer" },
      { name: "Dick Bogert", roles: "Recording engineer" },
      { name: "Tom Wilkes", roles: "Art direction" }
    ],
    notes: "CD reissues add the non-album singles \"Why Not Your Baby\", \"Lyin' Down the Middle\" and a jokey \"Don't Be Cruel\"."
  });

  B.albums.push({
    id: "through-the-morning-through-the-night",
    title: "Through the Morning, Through the Night",
    group: "dillard-clark",
    year: 1969,
    released: "September 1969",
    recorded: "March 31 – June 1969",
    studio: "A&M Studios, Hollywood",
    label: "A&M",
    producer: "Larry Marks",
    length: "38:45",
    summary: [
      "By the second album the Expedition had become a proper bluegrass band, with Donna Washburn as full-time harmony singer, Byron Berline on fiddle and Jon Corneal, ex-Flying Burrito Brothers, on drums. Washburn's arrival nudged Bernie Leadon out the door, though he came back as one of the \"special pickers\" alongside Chris Hillman and Sneaky Pete Kleinow.",
      "Covers dominate: bluegrass standards, the Everly Brothers, and a bluegrass take on the Beatles' \"Don't Let Me Down\". Clark's handful of originals, including the title song, \"Polly\" and the first version of \"Kansas City Southern\", are the treasures; Robert Plant and Alison Krauss revived the first two on Raising Sand in 2007. Critics found the album more conventional than its predecessor, and Clark left soon after."
    ],
    tracks: [
      { side: "A", n: 1, title: "No Longer a Sweetheart of Mine", writers: "Don Reno, Red Smiley, Fred Swift", length: "3:12" },
      { side: "A", n: 2, title: "Through the Morning, Through the Night", writers: "Gene Clark", length: "4:04", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Rocky Top", writers: "Boudleaux Bryant, Felice Bryant", length: "2:46", lead: "Donna Washburn" },
      { side: "A", n: 4, title: "So Sad (To Watch Good Love Go Bad)", writers: "Don Everly, Phil Everly", length: "3:19" },
      { side: "A", n: 5, title: "Corner Street Bar", writers: "Gene Clark", length: "3:34", lead: "Gene Clark" },
      { side: "A", n: 6, title: "I Bowed My Head and Cried Holy", writers: "Traditional; arr. Dillard & Clark", length: "3:31" },
      { side: "B", n: 1, title: "Kansas City Southern", writers: "Gene Clark", length: "3:39", lead: "Gene Clark" },
      { side: "B", n: 2, title: "Four Walls", writers: "George Campbell, Marvin J. Moore", length: "3:39" },
      { side: "B", n: 3, title: "Polly", writers: "Gene Clark", length: "4:20", lead: "Gene Clark" },
      { side: "B", n: 4, title: "Roll in My Sweet Baby's Arms", writers: "Bill Monroe", length: "2:49" },
      { side: "B", n: 5, title: "Don't Let Me Down", writers: "John Lennon, Paul McCartney", length: "3:52" }
    ],
    personnel: [
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals, guitar, harmonica" },
      { name: "Doug Dillard", roles: "Vocals, banjo, guitar, fiddle" },
      { name: "Donna Washburn", roles: "Guitar, tambourine, vocals" },
      { name: "David Jackson", roles: "Bass, piano, cello, vocals" },
      { name: "Byron Berline", roles: "Fiddle" },
      { name: "Jon Corneal", roles: "Drums, tambourine" },
      { name: "Chris Hillman", member: "hillman", roles: "Mandolin", guest: true },
      { name: "Bernie Leadon", roles: "Guitar, bass", guest: true },
      { name: "Sneaky Pete Kleinow", roles: "Pedal steel guitar", guest: true },
      { name: "Larry Marks", roles: "Producer" },
      { name: "Dick Bogert", roles: "Engineer" },
      { name: "Ray Gerhardt", roles: "Engineer" },
      { name: "Tom Wilkes", roles: "Art direction" }
    ],
    notes: "Part of \"Corner Street Bar\" was taped on a home reel-to-reel at actor Harry Dean Stanton's house."
  });

  // ---------------------------------------------------------------- McGuinn, Clark & Hillman

  B.albums.push({
    id: "mcguinn-clark-hillman-1979",
    title: "McGuinn, Clark & Hillman",
    group: "mcguinn-clark-hillman",
    year: 1979,
    released: "February 1979",
    recorded: "From November 1978",
    studio: "Criteria Studios, Miami",
    label: "Capitol",
    producer: "Ron Albert, Howard Albert",
    length: "39:17",
    chart: { US: "39" },
    summary: [
      "Three original Byrds had been sharing bills in 1977 and 1978, and Capitol signed them as a trio. Wary of nostalgia, they steered clear of the Byrds name and sound, and Miami producers Ron and Howard Albert dressed the songs in late-1970s gloss: synthesizers, heavy percussion, even the odd disco pulse. McGuinn's Rickenbacker is conspicuously absent.",
      "Clark contributed four songs, more than either partner, including the brooding \"Release Me Girl\" and \"Backstage Pass\". The single, McGuinn's \"Don't You Write Her Off\", reached No. 33 on the Hot 100, and the album reached No. 39 and was certified gold. Critics were mostly unimpressed, and most Byrds fans still regard it as a period piece, but Clark's songs have aged well."
    ],
    tracks: [
      { side: "A", n: 1, title: "Long Long Time", writers: "Chris Hillman, Rick Roberts", length: "3:09", lead: "Chris Hillman" },
      { side: "A", n: 2, title: "Little Mama", writers: "Gene Clark", length: "4:16", lead: "Gene Clark" },
      { side: "A", n: 3, title: "Don't You Write Her Off", writers: "Roger McGuinn, Bob Hippard", length: "3:18", lead: "Roger McGuinn" },
      { side: "A", n: 4, title: "Surrender to Me", writers: "Rick Vito", length: "3:35" },
      { side: "A", n: 5, title: "Backstage Pass", writers: "Gene Clark", length: "4:24", lead: "Gene Clark" },
      { side: "B", n: 1, title: "Stopping Traffic", writers: "Chris Hillman, Peter Knobler", length: "3:18", lead: "Chris Hillman" },
      { side: "B", n: 2, title: "Feelin' Higher", writers: "Gene Clark, Terri Messina", length: "5:20", lead: "Gene Clark" },
      { side: "B", n: 3, title: "Sad Boy", writers: "Chris Hillman", length: "4:03", lead: "Chris Hillman" },
      { side: "B", n: 4, title: "Release Me Girl", writers: "Gene Clark, Thomas Jefferson Kaye", length: "3:52", lead: "Gene Clark" },
      { side: "B", n: 5, title: "Bye Bye, Baby", writers: "Roger McGuinn, Bob Hippard", length: "3:59", lead: "Roger McGuinn" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Guitars, vocals" },
      { name: "Gene Clark", member: "gene-clark", roles: "Rhythm guitar, vocals" },
      { name: "Chris Hillman", member: "hillman", roles: "Bass, rhythm guitar, vocals" },
      { name: "Ron Albert", roles: "Producer" },
      { name: "Howard Albert", roles: "Producer" }
    ],
    notes: "\"Don't You Write Her Off\" also reached No. 17 on the US adult contemporary chart. Session musicians are not listed here because sources could not be verified."
  });

  B.albums.push({
    id: "city-1980",
    title: "City",
    group: "mcguinn-clark-hillman",
    year: 1980,
    released: "January 1980",
    recorded: "From November 1979",
    studio: "Criteria Studios, Miami",
    label: "Capitol",
    producer: "Ron Albert, Howard Albert",
    length: "35:03",
    chart: { US: "136" },
    summary: [
      "By the time the trio returned to Criteria for a second album, Clark was in poor shape, struggling with drugs and his mental health, and he contributed only his own two songs before dropping out. Capitol credited the result to \"Roger McGuinn and Chris Hillman featuring Gene Clark\", a billing that tells the story.",
      "With McGuinn and Hillman steering, City is punchier and more guitar-driven than its predecessor, with the title track (a McGuinn–Camilla McGuinn song) and Hillman's collaborations with Peter Knobler to the fore. Clark's \"Won't Let You Down\" and \"Painted Fire\" are worth the price on their own. Neither single charted and the album stalled at No. 136; McGuinn and Hillman made one more album as a duo before parting in 1981."
    ],
    tracks: [
      { n: 1, title: "Who Taught the Night", writers: "Chris Hillman, Peter Knobler", length: "3:13", lead: "Chris Hillman" },
      { n: 2, title: "One More Chance", writers: "Roger McGuinn, Jacques Levy", length: "4:10", lead: "Roger McGuinn" },
      { n: 3, title: "Won't Let You Down", writers: "Gene Clark", length: "3:54", lead: "Gene Clark" },
      { n: 4, title: "Street Talk", writers: "Chris Hillman, Peter Knobler, John Sambataro", length: "2:47", lead: "Chris Hillman" },
      { n: 5, title: "City", writers: "Roger McGuinn, Camilla McGuinn", length: "4:38", lead: "Roger McGuinn" },
      { n: 6, title: "Skate Date", writers: "Chris Hillman, Roger McGuinn", length: "3:02" },
      { n: 7, title: "Givin' Herself Away", writers: "Tom Kimmel, Lynn Tobola", length: "3:48" },
      { n: 8, title: "Deeper In", writers: "Chris Hillman, Doug Foxworthy", length: "2:42", lead: "Chris Hillman" },
      { n: 9, title: "Painted Fire", writers: "Gene Clark", length: "2:54", lead: "Gene Clark" },
      { n: 10, title: "Let Me Down Easy", writers: "Chris Hillman, Peter Knobler", length: "3:58", lead: "Chris Hillman" }
    ],
    personnel: [
      { name: "Roger McGuinn", member: "mcguinn", roles: "Guitars, vocals" },
      { name: "Chris Hillman", member: "hillman", roles: "Bass, guitar, vocals" },
      { name: "Gene Clark", member: "gene-clark", roles: "Vocals, guitar (on his own songs)" },
      { name: "Ron Albert", roles: "Producer" },
      { name: "Howard Albert", roles: "Producer" }
    ],
    notes: "Singles: \"One More Chance\" b/w \"Street Talk\" and \"City\" b/w \"Deeper In\"; neither charted."
  });

})(window.BYRDS);
