window.caseProcess = {
  "rush": [
    [
      "让亲历者讲线路",
      "Let past travellers tell the story",
      "用代金券和统一话题鼓励参加过活动的人用自己的笔记分享真实旅程。",
      "Vouchers and a shared hashtag encouraged previous participants to post about their own experience.",
      "rush.jpg"
    ],
    [
      "把内容反馈带回产品介绍",
      "Bring participant content back into the offer",
      "根据路线特点重写介绍，再结合行程和装备策划主题活动。",
      "I rewrote route descriptions and packaged themed activities around the itinerary and kit.",
      ""
    ]
  ],
  "media": [
    [
      "用活动现场做校园报道",
      "Turn campus events into coverage",
      "我在校青年融媒体中心和团队一起完成校园活动报道及公众号内容。",
      "At the student media centre, I worked with the team to cover campus events and prepare material for its official account.",
      ""
    ],
    [
      "按团队成果说明我的职责",
      "Separate my role from the team’s totals",
      "活动报道和发文数量是团队成果，不是个人产出。",
      "The event coverage and publication totals reflect the team’s work, not my individual output.",
      ""
    ]
  ],
  "visual": [
    [
      "让旅行镜头讲出一条路线",
      "Edit travel footage into a route story",
      "用《跟着 Rush 旅行》的镜头串起一次户外体验，而不只是把景点拼在一起。",
      "I used footage from Travelling with Rush to tell the story of an outing rather than simply compile landmarks.",
      "rush-film.png"
    ],
    [
      "按媒介调整信息密度",
      "Adjust the amount of information to the medium",
      "在海报里选一个能立即看懂的重点；为 FUSION 账号则制作头像和简介，让人知道团队拍什么。",
      "For posters I condensed the message into one visual idea. For FUSION I worked on the profile picture and description.",
      "fusion-logo.jpg"
    ]
  ]
};

window.insightLoopDecisions = [
  ["问题定义", "Define the problem", "把调研的终点从交表移到验证", "Make verification the endpoint", "最早用问卷星出题、收答卷，再由运营人工整理。工具能收反馈，但历史提报、需求进度和上线后的回访没有连起来。我做 InsightLoop，是为了让每条反馈能追到需求，并用下一轮调研验证改动。", "We started with Wenjuanxing to write surveys and collect responses, which operations reviewed by hand. Reports, backlog progress and follow-ups were disconnected. I built InsightLoop to link feedback to a request and use the next round of research to check the fix."],
  ["需求拆解", "Separate the issues", "把等待时间和并行能力分开管理", "Treat latency and concurrency separately", "「单条解析慢」影响每次等待的时间；「不能同时解析多条」卡住的是批量对标。两者的场景和验收标准不同，不能合成一项需求。我让 AI 辅助归纳和排序，运营可以回看原提报、核对影响，再调整顺序。", "Slow analysis increased the wait for one video; lack of concurrency slowed people comparing several videos. The use cases and acceptance criteria were different. AI helped group and rank feedback, while operators could check the original reports and adjust the order."],
  ["优先级取舍", "Set priorities", "优先交付生日海报，核心能力并行优化", "Deliver time-sensitive posters without pausing core work", "在 InsightLoop 做出来之前，问卷星里已经有不少海报需求。生日档期固定，有时一周要做两三套，功能范围也相对明确。我建议优先做生日海报；团队开会决定双线推进，同时继续优化高频的爆款解析。", "Before InsightLoop, Wenjuanxing responses already showed demand for birthday posters. Deadlines were fixed, some weeks had two or three sets due, and the scope was relatively clear. I recommended prioritising posters. The team agreed to keep improving video analysis in parallel."],
  ["验收标准", "Validate the change", "由原提报人确认，未解决则回池重排", "Ask the original reporter and reopen unresolved work", "常规问卷提交后，只向提过该问题的人追加回访。原提报人确认解决后，由运营核对；没解决就把同一条需求连同回访记录放回需求池。没试过新版仍待验证，问卷回收率也不能作为结项依据。", "After the regular survey, only people who reported an issue see that follow-up. Operations reviews a confirmed fix. If it is still unresolved, the same request returns to the backlog with the follow-up attached. Not having tried the update remains unverified; response rate is not a closure criterion."]
];

