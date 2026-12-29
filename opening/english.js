// English copy keyed to the IDs in 前期参考/素材核对/data.js.
// Dates, order, group membership and destination URLs come from that file.
window.portfolioEnglish = {
  education: [
    {title:'University of Leeds', role:'MSc in International Marketing Management'},
    {title:'Zhejiang University of Water Resources and Electric Power', role:'Bachelor’s degree in Human Resource Management'}
  ],
  companyContext: {"insightloop":["Wuyou Media","Wuyou Media is a Chinese digital media company. Its content teams use an in-house AI tool called Xiao U."],"wuyou":["Wuyou Media","A Chinese creator-management and digital media company that works with online creators and brands on content production and commercial partnerships."],"didi":["DiDi / Xiaoju Charging","DiDi is a Chinese mobility platform best known for ride-hailing. Xiaoju Charging is its electric-vehicle charging business in China."],"zeekr":["Zeekr / Lynk & Co","Zeekr is a Chinese premium electric car brand in the Geely group. This event was for Lynk & Co, another automotive brand in the group."],"xingyao":["Xingyao Group","A Chinese fire-safety products business. My e-commerce team promoted portable fire extinguishers for home and car use."],"rush":["Rush","A Chinese travel and outdoor activities platform that organises group trips. My work combined trip promotion, community coordination and leading groups."],"biskery":["The Biskery","A bakery in Leeds, UK, that makes personalised biscuits, including biscuits printed with customers’ photographs."],"fusion":["FUSION UGC Studio","A four-person student team at the University of Leeds, not a commercial agency. We made social videos about everyday products and for a local business."]},
  works: {
    insightloop: {
      title: "InsightLoop",
      star: [
        ["Situation", "Survey responses and follow-ups lived in different places", "Producers and editors reported issues with Xiao U via Wenjuanxing surveys or screenshots in Feishu. Volume varied, and it was hard to tell which reports described the same problem and which were still unresolved."],
        ["Task", "Keep each request linked to the original report", "I wanted the product team to see the task behind each request and to be able to contact the person who raised it after a release."],
        ["Action", "Build a survey tool for analysis, handover and follow-up", "I designed and built InsightLoop. I checked AI groupings against the original responses, separated distinct issues and sent recommendations to the Xiao U product team. They decided what to build and when. I followed up with users."],
        ["Result", "At least three rounds in about a month", "My mentor and I tracked issues from submission to follow-up. Organising each round of responses took about 20 minutes, down from roughly a day. Unresolved issues kept their original reports for review."]
      ], role: "Survey feedback tool · Independent design and development",
      tagline: "I built a tool for Xiao U feedback that cut the time to organise a round of survey responses from about a day to around 20 minutes.",
      body: [
        "I built InsightLoop to collect and analyse feedback from producers and editors using Xiao U. I checked AI groupings against their responses, assessed the impact and sent requests and suggested priorities to the product team.",
        "The Xiao U product team owned scheduling and feature changes. My mentor and I ran at least three rounds of surveys and follow-ups over about a month."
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
      tagline:"I built InsightLoop and grouped 50+ requests into seven themes for the Xiao U product team.",
      body:["I designed and built InsightLoop to collect and analyse reports from producers and editors using Xiao U. I passed requests to the product team for review and followed up with users after releases."],
      star: [
        ["Situation", "One complaint could point to different problems", "Xiao U is Wuyou Media’s in-house AI tool. Producers, editors and designers use it to analyse videos, write scripts and make posters. Each task brings different challenges."],
        ["Task", "Identify who was stuck, where and why", "I used surveys and interviews to find out what each person was working on, which step got in the way and whether it put a deadline at risk."],
        ["Action", "Build InsightLoop to collect and analyse feedback", "I independently designed and built the survey tool. I checked AI groupings against the responses and gave the product team the original reports, their impact and my priority recommendations."],
        ["Result", "50+ requests grouped into seven themes", "The Xiao U product team reviewed the requests and decided what to change and when. I helped test changes before release and followed up with the original reporters to track unresolved issues."]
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
      tagline:'Travel guides, city films, event posters and social media graphics',
      body:[
        'These five films range from practical day-trip and winter travel guides to outdoor experiences and a city story. I use on-camera narration, location footage, animated type and illustrated covers to make the routes and experiences easier to understand. An event poster calls for a similar story in a single image.',
        'I also used AI to help create the profile picture and write the bio for FUSION, giving first-time visitors a quick introduction to the group’s films.'
      ]
    }
  }
};
