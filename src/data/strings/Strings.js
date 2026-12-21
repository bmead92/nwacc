import placeHolder from "../../assets/images/placeholder-headshot.png";
import membershipList from "../../assets/files/NWACCClubMembership.pdf";
import costToBelong from "../../assets/files/TheCostToBelong_20240519.pdf";
import justWhatIsIt from "../../assets/files/JustWhatIsIt_20240519.pdf";
import advantageOfClubMembership from "../../assets/files/AdvantageOfClubMembership_20240519.pdf";
import speedEventGuidelines from "../../assets/files/NWACCSpeedEventGuidelines_Old.pdf";
import competitionCode from "../../assets/files/NWACCCompetitionCode_Old.pdf";
import showNShine from "../../assets/files/NWACCShowNShine_Old.pdf";
import judgesSheet from "../../assets/files/JudgesBriefingSheet.pdf";
import byLaws from "../../assets/files/ByLaws.pdf";
import constitution from "../../assets/files/Constitution.pdf";
import contactUs from "../../assets/files/ContactUs.pdf";
import expense from "../../assets/files/ExpenseReimbursementForm.pdf";
import dave from "../../assets/images/DaveK.jpg";
import rob from "../../assets/images/RobS.jpg";
import don from "../../assets/images/DonG.jpg";
import arthur from "../../assets/images/ArthurG.jpg";
import ken from "../../assets/images/KenJ.jpg";
import robs from "../../assets/images/RobTrophy.jpg";
import group from "../../assets/images/group grid.jpg";
import rsbv from "../../assets/images/RSBV.jpg";
import greenvette from "../../assets/images/GreenVette.jpg";
import miket from "../../assets/images/miket.jpg";
import adamgrid from "../../assets/images/adamgrid.jpg";
import bert from "../../assets/images/bert.jpg";
import joez06 from "../../assets/images/joezo6.jpg";
import timgrid from "../../assets/images/timgrid.jpg";
import firsttime from "../../assets/images/firsttime.jpg";
import lsfest from "../../assets/images/lsfest.jpg";
import lsgrid from "../../assets/images/lsgrid.jpg";
import kyle from "../../assets/images/kyle.jpg";
import adamridge from "../../assets/images/adamridge.jpg";
import sandersonax from "../../assets/images/Sanderson AX.jpg";
import JonN from "../../assets/images/JonN.jpg";