window.yunshijiDecisions = [
  ["用户分层", "Segment by user need", "用孕育阶段做入口，不按食材做通用目录", "Use stages as entry points, not a generic recipe catalogue", "同样在找今天吃什么，备孕、孕期和产后的用户问的并不是同一个问题。我们用问卷和访谈识别这些差异，让用户先选阶段，再看对应的菜谱和饮食内容，减少自己翻找和判断的负担。", "People at different stages may start with the same question about what to eat, but their needs differ. We used surveys and interviews to identify those differences and let users choose their stage before navigating to relevant recipes and guidance."],
  ["核心路径", "Design the core journey", "先讲清怎么选一餐，再加记录和回访", "Help users choose a meal before adding reasons to return", "我们把「选阶段 → 看推荐 → 打开菜谱」作为原型最容易验证的一条路径。菜谱详情把搭配变成用户能执行的做法；周期记录和提醒解决的是回来继续用的问题，不让这些功能挡住第一次找菜谱。", "The clearest path to test was choosing a stage, seeing recommendations and opening a recipe. Recipe details made ideas actionable. Records and reminders gave people a reason to return without getting in the way of finding the first recipe."],
  ["商业取舍", "Separate business assumptions", "把配送、社区和收费当成待验证的方案", "Treat delivery, community and pricing as hypotheses", "计划书提出成品与半成品配送，也设计了社区和科普入口。这些模块解决的是采购和持续使用，但分别依赖供应履约、内容审核和用户参与。原型展示它们怎么接入，不把它们写成已经验证的订单、留存或收入。", "The proposal explored ready-made and part-prepared meal delivery, alongside community and educational content. Those ideas depend on fulfilment, content review and participation. The prototype shows where they fit; it does not claim validated sales, retention or revenue."],
  ["验证计划", "Plan the next test", "先验证用户能不能找到合适的菜谱", "First test whether users can find a suitable recipe", "如果继续迭代，我会让不同阶段的用户完成一次选餐任务，看他们能否选对入口、找到菜谱并理解做法，再决定优先改推荐、表达还是导航。营养相关内容需要专业复核，不能用「愿意尝试」替代安全性或真实使用效果。", "For the next test, I would ask people at different stages to choose a meal. I would check whether they select the right entry point, find a recipe and understand it before prioritising changes to recommendations, copy or navigation. Nutrition content requires professional review; stated interest does not establish safety or usage outcomes."]
];

