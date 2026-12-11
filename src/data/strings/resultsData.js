const resultsData = {
  years: ["2026", "2025", "2024", "2023", "2022", "2021", "2020"],
  seasons: {
    "2026": {
      title: "2026 Autocross Results & Weekend Recaps",
      subtitle: "Sanderson Field, Shelton, WA",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Jami Olerich", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "99.908", e5: "-", total: "399.908" },
            { pos: 2, driver: "Rob Spring", attend: 5, e1: "98.022", e2: "96.038", e3: "96.946", e4: "97.692", e5: "99.455", total: "392.114" },
            { pos: 3, driver: "Adam Setterstrom", attend: 5, e1: "96.102", e2: "89.281", e3: "97.323", e4: "100.000", e5: "97.509", total: "390.934" },
            { pos: 4, driver: "James Merryman", attend: 5, e1: "94.372", e2: "94.423", e3: "92.869", e4: "95.621", e5: "93.686", total: "378.103" },
            { pos: 5, driver: "Kyle Fetzer", attend: 5, e1: "90.749", e2: "94.423", e3: "93.048", e4: "94.935", e5: "94.746", total: "377.152" },
            { pos: 6, driver: "Laura Duncan", attend: 4, e1: "91.928", e2: "-", e3: "92.399", e4: "94.671", e5: "97.823", total: "376.821" },
            { pos: 7, driver: "Robyn Symington", attend: 5, e1: "93.758", e2: "85.023", e3: "93.526", e4: "94.325", e5: "92.373", total: "373.982" },
            { pos: 8, driver: "Angie Koellner", attend: 4, e1: "84.904", e2: "90.465", e3: "-", e4: "91.080", e5: "94.213", total: "360.661" },
            { pos: 9, driver: "Eli Richardson", attend: 5, e1: "86.603", e2: "87.284", e3: "88.269", e4: "90.622", e5: "91.726", total: "357.900" },
            { pos: 10, driver: "Eric Moore", attend: 4, e1: "-", e2: "86.665", e3: "83.593", e4: "87.032", e5: "89.904", total: "347.193" },
            { pos: "-", driver: "Tim Boedigheimer", attend: 3, e1: "97.838", e2: "97.552", e3: "-", e4: "97.832", e5: "-", total: "293.221" },
            { pos: "-", driver: "Eric Karl", attend: 3, e1: "96.478", e2: "94.127", e3: "-", e4: "-", e5: "100.000", total: "290.605" },
            { pos: "-", driver: "John Vittone", attend: 3, e1: "95.414", e2: "94.819", e3: "95.418", e4: "-", e5: "-", total: "285.652" },
            { pos: "-", driver: "Charley Reid", attend: 3, e1: "91.241", e2: "94.776", e3: "95.237", e4: "-", e5: "-", total: "281.253" },
            { pos: "-", driver: "Kim Merryman", attend: 3, e1: "90.129", e2: "90.641", e3: "88.076", e4: "-", e5: "-", total: "268.846" },
            { pos: "-", driver: "Robert Jacobson", attend: 2, e1: "92.199", e2: "-", e3: "-", e4: "96.717", e5: "-", total: "188.916" },
            { pos: "-", driver: "Grant Gonzales", attend: 2, e1: "-", e2: "-", e3: "-", e4: "87.263", e5: "97.975", total: "185.238" },
            { pos: "-", driver: "Julie Ralston", attend: 1, e1: "-", e2: "-", e3: "83.692", e4: "-", e5: "-", total: "83.692" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 4, e1: "99.433", e2: "100.000", e3: "99.960", e4: "100.000", e5: "-", total: "399.394" },
            { pos: 2, driver: "Derek Goff", attend: 5, e1: "100.000", e2: "95.045", e3: "94.167", e4: "97.601", e5: "100.000", total: "392.645" },
            { pos: 3, driver: "Jamie Dreyer", attend: 4, e1: "93.737", e2: "98.176", e3: "100.000", e4: "97.656", e5: "-", total: "389.570" },
            { pos: 4, driver: "Arthur Green", attend: 5, e1: "95.762", e2: "92.482", e3: "95.615", e4: "95.997", e5: "99.788", total: "387.162" },
            { pos: 5, driver: "Michael Twaddell", attend: 5, e1: "93.001", e2: "96.530", e3: "96.407", e4: "92.751", e5: "98.841", total: "384.779" },
            { pos: 6, driver: "Don Goff", attend: 5, e1: "91.895", e2: "92.538", e3: "93.643", e4: "96.192", e5: "96.611", total: "378.984" },
            { pos: 7, driver: "Jasmine Green", attend: 5, e1: "90.018", e2: "90.789", e3: "90.361", e4: "91.724", e5: "97.019", total: "369.892" },
            { pos: 8, driver: "Dave Kaiser", attend: 4, e1: "74.415", e2: "79.880", e3: "-", e4: "78.044", e5: "80.270", total: "312.610" },
          ],
        },
        {
          className: "STTO – Street Tire Time Only",
          standings: [
            { pos: 1, driver: "Todd Hoover", attend: 5, e1: "98.598", e2: "95.978", e3: "99.325", e4: "95.299", e5: "97.595", total: "391.497" },
            { pos: 2, driver: "Bret Swigard", attend: 4, e1: "100.000", e2: "96.024", e3: "-", e4: "95.080", e5: "100.000", total: "391.104" },
            { pos: 3, driver: "Jon Nidermayer", attend: 5, e1: "95.575", e2: "93.234", e3: "98.984", e4: "90.308", e5: "93.404", total: "381.197" },
            { pos: 4, driver: "Shaun Hayes", attend: 4, e1: "96.175", e2: "89.957", e3: "100.000", e4: "91.649", e5: "-", total: "377.782" },
            { pos: 5, driver: "Gary Schreiber", attend: 4, e1: "90.316", e2: "89.877", e3: "93.186", e4: "-", e5: "88.195", total: "361.573" },
            { pos: 6, driver: "Setheni Kirschnick", attend: 5, e1: "84.154", e2: "85.875", e3: "92.111", e4: "85.240", e5: "88.210", total: "351.437" },
            { pos: "-", driver: "Dan Bullis", attend: 1, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "100.000" },
            { pos: "-", driver: "John Juhring", attend: 1, e1: "-", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "400.000" },
            { pos: "-", driver: "Robert Phelps", attend: 1, e1: "-", e2: "88.079", e3: "-", e4: "-", e5: "-", total: "88.079" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: 1, driver: "Richard Post", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "P-5 – Prepared",
          standings: [
            { pos: "-", driver: "Carl Ag", attend: 3, e1: "100.000", e2: "100.000", e3: "-", e4: "100.000", e5: "-", total: "300.000" },
          ],
        },
        {
          className: "P-6 – Prepared",
          standings: [
            { pos: "-", driver: "Andy Craig", attend: 3, e1: "-", e2: "-", e3: "91.901", e4: "98.270", e5: "-", total: "190.171" },
            { pos: "-", driver: "Adam Craig", attend: 1, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "P-SS – Prepared Super Stock",
          standings: [
            { pos: "-", driver: "Joshua Smith-Rodriguez", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
          ],
        },
        {
          className: "S-4 – Stock",
          standings: [
            { pos: "-", driver: "William Thatcher", attend: 2, e1: "-", e2: "100.000", e3: "100.000", e4: "-", e5: "-", total: "200.000" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Lindsey Ifland", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "S-8 – 2020 and Newer Corvettes",
          standings: [
            { pos: "-", driver: "Dean Hunter", attend: 3, e1: "-", e2: "-", e3: "100.000", e4: "100.000", e5: "100.000", total: "300.000" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: "-", driver: "Aurora Dreyer", attend: 3, e1: "-", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "300.000" },
            { pos: "-", driver: "Jared Smith", attend: 3, e1: "-", e2: "-", e3: "87.501", e4: "92.774", e5: "95.933", total: "276.207" },
            { pos: "-", driver: "Camron Rust", attend: 2, e1: "-", e2: "-", e3: "93.110", e4: "-", e5: "100.000", total: "193.110" },
            { pos: "-", driver: "Denys Lemoine", attend: 2, e1: "-", e2: "96.668", e3: "-", e4: "-", e5: "92.971", total: "189.639" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: "-", driver: "Mike Dombrowsky", attend: 3, e1: "-", e2: "100.000", e3: "100.000", e4: "95.899", e5: "-", total: "295.899" },
            { pos: "-", driver: "Stephen Bagnell", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Jeffrey Sternling", attend: 1, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "100.000" },
            { pos: "-", driver: "Bob Croucher", attend: 1, e1: "87.850", e2: "-", e3: "-", e4: "-", e5: "-", total: "87.850" },
            { pos: "-", driver: "Kevin Hubert", attend: 1, e1: "84.178", e2: "-", e3: "-", e4: "-", e5: "-", total: "84.178" },
          ],
        },
      ],
      events: [
        {
          id: "event-1",
          name: "Event #1 – May 10, 2026",
          location: "Sanderson Field, Shelton, WA • 36 Entrants",
          recapTitle: "2026 Season Kickoff: Jami Olerich Sets Top Time & the 'Run 9 Surge'",
          recapSections: [
            {
              heading: "Season Opener Overview",
              body: "What an incredible kickoff to the NW Corvette Club autocross season! This past Sunday, May 10th, the tarmac at Sanderson Field was blazing as we officially opened the 2026 season. The competition was tight, with drivers finding their rhythm and shaving seconds off their times with every heat. We started the season with an incredibly technical layout—congrats to everyone that mastered the course.",
            },
            {
              heading: "The Speed Standard",
              body: "The story of the day was Jami Olerich, who set the pace for the entire field. Driving a 2007 Z06, Jami locked in the top raw time of the event with a blistering 56.781 on Run 9. It was a masterclass in consistency and speed!",
            },
            {
              heading: "Class Highlights & Standout Performances",
              bullets: [
                "Member Time Only (MemTO): Easily the most competitive group. Following Jami, Rob Spring and Tim Boedigheimer were locked in a titan-level battle, finishing just 0.1s apart with times of 57.927 and 58.036 respectively.",
                "Race Prepared (RP): Derek Goff dominated the RP class, clocking a 57.911—the second-fastest time of the entire day. Joe Minarik wasn't far behind in his 2025 E-Ray, cracking the 58-second barrier on his 9th run (58.241).",
                "Prepared (P) Classes: Huge congrats to our class winners showcasing classic Corvette power: Carl Ag (P-5) with a fantastic 58.055, David Cayton (P-2) in his '73 Red Vette (67.940), and Richard Post (P-4) taking the top spot in his '90 (70.993).",
                "Stock (S-7) & Street Tire (STTO): Lindsey Ifland took home the win in Stock with a clean 66.310. In the Street Tire division, Bret Swigard led the way in his Porsche 911 Turbo with a 61.128, narrowly beating out Todd Hoover’s S2000 (61.997).",
              ],
            },
            {
              heading: "Weekend Insights: The 'Run 9 Surge'",
              body: "One of the most interesting trends of the day was the 'Run 9 Surge.' Nearly all of our top finishers—including Jami, Rob, Tim, and Carl—found their absolute fastest times on their 9th attempt. It goes to show that persistence and learning the line at Sanderson Field pays off as the rubber gets laid down!",
            },
            {
              heading: "Looking Ahead",
              body: "If this opener was any indication, 2026 is going to be a phenomenal year. Our next event is scheduled for June 7th, back at Sanderson Field. Registration is open, so get signed up, and let's see if anyone can catch Jami!",
            },
          ],
          classes: [
            {
              className: "MemTO – Member Time Only",
              results: [
                { pos: 1, num: "#55", driver: "Jami Olerich", car: "2007 Chevrolet Corvette Z06 Silver", bestTime: "56.781", points: "100.000" },
                { pos: 2, num: "#129", driver: "Rob Spring", car: "2007 Chevy Corvette Black", bestTime: "57.927", points: "98.022" },
                { pos: 3, num: "#89", driver: "Tim Boedigheimer", car: "1989 Chev Corvette Red", bestTime: "58.036", points: "97.838" },
                { pos: 4, num: "#313", driver: "Eric Karl", car: "2023 Porsche 718 Cayman GT4 RS Arctic Gray", bestTime: "58.854", points: "96.478" },
                { pos: 5, num: "#311", driver: "Adam Setterstrom", car: "2000 Mazda Miata Purple", bestTime: "59.084", points: "96.102" },
                { pos: 6, num: "#41", driver: "John Vittone", car: "2010 Dodge Viper Purple", bestTime: "59.510", points: "95.414" },
                { pos: 7, num: "#1", driver: "James Merryman", car: "2016 Dodge Viper Blue", bestTime: "60.167", points: "94.372" },
                { pos: 8, num: "#111", driver: "Robyn Symington", car: "2000 Mazda Miata Purple", bestTime: "60.561", points: "93.758" },
                { pos: 9, num: "#113", driver: "Robert Jacobson", car: "83 Chevy Camaro Yellow", bestTime: "61.585*", points: "92.199" },
                { pos: 10, num: "#104", driver: "Laura Duncan", car: "1993 Toyota MR2 Black", bestTime: "61.767", points: "91.928" },
                { pos: 11, num: "#38", driver: "Charley Reid", car: "2004 Dodge Viper Black", bestTime: "62.232", points: "91.241" },
                { pos: 12, num: "#128", driver: "Kyle Fetzer", car: "1992 BMW M3 Silver", bestTime: "62.569*", points: "90.749" },
                { pos: 13, num: "#3", driver: "Kim Merryman", car: "2004 Dodge Viper Silver", bestTime: "63.000", points: "90.129" },
                { pos: 14, num: "#13", driver: "Eli Richardson", car: "2008 Chevy Corvette Red/Black", bestTime: "65.565", points: "86.603" },
                { pos: 15, num: "#12", driver: "Angie Koellner", car: "2017 Chevrolet Corvette Grand Sport Gray", bestTime: "66.877", points: "84.904" },
              ],
            },
            {
              className: "P-2 – Prepared",
              results: [
                { pos: 1, num: "#23", driver: "David Cayton", car: "1973 Chevrolet Corvette Red", bestTime: "67.940", points: "100.000" },
              ],
            },
            {
              className: "P-4 – Prepared",
              results: [
                { pos: 1, num: "#24", driver: "Richard Post", car: "1990 Chevrolet Corvette Red/White", bestTime: "70.993", points: "100.000" },
              ],
            },
            {
              className: "P-5 – Prepared",
              results: [
                { pos: 1, num: "#238", driver: "Carl Ag", car: "2002 Chevrolet Corvette Chrome Yellow", bestTime: "58.055", points: "100.000" },
              ],
            },
            {
              className: "RP – Race Prepared",
              results: [
                { pos: 1, num: "#515", driver: "Derek Goff", car: "1999 Chevrolet Corvette Red", bestTime: "57.911", points: "100.000" },
                { pos: 2, num: "#40", driver: "Joe Minarik", car: "2023 Chevrolet Corvette Z06 White", bestTime: "58.241", points: "99.433" },
                { pos: 3, num: "#63", driver: "Arthur Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "60.474", points: "95.762" },
                { pos: 4, num: "#401", driver: "Jamie Dreyer", car: "2025 Chevrolet Corvette E-Ray Orange", bestTime: "61.780*", points: "93.737" },
                { pos: 5, num: "#999", driver: "Michael Twaddell", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "62.269", points: "93.001" },
                { pos: 6, num: "#15", driver: "Don Goff", car: "1999 Chevrolet Corvette Red", bestTime: "63.019*", points: "91.895" },
                { pos: 7, num: "#163", driver: "Jasmine Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "64.333", points: "90.018" },
                { pos: 8, num: "#56", driver: "Dave Kaiser", car: "2008 Corvette Z06 Black", bestTime: "77.822", points: "74.415" },
              ],
            },
            {
              className: "S-7 – Stock",
              results: [
                { pos: 1, num: "#222", driver: "Lindsey Ifland", car: "2017 Chevrolet Corvette Gray", bestTime: "66.310", points: "100.000" },
              ],
            },
            {
              className: "STTO – Street Tire Time Only",
              results: [
                { pos: 1, num: "#14", driver: "Bret Swigard", car: "2014 Porsche 911 Turbo Silver", bestTime: "61.128", points: "100.000" },
                { pos: 2, num: "#47", driver: "Todd Hoover", car: "2000 Honda S2000 Red", bestTime: "61.997", points: "98.598" },
                { pos: 3, num: "#1", driver: "Shaun Hayes", car: "2026 Chevrolet Corvette Black", bestTime: "63.559", points: "96.175" },
                { pos: 4, num: "#68", driver: "Jon Nidermayer", car: "1968 Chevrolet Camaro Blue", bestTime: "63.958", points: "95.575" },
                { pos: 5, num: "#8", driver: "Gary Schreiber", car: "2021 Ford Mustang Orange", bestTime: "67.682", points: "90.316" },
                { pos: 6, num: "#18", driver: "Setheni Kirschnick", car: "2008 Dodge Viper Snakeskin Green", bestTime: "72.638*", points: "84.154" },
              ],
            },
            {
              className: "TO – Time Only (Non-Member)",
              results: [
                { pos: 1, num: "#181", driver: "Stephen Bagnell", car: "1992 Chevy Camaro White", bestTime: "59.955", points: "100.000" },
{ pos: 2, num: "#67", driver: "Bob Croucher", car: "1999 Toyota MR2 Blue", bestTime: "68.247*", points: "87.850" },
{ pos: 3, num: "#225", driver: "Kevin Hubert", car: "2012 Mazda Miata Blue", bestTime: "71.224*", points: "84.178" },
],
},
],
},
{
          id: "event-2",
          name: "Event #2 – June 7, 2026",
          location: "Sanderson Field, Shelton, WA • 38 Entrants",
          recapTitle: "High-Octane Precision: Optional Cone Walls, the Giant 'Q-Tip' & a 0.000s Dead Heat",
          recapSections: [
            {
              heading: "Weekend Overview & Course Strategy",
              body: "What a wild, high-octane weekend at Sanderson Field! Sunday’s highly technical layout demanded surgical precision—catching even seasoned, historically 'cone-free' drivers off guard and keeping our course workers busy all day.",
              bullets: [
                "The Optional Cone Walls: Blast straight down the side, or weave in and out to carry speed before braking hard into the C-box turnaround?",
                "The Slalom: Sacrificing raw speed on the front entry paid major dividends at the exit.",
                "The Giant 'Q-Tip' Turnaround (huge shoutout to Wendy!): Enter tight to the left for a straight exit, or swing wide right to slide the long right-hander at high speed?",
              ],
            },
            {
              heading: "Class Showdowns: The Big Three Podium Sweeps",
              bullets: [
                "Member Time Only (MemTO – 14 Entrants): 1st Jami Olerich (2007 Corvette Z06 – 53.518s, FTD!), 2nd Tim Boedigheimer (1989 Corvette – 54.861s), 3rd Rob Spring (2007 Corvette – 55.726s).",
                "Race Prepared (RP – 8 Entrants): 1st Joe Minarik (2023 Corvette Z06 – 54.643s), 2nd Jamie Dreyer (2025 Corvette E-Ray – 55.658s), 3rd Michael Twaddell (2007 Corvette Z06 – 56.607s).",
                "Street Tire Time Only (STTO – 7 Entrants): 1st John Juhring (2018 Audi TT-RS – 56.127s), 2nd Bret Swigard (2014 Porsche 911 Turbo – 58.451s), 3rd Todd Hoover (2000 Honda S2000 – 58.479s — an insanely close 0.028s gap!).",
              ],
            },
            {
              heading: "Razor-Thin Margins & Standout Drives",
              bullets: [
                "The Dead Heat of the Weekend: James Merryman (2016 Dodge Viper) and Kyle Fetzer (1992 BMW M3) finished with the exact same fastest time down to the thousandth of a second: 56.679s!",
                "Microscopic Gaps: John Vittone (56.442s) edged out Charley Reid (56.468s) by a mere 0.026 seconds.",
                "Our Novice Stars: Aurora Dreyer topped the Novice class in her red Corvette Z06 (59.743s), holding off Denys Lemoine's Cadillac CT4-V Blackwing (61.802s).",
                "Shoutout to P-5: Carl Ag piloted his chrome yellow Corvette to a blistering 54.107s for the class win and second-fastest raw time of the entire weekend.",
              ],
            },
            {
              heading: "Thank You & What's Next",
              body: "A massive thank you to everyone who came out to drive, work, and support the event—especially the brand-new drivers who joined the grid. Rest up, fix those flat-spotted tires, and we will see you on the grid in July!",
            },
          ],
          classes: [
            {
              className: "MemTO – Member Time Only",
              results: [
                { pos: 1, num: "#55", driver: "Jami Olerich", car: "2007 Chevrolet Corvette Z06 Silver", bestTime: "53.518", points: "100.000" },
                { pos: 2, num: "#89", driver: "Tim Boedigheimer", car: "1989 Chev Corvette Red", bestTime: "54.861", points: "97.552" },
                { pos: 3, num: "#129", driver: "Rob Spring", car: "2007 Chevy Corvette Black", bestTime: "55.726", points: "96.038" },
                { pos: 4, num: "#41", driver: "John Vittone", car: "2010 Dodge Viper Purple", bestTime: "56.442", points: "94.819" },
                { pos: 5, num: "#38", driver: "Charley Reid", car: "2004 Dodge Viper Black", bestTime: "56.468", points: "94.776" },
                { pos: 6, num: "#1", driver: "James Merryman", car: "2016 Dodge Viper Blue", bestTime: "56.679", points: "94.423" },
                { pos: 7, num: "#128", driver: "Kyle Fetzer", car: "1992 BMW M3 Silver", bestTime: "56.679", points: "94.423" },
                { pos: 8, num: "#313", driver: "Eric Karl", car: "2023 Porsche 718 Cayman GT4 RS Arctic Gray", bestTime: "56.857*", points: "94.127" },
                { pos: 9, num: "#3", driver: "Kim Merryman", car: "2004 Dodge Viper Silver", bestTime: "59.044", points: "90.641" },
                { pos: 10, num: "#12", driver: "Angie Koellner", car: "2017 Chevrolet Corvette Grand Sport Gray", bestTime: "59.159", points: "90.465" },
                { pos: 11, num: "#311", driver: "Adam Setterstrom", car: "2000 Mazda Miata Purple", bestTime: "59.943", points: "89.281" },
                { pos: 12, num: "#13", driver: "Eli Richardson", car: "2008 Chevy Corvette Red/Black", bestTime: "61.315", points: "87.284" },
                { pos: 13, num: "#14", driver: "Eric Moore", car: "2014 Jaguar F-Type White", bestTime: "61.753", points: "86.665" },
                { pos: 14, num: "#111", driver: "Robyn Symington", car: "2000 Mazda Miata Purple", bestTime: "62.945", points: "85.023" },
              ],
            },
            {
              className: "Novice – Novice Class",
              results: [
                { pos: 1, num: "#27", driver: "Aurora Dreyer", car: "2015 Corvette Z06 Red", bestTime: "59.743", points: "100.000" },
                { pos: 2, num: "#34", driver: "Denys Lemoine", car: "2025 Cadillac CT4-V Blackwing Typhoon Metallic", bestTime: "61.802", points: "96.668" },
              ],
            },
            {
              className: "P-2 – Prepared",
              results: [
                { pos: 1, num: "#23", driver: "David Cayton", car: "1973 Chevrolet Corvette Red", bestTime: "62.092", points: "100.000" },
                { pos: 2, num: "#74", driver: "Robert Phelps", car: "1970 Chevrolet Corvette White", bestTime: "70.496", points: "88.079" },
              ],
            },
            {
              className: "P-4 – Prepared",
              results: [
                { pos: 1, num: "#24", driver: "Richard Post", car: "1990 Chevrolet Corvette Red/White", bestTime: "68.092", points: "100.000" },
              ],
            },
            {
              className: "P-5 – Prepared",
              results: [
                { pos: 1, num: "#238", driver: "Carl Ag", car: "2002 Chevrolet Corvette Chrome Yellow", bestTime: "54.107", points: "100.000" },
              ],
            },
            {
              className: "RP – Race Prepared",
              results: [
                { pos: 1, num: "#40", driver: "Joe Minarik", car: "2023 Chevrolet Corvette Z06 White", bestTime: "54.643", points: "100.000" },
                { pos: 2, num: "#401", driver: "Jamie Dreyer", car: "2025 Chevrolet Corvette E-Ray Orange", bestTime: "55.658", points: "98.176" },
                { pos: 3, num: "#999", driver: "Michael Twaddell", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "56.607", points: "96.530" },
                { pos: 4, num: "#515", driver: "Derek Goff", car: "1999 Chevrolet Corvette Red", bestTime: "57.492", points: "95.045" },
                { pos: 5, num: "#15", driver: "Don Goff", car: "1999 Chevrolet Corvette Red", bestTime: "59.049", points: "92.538" },
                { pos: 6, num: "#63", driver: "Arthur Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "59.085", points: "92.482" },
                { pos: 7, num: "#163", driver: "Jasmine Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "60.187", points: "90.789" },
                { pos: 8, num: "#56", driver: "Dave Kaiser", car: "2008 Corvette Z06 Black", bestTime: "68.406", points: "79.880" },
              ],
            },
            {
              className: "S-4 – Stock",
              results: [
                { pos: 1, num: "#33", driver: "William Thatcher", car: "1991 GM Corvette Black", bestTime: "59.296", points: "100.000" },
              ],
            },
            {
              className: "S-7 – Stock",
              results: [
                { pos: 1, num: "#222", driver: "Lindsey Ifland", car: "2017 Chevrolet Corvette Gray", bestTime: "65.493", points: "100.000" },
              ],
            },
            {
              className: "STTO – Street Tire Time Only",
              results: [
                { pos: 1, num: "#3", driver: "John Juhring", car: "2018 Audi TT-RS Beaver Orange", bestTime: "56.127", points: "100.000" },
                { pos: 2, num: "#14", driver: "Bret Swigard", car: "2014 Porsche 911 Turbo Silver", bestTime: "58.451", points: "96.024" },
                { pos: 3, num: "#47", driver: "Todd Hoover", car: "2000 Honda S2000 Red", bestTime: "58.479", points: "95.978" },
                { pos: 4, num: "#68", driver: "Jon Nidermayer", car: "1968 Chevrolet Camaro Blue", bestTime: "60.200", points: "93.234" },
                { pos: 5, num: "#1", driver: "Shaun Hayes", car: "2026 Chevrolet Corvette Black", bestTime: "62.393", points: "89.957" },
                { pos: 6, num: "#8", driver: "Gary Schreiber", car: "2021 Ford Mustang Orange", bestTime: "62.449", points: "89.877" },
                { pos: 7, num: "#18", driver: "Setheni Kirschnick", car: "2008 Dodge Viper Snakeskin Green", bestTime: "65.359", points: "85.875" },
              ],
            },
            {
              className: "TO – Time Only (Non-Member)",
              results: [
                { pos: 1, num: "#22", driver: "Mike Dombrowsky", car: "2005 Subaru WRX Silver", bestTime: "61.142", points: "100.000" },
              ],
            },
          ],
        },
        {
          id: "event-3",
          name: "Event #3 – July 12, 2026",
          location: "Sanderson Field, Shelton, WA • 36 Entrants",
          recapTitle: "Blistering Pace, a 0.021s RP Photo Finish & True Viper Sportsmanship",
          recapSections: [
            {
              heading: "The Overall Titans: Olerich Rules the Day",
              body: "With 36 eager entrants laying down rubber across 12 grueling runs, Jami Olerich (#55) put on a clinic in her silver 2007 Chevrolet Corvette Z06—dropping a blistering 51.544-second run on Run 9 to claim both Top Raw Time and Top Indexed Time of the entire event.",
              bullets: [
                "The RP Class Duel: Jamie Dreyer (#401) in the 2025 Corvette E-Ray and Joe Minarik (#40) in the 2023 Corvette Z06 pushed each other to the limit—Dreyer snatched the class win and 2nd overall with a 52.854, edging out Minarik's 52.875 by a microscopic 0.021 seconds!",
                "Miata Magic: Adam Setterstrom (#311) wheeled his purple 2000 Mazda Miata to a stunning 52.962 to lock down 2nd place in Member Time Only (4th overall).",
              ],
            },
            {
              heading: "The 'What Could Have Been' (Raw Pace vs. Penalty Heartbreak)",
              bullets: [
                "Rob Spring's Flying Finale (#129): Rob secured 3rd in MemTO with a clean 53.168, after crossing the line on Run 12 with a blistering 52.419 raw time that caught a single painful cone (+2s).",
                "Andy Craig's Outrageous Opener (#51): Came out swinging in his LeMans Blue 2005 Corvette in P-6, clocking a mind-boggling 53.217 on Run 4 before shutting it down for the day.",
                "Eric Moore's Wild Jaguar Journey (#14): Fought through early gates and a DNF before laying down a fighting 61.661 on Run 11 (just a single cone away from the 59-second club).",
              ],
            },
            {
              heading: "True Sportsmanship: Sharing the Viper After Heartbreak",
              body: "After John Vittone's own car unfortunately gave up the ghost during Saturday's event, Charley Reid stepped up in a huge way—throwing John the keys to his black 2004 Dodge Viper (#38). Dual-driving the same high-horsepower beast, both drivers matched each other blow-for-blow on Run 11:",
              bullets: [
                "John Vittone (#41): Wrestled the borrowed snake to a fantastic 54.019 to take 4th in Member Time Only.",
                "Charley Reid (#38): Right on his heels on that exact same 11th heat with a brilliant 54.122.",
              ],
            },
            {
              heading: "Class Standouts & Grit in the Pits",
              bullets: [
                "Steady for Podium (RP): Michael Twaddell (#999) stayed clean virtually all day in his Victory Red 2007 Corvette Z06, peaking on Run 9 with a 54.824 for 3rd place.",
                "The Goff Family Battle: Derek Goff (#515) fought through early gate penalties to post a clean 56.128 on Run 9, while Don Goff (#15) found a clean 56.442 on Run 11.",
                "Novice Class Rising Star: Aurora Dreyer (#27) crushed the Novice class in her red 2015 Corvette Z06, dropping a clean 56.258 on Run 12—good enough for 16th overall!",
              ],
            },
          ],
          classes: [
            {
              className: "MemTO – Member Time Only",
              results: [
                { pos: 1, num: "#55", driver: "Jami Olerich", car: "2007 Chevrolet Corvette Z06 Silver", bestTime: "51.544", points: "100.000" },
                { pos: 2, num: "#311", driver: "Adam Setterstrom", car: "2000 Mazda Miata Purple", bestTime: "52.962", points: "97.323" },
                { pos: 3, num: "#129", driver: "Rob Spring", car: "2007 Chevy Corvette Black", bestTime: "53.168", points: "96.946" },
                { pos: 4, num: "#41", driver: "John Vittone", car: "2010 Dodge Viper Purple", bestTime: "54.019", points: "95.418" },
                { pos: 5, num: "#38", driver: "Charley Reid", car: "2004 Dodge Viper Black", bestTime: "54.122", points: "95.237" },
                { pos: 6, num: "#111", driver: "Robyn Symington", car: "2000 Mazda Miata Purple", bestTime: "55.112", points: "93.526" },
                { pos: 7, num: "#128", driver: "Kyle Fetzer", car: "1992 BMW M3 Silver", bestTime: "55.395", points: "93.048" },
                { pos: 8, num: "#1", driver: "James Merryman", car: "2016 Dodge Viper Blue", bestTime: "55.502", points: "92.869" },
                { pos: 9, num: "#104", driver: "Laura Duncan", car: "1993 Toyota MR2 Black", bestTime: "55.784", points: "92.399" },
                { pos: 10, num: "#13", driver: "Eli Richardson", car: "2008 Chevy Corvette Red/Black", bestTime: "58.394", points: "88.269" },
                { pos: 11, num: "#3", driver: "Kim Merryman", car: "2004 Dodge Viper Silver", bestTime: "58.522", points: "88.076" },
                { pos: 12, num: "#23", driver: "Julie Ralston", car: "2023 Chevrolet Corvette Z06 Hypersonic Gray", bestTime: "61.588", points: "83.692" },
                { pos: 13, num: "#14", driver: "Eric Moore", car: "2014 Jaguar F-Type White", bestTime: "61.661*", points: "83.593" },
              ],
            },
            {
              className: "Novice – Novice Class",
              results: [
                { pos: 1, num: "#27", driver: "Aurora Dreyer", car: "2015 Corvette Z06 Red", bestTime: "56.258", points: "100.000" },
                { pos: 2, num: "#71", driver: "Camron Rust", car: "2026 Chevrolet Corvette Red", bestTime: "60.421", points: "93.110" },
                { pos: 3, num: "#21", driver: "Jared Smith", car: "2021 Chevrolet Corvette Black", bestTime: "64.294*", points: "87.501" },
              ],
            },
            {
              className: "P-2 – Prepared",
              results: [
                { pos: 1, num: "#23", driver: "David Cayton", car: "1973 Chevrolet Corvette Red", bestTime: "61.976", points: "100.000" },
              ],
            },
            {
              className: "P-4 – Prepared",
              results: [
                { pos: 1, num: "#24", driver: "Richard Post", car: "1990 Chevrolet Corvette Red/White", bestTime: "57.956", points: "100.000" },
              ],
            },
            {
              className: "P-6 – Prepared",
              results: [
                { pos: 1, num: "#51", driver: "Andy Craig", car: "2005 Chevrolet Corvette LeMans Blue", bestTime: "53.217", points: "100.000" },
                { pos: 2, num: "#511", driver: "Andy Craig", car: "2005 Chevrolet C6 Blue", bestTime: "57.907", points: "91.901" },
              ],
            },
            {
              className: "RP – Race Prepared",
              results: [
                { pos: 1, num: "#401", driver: "Jamie Dreyer", car: "2025 Chevrolet Corvette E-Ray Orange", bestTime: "52.854", points: "100.000" },
                { pos: 2, num: "#40", driver: "Joe Minarik", car: "2023 Chevrolet Corvette Z06 White", bestTime: "52.875", points: "99.960" },
                { pos: 3, num: "#999", driver: "Michael Twaddell", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "54.824", points: "96.407" },
                { pos: 4, num: "#63", driver: "Arthur Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "55.278", points: "95.615" },
                { pos: 5, num: "#515", driver: "Derek Goff", car: "1999 Chevrolet Corvette Red", bestTime: "56.128", points: "94.167" },
                { pos: 6, num: "#15", driver: "Don Goff", car: "1999 Chevrolet Corvette Red", bestTime: "56.442", points: "93.643" },
                { pos: 7, num: "#163", driver: "Jasmine Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "58.492", points: "90.361" },
              ],
            },
            {
              className: "S-4 – Stock",
              results: [
                { pos: 1, num: "#33", driver: "William Thatcher", car: "1991 GM Corvette Black", bestTime: "56.452", points: "100.000" },
              ],
            },
            {
              className: "S-7 – Stock",
              results: [
                { pos: 1, num: "#222", driver: "Lindsey Ifland", car: "2017 Chevrolet Corvette Gray", bestTime: "58.810", points: "100.000" },
              ],
            },
            {
              className: "S-8 – 2020 and Newer Corvettes",
              results: [
                { pos: 1, num: "#200", driver: "Dean Hunter", car: "2025 Chevrolet Corvette Black", bestTime: "61.261", points: "100.000" },
              ],
            },
            {
              className: "STTO – Street Tire Time Only",
              results: [
                { pos: 1, num: "#1", driver: "Shaun Hayes", car: "2026 Chevrolet Corvette Black", bestTime: "56.383", points: "100.000" },
                { pos: 2, num: "#47", driver: "Todd Hoover", car: "2000 Honda S2000 Red", bestTime: "56.766", points: "99.325" },
                { pos: 3, num: "#68", driver: "Jon Nidermayer", car: "1968 Chevrolet Camaro Blue", bestTime: "56.962", points: "98.984" },
                { pos: 4, num: "#8", driver: "Gary Schreiber", car: "2021 Ford Mustang Orange", bestTime: "60.506", points: "93.186" },
                { pos: 5, num: "#18", driver: "Setheni Kirschnick", car: "2008 Dodge Viper Snakeskin Green", bestTime: "61.212", points: "92.111" },
              ],
            },
            {
              className: "TO – Time Only (Non-Member)",
              results: [
                { pos: 1, num: "#22", driver: "Mike Dombrowsky", car: "2005 Subaru WRX Silver", bestTime: "58.312", points: "100.000" },
              ],
            },
          ],
        },
        {
          id: "event-4",
          name: "Event #4 – August 9, 2026",
          location: "Sanderson Field, Shelton, WA • 38 Entrants",
          recapTitle: "Run 11 Magic: Miata Takes FTD by 0.052s & Razor-Thin Class Duels",
          recapSections: [
            {
              heading: "Course Carnage & Driving Highlights",
              body: "Sunday's layout at Sanderson Field delivered a true driver's test: double crossovers, an optional slalom, a tight optional turnaround, two eye-brow offsets, and an evil high-speed L-box that kept course workers on their toes all day.",
              bullets: [
                "The Cone Magnet Obstacles: The high-speed L-box and eye-brow offsets trapped drivers carrying too much entry speed, while the middle slalom cone got clipped repeatedly as drivers squeezed throttle early.",
                "The Great Crossover Disaster: Robyn Symington (#111 Miata) waged a personal campaign against the crossover entrance walls before taming it for a clean 60.124s on Run 11.",
                "Adaptation Under Fire: Laura Duncan (#104 MR2) dropped nearly 70 seconds from her opener to hit a clean 59.904s, while Robert Jacobson (#113 Camaro) went from early crossover confusion to a blistering 58.637s on his final pass.",
              ],
            },
            {
              heading: "Overall Top Times & Battle for Raw FTD",
              body: "Less than 1.1 seconds separated the top 5 raw times of the entire day as lightweight momentum battled big V8 horsepower:",
              bullets: [
                "1st Overall (FTD) – Adam Setterstrom (#311 2000 Mazda Miata): 56.712s on Run 11",
                "2nd Overall – Jami Olerich (#55 2007 Corvette Z06): 56.764s on Run 7 (+0.052s)",
                "3rd Overall – Joe Minarik (#40 2023 Corvette Z06): 57.322s (RP Class Winner, +0.610s)",
                "4th Overall – Carl Ag (#238 2002 Corvette): 57.667s (P-5 Class Winner, +0.955s)",
                "5th Overall – Dan Bullis (#71 2009 Corvette Z06): 57.816s (STTO Class Winner, +1.104s)",
              ],
            },
            {
              heading: "Key Class Battles & Standout Performances",
              bullets: [
                "Member Time Only (MemTO): Behind Setterstrom and Olerich, Tim Boedigheimer (#89 C4 Corvette, 57.969s) held off Rob Spring (#129 C6 Corvette, 58.052s) for 3rd in class by an agonizing 0.083 seconds.",
                "Race Prepared (RP): Joe Minarik led the way (57.322s), while Jamie Dreyer (#401, 58.698s) edged out Derek Goff (#515, 58.731s) for 2nd by just 0.033 seconds. Arthur Green (#63) strung together eight consecutive runs between 60.098s and 60.940s before peaking at 59.712s.",
                "P-6 Father vs. Son Showdown: Sharing their 2005 C6 Corvette, son Adam Craig (#15, 59.142s) claimed class bragging rights over father Andy Craig (#51, 60.183s) by 1.041 seconds.",
                "Street Tire Time Only (STTO): Dan Bullis needed just 5 runs to post 57.816s for the win, while Todd Hoover (#47 S2000, 60.668s) edged Bret Swigard's Porsche 911 Turbo (60.808s) by 0.140s.",
                "Novice Class: Aurora Dreyer (#27 Corvette Z06) saved her best for Run 11 with a 61.353s win, while Jared Smith (#21 C8 Corvette) improved from 97.673s down to 66.132s.",
              ],
            },
            {
              heading: "The Run 11 Magic & Season Finale Ahead",
              body: "Run 11 proved to be the magic ticket for personal bests across the grid—including Adam Setterstrom, Aurora Dreyer, Robert Jacobson, James Merryman, Kyle Fetzer, and Robyn Symington. Next up is our 5th and Final Event of 2026 on September 13th (with NW Viper Club hosting Saturday, September 12th for a full weekend of racing!).",
            },
          ],
          classes: [
            {
              className: "MemTO – Member Time Only",
              results: [
                { pos: 1, num: "#311", driver: "Adam Setterstrom", car: "2000 Mazda Miata Purple", bestTime: "56.712", points: "100.000" },
                { pos: 2, num: "#55", driver: "Jami Olerich", car: "2007 Chevrolet Corvette Z06 Silver", bestTime: "56.764", points: "99.908" },
                { pos: 3, num: "#89", driver: "Tim Boedigheimer", car: "1989 Chev Corvette Red", bestTime: "57.969", points: "97.832" },
                { pos: 4, num: "#129", driver: "Rob Spring", car: "2007 Chevy Corvette Black", bestTime: "58.052", points: "97.692" },
                { pos: 5, num: "#113", driver: "Robert Jacobson", car: "83 Chevy Camaro Yellow", bestTime: "58.637", points: "96.717" },
                { pos: 6, num: "#1", driver: "James Merryman", car: "2016 Dodge Viper Blue", bestTime: "59.309", points: "95.621" },
                { pos: 7, num: "#128", driver: "Kyle Fetzer", car: "1992 BMW M3 Silver", bestTime: "59.738", points: "94.935" },
                { pos: 8, num: "#104", driver: "Laura Duncan", car: "1993 Toyota MR2 Black", bestTime: "59.904", points: "94.671" },
                { pos: 9, num: "#111", driver: "Robyn Symington", car: "2000 Mazda Miata Purple", bestTime: "60.124", points: "94.325" },
                { pos: 10, num: "#12", driver: "Angie Koellner", car: "2017 Chevrolet Corvette Grand Sport Gray", bestTime: "62.266", points: "91.080" },
                { pos: 11, num: "#13", driver: "Eli Richardson", car: "2008 Chevy Corvette Red/Black", bestTime: "62.581", points: "90.622" },
                { pos: 12, num: "#197", driver: "Grant Gonzales", car: "2007 Ford Mustang GT Red", bestTime: "64.990", points: "87.263" },
                { pos: 13, num: "#14", driver: "Eric Moore", car: "2014 Jaguar F-Type White", bestTime: "65.162", points: "87.032" },
              ],
            },
            {
              className: "Novice – Novice Class",
              results: [
                { pos: 1, num: "#27", driver: "Aurora Dreyer", car: "2015 Corvette Z06 Red", bestTime: "61.353", points: "100.000" },
                { pos: 2, num: "#21", driver: "Jared Smith", car: "2021 Chevrolet Corvette Black", bestTime: "66.132", points: "92.774" },
              ],
            },
            {
              className: "P-2 – Prepared",
              results: [
                { pos: 1, num: "#23", driver: "David Cayton", car: "1973 Chevrolet Corvette Red", bestTime: "65.289", points: "100.000" },
              ],
            },
            {
              className: "P-4 – Prepared",
              results: [
                { pos: 1, num: "#24", driver: "Richard Post", car: "1990 Chevrolet Corvette Red/White", bestTime: "65.250*", points: "100.000" },
              ],
            },
            {
              className: "P-5 – Prepared",
              results: [
                { pos: 1, num: "#238", driver: "Carl Ag", car: "2002 Chevrolet Corvette Chrome Yellow", bestTime: "57.667", points: "100.000" },
              ],
            },
            {
              className: "P-6 – Prepared",
              results: [
                { pos: 1, num: "#15", driver: "Adam Craig", car: "2005 Chevrolet C6 LeMans Blue", bestTime: "59.142", points: "100.000" },
                { pos: 2, num: "#51", driver: "Andy Craig", car: "2005 Chevrolet Corvette LeMans Blue", bestTime: "60.183", points: "98.270" },
              ],
            },
            {
              className: "RP – Race Prepared",
              results: [
                { pos: 1, num: "#40", driver: "Joe Minarik", car: "2023 Chevrolet Corvette Z06 White", bestTime: "57.322", points: "100.000" },
                { pos: 2, num: "#401", driver: "Jamie Dreyer", car: "2025 Chevrolet Corvette E-Ray Orange", bestTime: "58.698", points: "97.656" },
                { pos: 3, num: "#515", driver: "Derek Goff", car: "1999 Chevrolet Corvette Red", bestTime: "58.731", points: "97.601" },
                { pos: 4, num: "#15", driver: "Don Goff", car: "1999 Chevrolet Corvette Red", bestTime: "59.591", points: "96.192" },
                { pos: 5, num: "#63", driver: "Arthur Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "59.712", points: "95.997" },
                { pos: 6, num: "#999", driver: "Michael Twaddell", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "61.802", points: "92.751" },
                { pos: 7, num: "#163", driver: "Jasmine Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "62.494", points: "91.724" },
                { pos: 8, num: "#56", driver: "Dave Kaiser", car: "2008 Corvette Z06 Black", bestTime: "73.448", points: "78.044" },
              ],
            },
            {
              className: "S-7 – Stock",
              results: [
                { pos: 1, num: "#222", driver: "Lindsey Ifland", car: "2017 Chevrolet Corvette Gray", bestTime: "64.105", points: "100.000" },
              ],
            },
            {
              className: "S-8 – 2020 and Newer Corvettes",
              results: [
                { pos: 1, num: "#200", driver: "Dean Hunter", car: "2025 Chevrolet Corvette Black", bestTime: "66.588", points: "100.000" },
              ],
            },
            {
              className: "STTO – Street Tire Time Only",
              results: [
                { pos: 1, num: "#71", driver: "Dan Bullis", car: "2009 Chevy Z06 Black", bestTime: "57.816", points: "100.000" },
                { pos: 2, num: "#47", driver: "Todd Hoover", car: "2000 Honda S2000 Red", bestTime: "60.668", points: "95.299" },
                { pos: 3, num: "#14", driver: "Bret Swigard", car: "2014 Porsche 911 Turbo Silver", bestTime: "60.808", points: "95.080" },
                { pos: 4, num: "#1", driver: "Shaun Hayes", car: "2026 Chevrolet Corvette Black", bestTime: "63.470", points: "91.649" },
                { pos: 5, num: "#68", driver: "Jon Nidermayer", car: "1968 Chevrolet Camaro Blue", bestTime: "64.021", points: "90.308" },
                { pos: 6, num: "#18", driver: "Setheni Kirschnick", car: "2008 Dodge Viper Snakeskin Green", bestTime: "67.827", points: "85.240" },
],
},
{
className: "TO – Time Only (Non-Member)",
results: [
{ pos: 1, num: "#39", driver: "Jeffrey Sternling", car: "2001 Toyota Celica White", bestTime: "60.498", points: "100.000" },
{ pos: 2, num: "#22", driver: "Mike Dombrowsky", car: "2005 Subaru WRX Silver", bestTime: "63.085", points: "95.899" },
],
},
],
},
{
          id: "event-5",
          name: "Event #5 – September 13, 2026",
          location: "Sanderson Field, Shelton, WA • 29 Entrants",
          recapTitle: "2026 Season Finale: Afternoon Grip Surge & a 0.117s RP Nail-Biter",
          recapSections: [
            {
              heading: "Season Finale Overview: A Tale of Two Halves",
              body: "What a way to close out the 2026 NWACC season! Twenty-nine drivers arrived at Sanderson Field on Sunday, September 13th for our fifth and final championship round. Morning runs tested car control and patience in the mid-60s and 70s, before afternoon grip kicked in and times plummeted by more than 10 seconds across the entire grid.",
            },
            {
              heading: "Overall Pace & Member Time Only (MemTO)",
              body: "Eric Karl (#313) stole the spotlight in MemTO, piloting his Arctic Gray 2023 Porsche 718 Cayman GT4 RS from a 62.557s morning opener all the way down to a blazing 53.509s on Run 10—taking both the class victory and Fastest Time of the Day!",
              bullets: [
                "Afternoon Charge: Skipping the morning sessions and jumping straight into the afternoon heat, Rob Spring (#29 Black 2007 Corvette) immediately laid down 55s and shaved his way to a 53.802s on his final pass—finishing just 0.293s behind Karl for 2nd in class.",
                "Tight Top-5 Fight: Grant Gonzales (#197 Mustang GT, 54.615s) edged Laura Duncan (#104 Toyota MR2, 54.700s) by just 0.085s for 3rd, with Adam Setterstrom (#311 Miata, 54.876s) right on their heels.",
              ],
            },
            {
              heading: "Race Prepared (RP): Separated by 0.117 Seconds",
              body: "The closest class showdown of the finale unfolded in Race Prepared, where the top three finished within seven-tenths of a second of each other:",
              bullets: [
                "1st – Derek Goff (#515 1999 Corvette): Entered in the afternoon and clicked off a 55.156s on Run 10 to reclaim the top step of the RP podium.",
                "2nd – Arthur Green (#63 2024 Carbon Flash Corvette): Dropped nearly 24 seconds from his morning opener to post a 55.273s on Run 8—missing the win by a microscopic 0.117 seconds!",
                "3rd – Michael Twaddell (#999 Victory Red 2007 Z06): Improved steadily all afternoon, saving his best 55.803s for his very last pass on Run 11.",
              ],
            },
            {
              heading: "Class Champions & Standout Drives",
              bullets: [
                "Street Tire Time Only (STTO): Bret Swigard (#14 Porsche 911 Turbo) dropped into the 54s on Run 10 and sealed the class win with a 54.820s on Run 11, holding off Todd Hoover's Honda S2000 (56.171s).",
                "Novice Class: Camron Rust (#71 Red 2026 Corvette) capped off his season by breaking into the 59-second bracket on Run 11 (59.531s) for the Novice victory, ahead of Jared Smith (62.055s) and Denys Lemoine (64.032s).",
                "Prepared & Stock Winners: Congratulations to Joshua Smith-Rodriguez (#29 Z06) taking P-SS with a 62.603s, Richard Post (#24 '90 Corvette) winning P-4 (66.325s), Lindsey Ifland (#222) taking S-7 (60.933s), and Dean Hunter (#200) winning S-8 (62.097s).",
              ],
            },
            {
              heading: "Thank You for an Unforgettable 2026 Season!",
              body: "A huge thank you to every driver, corner worker, and volunteer who made the 2026 NWACC season such a success. Enjoy the off-season, keep wrenching, and we will see you back on the Sanderson Field tarmac in May 2027!",
            },
          ],
          classes: [
            {
              className: "MemTO – Member Time Only",
              results: [
                { pos: 1, num: "#313", driver: "Eric Karl", car: "2023 Porsche 718 Cayman GT4 RS Arctic Gray", bestTime: "53.509", points: "100.000" },
                { pos: 2, num: "#129", driver: "Rob Spring", car: "2007 Chevy Corvette Black", bestTime: "53.802", points: "99.455" },
                { pos: 3, num: "#197", driver: "Grant Gonzales", car: "2007 Ford Mustang GT Red", bestTime: "54.615", points: "97.975" },
                { pos: 4, num: "#104", driver: "Laura Duncan", car: "1993 Toyota MR2 Black", bestTime: "54.700", points: "97.823" },
                { pos: 5, num: "#311", driver: "Adam Setterstrom", car: "2000 Mazda Miata Purple", bestTime: "54.876", points: "97.509" },
                { pos: 6, num: "#128", driver: "Kyle Fetzer", car: "1992 BMW M3 Silver", bestTime: "56.476", points: "94.746" },
                { pos: 7, num: "#12", driver: "Angie Koellner", car: "2017 Chevrolet Corvette Grand Sport Gray", bestTime: "56.796", points: "94.213" },
                { pos: 8, num: "#1", driver: "James Merryman", car: "2016 Dodge Viper Blue", bestTime: "57.115", points: "93.686" },
                { pos: 9, num: "#111", driver: "Robyn Symington", car: "2000 Mazda Miata Purple", bestTime: "57.927", points: "92.373" },
                { pos: 10, num: "#13", driver: "Eli Richardson", car: "2008 Chevy Corvette Red/Black", bestTime: "58.336", points: "91.726" },
                { pos: 11, num: "#14", driver: "Eric Moore", car: "2014 Jaguar F-Type White", bestTime: "59.518", points: "89.904" },
              ],
            },
            {
              className: "Novice – Novice Class",
              results: [
                { pos: 1, num: "#71", driver: "Camron Rust", car: "2026 Chevrolet Corvette Red", bestTime: "59.531", points: "100.000" },
                { pos: 2, num: "#21", driver: "Jared Smith", car: "2021 Chevrolet Corvette Black", bestTime: "62.055", points: "95.933" },
                { pos: 3, num: "#34", driver: "Denys Lemoine", car: "2025 Cadillac CT4-V Blackwing Typhoon Metallic", bestTime: "64.032", points: "92.971" },
              ],
            },
            {
              className: "P-4 – Prepared",
              results: [
                { pos: 1, num: "#24", driver: "Richard Post", car: "1990 Chevrolet Corvette Red/White", bestTime: "66.325", points: "100.000" },
              ],
            },
            {
              className: "P-SS – Prepared Super Stock",
              results: [
                { pos: 1, num: "#29", driver: "Joshua Smith-Rodriguez", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "62.603", points: "100.000" },
              ],
            },
            {
              className: "RP – Race Prepared",
              results: [
                { pos: 1, num: "#515", driver: "Derek Goff", car: "1999 Chevrolet Corvette Red", bestTime: "55.156", points: "100.000" },
                { pos: 2, num: "#63", driver: "Arthur Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "55.273", points: "99.788" },
                { pos: 3, num: "#999", driver: "Michael Twaddell", car: "2007 Chevrolet Corvette Z06 Victory Red", bestTime: "55.803", points: "98.841" },
                { pos: 4, num: "#163", driver: "Jasmine Green", car: "2024 Chevrolet Corvette Carbon Flash Metallic", bestTime: "56.851", points: "97.019" },
                { pos: 5, num: "#15", driver: "Don Goff", car: "1999 Chevrolet Corvette Red", bestTime: "57.091", points: "96.611" },
                { pos: 6, num: "#56", driver: "Dave Kaiser", car: "2008 Corvette Z06 Black", bestTime: "68.713", points: "80.270" },
              ],
            },
            {
              className: "S-7 – Stock",
              results: [
                { pos: 1, num: "#222", driver: "Lindsey Ifland", car: "2017 Chevrolet Corvette Gray", bestTime: "60.933", points: "100.000" },
              ],
            },
            {
              className: "S-8 – 2020 and Newer Corvettes",
              results: [
                { pos: 1, num: "#200", driver: "Dean Hunter", car: "2025 Chevrolet Corvette Black", bestTime: "62.097", points: "100.000" },
              ],
            },
            {
              className: "STTO – Street Tire Time Only",
              results: [
                { pos: 1, num: "#14", driver: "Bret Swigard", car: "2014 Porsche 911 Turbo Silver", bestTime: "54.820", points: "100.000" },
                { pos: 2, num: "#47", driver: "Todd Hoover", car: "2000 Honda S2000 Red", bestTime: "56.171", points: "97.595" },
                { pos: 3, num: "#68", driver: "Jon Nidermayer", car: "1968 Chevrolet Camaro Blue", bestTime: "58.691", points: "93.404" },
                { pos: 4, num: "#18", driver: "Setheni Kirschnick", car: "2008 Dodge Viper Snakeskin Green", bestTime: "62.147", points: "88.210" },
                { pos: 5, num: "#8", driver: "Gary Schreiber", car: "2021 Ford Mustang Orange", bestTime: "62.158", points: "88.195" },
              ],
            },
          ],
        },
],
},
"2025": {
      title: "2025 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Adam Setterstrom", attend: 5, e1: "94.032", e2: "98.286", e3: "99.370", e4: "99.657", e5: "100.000", total: "397.313" },
            { pos: 2, driver: "John Vittone", attend: 5, e1: "100.000", e2: "97.988", e3: "96.522", e4: "99.333", e5: "98.463", total: "395.784" },
            { pos: 3, driver: "Tim Boedigheimer", attend: 5, e1: "97.705", e2: "99.841", e3: "94.907", e4: "98.854", e5: "99.346", total: "395.745" },
            { pos: 4, driver: "Cory Duncan", attend: 5, e1: "80.367", e2: "100.000", e3: "98.425", e4: "100.000", e5: "97.221", total: "395.646" },
            { pos: 5, driver: "Rob Spring", attend: 4, e1: "97.861", e2: "99.810", e3: "97.455", e4: "99.139", e5: "-", total: "394.265" },
            { pos: 6, driver: "James Merryman", attend: 5, e1: "99.415", e2: "96.923", e3: "96.933", e4: "98.625", e5: "98.949", total: "393.921" },
            { pos: 7, driver: "Eric Karl", attend: 5, e1: "98.135", e2: "98.047", e3: "93.099", e4: "97.983", e5: "99.507", total: "393.673" },
            { pos: 8, driver: "Charley Reid", attend: 5, e1: "99.017", e2: "95.982", e3: "96.719", e4: "97.516", e5: "96.420", total: "389.672" },
            { pos: 9, driver: "Robyn Symington", attend: 5, e1: "90.938", e2: "94.188", e3: "94.316", e4: "94.145", e5: "92.582", total: "375.231" },
            { pos: 10, driver: "Laura Duncan", attend: 5, e1: "91.786", e2: "90.724", e3: "92.296", e4: "94.072", e5: "92.322", total: "370.476" },
            { pos: 11, driver: "Kim Merryman", attend: 4, e1: "-", e2: "89.442", e3: "88.551", e4: "88.636", e5: "88.710", total: "355.340" },
            { pos: 12, driver: "Eli Richardson", attend: 5, e1: "87.942", e2: "84.899", e3: "86.411", e4: "90.357", e5: "90.196", total: "354.905" },
            { pos: 13, driver: "Kyle Fetzer", attend: 4, e1: "-", e2: "88.675", e3: "86.559", e4: "91.444", e5: "85.877", total: "352.555" },
            { pos: "-", driver: "Robert Jacobson", attend: 3, e1: "95.533", e2: "-", e3: "95.315", e4: "-", e5: "97.472", total: "288.320" },
            { pos: "-", driver: "Jami Olerich", attend: 2, e1: "-", e2: "95.728", e3: "100.000", e4: "-", e5: "-", total: "195.728" },
            { pos: "-", driver: "Eric Takahashi", attend: 1, e1: "-", e2: "-", e3: "94.831", e4: "-", e5: "-", total: "94.831" },
            { pos: "-", driver: "Bailey Duncan", attend: 1, e1: "93.778", e2: "-", e3: "-", e4: "-", e5: "-", total: "93.778" },
            { pos: "-", driver: "Grant Gonzales", attend: 1, e1: "-", e2: "91.566", e3: "-", e4: "-", e5: "-", total: "91.566" },
            { pos: "-", driver: "Ashley Gosser", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "90.262", total: "90.262" },
            { pos: "-", driver: "Eric Moore", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "89.139", total: "89.139" },
            { pos: "-", driver: "Tristan Symington", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "88.488", total: "88.488" },
            { pos: "-", driver: "Bret Swigard", attend: 1, e1: "-", e2: "-", e3: "87.462", e4: "-", e5: "-", total: "87.462" },
            { pos: "-", driver: "Gary Schreiber", attend: 1, e1: "84.977", e2: "-", e3: "-", e4: "-", e5: "-", total: "84.977" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 5, e1: "98.949", e2: "96.770", e3: "100.000", e4: "100.000", e5: "100.000", total: "398.949" },
            { pos: 2, driver: "Jamie Dreyer", attend: 5, e1: "96.349", e2: "96.137", e3: "98.966", e4: "97.471", e5: "98.868", total: "391.654" },
            { pos: 3, driver: "Arthur Green", attend: 5, e1: "92.209", e2: "94.633", e3: "97.083", e4: "95.651", e5: "94.776", total: "382.144" },
            { pos: 4, driver: "Michael Twaddell", attend: 5, e1: "91.220", e2: "96.841", e3: "95.716", e4: "95.481", e5: "93.157", total: "381.195" },
            { pos: 5, driver: "Jasmine Green", attend: 5, e1: "91.369", e2: "89.964", e3: "91.706", e4: "90.404", e5: "90.514", total: "363.993" },
            { pos: "-", driver: "Derek Goff", attend: 2, e1: "100.000", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "200.000" },
            { pos: "-", driver: "Don Goff", attend: 2, e1: "99.142", e2: "95.690", e3: "-", e4: "-", e5: "-", total: "194.832" },
          ],
        },
        {
          className: "STTO – Street Tire Time Only",
          standings: [
            { pos: 1, driver: "Todd Hoover", attend: 5, e1: "100.000", e2: "98.573", e3: "100.000", e4: "100.000", e5: "96.291", total: "398.573" },
            { pos: 2, driver: "Jason Braunberger", attend: 4, e1: "98.958", e2: "100.000", e3: "97.444", e4: "-", e5: "100.000", total: "396.402" },
            { pos: 3, driver: "Shaun Hayes", attend: 5, e1: "98.466", e2: "98.100", e3: "97.253", e4: "98.548", e5: "99.406", total: "394.521" },
            { pos: 4, driver: "Jon Nidermayer", attend: 4, e1: "-", e2: "95.594", e3: "95.906", e4: "94.845", e5: "95.359", total: "381.704" },
            { pos: "-", driver: "Bret Swigard", attend: 2, e1: "99.770", e2: "-", e3: "-", e4: "-", e5: "99.668", total: "199.437" },
            { pos: "-", driver: "John Kabigting", attend: 1, e1: "-", e2: "-", e3: "95.208", e4: "-", e5: "-", total: "95.208" },
            { pos: "-", driver: "Jared ReMillard", attend: 1, e1: "94.563", e2: "-", e3: "-", e4: "-", e5: "-", total: "94.563" },
            { pos: "-", driver: "Byron Carlson", attend: 1, e1: "92.133", e2: "-", e3: "-", e4: "-", e5: "-", total: "92.133" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Robert Phelps", attend: 4, e1: "97.803", e2: "98.648", e3: "-", e4: "94.860", e5: "94.113", total: "385.424" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: 1, driver: "Richard Post", attend: 5, e1: "100.000", e2: "91.385", e3: "100.000", e4: "6.473", e5: "100.000", total: "391.385" },
            { pos: "-", driver: "Chuck Spittal", attend: 2, e1: "-", e2: "100.000", e3: "-", e4: "100.000", e5: "-", total: "200.000" },
          ],
        },
        {
          className: "S-4 – Stock",
          standings: [
            { pos: "-", driver: "William Thatcher", attend: 2, e1: "-", e2: "-", e3: "100.000", e4: "100.000", e5: "-", total: "200.000" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Lindsey Ifland", attend: 5, e1: "94.897", e2: "99.764", e3: "100.000", e4: "100.000", e5: "100.000", total: "399.764" },
            { pos: "-", driver: "Julie Ralston", attend: 2, e1: "-", e2: "100.000", e3: "-", e4: "99.263", e5: "-", total: "199.263" },
            { pos: "-", driver: "Daniel Gallagher", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "William Barsanti", attend: 1, e1: "-", e2: "-", e3: "75.438", e4: "-", e5: "-", total: "75.438" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Fox Dreyer", attend: 4, e1: "100.000", e2: "100.000", e3: "82.801", e4: "-", e5: "100.000", total: "382.801" },
            { pos: "-", driver: "Jared Smith", attend: 3, e1: "87.920", e2: "85.606", e3: "92.745", e4: "-", e5: "-", total: "266.271" },
            { pos: "-", driver: "Brandon Berger", attend: 1, e1: "-", e2: "-", e3: "100.000", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Kevin Hubert", attend: 1, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "100.000" },
            { pos: "-", driver: "Aurora Dreyer", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "95.190", total: "95.190" },
            { pos: "-", driver: "Nick Schmidgall", attend: 1, e1: "-", e2: "93.221", e3: "-", e4: "-", e5: "-", total: "93.221" },
            { pos: "-", driver: "Angie Koellner", attend: 1, e1: "-", e2: "-", e3: "91.540", e4: "-", e5: "-", total: "91.540" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: "-", driver: "Robert Bigwood", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Joshua Davis", attend: 1, e1: "-", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "100.000" },
          ],
        },
      ],
      events: [],
    },
"2024": {
      title: "2024 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Bailey Duncan", attend: 5, e1: "98.858", e2: "99.438", e3: "99.644", e4: "99.981", e5: "98.893", total: "397.957" },
            { pos: 2, driver: "Cory Duncan", attend: 5, e1: "97.005", e2: "99.096", e3: "98.568", e4: "100.000", e5: "100.000", total: "397.664" },
            { pos: 3, driver: "Tim Boedigheimer", attend: 4, e1: "98.685", e2: "100.000", e3: "100.000", e4: "-", e5: "96.264", total: "394.950" },
            { pos: 4, driver: "Rob Spring", attend: 5, e1: "97.359", e2: "98.043", e3: "99.424", e4: "99.290", e5: "96.522", total: "394.117" },
            { pos: 5, driver: "Adam Setterstrom", attend: 5, e1: "100.000", e2: "97.554", e3: "97.950", e4: "97.415", e5: "97.250", total: "392.919" },
            { pos: 6, driver: "Joe Minarik", attend: 5, e1: "96.467", e2: "97.411", e3: "98.235", e4: "98.924", e5: "96.838", total: "391.408" },
            { pos: 7, driver: "James Merryman", attend: 4, e1: "97.850", e2: "98.335", e3: "97.460", e4: "-", e5: "91.998", total: "385.644" },
            { pos: 8, driver: "Robert Jacobson", attend: 4, e1: "95.519", e2: "97.704", e3: "96.103", e4: "-", e5: "94.897", total: "384.223" },
            { pos: 9, driver: "John Vittone", attend: 4, e1: "95.808", e2: "94.959", e3: "95.680", e4: "-", e5: "94.853", total: "381.300" },
            { pos: 10, driver: "Charley Reid", attend: 5, e1: "93.565", e2: "94.459", e3: "94.398", e4: "96.123", e5: "94.754", total: "379.734" },
            { pos: 11, driver: "Robyn Symington", attend: 5, e1: "92.066", e2: "95.612", e3: "94.280", e4: "94.105", e5: "91.354", total: "376.063" },
            { pos: 12, driver: "Jason Braunberger", attend: 4, e1: "92.000", e2: "93.502", e3: "-", e4: "97.737", e5: "92.385", total: "375.624" },
            { pos: 13, driver: "Todd Hoover", attend: 4, e1: "92.819", e2: "93.809", e3: "90.631", e4: "-", e5: "92.276", total: "369.535" },
            { pos: 14, driver: "Grant Gonzales", attend: 4, e1: "87.633", e2: "92.559", e3: "92.660", e4: "93.944", e5: "-", total: "366.796" },
            { pos: 15, driver: "Jon Nidermayer", attend: 4, e1: "-", e2: "88.823", e3: "88.874", e4: "89.098", e5: "88.527", total: "355.322" },
            { pos: 16, driver: "Byron Carlson", attend: 4, e1: "86.090", e2: "84.132", e3: "85.922", e4: "-", e5: "87.911", total: "344.055" },
            { pos: 17, driver: "Gary Schreiber", attend: 4, e1: "86.006", e2: "-", e3: "86.936", e4: "85.782", e5: "83.355", total: "342.080" },
            { pos: 18, driver: "Setheni Kirschnick", attend: 4, e1: "86.544", e2: "84.678", e3: "85.257", e4: "-", e5: "83.698", total: "340.177" },
            { pos: "-", driver: "Eric Karl", attend: 3, e1: "97.391", e2: "98.312", e3: "-", e4: "-", e5: "96.305", total: "292.008" },
            { pos: "-", driver: "Joshua Davis", attend: 3, e1: "97.110", e2: "98.935", e3: "-", e4: "-", e5: "94.938", total: "290.983" },
            { pos: "-", driver: "Laura Duncan", attend: 3, e1: "-", e2: "95.557", e3: "-", e4: "96.028", e5: "92.981", total: "284.565" },
            { pos: "-", driver: "Kim Merryman", attend: 3, e1: "-", e2: "90.070", e3: "90.531", e4: "-", e5: "90.795", total: "271.397" },
            { pos: "-", driver: "Jasmine Green", attend: 2, e1: "-", e2: "-", e3: "88.095", e4: "90.469", e5: "-", total: "178.564" },
            { pos: "-", driver: "Tony Pizzini", attend: 2, e1: "-", e2: "-", e3: "87.295", e4: "-", e5: "85.865", total: "173.159" },
            { pos: "-", driver: "Joshua Davis (2nd Entry)", attend: 1, e1: "-", e2: "88.806", e3: "-", e4: "-", e5: "-", total: "88.806" },
            { pos: "-", driver: "Eric Moore", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "86.319", total: "86.319" },
            { pos: "-", driver: "Bob Hopper", attend: 1, e1: "78.655", e2: "-", e3: "-", e4: "-", e5: "-", total: "78.655" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Derek Goff", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Don Goff", attend: 5, e1: "94.538", e2: "96.990", e3: "95.645", e4: "95.533", e5: "96.878", total: "385.046" },
            { pos: 3, driver: "Arthur Green", attend: 5, e1: "92.848", e2: "94.181", e3: "94.806", e4: "94.700", e5: "93.350", total: "377.038" },
            { pos: "-", driver: "Dave Kaiser", attend: 3, e1: "77.798", e2: "-", e3: "-", e4: "81.665", e5: "76.753", total: "236.216" },
            { pos: "-", driver: "Jamie Dreyer", attend: 2, e1: "98.842", e2: "96.095", e3: "-", e4: "-", e5: "-", total: "194.937" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Robert Phelps", attend: 4, e1: "93.108", e2: "99.461", e3: "95.948", e4: "-", e5: "99.087", total: "387.603" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: 1, driver: "Chuck Spittal", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "400.000" },
            { pos: 2, driver: "Richard Post", attend: 5, e1: "90.114", e2: "95.773", e3: "95.464", e4: "99.244", e5: "100.000", total: "390.482" },
            { pos: "-", driver: "Charles Twardzicki", attend: 1, e1: "-", e2: "-", e3: "91.556", e4: "-", e5: "-", total: "91.556" },
          ],
        },
        {
          className: "P-SS – Prepared Super Stock",
          standings: [
            { pos: 1, driver: "Craig Pfander", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Lindsey Ifland", attend: 4, e1: "96.974", e2: "95.305", e3: "-", e4: "100.000", e5: "100.000", total: "392.279" },
            { pos: 2, driver: "Kevin Jewell", attend: 4, e1: "90.653", e2: "88.161", e3: "-", e4: "96.293", e5: "96.433", total: "371.540" },
            { pos: 3, driver: "Judith Jewell", attend: 4, e1: "81.475", e2: "80.650", e3: "-", e4: "86.076", e5: "87.764", total: "335.966" },
            { pos: "-", driver: "Mike Marum", attend: 3, e1: "100.000", e2: "100.000", e3: "100.000", e4: "-", e5: "-", total: "300.000" },
            { pos: "-", driver: "Julie Ralston", attend: 3, e1: "96.717", e2: "96.917", e3: "94.779", e4: "-", e5: "-", total: "288.413" },
          ],
        },
        {
          className: "S-8 – 2020 and Newer Corvettes",
          standings: [
            { pos: 1, driver: "Shaun Hayes", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "400.000" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Michael Twaddell", attend: 5, e1: "98.103", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Eli Richardson", attend: 5, e1: "96.207", e2: "95.807", e3: "96.295", e4: "93.989", e5: "92.984", total: "382.298" },
            { pos: 3, driver: "Antonio Guzman", attend: 4, e1: "89.691", e2: "90.139", e3: "89.010", e4: "-", e5: "84.066", total: "352.907" },
            { pos: "-", driver: "Michael North", attend: 3, e1: "99.514", e2: "-", e3: "95.587", e4: "85.639", e5: "-", total: "280.741" },
            { pos: "-", driver: "Greg Masciana", attend: 3, e1: "83.525", e2: "-", e3: "78.595", e4: "-", e5: "79.299", total: "241.419" },
            { pos: "-", driver: "Scott North", attend: 2, e1: "99.952", e2: "-", e3: "-", e4: "92.227", e5: "-", total: "192.179" },
            { pos: "-", driver: "Nick Schmidgall", attend: 2, e1: "-", e2: "-", e3: "94.955", e4: "-", e5: "93.127", total: "188.082" },
            { pos: "-", driver: "Andrew Hightower", attend: 2, e1: "89.997", e2: "91.808", e3: "-", e4: "-", e5: "-", total: "181.805" },
            { pos: "-", driver: "Dean Hunter", attend: 2, e1: "-", e2: "86.735", e3: "-", e4: "-", e5: "82.976", total: "169.711" },
            { pos: "-", driver: "Jared Remillard", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Jared ReMillard", attend: 1, e1: "-", e2: "-", e3: "97.319", e4: "-", e5: "-", total: "97.319" },
            { pos: "-", driver: "Jason Shields", attend: 1, e1: "-", e2: "-", e3: "95.068", e4: "-", e5: "-", total: "95.068" },
            { pos: "-", driver: "Andrew Essig", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "80.425", total: "80.425" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: "-", driver: "Kristina Rothe", attend: 2, e1: "99.729", e2: "-", e3: "96.532", e4: "-", e5: "-", total: "196.261" },
            { pos: "-", driver: "Mark Woodall", attend: 2, e1: "-", e2: "-", e3: "-", e4: "97.990", e5: "97.530", total: "195.520" },
            { pos: "-", driver: "David Pucknell", attend: 2, e1: "-", e2: "-", e3: "-", e4: "96.193", e5: "90.549", total: "186.742" },
            { pos: "-", driver: "Henry Mason", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Eric Takahashi", attend: 1, e1: "-", e2: "-", e3: "100.000", e4: "-", e5: "-", total: "100.000" },
{ pos: "-", driver: "Stephen Bagnell", attend: 1, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "100.000" },
{ pos: "-", driver: "Jami Olerich", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
],
},
],
events: [],
},
"2023": {
      title: "2023 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "James Merryman", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "98.869", e5: "99.817", total: "399.817" },
            { pos: 2, driver: "Eric Karl", attend: 5, e1: "97.493", e2: "98.893", e3: "99.479", e4: "97.899", e5: "97.906", total: "394.177" },
            { pos: 3, driver: "Rob Spring", attend: 5, e1: "96.402", e2: "98.212", e3: "97.788", e4: "98.787", e5: "98.225", total: "393.011" },
            { pos: 4, driver: "Cory Duncan", attend: 5, e1: "92.137", e2: "94.128", e3: "98.857", e4: "99.092", e5: "100.000", total: "392.077" },
            { pos: 5, driver: "Tim Boedigheimer", attend: 5, e1: "97.010", e2: "97.497", e3: "97.786", e4: "98.992", e5: "97.703", total: "391.978" },
            { pos: 6, driver: "Adam Setterstrom", attend: 5, e1: "96.212", e2: "96.266", e3: "98.036", e4: "100.000", e5: "97.661", total: "391.963" },
            { pos: 7, driver: "Robert Jacobson", attend: 5, e1: "95.682", e2: "97.210", e3: "96.929", e4: "98.718", e5: "98.330", total: "391.186" },
            { pos: 8, driver: "Bailey Duncan", attend: 5, e1: "94.173", e2: "93.020", e3: "97.919", e4: "97.998", e5: "98.841", total: "388.931" },
            { pos: 9, driver: "Joshua Davis", attend: 5, e1: "94.952", e2: "97.609", e3: "96.532", e4: "96.652", e5: "96.918", total: "387.711" },
            { pos: 10, driver: "Charley Reid", attend: 5, e1: "96.270", e2: "95.860", e3: "93.339", e4: "97.001", e5: "96.720", total: "385.852" },
            { pos: 11, driver: "Laura Duncan", attend: 5, e1: "93.397", e2: "97.280", e3: "95.054", e4: "95.684", e5: "97.567", total: "385.584" },
            { pos: 12, driver: "Grant Gonzales", attend: 5, e1: "93.459", e2: "94.067", e3: "92.337", e4: "93.106", e5: "93.995", total: "374.627" },
            { pos: 13, driver: "Robyn Symington", attend: 5, e1: "92.747", e2: "94.328", e3: "91.500", e4: "91.574", e5: "95.457", total: "374.105" },
            { pos: 14, driver: "Jason Braunberger", attend: 4, e1: "89.399", e2: "93.064", e3: "-", e4: "90.421", e5: "95.346", total: "368.231" },
            { pos: 15, driver: "Setheni Kirschnick", attend: 5, e1: "89.896", e2: "87.436", e3: "85.823", e4: "87.179", e5: "89.370", total: "353.880" },
            { pos: 16, driver: "Jeffrey Englar", attend: 4, e1: "84.235", e2: "87.114", e3: "85.834", e4: "89.180", e5: "-", total: "346.362" },
            { pos: 17, driver: "Bob Hopper", attend: 4, e1: "80.813", e2: "83.291", e3: "80.578", e4: "81.393", e5: "-", total: "326.075" },
            { pos: "-", driver: "Kim Merryman", attend: 3, e1: "-", e2: "89.895", e3: "93.377", e4: "-", e5: "95.402", total: "278.674" },
            { pos: "-", driver: "Jami Olerich", attend: 2, e1: "95.888", e2: "99.763", e3: "-", e4: "-", e5: "-", total: "195.651" },
            { pos: "-", driver: "Tristan Symington", attend: 2, e1: "95.849", e2: "95.501", e3: "-", e4: "-", e5: "-", total: "191.349" },
            { pos: "-", driver: "Tony Pizzini", attend: 2, e1: "-", e2: "96.144", e3: "92.233", e4: "-", e5: "-", total: "188.378" },
            { pos: "-", driver: "John Vittone", attend: 1, e1: "-", e2: "94.611", e3: "-", e4: "-", e5: "-", total: "94.611" },
            { pos: "-", driver: "Ashley Gosser", attend: 1, e1: "-", e2: "90.960", e3: "-", e4: "-", e5: "-", total: "90.960" },
            { pos: "-", driver: "Danielle Bradley", attend: 1, e1: "-", e2: "-", e3: "83.905", e4: "-", e5: "-", total: "83.905" },
            { pos: "-", driver: "Thomas Hochrine", attend: 1, e1: "-", e2: "70.113", e3: "-", e4: "-", e5: "-", total: "70.113" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Derek Goff", attend: 5, e1: "100.000", e2: "100.000", e3: "98.515", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Arthur Green", attend: 4, e1: "98.026", e2: "97.986", e3: "97.339", e4: "99.010", e5: "-", total: "392.360" },
            { pos: 3, driver: "Craig Pfander", attend: 5, e1: "89.099", e2: "98.441", e3: "95.909", e4: "96.069", e5: "99.037", total: "389.456" },
            { pos: 4, driver: "Jasmine Green", attend: 4, e1: "93.304", e2: "92.521", e3: "-", e4: "98.017", e5: "91.821", total: "375.663" },
            { pos: "-", driver: "Don Goff", attend: 3, e1: "98.615", e2: "-", e3: "97.038", e4: "98.362", e5: "-", total: "294.014" },
            { pos: "-", driver: "Dave Kaiser", attend: 3, e1: "-", e2: "73.701", e3: "-", e4: "75.278", e5: "80.157", total: "229.136" },
            { pos: "-", driver: "Charles Twardzicki", attend: 2, e1: "-", e2: "88.562", e3: "-", e4: "87.881", e5: "-", total: "176.442" },
            { pos: "-", driver: "Matthew Bradley", attend: 1, e1: "-", e2: "-", e3: "100.000", e4: "-", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Robert Phelps", attend: 5, e1: "88.193", e2: "91.916", e3: "92.598", e4: "89.490", e5: "93.107", total: "367.111" },
            { pos: "-", driver: "Meagan Renick", attend: 3, e1: "-", e2: "94.432", e3: "93.614", e4: "99.847", e5: "-", total: "287.892" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: 1, driver: "Chuck Spittal", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: "-", driver: "Richard Post", attend: 3, e1: "83.590", e2: "86.540", e3: "-", e4: "-", e5: "88.940", total: "259.070" },
          ],
        },
        {
          className: "P-5 – Prepared",
          standings: [
            { pos: 1, driver: "Dave Allen", attend: 4, e1: "-", e2: "95.254", e3: "100.000", e4: "91.038", e5: "93.017", total: "379.309" },
            { pos: "-", driver: "Randy Free", attend: 3, e1: "-", e2: "100.000", e3: "-", e4: "100.000", e5: "100.000", total: "300.000" },
          ],
        },
        {
          className: "P-SS+ – Prepared Super Stock Plus",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 4, e1: "-", e2: "100.000", e3: "100.000", e4: "100.000", e5: "99.045", total: "399.045" },
            { pos: 2, driver: "Jamie Dreyer", attend: 5, e1: "100.000", e2: "98.260", e3: "97.764", e4: "98.615", e5: "100.000", total: "396.875" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Mike Marum", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Lindsey Ifland", attend: 5, e1: "96.498", e2: "96.356", e3: "95.682", e4: "99.182", e5: "94.321", total: "387.718" },
            { pos: 3, driver: "Julie Ralston", attend: 4, e1: "99.454", e2: "93.203", e3: "-", e4: "96.192", e5: "95.946", total: "384.795" },
            { pos: 4, driver: "William Barsanti", attend: 4, e1: "74.874", e2: "73.575", e3: "74.065", e4: "75.631", e5: "-", total: "298.145" },
            { pos: "-", driver: "Kevin Jewell", attend: 3, e1: "94.492", e2: "-", e3: "91.001", e4: "93.926", e5: "-", total: "279.420" },
            { pos: "-", driver: "Judith Jewell", attend: 3, e1: "89.411", e2: "-", e3: "85.195", e4: "83.287", e5: "-", total: "257.893" },
            { pos: "-", driver: "Lars Posthumus", attend: 1, e1: "-", e2: "-", e3: "-", e4: "93.618", e5: "-", total: "93.618" },
            { pos: "-", driver: "Charles Cowan", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "69.909", total: "69.909" },
          ],
        },
        {
          className: "S-8 – 2020 and Newer Corvettes",
          standings: [
            { pos: 1, driver: "Shaun Hayes", attend: 4, e1: "100.000", e2: "100.000", e3: "-", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "George Rinehart", attend: 4, e1: "-", e2: "91.289", e3: "100.000", e4: "91.061", e5: "92.524", total: "374.874" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Susan Davis", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "-", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Byron Carlson", attend: 5, e1: "94.553", e2: "96.235", e3: "93.536", e4: "99.502", e5: "99.906", total: "390.196" },
            { pos: 3, driver: "Justin Morice", attend: 4, e1: "-", e2: "96.979", e3: "92.916", e4: "100.000", e5: "92.876", total: "382.771" },
            { pos: 4, driver: "Gary Schreiber", attend: 5, e1: "97.218", e2: "92.668", e3: "93.371", e4: "97.630", e5: "94.500", total: "382.719" },
            { pos: 5, driver: "Scott North", attend: 5, e1: "94.075", e2: "93.743", e3: "92.728", e4: "99.670", e5: "93.888", total: "381.375" },
            { pos: 6, driver: "Michael North", attend: 5, e1: "91.247", e2: "95.061", e3: "93.353", e4: "97.857", e5: "94.033", total: "380.304" },
            { pos: 7, driver: "Jon Nidermayer", attend: 4, e1: "-", e2: "86.242", e3: "92.579", e4: "96.737", e5: "93.306", total: "368.863" },
            { pos: "-", driver: "Dan Wells", attend: 3, e1: "-", e2: "-", e3: "94.130", e4: "97.746", e5: "92.821", total: "284.697" },
            { pos: "-", driver: "Antonio Guzman", attend: 3, e1: "88.819", e2: "84.533", e3: "92.790", e4: "-", e5: "-", total: "266.142" },
            { pos: "-", driver: "Greg Masciana", attend: 3, e1: "-", e2: "82.786", e3: "82.534", e4: "86.365", e5: "-", total: "251.684" },
{ pos: "-", driver: "Kristina Rothe", attend: 1, e1: "-", e2: "-", e3: "-", e4: "97.275", e5: "-", total: "97.275" },
{ pos: "-", driver: "Eli Richardson", attend: 1, e1: "-", e2: "-", e3: "92.275", e4: "-", e5: "-", total: "92.275" },
{ pos: "-", driver: "Dean Hunter", attend: 1, e1: "84.052", e2: "-", e3: "-", e4: "-", e5: "-", total: "84.052" },
{ pos: "-", driver: "Michael Twaddell", attend: 1, e1: "83.586", e2: "-", e3: "-", e4: "-", e5: "-", total: "83.586" },
{ pos: "-", driver: "Dan Underwood", attend: 1, e1: "82.862", e2: "-", e3: "-", e4: "-", e5: "-", total: "82.862" },
],
},
{
className: "TO – Time Only (Non-Member)",
standings: [
{ pos: 1, driver: "Todd Hoover", attend: 5, e1: "99.065", e2: "96.224", e3: "100.000", e4: "100.000", e5: "98.615", total: "397.679" },
{ pos: "-", driver: "Carl Ag", attend: 2, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "97.056", total: "197.056" },
{ pos: "-", driver: "Glen Hernandez", attend: 1, e1: "-", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "100.000" },
{ pos: "-", driver: "Ron Aasted", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
{ pos: "-", driver: "Aaron Buma", attend: 1, e1: "-", e2: "-", e3: "-", e4: "99.165", e5: "-", total: "99.165" },
{ pos: "-", driver: "Joshua Smith-Rodriguez", attend: 1, e1: "-", e2: "-", e3: "94.972", e4: "-", e5: "-", total: "94.972" },
{ pos: "-", driver: "Matt Klein", attend: 1, e1: "83.663", e2: "-", e3: "-", e4: "-", e5: "-", total: "83.663" },
],
},
],
events: [],
},
"2022": {
      title: "2022 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Jami Olerich", attend: 5, e1: "96.526", e2: "100.000", e3: "100.000", e4: "95.445", e5: "100.000", total: "396.526" },
            { pos: 2, driver: "Tim Boedigheimer", attend: 5, e1: "99.127", e2: "98.727", e3: "98.049", e4: "100.000", e5: "97.854", total: "395.902" },
            { pos: 3, driver: "James Merryman", attend: 5, e1: "98.823", e2: "96.933", e3: "97.409", e4: "94.776", e5: "96.161", total: "389.325" },
            { pos: 4, driver: "Rob Spring", attend: 5, e1: "96.152", e2: "95.903", e3: "98.834", e4: "94.940", e5: "97.600", total: "388.489" },
            { pos: 5, driver: "Eric Karl", attend: 4, e1: "-", e2: "98.010", e3: "96.792", e4: "94.343", e5: "96.382", total: "385.526" },
            { pos: 6, driver: "John Vittone", attend: 5, e1: "96.530", e2: "97.501", e3: "90.311", e4: "94.678", e5: "94.420", total: "383.130" },
            { pos: 7, driver: "Adam Setterstrom", attend: 5, e1: "97.904", e2: "93.242", e3: "88.717", e4: "94.900", e5: "92.159", total: "378.205" },
            { pos: 8, driver: "Jason Braunberger", attend: 5, e1: "89.444", e2: "91.197", e3: "95.240", e4: "94.327", e5: "92.847", total: "373.611" },
            { pos: 9, driver: "Charley Reid", attend: 4, e1: "86.951", e2: "-", e3: "95.076", e4: "93.408", e5: "96.640", total: "372.075" },
            { pos: 10, driver: "Kim Merryman", attend: 5, e1: "88.606", e2: "95.610", e3: "93.952", e4: "89.525", e5: "86.875", total: "367.693" },
            { pos: 11, driver: "Robyn Symington", attend: 5, e1: "92.695", e2: "90.146", e3: "88.041", e4: "89.566", e5: "90.329", total: "362.736" },
            { pos: 12, driver: "Tony Pizzini", attend: 5, e1: "91.055", e2: "92.099", e3: "88.144", e4: "89.946", e5: "88.194", total: "361.295" },
            { pos: 13, driver: "Julie Ralston", attend: 4, e1: "83.222", e2: "79.923", e3: "87.457", e4: "87.444", e5: "-", total: "338.046" },
            { pos: 14, driver: "Cory Duncan", attend: 4, e1: "81.095", e2: "94.237", e3: "60.970", e4: "-", e5: "94.706", total: "331.008" },
            { pos: 15, driver: "Bob Hopper", attend: 4, e1: "-", e2: "77.920", e3: "80.797", e4: "78.488", e5: "77.671", total: "314.877" },
            { pos: "-", driver: "Joshua Davis", attend: 3, e1: "100.000", e2: "-", e3: "95.910", e4: "-", e5: "92.529", total: "288.439" },
            { pos: "-", driver: "Mark Woodall", attend: 2, e1: "-", e2: "96.781", e3: "-", e4: "-", e5: "95.729", total: "192.510" },
            { pos: "-", driver: "John Reid", attend: 2, e1: "80.884", e2: "-", e3: "91.060", e4: "-", e5: "-", total: "171.944" },
            { pos: "-", driver: "Don Goff", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "92.457", total: "92.457" },
            { pos: "-", driver: "Derek Goff", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "92.310", total: "92.310" },
            { pos: "-", driver: "Laura Duncan", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "90.999", total: "90.999" },
            { pos: "-", driver: "Chuck Spittal", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "88.789", total: "88.789" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Arthur Green", attend: 5, e1: "100.000", e2: "98.110", e3: "98.181", e4: "100.000", e5: "100.000", total: "398.181" },
            { pos: 2, driver: "Jasmine Green", attend: 4, e1: "83.771", e2: "92.379", e3: "-", e4: "96.677", e5: "97.602", total: "370.429" },
            { pos: "-", driver: "Derek Goff", attend: 3, e1: "-", e2: "100.000", e3: "100.000", e4: "99.310", e5: "-", total: "299.310" },
            { pos: "-", driver: "Don Goff", attend: 3, e1: "-", e2: "96.973", e3: "97.983", e4: "97.361", e5: "-", total: "292.317" },
            { pos: "-", driver: "Charles Twardzicki", attend: 2, e1: "-", e2: "-", e3: "87.058", e4: "88.292", e5: "-", total: "175.349" },
            { pos: "-", driver: "Matthew Bradley", attend: 1, e1: "-", e2: "-", e3: "-", e4: "95.699", e5: "-", total: "95.699" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 4, e1: "99.796", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "399.796" },
            { pos: 2, driver: "Meagan Renick", attend: 4, e1: "100.000", e2: "93.028", e3: "81.962", e4: "89.534", e5: "-", total: "364.524" },
            { pos: 3, driver: "Robert Phelps", attend: 4, e1: "90.042", e2: "91.020", e3: "90.959", e4: "91.268", e5: "-", total: "363.288" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: "-", driver: "Chuck Spittal", attend: 2, e1: "-", e2: "-", e3: "100.000", e4: "100.000", e5: "-", total: "200.000" },
          ],
        },
        {
          className: "P-5 – Prepared",
          standings: [
            { pos: 1, driver: "Randy Free", attend: 6, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "84.124", total: "400.000" },
            { pos: "-", driver: "Matthew Bradley", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
          ],
        },
        {
          className: "P-SS+ – Prepared Super Stock Plus",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "96.484", total: "400.000" },
            { pos: 2, driver: "Jamie Dreyer", attend: 5, e1: "98.691", e2: "93.598", e3: "98.401", e4: "96.479", e5: "100.000", total: "393.571" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: "-", driver: "Kevin Jewell", attend: 3, e1: "99.218", e2: "98.148", e3: "-", e4: "100.000", e5: "-", total: "297.366" },
            { pos: "-", driver: "Judith Jewell", attend: 3, e1: "81.553", e2: "89.333", e3: "-", e4: "86.763", e5: "-", total: "257.649" },
            { pos: "-", driver: "Finis Logue", attend: 2, e1: "-", e2: "-", e3: "100.000", e4: "-", e5: "100.000", total: "200.000" },
            { pos: "-", driver: "Mike Roylance", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Mike Marum", attend: 1, e1: "-", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "S-8 – 2020 and Newer Corvettes",
          standings: [
            { pos: 1, driver: "Shaun Hayes", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Susan Davis", attend: 4, e1: "100.000", e2: "95.940", e3: "100.000", e4: "-", e5: "100.000", total: "395.940" },
            { pos: 2, driver: "Lindsey Ifland", attend: 5, e1: "93.175", e2: "100.000", e3: "99.205", e4: "100.000", e5: "94.655", total: "393.860" },
            { pos: 3, driver: "Dan Wells", attend: 4, e1: "-", e2: "94.469", e3: "97.082", e4: "97.032", e5: "96.361", total: "384.944" },
            { pos: 4, driver: "Byron Carlson", attend: 5, e1: "95.165", e2: "97.070", e3: "88.889", e4: "93.881", e5: "91.047", total: "377.164" },
            { pos: 5, driver: "Jon Nidermayer", attend: 4, e1: "-", e2: "92.141", e3: "90.799", e4: "94.732", e5: "89.955", total: "367.627" },
            { pos: "-", driver: "Jeffrey Englar", attend: 3, e1: "86.358", e2: "86.908", e3: "-", e4: "88.181", e5: "-", total: "261.447" },
            { pos: "-", driver: "Linda Scott", attend: 2, e1: "-", e2: "-", e3: "80.747", e4: "85.116", e5: "-", total: "165.863" },
            { pos: "-", driver: "Marvin Scott", attend: 2, e1: "-", e2: "-", e3: "72.196", e4: "79.769", e5: "-", total: "151.965" },
            { pos: "-", driver: "Lars Posthumus", attend: 1, e1: "-", e2: "99.312", e3: "-", e4: "-", e5: "-", total: "99.312" },
            { pos: "-", driver: "Jeffrey Helms-Bean", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "94.086", total: "94.086" },
            { pos: "-", driver: "Brandon Henness", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "93.287", total: "93.287" },
            { pos: "-", driver: "Gary Schreiber", attend: 1, e1: "-", e2: "-", e3: "-", e4: "92.892", e5: "-", total: "92.892" },
            { pos: "-", driver: "Mike LeBlanc", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "91.436", total: "91.436" },
            { pos: "-", driver: "Kevin Mason", attend: 1, e1: "-", e2: "-", e3: "-", e4: "90.165", e5: "-", total: "90.165" },
            { pos: "-", driver: "Steven Conover", attend: 1, e1: "-", e2: "84.825", e3: "-", e4: "-", e5: "-", total: "84.825" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: 1, driver: "Robert Todd", attend: 4, e1: "93.813", e2: "86.025", e3: "-", e4: "93.424", e5: "90.131", total: "363.393" },
            { pos: "-", driver: "Robert Jacobson", attend: 3, e1: "95.540", e2: "-", e3: "-", e4: "100.000", e5: "99.329", total: "294.869" },
            { pos: "-", driver: "Grant Gonzales", attend: 3, e1: "100.000", e2: "-", e3: "-", e4: "97.581", e5: "96.062", total: "293.643" },
            { pos: "-", driver: "Setheni Kirschnick", attend: 3, e1: "-", e2: "84.465", e3: "-", e4: "89.258", e5: "89.106", total: "262.829" },
            { pos: "-", driver: "William Barsanti", attend: 3, e1: "-", e2: "73.206", e3: "68.549", e4: "72.316", e5: "-", total: "214.071" },
{ pos: "-", driver: "Bailey Duncan", attend: 2, e1: "-", e2: "100.000", e3: "100.000", e4: "-", e5: "-", total: "200.000" },
{ pos: "-", driver: "Ryan Breezee", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
{ pos: "-", driver: "Todd Hoover", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "99.294", total: "99.294" },
{ pos: "-", driver: "Joshua Smith-Rodriguez", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "93.685", total: "93.685" },
{ pos: "-", driver: "Nicholas Kerbs (Entry 1)", attend: 1, e1: "-", e2: "-", e3: "92.386", e4: "-", e5: "-", total: "92.386" },
{ pos: "-", driver: "Nicholas Kerbs (Entry 2)", attend: 1, e1: "-", e2: "88.353", e3: "-", e4: "-", e5: "-", total: "88.353" },
{ pos: "-", driver: "Richard Knott", attend: 1, e1: "-", e2: "87.256", e3: "-", e4: "-", e5: "-", total: "87.256" },
{ pos: "-", driver: "Gary Burt", attend: 1, e1: "-", e2: "83.860", e3: "-", e4: "-", e5: "-", total: "83.860" },
],
},
],
events: [],
},
 "2021": {
      title: "2021 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Jami Olerich", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Rob Spring", attend: 5, e1: "96.468", e2: "95.859", e3: "98.987", e4: "97.258", e5: "99.367", total: "392.080" },
            { pos: 3, driver: "James Merryman", attend: 5, e1: "95.455", e2: "96.363", e3: "95.739", e4: "98.994", e5: "94.983", total: "386.552" },
            { pos: 4, driver: "Cory Duncan", attend: 5, e1: "93.994", e2: "94.474", e3: "94.900", e4: "97.061", e5: "97.371", total: "383.806" },
            { pos: 5, driver: "Jason Braunberger", attend: 4, e1: "88.156", e2: "-", e3: "95.847", e4: "97.073", e5: "96.742", total: "377.818" },
            { pos: 6, driver: "Tony Pizzini", attend: 5, e1: "92.524", e2: "73.794", e3: "91.277", e4: "95.811", e5: "94.609", total: "374.221" },
            { pos: 7, driver: "John Vittone", attend: 4, e1: "95.853", e2: "-", e3: "92.620", e4: "91.651", e5: "93.953", total: "374.077" },
            { pos: 8, driver: "Laura Duncan", attend: 5, e1: "89.096", e2: "93.694", e3: "91.446", e4: "91.257", e5: "94.469", total: "370.867" },
            { pos: 9, driver: "Julie Ralston", attend: 4, e1: "78.894", e2: "-", e3: "83.303", e4: "86.727", e5: "85.816", total: "334.740" },
            { pos: 10, driver: "George Ganzke", attend: 4, e1: "77.521", e2: "-", e3: "83.927", e4: "81.500", e5: "80.782", total: "323.729" },
            { pos: 11, driver: "Bob Hopper", attend: 4, e1: "75.366", e2: "-", e3: "78.162", e4: "84.897", e5: "81.826", total: "320.252" },
            { pos: 12, driver: "George Weekes", attend: 4, e1: "54.539", e2: "82.545", e3: "75.395", e4: "71.664", e5: "-", total: "284.143" },
            { pos: "-", driver: "Charley Reid", attend: 3, e1: "-", e2: "97.030", e3: "97.095", e4: "99.410", e5: "-", total: "293.536" },
            { pos: "-", driver: "Mark Woodall", attend: 1, e1: "98.034", e2: "-", e3: "-", e4: "-", e5: "-", total: "98.034" },
            { pos: "-", driver: "Chad Olerich", attend: 1, e1: "95.593", e2: "-", e3: "-", e4: "-", e5: "-", total: "95.593" },
            { pos: "-", driver: "Kim Merryman", attend: 1, e1: "-", e2: "-", e3: "90.997", e4: "-", e5: "-", total: "90.997" },
            { pos: "-", driver: "James Havranek", attend: 1, e1: "-", e2: "-", e3: "88.979", e4: "-", e5: "-", total: "88.979" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Arthur Green", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Derek Goff", attend: 4, e1: "98.961", e2: "-", e3: "99.913", e4: "96.511", e5: "97.748", total: "393.133" },
            { pos: 3, driver: "Jasmine Green", attend: 5, e1: "97.849", e2: "97.133", e3: "98.219", e4: "96.943", e5: "95.787", total: "390.144" },
            { pos: 4, driver: "Chuck Spittal", attend: 4, e1: "98.548", e2: "-", e3: "97.375", e4: "92.018", e5: "97.350", total: "385.290" },
            { pos: 5, driver: "Charles Twardzicki", attend: 4, e1: "-", e2: "94.428", e3: "90.263", e4: "87.808", e5: "88.920", total: "361.418" },
            { pos: "-", driver: "Don Goff", attend: 3, e1: "-", e2: "-", e3: "97.832", e4: "95.545", e5: "96.417", total: "289.794" },
            { pos: "-", driver: "Dave Kaiser", attend: 1, e1: "88.738", e2: "-", e3: "-", e4: "-", e5: "-", total: "88.738" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: "-", driver: "Meagan Renick", attend: 3, e1: "89.561", e2: "97.564", e3: "-", e4: "91.275", e5: "-", total: "278.400" },
            { pos: "-", driver: "Robert Phelps", attend: 1, e1: "-", e2: "-", e3: "-", e4: "89.616", e5: "-", total: "89.616" },
          ],
        },
        {
          className: "P-5 – Prepared",
          standings: [
            { pos: 1, driver: "Randy Free", attend: 5, e1: "96.472", e2: "100.000", e3: "96.642", e4: "100.000", e5: "100.000", total: "396.642" },
            { pos: "-", driver: "Dave Allen", attend: 3, e1: "100.000", e2: "94.924", e3: "100.000", e4: "-", e5: "-", total: "294.924" },
          ],
        },
        {
          className: "P-SS+ – Prepared Super Stock Plus",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Jamie Dreyer", attend: 5, e1: "98.647", e2: "97.439", e3: "99.523", e4: "98.526", e5: "97.568", total: "394.263" },
          ],
        },
        {
          className: "SS+ – Super Stock Plus",
          standings: [
            { pos: "-", driver: "--Hollywood --", attend: 2, e1: "100.000", e2: "-", e3: "-", e4: "100.000", e5: "-", total: "200.000" },
            { pos: "-", driver: "George Rinehart", attend: 1, e1: "95.667", e2: "-", e3: "-", e4: "-", e5: "-", total: "95.667" },
            { pos: "-", driver: "Vicki Rinehart", attend: 1, e1: "89.228", e2: "-", e3: "-", e4: "-", e5: "-", total: "89.228" },
          ],
        },
        {
          className: "S-6 – Stock",
          standings: [
            { pos: "-", driver: "Dan Underwood Jr", attend: 3, e1: "100.000", e2: "100.000", e3: "-", e4: "100.000", e5: "-", total: "300.000" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Brad Larsen", attend: 4, e1: "100.000", e2: "-", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Finis Logue", attend: 5, e1: "99.773", e2: "100.000", e3: "97.500", e4: "97.118", e5: "97.880", total: "395.153" },
            { pos: 3, driver: "Mike Marum", attend: 4, e1: "98.981", e2: "97.759", e3: "-", e4: "97.381", e5: "95.531", total: "389.652" },
            { pos: 4, driver: "Mike Roylance", attend: 4, e1: "94.669", e2: "-", e3: "91.559", e4: "94.536", e5: "93.792", total: "374.556" },
            { pos: 5, driver: "Alton Loe", attend: 4, e1: "94.928", e2: "-", e3: "89.714", e4: "94.072", e5: "92.878", total: "371.592" },
            { pos: 6, driver: "Kevin Jewell", attend: 4, e1: "94.478", e2: "-", e3: "90.800", e4: "92.777", e5: "91.869", total: "369.924" },
            { pos: 7, driver: "Judith Jewell", attend: 4, e1: "81.212", e2: "-", e3: "83.520", e4: "83.868", e5: "82.758", total: "331.357" },
          ],
        },
        {
          className: "S-8 – 2020 and Newer Corvettes",
          standings: [
            { pos: 1, driver: "Shaun Hayes", attend: 4, e1: "100.000", e2: "-", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Lindsey Ifland", attend: 4, e1: "100.000", e2: "-", e3: "100.000", e4: "100.000", e5: "99.373", total: "399.373" },
            { pos: "-", driver: "Lars Posthumus", attend: 3, e1: "93.682", e2: "-", e3: "-", e4: "96.528", e5: "100.000", total: "290.209" },
            { pos: "-", driver: "Russell Larson", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "97.474", total: "97.474" },
            { pos: "-", driver: "Dan Wells", attend: 1, e1: "-", e2: "-", e3: "-", e4: "95.079", e5: "-", total: "95.079" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: 1, driver: "Tim Boedigheimer", attend: 4, e1: "100.000", e2: "99.731", e3: "100.000", e4: "99.958", e5: "-", total: "399.689" },
            { pos: 2, driver: "Eric Karl", attend: 4, e1: "95.928", e2: "-", e3: "97.415", e4: "100.000", e5: "93.025", total: "386.369" },
            { pos: 3, driver: "Joshua Davis", attend: 5, e1: "93.358", e2: "89.408", e3: "93.762", e4: "98.658", e5: "93.566", total: "379.344" },
            { pos: 4, driver: "Robyn Symington", attend: 4, e1: "87.956", e2: "93.848", e3: "-", e4: "87.674", e5: "86.480", total: "355.959" },
            { pos: 5, driver: "Robert Todd", attend: 4, e1: "87.117", e2: "82.162", e3: "-", e4: "92.362", e5: "89.188", total: "350.829" },
            { pos: 6, driver: "William Barsanti", attend: 4, e1: "59.758", e2: "-", e3: "65.262", e4: "69.431", e5: "66.830", total: "261.281" },
            { pos: "-", driver: "Robert Jacobson", attend: 3, e1: "95.502", e2: "-", e3: "97.441", e4: "97.536", e5: "-", total: "290.478" },
            { pos: "-", driver: "Nicholas Kerbs", attend: 3, e1: "96.255", e2: "-", e3: "98.184", e4: "-", e5: "90.353", total: "284.792" },
            { pos: "-", driver: "Adam Setterstrom", attend: 3, e1: "93.502", e2: "-", e3: "-", e4: "91.935", e5: "90.788", total: "276.226" },
            { pos: "-", driver: "Kim Merryman", attend: 3, e1: "84.912", e2: "-", e3: "-", e4: "96.614", e5: "86.444", total: "267.971" },
            { pos: "-", driver: "Setheni Kirschnick", attend: 2, e1: "-", e2: "-", e3: "-", e4: "90.548", e5: "84.102", total: "174.649" },
            { pos: "-", driver: "Adam Setterstrom (Entry 2)", attend: 1, e1: "-", e2: "100.000", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Duke Langley", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
            { pos: "-", driver: "Michael Swale", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "96.006", total: "96.006" },
{ pos: "-", driver: "John Reid", attend: 1, e1: "-", e2: "-", e3: "-", e4: "92.846", e5: "-", total: "92.846" },
{ pos: "-", driver: "Grant Gonzales", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "90.974", total: "90.974" },
{ pos: "-", driver: "DaWayne Kerbs", attend: 1, e1: "-", e2: "-", e3: "87.296", e4: "-", e5: "-", total: "87.296" },
],
},
],
events: [],
},
"2020": {
      title: "2020 Championship Standings",
      subtitle: "Final Season Points by Class",
      championshipNote:
        "Championship Rule: Competing in at least 4 of the 5 scheduled events is required for championship contention and year-end awards (best 4 of 5 events count toward final points).",
      championship: [
        {
          className: "MemTO – Member Time Only",
          standings: [
            { pos: 1, driver: "Jami Olerich", attend: 5, e1: "99.160", e2: "100.000", e3: "100.000", e4: "99.776", e5: "100.000", total: "399.776" },
            { pos: 2, driver: "Mark Woodall", attend: 4, e1: "100.000", e2: "94.561", e3: "-", e4: "99.228", e5: "94.732", total: "388.521" },
            { pos: 3, driver: "Rob Spring", attend: 5, e1: "96.146", e2: "89.531", e3: "92.351", e4: "100.000", e5: "99.854", total: "388.352" },
            { pos: 4, driver: "James Merryman", attend: 5, e1: "98.109", e2: "92.112", e3: "88.050", e4: "94.873", e5: "92.882", total: "377.976" },
            { pos: 5, driver: "Cory Duncan", attend: 4, e1: "96.963", e2: "90.378", e3: "93.454", e4: "-", e5: "92.729", total: "373.524" },
            { pos: 6, driver: "John Vittone", attend: 5, e1: "99.417", e2: "90.699", e3: "90.511", e4: "91.402", e5: "88.862", total: "372.028" },
            { pos: 7, driver: "Laura Duncan", attend: 4, e1: "92.774", e2: "88.717", e3: "87.626", e4: "-", e5: "90.430", total: "359.546" },
            { pos: 8, driver: "Tony Zamora", attend: 5, e1: "88.880", e2: "85.951", e3: "85.992", e4: "86.586", e5: "85.454", total: "347.408" },
            { pos: 9, driver: "Charley Reid", attend: 4, e1: "-", e2: "63.773", e3: "88.366", e4: "93.686", e5: "91.903", total: "337.728" },
            { pos: 10, driver: "Bob Hopper", attend: 4, e1: "-", e2: "73.730", e3: "74.355", e4: "78.180", e5: "74.903", total: "301.168" },
            { pos: "-", driver: "Chad Olerich", attend: 3, e1: "98.182", e2: "93.403", e3: "91.497", e4: "-", e5: "-", total: "283.081" },
            { pos: "-", driver: "Brent Donaldson", attend: 3, e1: "86.646", e2: "-", e3: "-", e4: "87.417", e5: "87.929", total: "261.992" },
            { pos: "-", driver: "Kim Merryman", attend: 3, e1: "-", e2: "-", e3: "82.023", e4: "88.066", e5: "87.512", total: "257.601" },
            { pos: "-", driver: "James Havranek", attend: 1, e1: "-", e2: "82.305", e3: "-", e4: "-", e5: "-", total: "82.305" },
            { pos: "-", driver: "Earl Jull", attend: 1, e1: "-", e2: "-", e3: "69.157", e4: "-", e5: "-", total: "69.157" },
          ],
        },
        {
          className: "RP – Race Prepared",
          standings: [
            { pos: 1, driver: "Derek Goff", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "97.534", e5: "99.899", total: "399.899" },
            { pos: 2, driver: "Arthur Green", attend: 5, e1: "94.342", e2: "94.537", e3: "99.302", e4: "100.000", e5: "100.000", total: "393.839" },
            { pos: 3, driver: "Don Goff", attend: 5, e1: "95.531", e2: "97.940", e3: "94.076", e4: "97.718", e5: "99.184", total: "390.373" },
            { pos: 4, driver: "Dave Kaiser", attend: 5, e1: "85.128", e2: "90.560", e3: "83.861", e4: "83.667", e5: "-", total: "343.217" },
          ],
        },
        {
          className: "P-2 – Prepared",
          standings: [
            { pos: 1, driver: "David Cayton", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "98.161", e5: "100.000", total: "400.000" },
            { pos: "-", driver: "Robert Phelps", attend: 3, e1: "-", e2: "-", e3: "92.374", e4: "100.000", e5: "86.863", total: "279.237" },
          ],
        },
        {
          className: "P-4 – Prepared",
          standings: [
            { pos: 1, driver: "Chuck Spittal", attend: 4, e1: "100.000", e2: "-", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "P-5 – Prepared",
          standings: [
            { pos: 1, driver: "Randy Free", attend: 5, e1: "98.969", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: "-", driver: "John Annon", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "P-SS – Prepared Super Stock",
          standings: [
            { pos: 1, driver: "Jasmine Green", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
          ],
        },
        {
          className: "P-SS+ – Prepared Super Stock Plus",
          standings: [
            { pos: 1, driver: "Joe Minarik", attend: 5, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "Jamie Dreyer", attend: 5, e1: "96.569", e2: "95.722", e3: "97.236", e4: "99.539", e5: "97.917", total: "391.261" },
            { pos: "-", driver: "Mark Woodall", attend: 1, e1: "-", e2: "-", e3: "94.776", e4: "-", e5: "-", total: "94.776" },
          ],
        },
        {
          className: "SS+ – Super Stock Plus",
          standings: [
            { pos: 1, driver: "George Rinehart", attend: 5, e1: "100.000", e2: "96.442", e3: "100.000", e4: "100.000", e5: "100.000", total: "400.000" },
            { pos: 2, driver: "--Hollywood --", attend: 4, e1: "98.395", e2: "100.000", e3: "-", e4: "99.694", e5: "99.910", total: "397.999" },
            { pos: 3, driver: "Vicki Rinehart", attend: 4, e1: "-", e2: "96.277", e3: "94.451", e4: "92.251", e5: "91.327", total: "374.305" },
            { pos: "-", driver: "Shaun Hayes", attend: 2, e1: "-", e2: "95.188", e3: "98.604", e4: "-", e5: "-", total: "193.792" },
          ],
        },
        {
          className: "S-6 – Stock",
          standings: [
            { pos: "-", driver: "Roger Tooker", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
          ],
        },
        {
          className: "S-7 – Stock",
          standings: [
            { pos: 1, driver: "Anthony Miles", attend: 4, e1: "100.000", e2: "100.000", e3: "100.000", e4: "100.000", e5: "-", total: "400.000" },
            { pos: 2, driver: "Finis Logue", attend: 4, e1: "98.135", e2: "98.326", e3: "-", e4: "98.297", e5: "100.000", total: "394.758" },
            { pos: 3, driver: "Mike Marum", attend: 5, e1: "94.535", e2: "94.520", e3: "93.422", e4: "99.328", e5: "95.796", total: "384.179" },
            { pos: 4, driver: "Alton Loe", attend: 5, e1: "94.591", e2: "90.857", e3: "90.695", e4: "91.781", e5: "93.873", total: "371.102" },
            { pos: 5, driver: "Mike Roylance", attend: 5, e1: "93.159", e2: "91.470", e3: "90.827", e4: "92.420", e5: "93.454", total: "370.503" },
            { pos: "-", driver: "Kevin Jewell", attend: 3, e1: "-", e2: "91.934", e3: "92.284", e4: "91.249", e5: "-", total: "275.467" },
            { pos: "-", driver: "Judith Jewell", attend: 3, e1: "-", e2: "78.483", e3: "76.813", e4: "80.741", e5: "-", total: "236.036" },
            { pos: "-", driver: "Ronald Waller", attend: 1, e1: "-", e2: "-", e3: "-", e4: "58.091", e5: "-", total: "58.091" },
          ],
        },
        {
          className: "Novice – Novice Class",
          standings: [
            { pos: 1, driver: "Charles Twardzicki", attend: 5, e1: "97.680", e2: "100.000", e3: "95.705", e4: "90.422", e5: "91.559", total: "384.944" },
            { pos: 2, driver: "Russell Larson", attend: 4, e1: "95.703", e2: "-", e3: "100.000", e4: "89.930", e5: "89.881", total: "375.514" },
            { pos: 3, driver: "Lindsey Ifland", attend: 4, e1: "-", e2: "88.021", e3: "92.890", e4: "89.883", e5: "90.078", total: "360.872" },
            { pos: "-", driver: "Jordan Donaldson", attend: 2, e1: "-", e2: "-", e3: "-", e4: "100.000", e5: "100.000", total: "200.000" },
            { pos: "-", driver: "Mikaljames Stapleton", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
            { pos: "-", driver: "Whitfield Gregg", attend: 1, e1: "99.840", e2: "-", e3: "-", e4: "-", e5: "-", total: "99.840" },
            { pos: "-", driver: "Brad Larsen", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "99.686", total: "99.686" },
            { pos: "-", driver: "Jeff Pitzler", attend: 1, e1: "91.758", e2: "-", e3: "-", e4: "-", e5: "-", total: "91.758" },
            { pos: "-", driver: "Robert Easley", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "91.679", total: "91.679" },
            { pos: "-", driver: "Taylor Donaldson", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "89.233", total: "89.233" },
            { pos: "-", driver: "Kenneth Pekola", attend: 1, e1: "-", e2: "-", e3: "85.865", e4: "-", e5: "-", total: "85.865" },
          ],
        },
        {
          className: "TO – Time Only (Non-Member)",
          standings: [
            { pos: 1, driver: "Tim Boedigheimer", attend: 5, e1: "98.904", e2: "100.000", e3: "100.000", e4: "100.000", e5: "99.856", total: "399.856" },
            { pos: 2, driver: "Jon Steeves", attend: 4, e1: "96.714", e2: "97.363", e3: "93.618", e4: "-", e5: "96.456", total: "384.151" },
            { pos: 3, driver: "Joshua Davis", attend: 5, e1: "89.835", e2: "92.049", e3: "93.421", e4: "98.223", e5: "99.587", total: "383.281" },
            { pos: 4, driver: "Robyn Symington", attend: 4, e1: "87.801", e2: "-", e3: "88.611", e4: "90.094", e5: "91.073", total: "357.580" },
            { pos: 5, driver: "Dave Allen", attend: 4, e1: "-", e2: "86.477", e3: "87.682", e4: "89.928", e5: "87.786", total: "351.873" },
            { pos: 6, driver: "Robert Todd", attend: 4, e1: "-", e2: "81.289", e3: "82.711", e4: "90.617", e5: "90.094", total: "344.711" },
            { pos: 7, driver: "George Ganzke", attend: 4, e1: "-", e2: "65.818", e3: "77.121", e4: "81.549", e5: "83.703", total: "308.190" },
            { pos: "-", driver: "Adam Setterstrom", attend: 3, e1: "93.661", e2: "-", e3: "94.512", e4: "95.227", e5: "-", total: "283.400" },
{ pos: "-", driver: "Ashley Boedigheimer", attend: 2, e1: "94.226", e2: "93.724", e3: "-", e4: "-", e5: "-", total: "187.950" },
{ pos: "-", driver: "Tom Kotzian", attend: 2, e1: "-", e2: "-", e3: "92.965", e4: "-", e5: "93.223", total: "186.189" },
{ pos: "-", driver: "Joe Goeke", attend: 1, e1: "100.000", e2: "-", e3: "-", e4: "-", e5: "-", total: "100.000" },
{ pos: "-", driver: "Eric Karl", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "100.000", total: "100.000" },
{ pos: "-", driver: "Jason Braunberger", attend: 1, e1: "-", e2: "98.743", e3: "-", e4: "-", e5: "-", total: "98.743" },
{ pos: "-", driver: "George Emery", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "96.886", total: "96.886" },
{ pos: "-", driver: "Taylour Wargo", attend: 1, e1: "96.420", e2: "-", e3: "-", e4: "-", e5: "-", total: "96.420" },
{ pos: "-", driver: "Robert Jacobson", attend: 2, e1: "-", e2: "90.504", e3: "-", e4: "5.616", e5: "-", total: "96.120" },
{ pos: "-", driver: "Nicholas Kerbs", attend: 1, e1: "-", e2: "95.702", e3: "-", e4: "-", e5: "-", total: "95.702" },
{ pos: "-", driver: "Adam Setterstrom (Entry 2)", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "95.011", total: "95.011" },
{ pos: "-", driver: "Rio Rios", attend: 1, e1: "94.816", e2: "-", e3: "-", e4: "-", e5: "-", total: "94.816" },
{ pos: "-", driver: "Allen Anderson", attend: 1, e1: "94.549", e2: "-", e3: "-", e4: "-", e5: "-", total: "94.549" },
{ pos: "-", driver: "Tariq Schmidt", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "93.640", total: "93.640" },
{ pos: "-", driver: "David DeFrain", attend: 1, e1: "87.624", e2: "-", e3: "-", e4: "-", e5: "-", total: "87.624" },
{ pos: "-", driver: "Mike Dombrowsky", attend: 1, e1: "86.238", e2: "-", e3: "-", e4: "-", e5: "-", total: "86.238" },
{ pos: "-", driver: "William Barsanti", attend: 1, e1: "-", e2: "-", e3: "-", e4: "-", e5: "56.800", total: "56.800" },
],
},
],
events: [],
},

},
};
export default resultsData;