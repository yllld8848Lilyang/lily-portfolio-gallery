// English copy keyed to the IDs in 前期参考/素材核对/data.js.
// Dates, order, group membership and destination URLs come from that file.
window.portfolioEnglish = {
  education: [
    {title:'University of Leeds', role:'MSc in International Marketing Management'},
    {title:'Zhejiang University of Water Resources and Electric Power', role:'Bachelor’s degree in Human Resource Management'}
  ],
  companyContext: {"insightloop":["Wuyou Media","A Chinese creator-management and digital media company. Xiao U is its in-house AI tool for content teams; InsightLoop is the separate feedback tool I built to help improve it."],"wuyou":["Wuyou Media","A Chinese creator-management and digital media company that works with online creators and brands on content production and commercial partnerships."],"didi":["DiDi / Xiaoju Charging","DiDi is a Chinese mobility platform best known for ride-hailing. Xiaoju Charging is its electric-vehicle charging business in China."],"zeekr":["Zeekr / Lynk & Co","Zeekr is a Chinese premium electric car brand in the Geely group. This event was for Lynk & Co, another automotive brand in the group."],"xingyao":["Xingyao Group","A Chinese fire-safety products business. My e-commerce team promoted portable fire extinguishers for home and car use."],"rush":["Rush","A Chinese travel and outdoor activities platform that organises group trips. My work combined trip promotion, community coordination and leading groups."],"biskery":["The Biskery","A bakery in Leeds, UK, that makes personalised biscuits, including biscuits printed with customers’ photographs."],"fusion":["FUSION UGC Studio","A four-person student team at the University of Leeds, not a commercial agency. We made social videos about everyday products and for a local business."]},
  works: {
    insightloop: {
      title: "InsightLoop",
      star: [
        ["Situation", "Feedback was easy to collect but hard to follow up", "At Wuyou Media, writers, editors and designers used the internal AI tool Xiao U to analyse videos, draft scripts and create posters. The team started with Wenjuanxing for writing surveys and collecting responses. Some reports came with screenshots in Feishu. Operations then reviewed the feedback by hand. After a release, it was hard to check with the original reporter whether the change helped."],
        ["Task", "Connect research to product decisions", "I organised feedback on Xiao U and wanted the team to see what kept coming up, what to fix first, and who could verify a change after release. I designed and built InsightLoop independently to support that work."],
        ["Action", "Show the evidence and let operators change the ranking", "I connected survey drafting, Feishu distribution, source review, backlog ranking and targeted follow-ups. Operators could inspect reports and change the order. For example, slow analysis and the inability to process videos in parallel were tracked separately. If the original reporter still had a problem, the same item went back into the backlog."],
        ["Result", "At least three rounds in about a month", "During my internship, my mentor and I ran at least three rounds of surveys and follow-ups over about a month. The workflow linked earlier reports to their follow-up outcomes so the team could see what still needed work. The public walkthrough does not connect to company systems."]
      ], role: "Independent product design and development · AI product operations",
      tagline: "I cut the time to organise one round of survey responses from about a day to around 20 minutes.",
      body: [
        "At Wuyou Media, writers, editors and designers used an existing internal AI tool, Xiao U, to break down videos, write scripts and create posters. To report a problem, they had to take a screenshot and submit it through Wenjuanxing or a Feishu spreadsheet. The operations team then reviewed entries and drafted follow-up questions by hand. We could collect feedback, but it was hard to get back to the people who had encountered the problem and check whether a release fixed it.",
        "I designed and built InsightLoop independently. It brings survey creation, distribution, feedback review, prioritisation and follow-up into one workflow. A targeted question goes back to the original reporter, and an unresolved issue returns to the backlog for reprioritisation. Operators can review the source feedback and adjust the ranking instead of relying on mention counts alone.",
        "During my internship, my mentor and I used the workflow for about a month and ran at least three rounds of surveys and follow-ups. The public walkthrough shows how an issue moves from source feedback back into the backlog. It is not connected to company systems."
      ],
      links: ["Try the feedback loop"]
    },
    luozi: {
      title:'Luozi', role:'AI animation and editing',
      tagline: "From a banquet to a sealed box, a period drama structured around seven moves",
      story: [
        ["The setup · Seven empty places", "In the fictional Dayong dynasty, the young emperor rules under the shadow of two rivals: Regent Xiao Heng and the Empress Dowager. Three years earlier, Shen Zhiwei’s father was falsely accused of treason and Lu Cheng’an publicly broke off their engagement. Her father left an unfinished game with seven empty places, one for each person implicated. Each time she brings one down, she places a black stone."],
        ["The opening · A banquet and a sealed box", "At Lu Cheng’an’s investiture banquet, wine is thrown at Shen Zhiwei and she is forced to kneel and pour a drink. Flashbacks reveal her first two moves: help Lu rise, then use his greed to secure evidence. She hands him an ebony box and asks him to open it in front of his guests. In the next episodes, the ledger inside turns the banquet into a reckoning, and the Regent’s arrival reveals that the woman they have been humiliating is his trusted strategist."],
        ["Season one · From clearing her family’s name to taking control", "The ledger leads to a military payroll scandal. Shen takes a court post and follows the evidence to the frontier and back into the palace. She finds a list of seven names, but the seventh has been struck out. What begins as a fight to clear her family’s name becomes a choice about what role she will play as the court factions vie for power. The identity of the seventh person is held until the season finale."]
      ],
      links:['Watch an excerpt from episode one on Feishu']
    },
    biskery: {
      title:'The Biskery', role:'Brand partnership and AI film production',
      tagline:'A family photograph, printed on a biscuit and sent home',
      star: [
        ["Situation", "A local bakery wanted to reach more people", "To find a partner for FUSION, I contacted three local businesses and arranged an in-person shoot with The Biskery. Its ability to print a customer's photograph onto a biscuit gave me a distinctive product detail to build on."],
        ["Task", "Make the product and gifting occasion memorable", "I was the client contact and created and produced the AI advert independently. I wanted viewers to remember a reason to buy a photo biscuit: sending a personal gift home when you cannot be there for Christmas."],
        ["Action", "Use one family photograph to connect the product and the story", "I wrote a story about a young woman in Leeds sending a gift to her grandmother: she finds an old photo, uploads it, the bakery prints it, and her grandmother opens the box. I used character sheets and on-location references, generated shots in LibTV and Seedance, then edited them into one film."],
        ["Result", "Delivered a 38-second AI brand film", "I delivered A Little Taste of Home to the bakery. The client said she was moved by the story and was willing to share the film on Instagram."]
      ],
      body:[
        'I got in touch with The Biskery, a bakery in Leeds that prints photographs on biscuits. That detail inspired my short film A Little Taste of Home.',
        'I photographed the shop, the ovens and the printing process, then used those references to recreate the bakery in an animation with LibTV and Seedance. I delivered two films to the bakery, a visit filmed on location and an animated advert.'
      ],
      links:[]
    },
    piano: {
      title:'Piano Advent Tree', role:'Interaction design and development',
      tagline: "Turn a year of shared memories into a Christmas gift you can play",
      star: [
        ["Situation", "A Christmas gift with memories only a friend would recognise", "With Christmas approaching, I saw lots of Christmas-tree projects built with web coding. Instead of sending another generic card, I wanted a friend to rediscover photos from our year together while playing."],
        ["Task", "Let a friend unwrap the gift one memory at a time", "I imagined the sender selecting photos, writing a message and sending a personal link. The recipient would reveal the photos as they played, then find a simple message: “Thank you for being part of my year.”"],
        ["Action", "Use the melody to pace the photos and final message", "I combined a piano, a Christmas tree and an Advent calendar. Playing a phrase unlocks a new photo card; hanging gifts and the final greeting close the experience. Across roughly five iterations, I refined when the cards appear and how much guidance to show without breaking the mood."],
        ["Result", "A playable prototype with on-page personalisation", "The public prototype lets visitors play to open the calendar and import their own photos and wishes in the current page. A standard link does not carry that content; recipient-specific gift links remain a design goal and have not shipped."]
      ],
      links:['Play the Christmas Piano']
    },
    house: {
      title:'Inspiration House', role:'Interaction design and development',
      tagline: "Save the screenshot now and rediscover the idea when it matters",
      star: [
        ["Situation", "My screenshots were easy to save and hard to revisit", "When I spotted an interesting site built with web coding or had an idea for a small web project, I would take a screenshot. By the time I wanted to build something, the image was buried in my camera roll and I had often forgotten why I saved it."],
        ["Task", "Make capture quick and revisiting worthwhile", "I wanted a place I could open and add to in seconds, then return to when I started a project. I built it as a lightweight web app that can sit on the iPhone Home Screen."],
        ["Action", "Give search and the capsule machine different jobs", "Notes and screenshots can be saved together or on their own. Each entry goes in a themed machine. Search or use a tag to find a specific idea, or spin across all entries or within one machine if you want a surprise."],
        ["Result", "A lightweight app you can open from the Home Screen", "Inspiration House is live. On iPhone, add it from Safari to open it as a standalone web app without an App Store download. The public version needs no sign-in and stores entries in the current device’s browser."]
      ],
      links: ["Open Inspiration House"]
    },
    didi: {
      title: "DiDi", role: "Product and user operations intern · Xiaoju Charging",
      tagline: "Two Lunar New Year campaigns, segmented offers and a SQL review of Saved Locations",
      star: [
        ["Situation", "Two opportunities around the Lunar New Year travel cycle", "In early 2026, Xiaoju Charging ran a Lunar New Year campaign in two phases: holiday charging and the return to work. Beyond acquiring customers and driving charging orders, the team wanted more private-car drivers to use its new Saved Locations feature."],
        ["Task", "Connect the launch to a product outcome", "I helped evaluate campaign concepts, plan placements, coordinate voucher rules and budget inputs, and took responsibility for the SQL review. I needed to separate new-customer reach, completed Saved Locations setup and what those drivers did afterwards."],
        ["Action", "Align audiences, incentives and measurement", "I helped tailor placements and offers to new, returning and existing drivers and translated the plan into campaign configurations. In Circle, I wrote SQL to examine campaign visits, claims and redemptions separately from feature exposure, completed setup and follow-up behaviour."],
        ["Result", "Separate acquisition, adoption and seven-day follow-up", "I reviewed two funnels by phase and audience. In matched observation windows, private-car drivers who saved a location for the first time had higher seven-day revisit and repeat purchase rates than those who did not. The finding is worth testing further; those who chose to set a location may already have been more active, so it does not establish causal lift."]
      ],
      links: ["Public campaign coverage"]
    },
    zeekr: {
      title:'ZEEKR', role:'Community events intern',
      tagline:"Lynk & Co Autumn New Owner Night · 266 registrations, 78 check-ins",
      body:["During my ZEEKR internship, I worked on owner events, including the Autumn New Owner Night for sister brand Lynk & Co."],
      star: [
        ["Situation", "Give owners a reason to return and prospects a way in", "Buying a car is a high-consideration decision. The Autumn New Owner Night gave existing owners space to share real experiences and prospects a low-pressure way to learn. An immediate sale was not the right measure of the event."],
        ["Task", "Connect invitations, attendance and on-site content", "I coordinated promotion and invitations through more than 20 official customer-service accounts and liaised with owners on site. I wanted attendees to leave with answers to practical questions, not just a product presentation."],
        ["Action", "Keep the owner stories and bring in someone who can answer questions", "I proposed turning a one-way owner talk into a live conversation with a sales trainer. Owners could describe real driving situations, while a trainer who knew the vehicles could explain what a specification meant in daily use and take follow-up questions."],
        ["Result", "78 of 266 registrants checked in", "The check-in rate was 29.3%. Owners described real driving situations and the trainer answered technical questions. I would assess the discussion separately, as attendance alone tells us little about the quality of the conversation."]
      ]
    },
    wuyou: {
      title:'Wuyou Media', role:'AI product operations intern',
      tagline:"Xiao U · Interviews with producers and editors, 50+ requests and seven themes",
      body:["I ran surveys and one-to-one interviews with video producers and designers. I asked what they were trying to do, where they got stuck and who needed the output next. My role was to bring that evidence into prioritisation and help validate changes.", "I grouped more than 50 requests into seven areas for the Xiao U team to review and helped with pre-release testing. InsightLoop was used in internal research for about a month during my internship, across at least three rounds of surveys and follow-ups."],
      star: [
        ["Situation", "One AI tool, different friction across creative workflows", "Xiao U was Wuyou Media’s existing internal AI tool for scriptwriting, analysing high-performing videos and making posters. The team initially used Wenjuanxing to collect feedback and sorted it by hand, which made it hard to track fixes and learn if they worked."],
        ["Task", "Give the team feedback it could act on", "I ran surveys and one-to-one interviews with video producers and designers. I asked what they were trying to do, where they got stuck and who needed the output next. My role was to bring that evidence into prioritisation and help validate changes."],
        ["Action", "Investigate real workflows and build a way to act on feedback", "I grouped feedback and helped test script coherence and whether poster templates suited the creators’ public personas. I built InsightLoop independently to connect surveys, original feedback, prioritisation and follow-ups so the team could check the underlying responses and adjust the ranking."],
        ["Result", "Turned 50+ requests into seven areas for improvement", "I grouped more than 50 requests into seven areas for the Xiao U team to review and helped with pre-release testing. InsightLoop was used in internal research for about a month during my internship, across at least three rounds of surveys and follow-ups."]
      ]
    },
    xingyao: {
      title:'Xingyao Group', role:'E-commerce content intern',
      tagline:"Making everyday safety products easier to understand on video",
      body:["I made e-commerce and social content for Huiyou in Xingyao Group’s fire safety business. The team promoted a portable extinguisher roughly the size of a water bottle, intended for car and home use.", "The three original edits above show an extinguisher tutorial, a lipstick-shaped window breaker discovery video and a car seat cushion listing video. Together they show my work from script to final cut."],
      star: [
        ["Situation", "Make everyday safety products easier to understand", "I made e-commerce and social content for Huiyou in Xingyao Group’s fire safety business. The team promoted a portable extinguisher roughly the size of a water bottle, intended for car and home use."],
        ["Task", "Explain the product on camera", "I turned product benefits into short videos for e-commerce and social media. For a portable extinguisher, the priorities were to show its scale, where it could be kept and why those use cases mattered."],
        ["Action", "Take each film from idea to final cut", "I planned topics around products and campaign dates, wrote scripts, planned shots, filmed, edited and made covers. I appeared on camera when a film needed a presenter or demonstration. For educational clips I used real settings and detail shots; for listing films I showed the product and its main benefit early."],
        ["Result", "Delivered short films for three different purposes", "The three original edits above show an extinguisher tutorial, a lipstick-shaped window breaker discovery video and a car seat cushion listing video. Together they show my work from script to final cut."]
      ]
    },
    rush: {
      title:'Rush Outdoor', role:'Content and product operations intern',
      tagline: "From discovering a trip to joining it and sharing it",
      star: [
  [
    "Situation",
    "An itinerary alone did not answer people’s booking questions",
    "Rush Outdoor organised trips for young travellers. A list of stops did not tell someone whether a route suited them, what kit to bring or what the trip would actually feel like."
  ],
  [
    "Task",
    "Connect trip discovery, booking and the experience on the ground",
    "I worked on route descriptions and traveller content, helped plan themed trips and led groups in person. The aim was to make routes easier to understand and book, then give travellers a reason to share their experience afterwards."
  ],
  [
    "Action",
    "Rewrite the offer and give travellers a reason to tell their own stories",
    "I rewrote route descriptions around trip highlights and equipment, helped plan activities around the itinerary and led groups on the ground. Afterwards, I used vouchers to encourage participants to post their own photos and stories under #RushOutdoor."
  ],
  [
    "Result",
    "Over 40 contributors and a recovery in bookings",
    "More than 40 travellers published posts. Bookings for previously underbooked routes rose by 35%. Group photographs and travellers’ own accounts also gave us material to reuse in future route descriptions."
  ]
]
    },
    fusion: {
      title: "FUSION UGC", role: "Team portfolio design and development",
      tagline: "From short-form creation to measurable Instagram reach",
      star: [
        ["Situation", "Two briefs: everyday products and independent Leeds businesses", "Four of us formed FUSION UGC Studio to make short videos for products international students use and independent shops in Leeds. Product videos started with a practical problem; local business content used visits, interviews and original footage to tell the story behind the brand."],
        ["Task", "Reach new viewers and show potential clients what the team could do", "We wanted to publish on Instagram to see how the work performed and create one place to show our ideas, films, individual contributions, client feedback and results."],
        ["Action", "The team made and published the videos; I handled outreach, AI production and the site", "We made short videos featuring products including a travel adapter and a BRITA filter jug, and filmed with local businesses. I secured and helped film The Biskery collaboration, independently produced its 38-second AI ad and built the team website to organise the work and its results."],
        ["Result", "One travel-adapter Reel generated 48,622 views", "In November 2026, @fusionugc’s Instagram Reel Insights reported 34,472 viewers for this problem–solution video, with 89.7% non-followers. Those figures are for one Reel produced by the team. The Biskery also gave positive feedback on the emotional AI ad and the live-action UGC’s portrayal of the business."]
      ],
      links:['Open the FUSION website']
    },
    yunshiji: {
      title:'Yunshiji', role:'Student competition team lead',
      tagline: "Organising everyday food choices around preconception, pregnancy and postpartum needs",
      honour: "Zhejiang Provincial Third Prize",
      star: [
        ["Situation", "Dietary needs change across stages", "For the 14th national university e-commerce challenge, we focused on everyday food decisions before, during and after pregnancy. Dietary advice found online did not always answer the immediate question of what to prepare."],
        ["Task", "Turn a broad need into a demonstrable product", "As team lead, I narrowed the brief from building a nutrition platform to helping people find meal ideas suited to their stage. The competition also required a prototype and a business plan."],
        ["Action", "Design the workflow from surveys and interviews", "Our team distributed 200 questionnaires and received 173 valid responses, then used interviews to understand the needs behind them. We organised recommendations by stage and designed recipes, reminders, a proposed shopping area and community content into the mini-programme."],
        ["Result", "Awarded third prize in Zhejiang", "The team delivered a demonstrable mini-programme prototype and a competition submission, and won Zhejiang Provincial Third Prize. The portfolio shows the competition deliverables, not a commercial launch."]
      ],
      body:[
        'I led a team in a national university e-commerce competition. We surveyed nutritional needs during pregnancy, sending out 200 questionnaires and receiving 173 valid responses.',
        'Our team turned the findings into a 128-page proposal and a working mini-program prototype. The project won third prize in Zhejiang Province.'
      ]
    },
    media: {
      title:'Director of the University Youth Media Centre', role:'Zhejiang University of Water Resources and Electric Power · Campus involvement',
      tagline:'Coordinating four teams to bring a student interview series to a live audience',
      star:[
        ["Situation", "Give students a chance to ask a follow-up question", "Our interview series invited senior students to share what they had learnt about university life. Recorded interviews reached a wider audience. We brought two editions to campus so students could ask questions in person."],
        ["Task", "Coordinate four teams and train new contributors", "As Director of the University Youth Media Centre, I coordinated editorial planning, reporting, video production and channel operations. I also coached members in scriptwriting and data analysis."],
        ["Action", "Match the format to the audience’s question", "For the interview series, I worked with contributors to turn student questions into interview outlines and coordinated filming and live sessions. For our youth learning bulletin, I collected participation figures and turned them into illustrated summaries for staff and students."],
        ["Result", "Twelve editions, including two live events", "In 2023–24 the planning team produced 12 editions, including two live sessions, and published 22 youth learning articles. In the same academic year the operations team published 397 posts on the university’s youth WeChat account, including 42 original pieces."]
      ]
    },
    visual: {
      title:'Film and Graphic Design', role:'Video editing and graphic design',
      tagline:'Travel films, event posters and social media graphics',
      body:[
        'For the short film Travelling with Rush, I used a sequence of shots to tell the story of an outdoor trip. An event poster challenged me to tell a similar story in a single image.',
        'I also used AI to help create the profile picture and write the bio for FUSION, giving first-time visitors a quick introduction to the group’s films.'
      ]
    }
  }
};