window.biskeryProduction = [
  [
    "角色设定",
    "Character design",
    "先锁定女孩和奶奶的外形，再生成镜头",
    "Lock the leads before generating shots",
    "我用 LibTV 生成多角度角色设定图。女孩固定深棕及肩发、墨绿大衣和芥末黄围巾；奶奶固定银发盘髻、圆眼镜和灰绿色开衫。正面、侧面、背面和表情图一起做参考，让同一人物在远景、侧脸和特写里仍然认得出来。",
    "I generated multi-angle character sheets in LibTV. The young woman kept shoulder-length brown hair, a dark green coat and a mustard scarf; her grandmother kept a silver bun, round glasses and a sage cardigan. Front, side, rear and expression references kept the leads recognisable across shot sizes and angles.",
    [
      [
        "fusion-char-girl.jpg",
        "女孩 · 多角度角色设定",
        "Young woman · Character turnaround"
      ],
      [
        "fusion-char-gran.jpg",
        "奶奶 · 多角度角色设定",
        "Grandmother · Character turnaround"
      ]
    ]
  ],
  [
    "故事与分镜",
    "Story and storyboard",
    "让同一张合照从手机走到饼干上",
    "Carry one photograph from phone to biscuit",
    "故事从女孩圣诞回不了家开始，用同一张童年烘焙合照贯穿手机、上传界面、饼干和相框。先让观众知道这张照片代表什么，再给打印过程特写，最后用奶奶开盒的反应收住故事。分镜逐镜记下景别、动作和衔接。",
    "The story opens with the young woman unable to go home for Christmas. The same childhood baking photo recurs on her phone, in the upload interface, on the biscuit and in the frame. Establishing what the photo means before the print close-up makes the process serve the story and gives the unboxing its payoff.",
    [
      [
        "fusion-char-memory.jpg",
        "核心道具 · 祖孙烘焙合照",
        "Key prop · Baking with Grandma"
      ],
      [
        "biskery-shot-board.jpg",
        "镜头筛选表 · 雪夜、上传与烘焙",
        "Shot selection sheet · Winter street, upload and baking"
      ]
    ]
  ],
  [
    "实景转译",
    "Location reference",
    "把实景细节转成水彩镜头",
    "Preserve real production details in the watercolour world",
    "我用门店、烤箱和印制设备的实景作参考，沿用可识别的店招和操作流程，把光线与色彩改成动画需要的样子：利兹雪夜用冷蓝，店内烤箱用暖黄。打印特写参考真实托盘与饼干摆位，再用绿光扫过糖霜表现照片逐渐显现。",
    "I used the storefront, oven and printing equipment as location references. I kept recognisable signage and actions while shifting the palette to blue winter streets and warm oven light. The print close-up takes the tray and placement from the real process, then uses a sweep of green light to reveal the photograph.",
    [
      [
        "biskery-print-hd.jpg",
        "实景参考 · 打印设备和托盘",
        "On-location reference · Printer and tray"
      ],
      [
        "biskery-printed-frame.jpg",
        "生成镜头 · 合照在糖霜上显现",
        "Generated shot · The photograph appears on the icing"
      ]
    ]
  ],
  [
    "镜头生成",
    "Shot generation",
    "在 LibTV 逐镜连接参考，筛掉不连贯的片段",
    "Connect the references shot by shot in LibTV",
    "我在 LibTV 画布把角色、场景和道具连到分镜节点，静帧先确定构图，再用 Seedance 生成镜头动作。分开控制推近、端出烤盘、开盒这类动作；人脸、发型或服装漂移，或者出入点接不上，就回到对应节点重做。",
    "In the LibTV canvas I linked characters, locations and props to each storyboard node. I set the composition in stills before generating motion with Seedance. I controlled camera moves, tray handling and unboxing separately, regenerating shots when character details drifted or the cuts did not connect.",
    [
      [
        "fusion-libtv-canvas.jpg",
        "LibTV 画布 · 角色、场景与镜头逐一关联",
        "LibTV canvas · Character, location and shot references"
      ]
    ]
  ],
  [
    "剪辑与品牌落版",
    "Offline edit and end card",
    "用 38 秒完成从想念到收到礼物",
    "Shape a 38-second arc from missing home to opening the gift",
    "我把可用镜头剪成「想家与下单 → 烘焙、印制与装盒 → 配送与拆礼」三段。旁白留给情绪转折，打印机声、开盒声和海边环境声让动作可感。最后用水彩落版放上真实品牌标志、片名和下单网址。",
    "I cut the selected clips into three beats: missing home and ordering; baking, printing and packing; delivery and unboxing. Voiceover marks the emotional turns, while the printer, gift-box and coastal sounds ground the action. A watercolour end card carries the real logo, film title and ordering URL.",
    []
  ]
];
window.biskeryTimeline = [["00–10.5s", "想家与下单", "Missing home and ordering"], ["10.5–23.5s", "烘焙、打印、装盒", "Bake, print and pack"], ["23.5–33.5s", "送达、拆礼", "Delivery and unboxing"], ["33.5–38s", "品牌落版", "End card"]];

