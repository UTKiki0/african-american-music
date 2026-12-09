/* ==========================================================
   Single source of truth for the timeline.
   To add a card: add an object to the right decade's `events`.
   `page` links point to a genre page; set built:false until the
   page exists so visitors see "coming soon" instead of a 404.
   Every claim here is traced to the numbered sources in sources.html.
   ========================================================== */

const GENRE_PAGES = {
  blues:   { label: "Blues",                 href: "genres/blues.html",    built: false },
  jazz:    { label: "Jazz & Swing",          href: "genres/jazz-swing.html", built: false },
  bebop:   { label: "Bebop",                 href: "genres/bebop.html",    built: false },
  gospel:  { label: "Gospel",                href: "genres/gospel.html",   built: true  },
  rnb:     { label: "R&B & Rock and Roll",   href: "genres/rnb-rock-and-roll.html", built: false },
  soul:    { label: "Soul & Motown",         href: "genres/soul-motown.html", built: false },
  funk:    { label: "Funk",                  href: "genres/funk.html",     built: false },
  hiphop:  { label: "Hip-Hop",               href: "genres/hip-hop.html",  built: false }
};

const TIMELINE = [
  {
    decade: "1920s",
    events: [
      {
        year: "1920",
        title: "“Crazy Blues” opens a market",
        text: "Mamie Smith’s record gained momentum for a growing market of records sold to Black audiences.",
        page: "blues"
      },
      {
        year: "1923",
        title: "Bessie Smith’s “Downhearted Blues”",
        text: "Written by Alberta Hunter and Lovie Austin, it sold hundreds of thousands of copies. Classic blues was a genre where Black women were the leading recording stars.",
        page: "blues"
      }
    ]
  },
  {
    decade: "1930s",
    events: [
      {
        year: "1937",
        title: "Swing: written horns, improvised solos",
        text: "Large dance bands alternated written horn arrangements with improvised solos. Count Basie’s “One O’Clock Jump” has brass and woodwinds trading riffs.",
        page: "jazz"
      },
      {
        year: "1938",
        title: "Sister Rosetta Tharpe at the Cotton Club",
        text: "Rooted in the Black Pentecostal tradition, Tharpe paired gospel singing with electric guitar technique.",
        page: "gospel"
      }
    ]
  },
  {
    decade: "1940s",
    events: [
      {
        year: "1940s",
        title: "Bebop: faster, smaller, harder",
        text: "Charlie Parker, Dizzy Gillespie and Thelonious Monk developed a style with faster tempos and solos built around chord changes, often in small groups.",
        page: "bebop"
      }
    ]
  },
  {
    decade: "1950s",
    events: [
      {
        year: "1950s",
        title: "Big Mama Thornton records “Hound Dog”",
        text: "Thornton was the first artist to record “Hound Dog,” a song that would later be remembered through other performers.",
        page: "rnb"
      },
      {
        year: "1958",
        title: "Two tributes to Bessie Smith",
        text: "Dinah Washington and LaVern Baker each released a Bessie Smith tribute album, a documented link from the 1920s blues queens to 1950s singers.",
        page: "blues"
      }
    ]
  },
  {
    decade: "1960s",
    events: [
      {
        year: "1960s",
        title: "Gospel moves into soul",
        text: "Gospel techniques such as repetition, shouts and stretched syllables carried over to secular performers including Aretha Franklin and James Brown.",
        page: "soul"
      },
      {
        year: "1967",
        title: "Marvin Gaye & Tammi Terrell",
        text: "Gaye wrote “If This World Were Mine” and recorded it as a duet with Terrell. It will be sampled almost sixty years later.",
        page: "soul"
      },
      {
        year: "Late 1960s",
        title: "Funk emerges",
        text: "Funk’s emphasis on repeated grooves takes shape at the end of the decade.",
        page: "funk"
      }
    ]
  },
  {
    decade: "1970s",
    events: [
      {
        year: "1970s",
        title: "Funk goes mainstream",
        text: "The genre that emerged in the late 1960s reaches wider popularity.",
        page: "funk"
      }
    ]
  },
  {
    decade: "1980s",
    events: [
      {
        year: "1982",
        title: "Luther Vandross & Cheryl Lynn",
        text: "They record their own version of “If This World Were Mine,” the recording Kendrick Lamar and SZA would sample in 2024.",
        page: "soul"
      }
    ]
  },
  {
    decade: "2010s",
    events: [
      {
        year: "2018",
        title: "Tharpe enters the Rock Hall",
        text: "Brittany Howard of Alabama Shakes inducted Sister Rosetta Tharpe, honoring an early figure in rock guitar.",
        page: "gospel"
      }
    ]
  },
  {
    decade: "2020s",
    events: [
      {
        year: "2022",
        title: "“Vegas” reworks Big Mama Thornton",
        text: "Doja Cat’s song for Baz Luhrmann’s Elvis interpolates Thornton’s “Hound Dog.” Shonka Dukureh, who plays Thornton in the film, joined Doja Cat when she debuted it at Coachella.",
        page: "rnb"
      },
      {
        year: "2024",
        title: "Kendrick Lamar & SZA’s “Luther”",
        text: "It samples the 1982 Vandross and Lynn recording, tracing credit from Gaye’s songwriting to today.",
        page: "soul"
      }
    ]
  }
];