const Strings = {
  pdfDownload: "Download PDF",
  people: "Notable People",
  officersString: "Officers",
  committeesString: "Committees",
  header: {
    label: `header`,
    content: `Northwest Association of Corvette Clubs`,
  },
  introduction: {
    label: `introduction`,
    content: `Founded in 1972 to unite Corvette clubs across the Pacific Northwest, 
    the Northwest Association of Corvette Clubs (NWACC) is dedicated to bringing Corvette enthusiasts together
    —whether through local clubs or as members at large.. 
    Each season, NWACC hosts a minimum five of the most engaging and affordable autocross events in the region. 
    Our mission is to grow the community, elevate the quality of Corvette events, and share our passion for the drive.
        `,
  },
  officers: [
    {
      title: "President",
      name: "Arthur Green",
      phone: "253-846-6211",
      email: "ajgreen40@comcast.net",
      picture: arthur,
      index: 0,
    },
    {
      title: "Vice President",
      name: "Rob Spring",
      phone: "360-771-9418",
      email: "robmx29@gmail.com",
      picture: rob,
      index: 1,
    },
    {
      title: "Secretary",
      name: "Ken Jones",
      phone: "425-345-4374",
      email: "vintageracer@att.net",
      picture: ken,
      index: 2,
    },
    {
      title: "Treasurer",
      name: "Dave Kaiser",
      phone: "503-784-3858",
      email: "davekaiser56@gmail.com",
      picture: dave,
      index: 3,
    },
  ],
  committees: [
    {
      title: "Autocross Chair",
      name: "Rob Spring",
      phone: "360-771-9418",
      email: "robmx29@gmail.com",
      picture: robs,
      index: 0,
      
    },

    {
      title: "Insurance Chair",
      name: "Dave Kaiser",
      phone: "503-784-3858",
      email: "davekaiser56@gmail.com",
      picture: dave,
      index: 1,
      
    },
    {
      title: "Member at Large Rep.",
      name: "Don Goff",
      phone: "253-350-6616",
      email: "dgoff15@gmail.com",
      picture: don,
      index: 2,
      
    },
        //{
      //title: "Car Show Chair",
      //name: "Open",
      //phone: "",
      //email: "",
      //picture: placeHolder,
      //index: 3,
    //},
  ],
  importantDocuments: [
    {
      name: "Constitution",
      url: constitution,
      index: 0,
    },
    {
      name: "By-Laws",
      url: byLaws,
      index: 1,
    },
    {
      name: "Expense Reimbursement Form",
      url: expense,
      index: 2,
    },
  ],
  autocross: {
    pageStrings: {
      header: "Autocross",
      documentsHeader: "Rules & Reference Documents",
      eventsHeader: "2027 Autocross Schedule",
      registrationNote: "Registration opens February 10th, 2027 at 12:00 PM PST.",
      howItWorksHeader: "How Autocross Works & Our Venue",
      videoUrl: "https://www.youtube.com/embed/I3188_JxtiM?autoplay=1&mute=1&controls=0&playsinline=1",
      howItWorksIntro:
        "Autocross is a safe, low-pressure, timed precision driving competition where you navigate a technical course laid out with traffic cones—one car on course at a time against the clock. Whether you drive a daily-driver, Corvette, or a track-prepped build, you get maximum seat time, friendly coaching from experienced drivers, and zero wheel-to-wheel contact risk. Even if you don't drive a Corvette, you can still participate in our events and enjoy the camaraderie of the Corvette community, we welcome you to come join the fun.",
      venueHighlight:
        "We run at the premier autocross facility in Washington and Oregon: the massive abandoned runway at Sanderson Airfield in Shelton, WA. Its wide-open asphalt expanse lets us design fun, flowing, safe courses with generous runoff.",
      feesHeader: "2027 Entry Fees & Membership",
      feesNote:
        "Not part of a local NWACC club? Join as a Member-at-Large for $35/year and save $10 on every single event—paying for itself in just four events!",
    },
    entryFees: [
      {
        tier: "NWACC Club / Member-at-Large",
        price: "$55",
        detail: "Per event entry fee",
        index: 0,
      },
      {
        tier: "Non-Member Entry",
        price: "$65",
        detail: "Per event entry fee (open to all drivers)",
        index: 1,
      },
      {
        tier: "Member-at-Large Annual Dues",
        price: "$35 / yr",
        detail: "Includes $10 off every event entry fee",
        index: 2,
      },
    ],
    eventsTable: {},
     weekendNote:
      "Make it a full motorsport weekend! Our friends at Viper Club NW host an autocross every Saturday right before our Sunday events—come out for a full weekend of driving and camaraderie.",
    eventsList: [
      {
        date: "May 9, 2027 (Sun)",
        name: "Event #1",
        location: "Sanderson Field, Shelton, Wa.",
        index: 0,
      },
      {
        date: "June 6, 2027 (Sun)",
        name: "Event #2",
        location: "Sanderson Field, Shelton, Wa.",
        index: 1,
      },
      {
        date: "July 11, 2027 (Sun)",
        name: "Event #3",
        location: "Sanderson Field, Shelton, Wa.",
        index: 2,
      },
      {
        date: "August 15, 2027 (Sun)",
        name: "Event #4",
        location: "Sanderson Field, Shelton, Wa.",
        index: 3,
      },
      {
        date: "September 12, 2027 (Sun)",
        name: "Event #5",
        location: "Sanderson Field, Shelton, Wa.",
        index: 4,
      },
    ],
    eventsScoringTables: {},
    historicalScoringTables: [],
    documents: [
      {
        name: "Competition Code",
        url: competitionCode,
        index: 0,
      },
      {
        name: "Speed Event Guidelines",
        url: speedEventGuidelines,
        index: 1,
      },
    ],
  },
  membership: {
    pageStrings: {
      header: "Clubs Membership",
    },
    documents: [
      {
        name: "NWACC - Just what is it?",
        url: justWhatIsIt,
        index: 0,
      },
      {
        name: "Advantages of being an NWACC Club Member",
        url: advantageOfClubMembership,
        index: 1,
      },
      {
        name: "Clubs Membership Cost",
        url: costToBelong,
        index: 2,
      },
      {
        name: "Membership List",
        url: membershipList,
        index: 3,
      },
      {
        name: "Contact Us",
        url: contactUs,
        index: 4,
      },
    ],
  },
  showNShine: {
    pageStrings: {
      header: "Competition Code",
      eventsHeader: "Competition Code",
      //participants: "Participants",
      //judges: "Judges",
    },
    documents: [
      {
        name: "Competition Code",
        url: competitionCode,
        index: 0,
      },
    ],
    adminDocuments: [
      //{
        //name: "NWACC Show-n-Shine Program and Policies",
       // url: showNShine,
        //index: 0,
      //},
      //{
       // name: "NWACC Shine-n-Show Judging Sheet",
       // url: judgesSheet,
       // index: 1,
      //},
    ],
  },
  pages: [
    { name: "Home", path: "/", index: 0 },
    { name: "Autocross", path: "/autocross", index: 1 },
    { name: "Media", path: "/media", index: 2 },
    { name: "Competition Code", path: "/competitioncode", index: 3 },
    { name: "Clubs Membership", path: "/membership", index: 4 },
    { name: "Important Documents", path: "/importantdocuments", index: 5 },
    { name: "External Links", path: "/externallinks", index: 6 },
    // TODO: Create page
    // {
    //   name: "In Memoriam",
    //   path: "http://nwacconline.com/In%20Memoriam.html",
    //   index: 5,
    // },
  ],
  media: {
    header: "Event Media & Videos",
    galleriesHeader: "Recent Event Photo Galleries",
    galleries2Header: "Photos away from Autocross Events",
    videosHeader: "In-Car & Roof-Cam Videos",
    galleries: [
      {
        title: "Sanderson Airfield Autocross Highlights",
        subtitle: "Action from the runway course in Shelton, WA",
        photos: [
          {
            src: group,
            caption: "Sanderson Airfield Autocross 2026.",
            index: 0,
          },
          {
            src: joez06,
            caption: "Sanderson Airfield Autocross 2026.",
            index: 1,
          },
          {
            src: timgrid,
            caption: "Sanderson Airfield Autocross 2026.",
            index: 2,
          },
          {
            src: firsttime,
            caption: "First time driving autocross.",
            index: 3,
          },
          {src: sandersonax,
           caption: "Autocross in Action at Sanderson Airfield.",
          index: 4,}
        ],
        index: 0,
      },
      {
        title: "NWACC Autocross Is open to all cars, not just Corvettes",
        subtitle: "Open-class & guest cars joining us on the Sanderson Airfield runway",
        photos: [
          {
            src: greenvette,
            caption: "It's on the lift before it's on the track.",
            index: 0,
          },
          {
            src: adamgrid,
            caption: "The Grid.",
            index: 1,
          },
          {
            src: bert,
            caption: "Free Rides!",
            index: 2,
          },
          {
            src: kyle,
            caption: "Kyle's smile says it all.",
            index: 3,
          }

        ],
        index: 1,
      },
    ],
    videos: [
      {
        title: "Roof-Cam POV Run – Sanderson Field June 2026",
        description: "Full lap view navigating the technical slaloms and sweepers.",
        embedUrl: "https://www.youtube.com/embed/H2mnQekg2Nk",
        index: 0,
      },
      {
        title: "Roof-Cam 2 POV Run – Sanderson Field July 2026",
        description: "Same Car Different Course - Full lap view.",
        embedUrl: "https://www.youtube.com/embed/CbXswYLyy5Q",
        index: 1,
      },
      {
        title: "Jon Nidermayer – Sanderson Field 2026",
        description: "Camaro - Full lap view.",
        embedUrl: "https://www.youtube.com/embed/rlJ2tnYxXD4",
        index: 2,
      },
    ],
    galleries2: [
      {
        title: "Away from the Autocross",
        subtitle: "Corvettes in other action.",
        photos: [
          {
            src: rsbv,
            caption: "Showing off.",
            index: 0,
          },
          {
            src: robs,
            caption: "The Rewards of a Great Run at Buttonwillow Raceway 2026.",
            index: 1,
          },
          {
            src: JonN,
            caption: "Member At Large - Jon, at Optima 2026 Spring Mountain Raceway.",
            index: 2,
          },
          {
            src: rob,
            caption: "Ready for a great day on course, Buttonwillow Raceway 2026.",
            index: 3,
          },
          {
            src: miket,
            caption: "Mike T. and his C6 Z06 at The Ridge Raceway 2026.",
            index: 4,
          },
          {
            src: adamridge,
            caption: "Adam pushing his Miata at The Ridge Raceway 2026.",
            index: 5,
          },
          {
            src: lsfest,
            caption: "LS Fest 2026.",
            index: 6,
          },
          {
            src: lsgrid,
            caption: "The Grid at LS Fest 2026.",
            index: 7,
          },
        ],
        index: 0,
      },
    ],
  },
  scoreKeeper: {
    label: "Scorekeeper Registration",
    url: "https://scorekeeper.wwscc.org/register/nwacc2020/events",
  },
  facebook: {
    label: "Facebook",
    url: "https://www.facebook.com/groups/207888470635",
  },
  externalLinks: {
    nwaccClubs: {
      header: "NWACC Clubs",
      links: [
        {
          name: "Corvette Marque Club of Seattle",
          url: "https://www.corvettemarqueclub.com/",
          index: 0,
        },
        {
          name: "Rose City Corvettes",
          url: "https://www.rosecitycorvettes.org/",
          index: 1,
        },
        {
          name: "Corvettes de Olympia",
          url: "https://cdeo.clubexpress.com/",
          index: 2,
        },
        {
          name: "Corvettes Unlimited of Bellingham",
          url: "https://corvettesunlimitedbham.com/",
          index: 3,
        },
      ],
    },
    otherWesternClubs: {
      header: "Other Western US Corvette Clubs",
      links: [
        {
          name: "Majestic Glass Corvette Club",
          url: "http://majesticglass.org/",
          index: 0,
        },
        {
          name: "Yakima Valley Vettes",
          url: "http://www.yakimavalleyvettes.com/",
          index: 1,
        },
        {
          name: "Anchorage Corvette Association",
          url: "https://www.alaskacorvette.com/",
          index: 2,
        },
        {
          name: "Spokane Corvette Club",
          url: "https://www.spokanecorvetteclub.org/",
          index: 3,
        },
        {
          name: "Tacoma Corvette Club",
          url: "https://www.tacomacorvette.com/",
          index: 4,
        },
        {
          name: "Cascade Corvette Club",
          url: "https://cascadecorvetteclub.com/",
          index: 5,
        },
      ],
    },
    canadianClubs: {
      header: "Canadian Corvette Clubs",
      links: [
        {
          name: "British Columbia Corvette Club",
          url: "https://www.bccorvetteclub.ca/",
          index: 0,
        },
        {
          name: "Victoria Corvette Club",
          url: "https://www.victoriacorvetteclub.org/home.html",
          index: 1,
        },
        {
          name: "Riverside Corvette Club",
          url: "http://www.riversidecorvetteclub.org/",
          index: 2,
        },
        {
          name: "Kelowna Corvette Club",
          url: "https://www.kelownacorvetteclub.com/",
          index: 4,
        },
      ],
    },
    internationalClubs: {
      header: "International Corvette Clubs",
      links: [
        {
          name: "Corvette Club Sweden",
          url: "https://clubcorvette.se/index.html",
          index: 0,
        },
        {
          name: "Corvettes of Melbourne Australia",
          url: "https://corvettesofmelbourne.com/",
          index: 1,
        },
        {
          name: "Corvette Club of Poland",
          url: "http://www.corvette.pl/",
          index: 2,
        },
        {
          name: "Corvette Club of the UK",
          url: "https://www.corvetteclub.org.uk/",
          index: 3,
        },
        {
          name: "Czech Corvette Club",
          url: "http://www.corvette.cz/",
          index: 4,
        },
        {
          name: "Corvette Club of South Africa",
          url: "http://www.corvette.co.za/",
          index: 5,
        },
      ],
    },
    forums: {
      header: "Forums",
      links: [
        {
          name: "Corvette Forum",
          url: "https://www.corvetteforum.com/",
          index: 0,
        },
        {
          name: "ZR1 Net",
          url: "https://www.zr1.net/",
          index: 1,
        },
        {
          name: "Corvette Action Center",
          url: "https://www.corvetteactioncenter.com/",
          index: 2,
        },
        {
          name: "The Vette Net",
          url: "https://www.andysautosport.com/auto_parts/chevrolet_corvette.html",
          index: 3,
        },
      ],
    },
    registries: {
      header: "Registries",
      links: [
        {
          name: "C5 Registry",
          url: "http://www.c5registry.com/",
          index: 0,
        },
        {
          name: "Grand Sport Registry",
          url: "https://www.grandsportregistry.com/",
          index: 1,
        },
      ],
    },
    organizations: {
      header: "Organizations",
      links: [
        {
          name: "National Corvette Museum",
          url: "https://www.corvettemuseum.org/",
          index: 0,
        },
        {
          name: "NRCS",
          url: "https://www.ncrs.org/",
          index: 1,
        },
        {
          name: "SCCA",
          url: "https://www.scca.com/",
          index: 2,
        },
        {
          name: "SCCA - Pacific Northwest Region",
          url: "https://nwr-scca.org/",
          index: 3,
        },
        {
          name: "Canadian Council of Corvette Clubs",
          url: "https://www.bishop.ab.ca/cccc/",
          index: 4,
        },
      ],
    },
    magazines: {
      header: "Magazines",
      links: [
        {
          name: "Corvette Fever",
          url: "https://alancolvin.com/corvette-fever-magazine/",
          index: 0,
        },
        {
          name: "Vette Magazine",
          url: "https://www.corvette-mag.com/",
          index: 1,
        },
        {
          name: "Corvette Magazine",
          url: "https://www.corvettemagazine.com/",
          index: 2,
        },
        {
          name: "Vette Vues",
          url: "https://vette-vues.com/",
          index: 3,
        },
      ],
    },
    other: {
      header: "Other",
      links: [
        {
          name: "Corvette - Chevrolet's Official Web Site",
          url: "https://www.chevrolet.com/performance/corvette/z06",
          index: 0,
        },
        {
          name: "A Timeline for the Corvette",
          url: "https://www.caranddriver.com/features/g22035705/fully-vetted-the-visual-history-of-the-chevrolet-corvette/",
          index: 1,
        },
      ],
    },
    racing: {
      header: "Racing",
      links: [
        {
          name: "Corvette Racing",
          url: "https://corvetteracing.com/",
          index: 0,
        },
      ],
    },
  },
}

export default Strings;