window.houseDecisions = [
  ["低摩擦记录", "Quick capture", "先记住当时的想法，再慢慢整理", "Capture the thought before organising it", "遇到一个想借鉴的按钮、动效或页面布局，最快的动作应该是留下截图和一句备注。保存支持纯文字、单张或多张图，也能把文字和图放在一起。标签用来补上下文，可选，不让记录卡在分类上。", "When I see a button, animation or layout worth revisiting, I want to save the screenshot and one line of context quickly. Save text, one or more images, or both. Tags add context without making classification a prerequisite."],
  ["主题归档", "Organise by theme", "把抽象分类做成看得见的机器", "Give each theme a visible machine", "「产品点子」「设计参考」「生活小确幸」是默认分类，也可以自己增加、改名和换颜色。存下一条就多一颗纸球，机器里有多少条一眼可见。初次打开还可以直接用示例试扭，不需要先建一整套分类。", "Product ideas, Design references and Little joys are the starter categories. You can add, rename or recolour machines. Saving adds a visible paper ball and changes the count. Examples let new visitors try a spin without setting up a collection first."],
  ["双路径找回", "Two ways to revisit", "有目标就搜，没目标就扭", "Search with a goal; spin for a surprise", "回到项目时，我可能记得关键词，也可能只想看看过去存过什么。搜索按文字、标签或机器名找；扭蛋则可以从全部记录随机抽，也可以只扭某一台。抽到之后还能打开原记录看截图和备注。", "When I return to a project, sometimes I remember a term and sometimes I just want to rediscover something. Search matches text, tags or machine names. Spin across the whole collection or within one machine and open the result to see the original notes and screenshots."],
  ["入口与数据", "Access and data", "让「想记录」到「打开」只隔一个图标", "Keep the capture tool one icon away", "iPhone 主屏幕入口减少打开网页的步骤。公开版优先让访客开箱即用：不要求注册，记录留在当前浏览器，不承诺跨设备同步。下一步如果要验证它是不是有用，我会看用户是否回来打开旧记录，而不只统计存了多少条。", "The iPhone Home Screen shortcut removes steps between having an idea and opening the tool. The public version works without an account and stores entries in the current browser, without cross-device sync. To test whether it is useful, I would measure whether people revisit saved ideas, not just how many they capture."]
];

window.pianoDecisions = [
  ["赠礼体验", "Gift experience", "让每一次弹奏都拆开一段共同回忆", "Make each musical phrase unwrap a memory", "重点是收礼物的人看到什么、什么时候看到。照片一张张解锁，而不是一开始就展示完；最后把注意力留给那句感谢，让玩法服务于这份圣诞礼物。", "The key decisions are what a recipient sees and when. Unwrapping photos one by one gives them time to recognise each memory, and the last moment belongs to the thank-you rather than the controls."],
  ["内容与交互", "Content and interaction", "同一棵树承载不同朋友的故事", "Let the same tree carry a different friendship", "我把照片、祝福与树和琴键分开，让送礼的人可以换成自己的内容。约五版主要在调提示、琴键与彩球的反馈、日历开启的节奏；没有摄像头，也保留鼠标和键盘操作。", "Photos and wishes are separate from the tree and piano so the sender can personalise the content. I iterated on prompts, key-to-bauble feedback and the timing of the reveals, while keeping mouse and keyboard controls available without a camera."],
  ["分享边界", "Sharing boundary", "现版可本地换图，专属礼物链接尚未上线", "Personalise locally today; dedicated gift links have not shipped", "当前照片和祝福留在导入它们的浏览器页面。把通用试玩链接发给朋友，对方看到的是带编号占位卡的公开版本，不会看到你选的私人照片。", "Photos and wishes stay on the browser page where they were imported. Sharing the standard game link opens the public version with numbered photo slots; it does not share the private photos you selected."]
];

