/* ==========================================================
   Single source of truth for the timeline.
   To add a card: add an object to the right decade's `events`.
   `page` links point to a genre page; set built:false until the
   page exists so visitors see "coming soon" instead of a 404.
   Every claim here is traced to the numbered sources in sources.html.
   ========================================================== */

const GENRE_PAGES = {
  blues:   { label: "Blues",                 href: "genres/blues.html",    built: true  },
  jazz:    { label: "Jazz & Swing",          href: "genres/jazz-swing.html", built: true  },
  bebop:   { label: "Bebop",                 href: "genres/bebop.html",    built: true  },
  gospel:  { label: "Gospel",                href: "genres/gospel.html",   built: true  },
  rnb:     { label: "R&B & Rock and Roll",   href: "genres/rnb-rock-and-roll.html", built: true  },
  soul:    { label: "Soul & Motown",         href: "genres/soul-motown.html", built: true  },
  funk:    { label: "Funk",                  href: "genres/funk.html",     built: true  },
  hiphop:  { label: "Hip-Hop",               href: "genres/hip-hop.html",  built: true  }
};

const TIMELINE = [
  {
    decade: "1920s",
    events: [
      {
        year: "1920",
        title: "“Crazy Blues” opens a market",
        text: "Mamie Smith’s hit launched the “race records” market, music targeted to Black audiences.",
        page: "blues"
      },
      {
        year: "1923",
        title: "Bessie Smith’s “Downhearted Blues”",
        text: "Written by Alberta Hunter and Lovie Austin, it was a major hit, selling hundreds of thousands of copies. Classic blues was a genre dominated by African American women.",
        page: "blues"
      },
      {
        year: "1923",
        title: "Louis Armstrong’s first recordings",
        text: "Armstrong was first recorded in 1923 with King Oliver’s Creole Jazz Band. The Library of Congress says his later Hot Five records moved him “more to the forefront, highlighting him as a soloist.”",
        page: "jazz"
      }
    ]
  },
  {
    decade: "1930s",
    events: [
      {
        year: "1931",
        title: "Ellington: “It Don’t Mean a Thing”",
        text: "Duke Ellington wrote “It Don’t Mean a Thing (If It Ain’t Got That Swing),” and Carnegie Hall says that for a generation of music lovers those were words to live by.",
        page: "jazz"
      },
      {
        year: "1937",
        title: "Swing: written horns, improvised solos",
        text: "Swing bands of 15 or more musicians alternated improvised sections with arranged passages. Count Basie’s “One O’Clock Jump” uses riffs played as call and response between woodwinds and brass.",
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
        title: "Bebop: a reaction to swing",
        text: "Carnegie Hall says bebop evolved “directly out of and as a reaction to the restrictions of the swing bands,” with extremely rapid tempos and improvised lines based on the harmony rather than the melody.",
        page: "bebop"
      },
      {
        year: "1945",
        title: "Parker leads a Savoy session",
        text: "On November 26, Charlie Parker led his first record date as a leader, for Savoy, with tracks including “Billie’s Bounce” and “Ko Ko,” according to the Library of Congress.",
        page: "bebop"
      }
    ]
  },
  {
    decade: "1950s",
    events: [
      {
        year: "1951",
        title: "“Rocket 88”: a candidate for the first rock and roll record",
        text: "Credited to Jackie Brenston and his Delta Cats, it was recorded by Ike Turner’s band at Sam Phillips’s Memphis studio. Carnegie Hall calls it widely considered the first rock ’n’ roll record, and the Library of Congress says Turner recalled being paid $20 apiece.",
        page: "rnb"
      },
      {
        year: "1953",
        title: "Big Mama Thornton’s “Hound Dog”",
        text: "Leiber and Stoller wrote “Hound Dog” especially for Thornton, who recorded it in August 1952. Elvis Presley’s later hit spurred lawsuits over publishing, and the Library of Congress says Thornton spent the rest of her life telling how Elvis got rich and famous with “her” song.",
        page: "rnb"
      },
      {
        year: "1955",
        title: "Little Richard and Chuck Berry",
        text: "Carnegie Hall dates Chuck Berry’s “Maybellene” to 1955, and credits him and Little Richard with transforming rhythm and blues into rock ’n’ roll. The Rock Hall inducted both in 1986.",
        page: "rnb"
      },
      {
        year: "1958",
        title: "Two albums sing Bessie Smith",
        text: "Dinah Washington Sings Bessie Smith and LaVern Baker Sings Bessie Smith, both released in 1958, show continued interest in the “Empress of the Blues.”",
        page: "blues"
      },
      {
        year: "1959",
        title: "Berry Gordy starts Motown",
        text: "Berry Gordy founded the company in Detroit on January 12, 1959, with an $800 loan from his family. A year later it was incorporated as the Motown Record Corporation.",
        page: "soul"
      }
    ]
  },
  {
    decade: "1960s",
    events: [
      {
        year: "1960s",
        title: "Gospel moves into soul",
        text: "Gospel singing, with its repeated phrases, shouts and moans, carried over into secular music. Carnegie Hall names Ray Charles, James Brown, Sam Cooke and Curtis Mayfield among those who tapped into it.",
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
      },
      {
        year: "1969",
        title: "James Brown’s “Funky Drummer”",
        text: "Recorded in Cincinnati in November 1969, its drum break, improvised by Clyde Stubblefield, became one of the most widely sampled funk beats of all time.",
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
      },
      {
        year: "1971",
        title: "Marvin Gaye asks “What’s Going On”",
        text: "Gaye spoke of inner-city social problems in “What’s Going On.” Carnegie Hall notes Motown artists began addressing a range of social issues, including the Temptations in “Cloud Nine” (1968) and “Ball of Confusion” (1970).",
        page: "soul"
      },
      {
        year: "1973",
        title: "A Bronx party, widely seen as hip-hop’s birth",
        text: "At a back-to-school party at 1520 Sedgwick Avenue on August 11, DJ Kool Herc extended the short drum break the crowd loved most, what is now called the “break beat.”",
        page: "hiphop"
      },
      {
        year: "1979",
        title: "“Rapper’s Delight”",
        text: "The Sugarhill Gang’s single was built on Chic’s bass line, and Nile Rodgers and Bernard Edwards later received co-writing credit. The Library of Congress calls it the pioneer that brought hip-hop to a larger market.",
        page: "hiphop"
      }
    ]
  },
  {
    decade: "1980s",
    events: [
      {
        year: "1982",
        title: "Luther Vandross & Cheryl Lynn",
        text: "They record their own version of “If This World Were Mine,” the recording Kendrick Lamar and SZA would later sample.",
        page: "soul"
      }
    ]
  },
  {
    decade: "1990s",
    events: [
      {
        year: "1992",
        title: "Mary J. Blige and hip-hop soul",
        text: "Her debut album What’s the 411?, released on July 28 on Uptown Records, produced what uDiscover Music calls the new hybrid genre of “hip-hop soul.”",
        page: "hiphop"
      }
    ]
  },
  {
    decade: "2000s",
    events: [
      {
        year: "1999–2000s",
        title: "R&B absorbs hip-hop",
        text: "From the late 1990s, hip-hop and technology became the framework for R&B productions, as in Destiny’s Child’s “Say My Name” (1999).",
        page: "rnb"
      }
    ]
  },
  {
    decade: "2010s",
    events: [
      {
        year: "2018",
        title: "Tharpe enters the Rock Hall",
        text: "Sister Rosetta Tharpe was inducted into the Rock & Roll Hall of Fame in 2018, with Brittany Howard of Alabama Shakes listed alongside her induction.",
        page: "gospel"
      },
      {
        year: "2018",
        title: "Kendrick Lamar wins a Pulitzer",
        text: "DAMN. won the Pulitzer Prize for Music. HISTORY.com calls it the first time the award went to a musical work outside classical music and jazz.",
        page: "hiphop"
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
        title: "Cowboy Carter and country’s Black roots",
        text: "NPR reported on March 29 that Beyoncé’s album features Rhiannon Giddens on banjo on “Texas Hold ’Em,” and Black country artists including Shaboozey, Brittney Spencer and Tanner Adell.",
        page: "blues"
      },
      {
        year: "2025",
        title: "Kendrick Lamar & SZA’s “Luther”",
        text: "It samples the 1982 Vandross and Lynn recording, tracing credit from Gaye’s songwriting to today. Billboard reported 13 consecutive weeks at No. 1 on the Hot 100.",
        page: "soul"
      }
    ]
  }
];
