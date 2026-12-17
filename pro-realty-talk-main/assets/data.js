/* Property data. To add a listing, copy one block, give it a new id and edit the fields.
   images: file names inside the BASE folder. video: optional full URL. lakh: price in lakh (null if not a total price). */
var IMG_BASE = "https://prorealtytalk.com/media/properties/images/";

var PROPERTIES = [
  {
    id: 25, name: "Eldeco Trinity", type: "Apartment",
    status: "Price lists supplied", featured: true,
    price: "Price on request", lakh: null,
    short: "Gomti Nagar Extension, Lucknow", address: "Gomti Nagar Extension, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/eldeco-trinity.jpg"],
    imageAlts: ["Eldeco Trinity tower illustration from the client-shared brochure"],
    galleryNote: "Illustrative artwork from the client-shared brochure.",
    description: "Eldeco Trinity is a residential project in Gomti Nagar Extension, Lucknow. The brochure lists 3 and 4 BHK residences, including plans with servant rooms and select study layouts. The supplied Faith, Harmony and Wisdom price lists are dated 12 October 2026; confirm current prices, charges and availability before booking.",
    projectFacts: [
      { label: "Developer shown in brochure", value: "Eldeco Inception Buildtech Private Limited" },
      { label: "Location", value: "Gomti Nagar Extension, Lucknow" },
      { label: "RERA number shown in brochure", value: "UPRERAPRJ787868" },
      { label: "Project land area", value: "12,541.4 sq. m. (approximately 3.09 acres), as stated in the brochure" },
      { label: "Configurations", value: "3 and 4 BHK; select plans include a servant room and study" },
      { label: "Area range in supplied price lists", value: "2,245–3,461 sq. ft. total area, depending on plan" },
      { label: "Price-list date", value: "12 October 2026" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Eldeco Trinity brochure",
        url: "assets/documents/Eldeco_Trinity_Brochure.pdf"
      },
      {
        label: "Faith price list",
        title: "Eldeco Trinity · Faith · 12 October 2026",
        url: "assets/documents/Eldeco_Trinity_Faith_Price_List_October_2026.pdf"
      },
      {
        label: "Harmony price list",
        title: "Eldeco Trinity · Harmony · 12 October 2026",
        url: "assets/documents/Eldeco_Trinity_Harmony_Price_List_October_2026.pdf"
      },
      {
        label: "Wisdom price list",
        title: "Eldeco Trinity · Wisdom · 12 October 2026",
        url: "assets/documents/Eldeco_Trinity_Wisdom_Price_List_October_2026.pdf"
      }
    ],
    documentNote: "Prices and availability can change. Verify current terms and approvals with the developer before booking."
  },
  {
    id: 24, name: "Eldeco Solano Gardens", type: "Bungalow",
    status: "Price lists supplied", featured: true,
    price: "Price on request", lakh: null,
    short: "New Jail Road, Lucknow", address: "New Jail Road, Lucknow",
    beds: null, baths: null, sqft: null,
    images: [
      "assets/images/new-projects/eldeco-solano-gardens.jpg",
      "assets/images/new-projects/solano-gardens-layout.jpg",
      "assets/images/new-projects/solano-gardens-specifications.jpg"
    ],
    imageAlts: [
      "Eldeco Solano Gardens brochure cover",
      "Client-shared Eldeco Solano Gardens layout image",
      "Client-shared Eldeco Solano Gardens specifications and site-plan image"
    ],
    galleryNote: "Brochure artwork and client-shared plan/specification images are illustrative; confirm current plans with the developer.",
    description: "Eldeco Solano Gardens is a villa and duplex-home development on New Jail Road, Lucknow. The supplied brochure lists RERA registration UPRERAPRJ416310/01/2026 and a launch date of 6 January 2026. Client materials include floor plans and block-wise C and E price lists dated 22 June 2026; confirm current prices and availability.",
    projectFacts: [
      { label: "Location", value: "New Jail Road, Lucknow" },
      { label: "Development", value: "Villas and duplex homes" },
      { label: "RERA number shown in brochure", value: "UPRERAPRJ416310/01/2026" },
      { label: "Launch date shown in brochure", value: "6 January 2026" },
      { label: "Price-list date", value: "22 June 2026 · C and E blocks" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Eldeco Solano Gardens brochure",
        url: "assets/documents/Eldeco_Solano_Gardens_Brochure.pdf"
      },
      {
        label: "Floor plans",
        title: "Eldeco Solano Gardens floor plans · Set 1",
        url: "assets/documents/Eldeco_Solano_Gardens_Floor_Plans_1.pdf"
      },
      {
        label: "Floor plans",
        title: "Eldeco Solano Gardens floor plans · Set 2",
        url: "assets/documents/Eldeco_Solano_Gardens_Floor_Plans_2.pdf"
      },
      {
        label: "C Block price list",
        title: "Eldeco Solano Gardens · C Block · 22 June 2026",
        url: "assets/documents/Eldeco_Solano_Gardens_C_Block_Price_List_June_2026.pdf"
      },
      {
        label: "E Block price list",
        title: "Eldeco Solano Gardens · E Block · 22 June 2026",
        url: "assets/documents/Eldeco_Solano_Gardens_E_Block_Price_List_June_2026.pdf"
      }
    ],
    documentNote: "The supplied price lists are dated June 2026. Verify current prices, taxes and availability before booking."
  },
  {
    id: 23, name: "Aspire by Esquare Homes", type: "Apartment",
    status: "Details on request", featured: true,
    price: "Price on request", lakh: null,
    short: "Gomti Nagar Extension, Lucknow", address: "Aspire, Bharawara STP Road, Gomti Nagar Extension, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/aspire-esquare-homes.jpg"],
    imageAlts: ["Aspire by Esquare Homes residential building illustration"],
    galleryNote: "Illustrative project image from the client-shared brochure.",
    description: "Aspire by Esquare Homes is a gated residential apartment project on Bharawara STP Road in Gomti Nagar Extension, Lucknow. The brochure lists 3 BHK apartments in 2- and 3-toilet layouts, with super areas from 1,192 to 1,465 sq. ft. It also describes a clubhouse, gym, kids’ play area, superstore, green space, three-tier security and 24-hour power backup.",
    projectFacts: [
      { label: "Developer shown in brochure", value: "Esquare Homes" },
      { label: "Location", value: "Bharawara STP Road, Gomti Nagar Extension, Lucknow" },
      { label: "RERA number shown in brochure", value: "UPRERAPRJ450329" },
      { label: "Configurations", value: "3 BHK, 2T and 3T layouts" },
      { label: "Super area", value: "1,192–1,465 sq. ft., depending on layout" },
      { label: "Amenities listed", value: "Clubhouse, gym, kids’ play area, superstore, green space, three-tier security and 24-hour power backup" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Aspire by Esquare Homes",
        url: "assets/documents/Aspire_by_Esquare_Homes_Brochure.pdf"
      }
    ],
    documentNote: "The brochure states that plans and specifications may be amended. Verify current details and availability with the developer."
  },
  {
    id: 22, name: "Aashrayam Phase 2", type: "Township",
    status: "Price list expired", featured: true,
    price: "Price on request", lakh: null,
    short: "Bell, near Mohanlal Ganj, Lucknow", address: "Bell, near Mohanlal Ganj, Gosainganj, Lucknow",
    beds: null, baths: null, sqft: null,
    images: [
      "assets/images/new-projects/ashrayam-phase-2.jpg",
      "assets/images/new-projects/ashrayam-phase-2-layout.jpg",
      "assets/images/new-projects/ashrayam-phase-2-technical-plan.jpg"
    ],
    imageAlts: [
      "Aashrayam Phase 2 brochure cover",
      "Client-shared Aashrayam Phase 2 colour layout map",
      "Client-shared Aashrayam Phase 2 technical layout plan"
    ],
    galleryNote: "Brochure artwork and client-shared layout images; plans are subject to change.",
    description: "Aashrayam Phase 2 by Agrasheel Infra is presented in the supplied brochure as a vacation-themed township. Its layout drawing lists 202 residential plots. The supplied price plan lists a basic sale price of ₹6,400 per sq. ft. and 37 plots open for sale, but its stated validity ended on 30 November 2026; contact us for current pricing and availability.",
    projectFacts: [
      { label: "Developer shown in brochure", value: "Agrasheel Infratech Private Limited" },
      { label: "Development", value: "Phase 2 plotted township" },
      { label: "Location", value: "Bell, near Mohanlal Ganj, Gosainganj, Lucknow" },
      { label: "RERA number shown in price plan", value: "UPRERAPRJ538120/07/2026" },
      { label: "Plots shown on layout", value: "202 residential plots" },
      { label: "Supplied price-plan rate", value: "₹6,400 per sq. ft.; list validity ended 30 November 2026" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Aashrayam Phase 2",
        url: "assets/documents/Aashrayam_Phase_2_Brochure.pdf"
      },
      {
        label: "Payment plan",
        title: "Aashrayam Phase 2 rates and payment plan",
        url: "assets/documents/Aashrayam_Phase_2_Payment_Plan.pdf"
      },
      {
        label: "Layout map",
        title: "Aashrayam both-phases layout map",
        url: "assets/documents/Aashrayam_Both_Phases_Layout.pdf"
      }
    ],
    documentNote: "The supplied rate and inventory are from a price plan valid through 30 November 2026. Confirm current pricing and availability before booking."
  },
  {
    id: 17, name: "Rohit Avenue", type: "Apartment",
    status: "Coming soon", featured: true,
    price: "Price on request", lakh: null,
    short: "Gomti Nagar Extension, Lucknow", address: "Gomti Nagar Extension, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/rohit-avenue.png"],
    imageAlts: ["Rohit Avenue premium residences project artwork"],
    description: "Rohit Avenue is an upcoming premium residential project in Gomti Nagar Extension, Lucknow. The supplied launch update lists 1,918 sq. ft. 3 BHK residences in a G+31 tower, 2,392 sq. ft. 3 BHK residences with a servant room and powder room in a G+34 tower, and 2,427 sq. ft. residences with the same configuration in a G+35 tower. The update also describes river views, three-side-open homes, an infinity pool, banquet lawn, gym, yoga spaces, café and restaurant, indoor games and a kids’ play area. Modular kitchens, wardrobes and air conditioning are listed as specifications. Confirm current details and availability with the developer.",
    projectFacts: [
      { label: "Project status", value: "Coming soon" },
      { label: "Location", value: "Gomti Nagar Extension, Lucknow" },
      { label: "3 BHK", value: "1,918 sq. ft. · G+31" },
      { label: "3 BHK + servant + powder", value: "2,392 sq. ft. · G+34" },
      { label: "3 BHK + servant + powder", value: "2,427 sq. ft. · G+35" },
      { label: "Lifestyle", value: "River views, infinity pool, gym, yoga, café, games and kids’ play area" },
      { label: "Specifications", value: "Modular kitchen, modular wardrobes and air conditioning" }
    ],
    documentRequest: true,
    documentNote: "Ask our team for the latest verified brochure and payment plan."
  },
  {
    id: 21, name: "Sanfran Estate Anandam", type: "Bungalow",
    status: "Details on request", featured: true,
    price: "Price on request", lakh: null,
    short: "Location to be confirmed", address: "Location to be confirmed",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/sanfran-anandam.jpg"],
    imageAlts: ["Sanfran Estate Anandam brochure cover"],
    description: "The client-shared brochure presents Anandam as a “Bungalow by the Nature” project by Sanfran Group. The supplied material does not confirm the project location, available configurations, pricing or availability. Contact our team for current details.",
    projectFacts: [
      { label: "Developer shown in brochure", value: "Sanfran Group" },
      { label: "Project", value: "Anandam · Bungalow by the Nature" },
      { label: "RERA number shown in brochure", value: "UPRERAPRJ580591" },
      { label: "Location, pricing and availability", value: "Confirm with the developer" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Sanfran Estate Anandam brochure",
        url: "assets/documents/Sanfran_Estate_Anandam_Brochure.pdf"
      }
    ],
    documentNote: "Project details and availability should be confirmed with the developer before booking."
  },
  {
    id: 20, name: "Pintail Park City", type: "Township",
    status: "Project", featured: true,
    price: "Plots and villas", lakh: null,
    short: "Sultanpur Road, Lucknow", address: "Sultanpur Road, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/pintail-park-city.jpg"],
    imageAlts: ["Aerial artist's impression of Pintail Park City township"],
    galleryNote: "Illustrative project imagery from the client-shared brochure.",
    description: "Pintail Park City is described in the client-shared brochure as an approximately 200-acre integrated township on Sultanpur Road, Lucknow, with plots, villas and other planned uses. The brochure lists RERA registration UPRERAPRJ15457. Confirm current plans, approvals, availability and pricing with the developer.",
    projectFacts: [
      { label: "Developer shown in brochure", value: "Pintail Infracon LLP" },
      { label: "Development", value: "Integrated township" },
      { label: "Project area", value: "Approximately 200 acres, as described in the brochure" },
      { label: "RERA number shown in brochure", value: "UPRERAPRJ15457" },
      { label: "Location", value: "Sultanpur Road, Lucknow" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Pintail Park City brochure",
        url: "assets/documents/Pintail_Park_City_Brochure.pdf"
      },
      {
        label: "Layout plan",
        title: "Pintail Park City layout",
        url: "assets/documents/Pintail_Park_City_Layout.pdf"
      }
    ],
    documentNote: "Images and plans are indicative; confirm current approvals and details with the developer."
  },
  {
    id: 19, name: "BBD Green City · Lotus Court", type: "Apartment",
    status: "Price list supplied", featured: true,
    price: "From ₹61.38 Lakh*", lakh: 61.38,
    short: "New Gomti Nagar, Lucknow", address: "BBD Green City, New Gomti Nagar, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/bbd-lotus-court.jpg"],
    imageAlts: ["BBD Green City Lotus Court 2 and 3 BHK price list"],
    description: "Lotus Court at BBD Green City is listed in the supplied price sheet as offering 2 and 3 BHK apartments. The sheet lists saleable areas of 990 and 1,200 sq. ft. and basic sale prices from ₹61.38 lakh. Pricing is from the client-provided list dated 15 June 2026; confirm current prices, charges and availability before booking.",
    projectFacts: [
      { label: "Project", value: "Lotus Court, BBD Green City" },
      { label: "Configurations", value: "2 and 3 BHK apartments" },
      { label: "Saleable areas", value: "990 sq. ft. and 1,200 sq. ft., as listed" },
      { label: "Price list date", value: "15 June 2026" },
      { label: "Location", value: "New Gomti Nagar, Lucknow" }
    ],
    documents: [
      {
        label: "Price list and payment plan",
        title: "BBD Green City · Lotus Court",
        url: "assets/documents/BBD_Green_City_Lotus_Court_Price_List_Payment_Plan.pdf"
      }
    ],
    documentNote: "*Basic sale price shown in the supplied June 2026 list. Additional charges may apply; verify the latest terms with the developer."
  },
  {
    id: 18, name: "The Lincoln at Grand Omaxe", type: "Apartment",
    status: "Price plan supplied", featured: true,
    price: "Details on request", lakh: null,
    short: "Grand Omaxe, Lucknow", address: "Grand Omaxe, Lucknow",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/lincoln-grand-omaxe.jpg"],
    imageAlts: ["Poolside artist's impression from The Lincoln draft brochure"],
    galleryNote: "Illustrative images from a draft brochure; the completed project may differ.",
    description: "The Lincoln at Grand Omaxe is described in the client-shared material as a residential project in Lucknow. The supplied Tower A price list includes 2 BHK + store and 3 BHK + store layouts; its maximum sale prices are ₹1.57 crore and ₹1.92 crore respectively, before applicable GST. Confirm current prices, charges and availability.",
    projectFacts: [
      { label: "Project", value: "The Lincoln at Grand Omaxe" },
      { label: "RERA number shown in price list", value: "UPRERAPRJ624607/05/2025" },
      { label: "2 BHK + store", value: "1,905 sq. ft. saleable area · maximum sale price ₹1.57 crore" },
      { label: "3 BHK + store", value: "2,330 sq. ft. saleable area · maximum sale price ₹1.92 crore" },
      { label: "Taxes and availability", value: "GST extra; confirm current charges and availability" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "The Lincoln at Grand Omaxe",
        url: "assets/documents/Lincoln_Grand_Omaxe_Draft_Brochure.pdf"
      },
      {
        label: "Price list and payment plan",
        title: "The Lincoln · Tower A",
        url: "assets/documents/Lincoln_Price_List_Payment_Plan.pdf"
      }
    ],
    documentNote: "The brochure is marked as a draft and the supplied price list may change. GST and other applicable charges may be extra."
  },
  {
    id: 16, name: "ELARA", type: "Apartment",
    status: "Coming soon", featured: true,
    price: "Price on request", lakh: null,
    short: "Location to be confirmed", address: "Location to be confirmed",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/elara.png"],
    imageAlts: ["ELARA project artwork with the tagline Stand Apart"],
    description: "The supplied artwork identifies this project as ELARA and uses the tagline “Stand Apart.” Location, configurations, pricing, amenities, developer and availability were not included in the supplied materials. Contact our team for confirmed project information.",
    projectFacts: [
      { label: "Project", value: "ELARA" },
      { label: "Status", value: "Coming soon" },
      { label: "Location and configurations", value: "To be confirmed" }
    ],
    documentRequest: true,
    documentNote: "Ask our team for the latest verified brochure and payment plan."
  },
  {
    id: 15, name: "Purvanchal Royal Atlantis", type: "Apartment",
    status: "Coming soon", featured: true,
    price: "Price on request", lakh: null,
    short: "Location to be confirmed", address: "Location to be confirmed",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/purvanchal-royal-atlantis.svg"],
    imageAlts: ["Purvanchal Royal Atlantis project title artwork"],
    description: "The supplied brochure cover identifies Purvanchal Royal Atlantis by Purvanchal Projects. Location, configurations, pricing, amenities and availability were not included in the supplied materials. Contact our team for confirmed project information.",
    projectFacts: [
      { label: "Developer shown on brochure", value: "Purvanchal Projects" },
      { label: "Status", value: "Coming soon" },
      { label: "Location and configurations", value: "To be confirmed" }
    ],
    documentRequest: true,
    documentNote: "Ask our team for the latest verified brochure and payment plan."
  },
  {
    id: 14, name: "The Royal Retreat", type: "Apartment",
    status: "Coming soon", featured: true,
    price: "Price on request", lakh: null,
    short: "Location to be confirmed", address: "Location to be confirmed",
    beds: null, baths: null, sqft: null,
    images: ["assets/images/new-projects/royal-retreat.svg"],
    imageAlts: ["The Royal Retreat project title artwork"],
    description: "The supplied attachment identifies a project brochure titled The Royal Retreat. Location, configurations, pricing, amenities, developer and availability were not included in the supplied materials. Contact our team for confirmed project information.",
    projectFacts: [
      { label: "Project", value: "The Royal Retreat" },
      { label: "Status", value: "Coming soon" },
      { label: "Location and configurations", value: "To be confirmed" }
    ],
    documentRequest: true,
    documentNote: "Ask our team for the latest verified brochure and payment plan."
  },
  {
    id: 13, name: "Akasa Elite", type: "Plot",
    price: "₹4,500 / sq.ft", lakh: null,
    short: "Jaitikhera, Lucknow", address: "Jaitikhera, Lucknow",
    beds: null, baths: null, sqft: null,
    images: [
      "Akasa_elite_img_f7CYcSA.webp",
      "assets/images/akasa-elite/akasa-elite-entry-drive.jpg",
      "assets/images/akasa-elite/akasa-elite-aerial-view.jpg",
      "assets/images/akasa-elite/akasa-elite-entry-portal.jpg",
      "assets/images/akasa-elite/akasa-elite-landscaped-walkway.jpg",
      "assets/images/akasa-elite/akasa-elite-pool-concept.jpg"
    ],
    imageAlts: [
      "Akasa Elite project image",
      "Artist's impression of a landscaped entrance drive",
      "Artist's impression of the Akasa Elite township from above",
      "Artist's impression of a residential entrance portal",
      "Artist's impression of a landscaped walkway",
      "Illustrative pool scene shown in the Akasa Elite brochure"
    ],
    galleryNote: "Concept renderings from the project brochure; the completed development may differ.",
    video: null,
    description: "Akasa Elite is a gated residential plotted township in Jaitikhera, Lucknow, developed by Akasa Earth Developers Private Limited. Project information provided for this listing describes a development of over 10 acres with 122 residential plots. The project is under construction; possession is estimated for April 2030.",
    projectFacts: [
      { label: "Developer", value: "Akasa Earth Developers Private Limited" },
      { label: "Development type", value: "Gated residential plotted township" },
      { label: "Project area", value: "Over 10 acres" },
      { label: "Total plots", value: "122 residential plots" },
      { label: "Project status", value: "Under construction" },
      { label: "Launch", value: "April 2025" },
      { label: "Estimated possession", value: "April 2030" }
    ],
    documents: [
      {
        label: "Project brochure",
        title: "Akasa Elite brochure",
        url: "assets/documents/Akasa_Elite_Brochure.pdf"
      },
      {
        label: "Price list",
        title: "Revised price list · ₹4,500 / sq.ft",
        url: "assets/documents/Akasa_Elite_Revised_Price_List.pdf"
      }
    ],
    documentNote: "Price shown is from the client-supplied revised list. Confirm current prices, charges and plot availability before booking."
  },
  {
    id: 9, name: "Sahu Pearl", type: "Flat",
    price: "₹63 Lakh", lakh: 63,
    short: "Sultanpur Road (NH-56)", address: "Sultanpur Road (NH-56), near Purvanchal Expressway",
    beds: 2, baths: 2, sqft: 660,
    description: "Sahu City Pearl brings premium 2 and 3 BHK apartments to Sultanpur Road (NH-56), near the Purvanchal Expressway. The project is promoted for its spacious layouts, modern amenities and convenient regional connectivity. This listing is for a 2 BHK apartment; confirm current availability, specifications and charges before booking.",
    images: ["Screenshot_2026-06-07_153213.png", "WhatsApp_Image_2026-06-07_at_15.28.32_1.jpeg", "WhatsApp_Image_2026-06-07_at_15.28.32.jpeg"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "Sahu City Pearl brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/Pearl_new_Brochure_Final_Without_NumberC2C_11zon.pdf"
      },
      {
        label: "Payment plan",
        title: "Sahu Pearl price list and payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/Price_List__Payment_plan_4.pdf"
      }
    ]
  },
  {
    id: 8, name: "Timeless by YTT", type: "Apartment",
    price: "₹1 Cr – 1.15 Cr", lakh: 100,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 3, baths: 3, sqft: 1649,
    description: "TIMELESS is a residential development in Lucknow offering thoughtfully designed 3 BHK apartments within an integrated township. The project features a 33,325 sq. ft. clubhouse, lifestyle amenities, three-tier security and landscaped green spaces. It is promoted for connectivity to the International Airport, IT City, Palassio Mall, Medanta Hospital and the International Cricket Stadium. Confirm current specifications, availability and charges with the developer.",
    images: ["Screenshot_2026-06-06_161740.png", "Screenshot_2026-06-06_162141.png", "Screenshot_2026-06-06_163103.png"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "TIMELESS by YTT brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/brochure_with_rera_number_online.pdf"
      },
      {
        label: "Payment details",
        title: "TIMELESS by YTT payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/124996.pdf"
      }
    ]
  },
  {
    id: 7, name: "Sapphire Imperial Estate", type: "Apartment",
    price: "₹1.18 Cr", lakh: 118,
    short: "Kasimpur Biruha, Sultanpur Highway",
    address: "Imperial Estates by Sapphire, Kasimpur Biruha & Kabirpur, Lucknow–Sultanpur National Highway, Lucknow – 226501",
    beds: 3, baths: 2, sqft: 1850,
    description: "Sapphire Imperial Estate is presented as a modern residential township with green surroundings and infrastructure. This listing is for a 3-bedroom, 2-bathroom apartment of 1,850 sq. ft. at Imperial Estates by Sapphire, near the Lucknow–Sultanpur National Highway. Verify specific amenities, nearby facilities, availability and current pricing with the developer.",
    images: ["WhatsApp_Image_2026-05-22_at_18.52.43.jpeg", "WhatsApp_Image_2026-05-22_at_18.52.44.jpeg", "WhatsApp_Image_2026-05-22_at_18.52.46.jpeg"],
    video: "https://prorealtytalk.com/media/properties/videos/WhatsApp_Video_2026-05-22_at_18.47.46.mp4",
    documents: [
      {
        label: "Project brochure",
        title: "Sapphire Imperial Estate brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/Imperial_Estates_Brochure_White_Theme_Mobile_Versiom.pdf"
      },
      {
        label: "Price list",
        title: "Imperial Estates price list",
        url: "https://prorealtytalk.com/media/properties/payment_details/Imperial_Estates_Price_List.pdf"
      }
    ]
  },
  {
    id: 6, name: "YTT Project Life and Joy", type: "Flat",
    price: "₹68 Lakh", lakh: 68,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 2, baths: 2, sqft: 1036,
    description: "YTT Project Life and Joy is a 2-bedroom, 2-bathroom apartment of 1,036 sq. ft. in Pintal Park City on Sultanpur Road, Lucknow. The listing currently shows an asking price of ₹68 lakh. Contact Pro Realty Talk to confirm availability, specifications, amenities and the latest payment schedule.",
    images: ["Screenshot_2026-05-22_182159.png", "Screenshot_2026-05-22_182319.png", "Screenshot_2026-05-22_182345.png", "Screenshot_2026-05-22_182436.png"], video: null,
    documents: [
      {
        label: "Project brochure",
        title: "YTT Project Life and Joy brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/LJ_Final_with_RERA_no.pdf"
      }
    ],
    documentNote: "A payment plan was not available on the published listing. Request the latest verified payment details before booking."
  },
  {
    id: 5, name: "DPS Palladio", type: "Apartment",
    price: "₹1.19 Cr", lakh: 119,
    short: "Pintal Park City, Sultanpur Road", address: "Pintal Park City, Sultanpur Road, Lucknow",
    beds: 3, baths: 3, sqft: 1650,
    description: "DPS Palladio is a residential project in Pintail Park City on Sultanpur Road, Lucknow, offering 2, 3 and 4 BHK apartments. The project is promoted for its modern amenities, green surroundings and connectivity. This listing is for a 3 BHK apartment of 1,650 sq. ft.; confirm current availability, specifications and charges before booking.",
    images: [
      "Screenshot_2026-05-14_145949.png",
      "assets/images/dps-palladio/dps-palladio-exterior-night.jpg",
      "assets/images/dps-palladio/dps-palladio-pool-concept.jpg",
      "assets/images/dps-palladio/dps-palladio-courtyard-concept.jpg"
    ],
    imageAlts: [
      "DPS Palladio listing image",
      "Brochure rendering of DPS Palladio residential towers at night",
      "Brochure rendering of the residential pool and landscaped courtyard",
      "Brochure rendering of residential towers and landscaped grounds"
    ],
    galleryNote: "The brochure images are concept renderings; the completed project may differ.",
    video: null,
    documents: [
      {
        label: "Project brochure",
        title: "DPS Palladio brochure",
        url: "https://prorealtytalk.com/media/properties/brochures/NEW_5DPS__BROCHURE.pdf"
      },
      {
        label: "Payment plan",
        title: "DPS Palladio payment plan",
        url: "https://prorealtytalk.com/media/properties/payment_details/Payment_Plan_03.03.2025_1.pdf"
      }
    ]
  }
];