window.luoziProduction = [
  [
    "01",
    "叙事设计",
    "Narrative design",
    "让「七子局」推动观众重新判断局势",
    "Use the seven moves to change how the audience reads the scene",
    "先确定每一步棋在叙事里揭露什么，再写镜头。首集用宴会羞辱建立明面上的权力差，借文书、手印和黑子把视角转到沈知微暗中的布局，最后回到众人面前的开匣。黑子是线索，匣子是留给下一集的悬念。",
    "I decided what each move should reveal before writing individual shots. Public humiliation sets up the power imbalance. A document, a handprint and a black stone then point to Shen Zhiwei’s hidden plan. The episode returns to the room for the opening of the box, leaving its contents unresolved.",
    [
      [
        "luozi-shot-02.jpg",
        "镜头 02 · 封侯宴上的公开处境",
        "Shot 02 · The banquet and its public stakes"
      ],
      [
        "luozi-shot-08.jpg",
        "镜头 08 · 黑子把插叙拉回棋局",
        "Shot 08 · The black stone ties the flashback to the game"
      ]
    ]
  ],
  [
    "02",
    "角色资产",
    "Character assets",
    "分开锁定人物身份与服装状态",
    "Lock a character’s identity separately from costume",
    "我为沈知微保留相同的脸型、眉眼和发髻轮廓，再做素衣与盛装两套定稿。素衣用简化的发饰和低饱和衣料，盛装靠层叠衣料和银饰拉开身份差异。正面、侧面、背面和面部特写作为统一参考，不让换衣服变成换一张脸。",
    "I kept Shen Zhiwei’s facial structure, eyes and hair silhouette consistent before developing her plain and formal looks. Subdued materials and simpler ornaments distinguish the first; layered fabrics and silver pieces distinguish the second. Close-up and turnaround references keep a costume change from becoming a different face.",
    [
      [
        "luozi-character-simple.jpg",
        "沈知微 · 素衣定稿与三视图",
        "Shen Zhiwei · Plain costume and turnaround"
      ],
      [
        "luozi-character-formal.jpg",
        "沈知微 · 盛装定稿与三视图",
        "Shen Zhiwei · Formal costume and turnaround"
      ]
    ]
  ],
  [
    "03",
    "场景定稿",
    "Set references",
    "先定光色和空间，再让人物进入画面",
    "Set the lighting and geography before placing the cast",
    "侯府宴厅用暖红灯火、纵深和对称席位，强调这场羞辱发生在众目之下。深夜书房用冷色窗光对照桌上的烛火，让视线落到文书和棋盘；烛光暗室再收窄光区，把看点留给案上的道具。定稿图在逐镜生成时重复使用，保持空间一致。",
    "The banquet hall uses warm red light, depth and symmetrical seating to make the confrontation public. Cool window light and candlelight isolate the papers and board in the study; the candlelit room limits visibility further to the props on the table. Reusing the locked sets keeps the geography consistent across shots.",
    [
      [
        "luozi-set-banquet.jpg",
        "侯府宴厅 · 暖红、纵深、群像",
        "Banquet hall · Warmth, depth and crowd"
      ],
      [
        "luozi-set-study.jpg",
        "深夜书房 · 冷窗光与暖烛光",
        "Night study · Cool window light and candlelight"
      ],
      [
        "luozi-set-dark.jpg",
        "烛光暗室 · 收窄光区突出道具",
        "Candlelit room · Narrow pool of light"
      ]
    ]
  ],
  [
    "04",
    "逐镜生成",
    "Shot-by-shot generation",
    "拆成 11 个镜头，用参考图控住连贯性",
    "Generate 11 shots using shared references",
    "第一集拆成泼酒、哄笑、推盏、斟酒、抬眼、改文书、按手印、黑子、奉匣、举匣和开匣。我在 LibTV 按镜号关联角色和场景，先看构图和动作是否读得清，再选视频版本。比如抬眼用近景读表情，改文书把手和桌面交代清楚，奉匣则要接回宴厅里双方的站位。",
    "I split episode one into 11 shots, from the wine spill and laughter through the document, black stone and box reveal. In LibTV I linked characters and sets by shot number, checked whether the framing and action read clearly, then selected video takes. A close-up conveys the glance; the document needs a legible hand and desk; presenting the box returns to the characters’ positions in the hall.",
    [
      [
        "luozi-shot-05.jpg",
        "镜头 05 · 抬眼近景",
        "Shot 05 · Close-up of the look"
      ],
      [
        "luozi-shot-06.jpg",
        "镜头 06 · 文书和动作为信息重点",
        "Shot 06 · The document and the action"
      ],
      [
        "luozi-shot-09.jpg",
        "镜头 09 · 奉匣切回宴厅",
        "Shot 09 · Presenting the box back at the banquet"
      ]
    ]
  ],
  [
    "05",
    "后期叙事",
    "Editing for the reveal",
    "在剪映里把停顿留给反转和悬念",
    "Use CapCut to pace the reversal and cliffhanger",
    "我把生成片段放回剪映时间线，按人物反应和信息出现的顺序剪接，而不是把镜头等长排满。第一集约第 25 秒用文书开启反转，约第 40 秒回到宴席奉匣；在开匣动作之后紧接「下一集·匣中之物」，让观众先看见她掌控局面，再等答案。",
    "I assembled the selected shots in CapCut, cutting around reactions and the order of new information rather than keeping every shot the same length. The document starts the reversal around 25 seconds; the scene returns to the banquet around 40 seconds. The box opening leads into the next-episode card before its contents are shown.",
    [
      [
        "luozi-shot-11.jpg",
        "镜头 11 · 开匣，只给动作不给答案",
        "Shot 11 · The box opens without revealing its contents"
      ]
    ]
  ]
];

window.didiDecisions = [
  ["活动设计", "Campaign design", "用两波活动承接两种充电场景", "Match two campaign phases to two charging needs", "节中是返乡和出行补能，节后是返程与复工。两波沿用同一新年主题，但根据场景调整入口提示、资源位和券权益。我参与从玩法筛选到规则配置的落地，让不同人群进来后知道下一步可以做什么。", "Holiday travel and returning to work created different charging needs. Both phases shared a New Year theme, with different entry prompts, placements and voucher offers. I helped move from selecting concepts to configuring the rules and customer entry points."],
  ["产品目标", "Product objective", "把「看到了」和「真的完成设置」拆开", "Separate seeing the feature from using it", "大促流量只有走到「保存常用地」才算完成这一步功能使用。复盘单看活动页总访问会掩盖流失，所以我分开统计首页入口触达、进入填写和成功保存，并单独看新客有没有进入这条功能路径。", "Campaign traffic only counts as using the feature once a location is saved. Total campaign visits can hide drop-off, so I reviewed entry-point exposure, starting setup and saving a location separately, and looked at whether new customers reached the feature journey."],
  ["SQL 取数", "SQL analysis", "两条漏斗各用对应分母，不用领券量代替复充", "Use the right denominator for each funnel", "我在 Circle 用 SQL 按波次和人群取数。营销侧把访问、领券、核销拆开；产品侧用同一个分子（完成填写用户数），除以「常用地入口曝光人数」得到填写成功率，除以「首页双 Tab 曝光人数」看填写转化率。看新客既要分清进活动的人，也要分清后续完成充电的人，不能用页面访问或领券代替。", "I used SQL in Circle to pull results by phase and audience. On the marketing side I separated visits, claims and redemptions; on the product side I used the same count of successful setups with two different denominators: exposure to the Saved Locations entry for the success rate, and exposure across the two home tabs for overall adoption conversion. Reaching the page or claiming a voucher is not the same as completing a first charge."],
  ["复盘判断", "Interpretation", "用同一七日窗口看复访和复购，避免把相关性当增量", "Use a common seven-day window without claiming causation", "首次填写与未填写的私家车用户分开看，复访与再次产生充电订单也分别观察。主动填写的人可能本来就更活跃，所以这组对比用来判断哪些人群值得进一步跟踪，不把差异直接归因给活动或常用地功能。", "I compared private-car drivers who saved a location for the first time with those who did not, tracking revisits and repeat charging orders separately. People who choose to save a location may already be more active, so the differences identify groups to investigate rather than prove a campaign or feature effect."]
];
window.didiReviewLanes = [["营销转化", "Campaign conversion", ["活动页访问", "领券", "券核销"], ["Campaign visit", "Voucher claim", "Redemption"]], ["功能使用", "Feature adoption", ["常用地入口曝光", "进入填写", "完成保存"], ["Feature exposure", "Start setup", "Save location"]], ["七日追踪", "Seven-day follow-up", ["首次填写 / 未填写", "分别看复访", "分别看复购"], ["First setup / no setup", "Revisits by cohort", "Repeat orders by cohort"]]];

window.zeekrDecisions = [["人群与渠道", "Audience & channels", "客服不只是宣发渠道", "Customer service is more than a broadcast channel", "已有车主需要的是可交流的用车经验，潜客需要的是能问清的问题。我把活动信息交给原本就和车主沟通的官方客服账号，由熟悉客群的同事协同邀约，到场后再由我参与对接。", "Existing owners need useful experiences to exchange; prospects need room to clarify doubts. I coordinated invitations through official accounts already in contact with owners and helped welcome attendees in person."], ["内容设计", "Experience design", "按问题讲卖点，而不是按参数表讲车", "Start with drivers’ questions, not the spec sheet", "车主讲「什么时候会遇到这个问题」，培训老师讲「功能如何应对」。用同期发布的极氪 9X 做一个说明示例：把 900V 高压架构与 6C 超快充转成「长途补能要等多久」，把双腔空气悬架与电磁减振转成「过减速带或转弯时坐起来有什么不同」。", "The owner describes when a problem comes up; the trainer explains how a feature addresses it. For an example from the ZEEKR 9X launch, translate 900V architecture and 6C fast charging into a question about charging stops on long trips, and dual-chamber air suspension and adaptive dampers into what passengers feel over bumps or around bends."], ["复盘口径", "Measurement", "让现场兴趣接到后续沟通", "Give interested guests a clear next step", "线下活动有两个接力点：到场后有没有机会聊清实际用车问题，以及有进一步了解意向的人能不能顺畅联系销售。这样能分别复盘邀约、现场内容和后续承接。", "There are two handovers to design for: whether guests can get practical answers on the night, and whether those who want to learn more can easily reach sales afterwards. That gives each stage of the experience a clear purpose."], ["杭州车主活动", "Hangzhou owner events", "从门店对谈到车主社群", "From dealership conversations to owner community", "除了杭州的「秋日新车主之夜」，我也参与了在杭州举行的领克 Co 客大会。前者适合聊具体用车问题，后者把本地车主与更广的品牌社群聚到一起。", "Alongside the Autumn New Owner Night in Hangzhou, I supported the Lynk & Co Co:Club convention in the city. The dealership event made space for practical questions; the convention brought owners into a wider brand community."]];

window.wuyouDecisions = [["调研判断", "Research judgment", "先搞清楚同事卡在哪里", "Identify where colleagues actually get stuck", "比起只问「好不好用」，我更关心编导拿到脚本后是不是还得重写，设计师拿到模板后是不是还得重新匹配达人的风格。这些具体场景能让团队知道该改什么。", "Rather than ask whether the tool was good, I wanted to know if producers still had to rewrite the script or if designers had to restyle the poster to fit a creator. Concrete examples made the feedback actionable."], ["优先级", "Prioritisation", "先做有固定截止日的小需求，核心功能继续迭代", "Address a recurring deadline without sidelining core work", "达人生日海报被反复提到，交付时间固定，改动范围也较清楚。我建议优先做模板；团队在会上确认分工，一条线做海报需求，另一条线继续优化慢、不能并行的爆款拆解。", "Birthday posters came up repeatedly, had fixed deadlines and were a manageable change. I proposed prioritising the templates. The team agreed to split the work: one stream handled posters while the other kept improving slow, single-video analysis."], ["回访", "Follow-up", "修过了，不等于实际解决了", "A fix is not the same as a resolved problem", "我在 Insight Loop 里把回访做给以前报过问题的人。若他们说问题仍在，原需求回到需求池重新排序；运营可以打开原始回答，再决定优先级。", "Insight Loop prompts the people who reported the issue to try the fix. If it is still unresolved, the original request returns to the backlog. Operators can inspect the original replies and adjust its priority."]];

window.xingyaoDecisions = [["内容策划", "Content strategy", "从观众的问题切入", "Start with the viewer’s question", "脚本不从参数表开始。我先想观众最需要弄懂什么：便携款要展示体积和收纳情境，产品主图要让人快速认出商品和核心卖点。", "I start with what the viewer needs to know. Portability calls for scale and storage context; a listing video calls for immediate product recognition and a clear benefit."], ["脚本与拍摄", "Script & filming", "把文字卖点拆成能拍的镜头", "Translate claims into shots", "我负责脚本、实景拍摄和细节镜头。需要口播或演示时我会出镜；能让物件自己说明的，就用环境镜头和手部特写。", "I was responsible for scripting, location footage and detail shots. I presented when a video needed speaking or demonstration; otherwise, I relied on context and close-ups."], ["剪辑与包装", "Editing & packaging", "让剪辑节奏服务内容目的", "Cut to suit the format", "科普教程把细节留够时间，商品主图则把核心卖点提前。我负责剪辑与封面，让每支片子的第一眼就和内容对应。", "Educational films give details time to register; listing films get to the selling point earlier. I edited and made covers so the first impression matched the video."]];

window.rushMarketingSOP = [
  [
    "线路定位",
    "Route positioning",
    "先回答「这条线适不适合我」",
    "Answer “Is this trip for me?” first",
    "按路线和活动主题梳理核心卖点，把行程亮点、装备准备和参与门槛放在一起，让用户能快速判断，而不是只看到一串景点。",
    "Define the appeal of each route, then put trip highlights, equipment and participation requirements together so readers can make a decision without decoding a list of stops."
  ],
  [
    "内容与报名",
    "Discovery & booking",
    "从公众号读到活动，到小程序找到线路",
    "Give people a route from discovery to booking",
    "公众号负责路线种草和出发提醒，小程序的「最近出发」和类目负责承接查找。低报名线路优先改介绍里最影响判断的信息，而不是只加一轮曝光。",
    "The official account introduces trips and gives departure reminders; the mini program’s upcoming departures and categories help people find a route. For an underbooked route, improve the information people need to decide before adding another round of publicity."
  ],
  [
    "行前与现场",
    "Pre-trip & on-site",
    "让线路承诺落到现场体验",
    "Deliver what the route description promises",
    "把装备要求和行程重点写进行前沟通；现场带队，把主题活动和实际行程接上。合影尽量保留队旗和路线环境，让照片本身能交代活动场景。",
    "Use the pre-trip briefing to cover kit and the itinerary. On the ground, connect the themed activity to the actual route. Include the group flag and surroundings in photographs so the images tell visitors where the experience took place."
  ],
  [
    "活动后回流",
    "Post-trip content",
    "用真实笔记补足下一轮招募的信息",
    "Use traveller posts to improve the next launch",
    "用代金券和 #RushOutdoor 鼓励参与者写笔记。复盘分开看两件事：活动后有没有产生真实内容，以及低报名线路的报名有没有回升。再把有参考价值的行程细节放回线路介绍。",
    "Use vouchers and #RushOutdoor to prompt participant posts. Review content contribution and booking recovery separately, then reuse details from travellers’ experiences that will help future participants decide."
  ]
];

window.rushSOPEvidence = {
  1: [['rush-mini.jpg','Rush 旅行星球 · 小程序现版的「近期出发」和线路分类','Rush mini program · Current departures and route categories']],
  3: [
    ['rush-topic.jpg','小红书话题页 · #RushOutdoor 浏览与参与入口','Xiaohongshu · #RushOutdoor topic and participation'],
    ['rush-ugc-winter.jpg','旅行者笔记 · 乌兰布统之行','Traveller post · Ulan Butong trip'],
    ['rush-ugc-workshop.jpg','旅行者笔记 · 泰菜课程体验','Traveller post · Thai cooking experience']
  ]
};
