// Chinese case copy follows the same project IDs as the English version.
const feedbackCopyZh = {
  "insightloop": {
    "role": "问卷反馈工具 · 独立设计与开发",
    "tagline": "为「小U同学」收集和分析反馈，把一轮答卷的整理时间从约 1 天缩短到约 20 分钟",
    "body": [
      "我开发了问卷反馈工具 InsightLoop，收集编导和剪辑使用「小U同学」时遇到的问题。AI 辅助归类后，我核对原文、分析影响，把需求和优先级建议交给产品同学。",
      "小U产品团队负责评审、排期和功能迭代。我和带教在约一个月内进行了至少三轮问卷与回访。"
    ],
    "star": [
      [
        "背景",
        "问卷和后续进度分散在不同地方",
        "编导和剪辑在使用「小U同学」时遇到问题，会填问卷星或把截图发到飞书。每轮反馈量不固定，靠人工翻表，很难看出哪些是重复反馈、哪些问题还在影响工作。"
      ],
      [
        "任务",
        "让产品同学能追溯每条需求",
        "我需要把零散的描述整理成具体需求，保留使用场景和原始答卷。产品同学能据此评审，改版后我也能找到最初提问的人。"
      ],
      [
        "行动",
        "开发问卷工具，串起分析、交接和回访",
        "我独立设计并开发了 InsightLoop。AI 辅助归类，我核对原文，区分不同问题，把需求和优先级建议交给小U产品团队。产品同学决定排期和功能改动，我跟进回访。"
      ],
      [
        "结果",
        "约一个月，至少三轮问卷与回访",
        "我和带教用 InsightLoop 追踪同一条反馈从提交到回访的进展。整理一轮答卷从约 1 天缩短到约 20 分钟，未解决的问题可以带着原记录重新评估。"
      ]
    ]
  },
  "wuyou": {
    "tagline": "搭建问卷反馈工具 InsightLoop，将 50 多条需求归纳为 7 个方向，交给小U产品团队评审",
    "body": [
      "我独立开发 InsightLoop，收集和分析编导、剪辑在使用「小U同学」时遇到的问题。整理后的需求交给产品团队评审，改版后我再回访原提报人。"
    ],
    "star": [
      [
        "背景",
        "同一句「不好用」，可能指向不同问题",
        "「小U同学」是无忧传媒内部的 AI 创作工具。编导、剪辑和设计师用它拆视频、写脚本、做海报，每个人遇到的问题都和手头的任务有关。"
      ],
      [
        "任务",
        "弄清谁在哪一步遇到了什么问题",
        "我通过问卷和一对一访谈，追问当时在做什么、哪一步做不下去、会不会耽误交付，把答案整理给负责小U的产品同学。"
      ],
      [
        "行动",
        "用 InsightLoop 整理和交接需求",
        "我独立设计并开发了这套问卷反馈工具。收集答卷后，我复核 AI 的归类建议，附上原始描述、影响和建议优先级，交给产品团队评审。"
      ],
      [
        "结果",
        "累计 50 多条需求，整理为 7 个方向",
        "小U产品团队据此讨论排期和功能改动。我参与上线前验证，并在改版后回访原提报人，记录哪些问题已经解决、哪些还需要跟进。"
      ]
    ]
  }
};
for (const entry of window.portfolio.works) {
 if (Object.hasOwn(feedbackCopyZh,entry.id)) Object.assign(entry,feedbackCopyZh[entry.id]);
}

// Bilingual editorial sections. All routes reuse the gallery's existing project IDs.
const selections = ['insightloop','biskery','zeekr'];
function folioNav(){
 const pages=[
  ['bio','关于我','About'],['index','精选作品','Work'],['demos','在线体验','Playground'],
  ['notes','项目之外','Beyond Projects'],['resume','简历','CV'],['contact','联系','Contact']
 ];
 return '<div class="folio-nav" role="navigation" aria-label="'+t('作品集导航','Portfolio')+'">'+
  pages.map(([id,zh,en])=>'<a href="'+routePath(id)+'"'+(page===id?' aria-current="page"':'')+'>'+t(zh,en)+'</a>').join('')+'</div>';
}
function featuredWork(){
 const picks=[
  [t('AI 产品运营','AI product operations'),t('小U问卷反馈工具 · 整理答卷从约 1 天到 20 分钟。','Xiao U survey feedback · A day of sorting reduced to about 20 minutes.')],
  [t('品牌营销','Brand marketing'),t('用 38 秒讲清一块饼干为什么值得寄回家。','A 38-second film about a biscuit worth sending home.')],
  [t('用户运营','Community operations'),t('车主与培训师现场对谈，266 人报名，78 人签到。','266 registrations and 78 check-ins for an owner Q&A.')]
 ];
 return folioNav()+'<div class="edition"><h1 id="heading">'+t('精选作品','Featured Work')+'</h1><a href="#catalogue" data-jump="catalogue">'+t('全部作品','All work')+' ↓</a></div>'+
 '<div class="picks">'+selections.map((id,i)=>{
  const w=localise(works.find(x=>x.id===id));
  return '<a class="pick" href="'+routePath(id)+'" data-feature="'+id+'"><picture class="still">'+(id==='zeekr'?'<source media="(max-width:780px)" srcset="'+src('lynk.jpg')+'">':'')+'<img src="'+src(cover(id))+'" alt=""></picture><small>0'+(i+1)+'　/　'+picks[i][0]+'</small><strong>'+w.title+' <i aria-hidden="true">↗</i></strong><span>'+picks[i][1]+'</span></a>';
 }).join('')+'</div>'+skillMap(true);
}
function skillMap(fold){
 const skills=[
  ['AI 产品运营','AI product operations','用问卷和访谈收集反馈，拆分需求交给产品团队，改版后再回访。','I analyse surveys and interviews, pass requests to the product team and follow up after releases.',['wuyou','insightloop']],
  ['用户增长','User growth','把活动参与、功能使用和后续复访分开看，找到用户在哪一步离开。','I separate participation, feature adoption and return visits to see where people drop out.',['didi','zeekr','rush']],
  ['品牌与内容','Brand & content','从商户最想让顾客记住的细节出发，选择实拍或 AI 叙事。','I choose live action or AI storytelling around what customers should remember.',['biskery','fusion']],
  ['团队管理','Team leadership','统筹四个部门的内容协作，带成员练习脚本写作和数据分析。','I coordinated four teams and coached contributors in scriptwriting and data analysis.',['media']],
  ['独立开发','Independent builds','从自己的使用习惯出发，做出可以直接在浏览器里试用的工具。','I turn everyday habits into working browser tools.',['house','piano']],
  ['影像创作','Visual storytelling','用角色参考、镜头衔接和剪辑节奏保持故事连贯。','I use character references, matching shots and pacing to keep a story coherent.',['luozi','visual']]
 ];
 const body='<div class="skill-rows">'+skills.map(([a,b,c,d,ids])=>'<div><h3>'+t(a,b)+'</h3><p>'+t(c,d)+'</p><span>'+ids.map(id=>'<a href="'+routePath(id)+'">'+localise(works.find(w=>w.id===id)).title+' ↗</a>').join('')+'</span></div>').join('')+'</div>';
 const heading=t('能力地图','Skills in practice');
 return fold?'<details class="skill-map"><summary>'+heading+' <small>'+t('从能力找案例','Browse by skill')+'</small></summary>'+body+'</details>':'<div class="field"><h2>'+heading+'</h2>'+body+'</div>';
}
function readNotes(){
 const essays=[
  ['01　/　Yuti','拆解一条视频，应该留下什么？','What should survive a video breakdown?',
   '我在做 Yuti 时，把「拆解爆款」和「写原创」分开。拆解阶段需要保存的是开头提出了什么问题、哪个画面给出证据，以及观众为什么愿意继续看。到了创作阶段，再从自己的素材里选一个能回答问题的场景。',
   'While designing Yuti, I separated analysing an existing video from writing a new one. I want to capture the opening question, the shot that supplies evidence and the reason to keep watching. Only then do I look for a scene in my own footage that can answer the question.',
   '我想用同一个旅行选题试两次。一次只提供标题，一次再加入我收藏的开头和手头素材。逐镜检查哪些建议能拍、哪些要补录、哪些只是重复了参考视频。',
   'I would test one travel brief twice, first with a title alone and then with saved openings and available footage. For each shot I would check what I could film, what needed a new recording and what merely copied the reference.','wuyou'],
  ['02　/　Inspiration AI','「车主」这个标签，能指导一场活动吗？','Is “car owner” a useful audience brief?',
   '设计营销简报时，我发现年龄和身份能描述一个人，却很难直接决定现场该讲什么。第一次接触车型的人想问补能需要多久，已经在用车的人有自己的长途经历。两类人坐在一起，对谈就比单向介绍更有价值。',
   'Age and occupation describe a person, yet they tell me little about the programme for an event. A prospective buyer may wonder about charging stops. A current owner has a road trip to talk about. Pairing the two gives the event a reason to be a conversation.',
   '我会给同一份活动简报换两次目标人群。如果渠道、内容和后续动作都没有变化，就要回头检查简报里有没有写清楚用户要做的决定。',
   'I would switch audiences in the same brief. If channels, content and follow-up stay identical, I would revisit the decision each audience needs to make.','zeekr'],
  ['03　/　The Biskery','一个镜头怎么证明这是定制礼物？','Which shot makes a gift feel personal?',
   '如果只拍奶奶拆开盒子时的反应，这段故事也适用于鲜花或巧克力。我让同一张祖孙合照先出现在手机上，再印到糖霜上。观众看到第二次，就能认出这是她们自己的记忆。',
   'A grandmother opening a box could advertise flowers or chocolate. I brought the same family photograph back, first on a phone and then on the icing. The second appearance makes the gift specific to these two people.',
   '下一次看片，我会先关掉声音和片尾标志，问观众记住了哪件商品、想把它送给谁。两个回答能分别检验卖点与送礼场景。',
   'For a first viewing I would mute the film and hide the end card. What product do people remember? Who would they send it to? Those answers test product recall and the gifting occasion separately.','biskery'],
  ['04　/　InsightLoop','一次回访里，沉默意味着什么？','What does silence mean after a release?',
   '用户没再提问题，可能是功能改善了，也可能是他这周根本没用过。把这两种情况放在一起，会让团队看不出哪些改动仍然缺少证据。',
   'Someone may stop reporting a problem because a fix worked, or because the task never came up again. Combining those answers hides the changes that still need evidence.',
   '我把「没试过新版」单列为待验证。下次遇到相同任务时，再追问上次卡住的那一步能否完成。','I keep “haven’t tried it” open. When the same task comes up again, I ask whether the person could complete the exact step that was blocked.','insightloop']
 ];
 return folioNav()+'<h1 id="heading">'+t('项目之外','Beyond Projects')+'</h1><p>'+t('做产品、策划活动和剪片时，我记下了几个值得再试一次的问题。','Questions from building tools, planning events and editing films that I want to test again.')+'</p><div class="essays">'+essays.map(([label,a,b,c,d,e,f,id])=>
 '<div class="essay"><small>'+label+'</small><h2>'+t(a,b)+'</h2><p>'+t(c,d)+'</p><p>'+t(e,f)+'</p><a href="'+routePath(id)+'">'+t('相关案例','Related work')+'　'+localise(works.find(w=>w.id===id)).title+' →</a></div>').join('')+'</div>';
}
function factStrip(rows){
 return '<dl class="facts">'+rows.map(([n,a,b])=>'<div><dt>'+t(a,b)+'</dt><dd>'+n+'</dd></div>').join('')+'</dl>';
}
function loopOpening(){
 return '<p>'+t('我独立开发了问卷反馈工具 InsightLoop。无忧传媒内容策划部的 30 多位编导和剪辑用它反馈「小U同学」的使用问题。我分析答卷，整理需求和优先级建议，交给小U产品团队评审。','I designed and built InsightLoop. Over 30 producers and editors in Wuyou Media’s content planning department used it to report issues with Xiao U. I analysed their responses and sent requests and suggested priorities to the product team.')+'</p>'+
 factStrip([['30+','使用工具的编导与剪辑','Producers and editors using the tool'],['50+','调研累计梳理的需求','Requests across the research'],['7','交给产品团队评审的方向','Themes for product review']])+
 '<p class="scope-note">'+t('每轮反馈量随工作中遇到的问题而变化。耗时为实际工作估算，只计算答卷整理时间。','The number of reports varied by round. The time estimate covers sorting and summarising responses only.')+'</p>'+
 '<div class="trial-links"><a href="#trial" data-jump="trial">'+t('体验需求交接','Try a handover')+' ↓</a><a href="#checks" data-jump="checks">'+t('看验收方案','See the test plan')+' ↓</a></div>';
}
function loopWorkflow(){
 const lanes=[
  [t('过去','Before'),t('问卷星收集','Survey'),t('飞书人工整理','Manual sorting'),t('团队评审','Team review'),t('难追溯原反馈','Hard to trace back')],
  ['InsightLoop',t('问卷收集','Survey'),t('AI 归类与人工复核','AI + human review'),t('交给产品团队评审','Product review'),t('定向回访','Follow-up')]
 ];
 return '<div class="field"><small>'+t('工作流程','WORKFLOW')+'</small><h2>'+t('问卷收上来后，产品团队能看到什么？','What reaches the product team?')+'</h2>'+
 lanes.map(([name,...steps])=>'<div class="lane"><strong>'+name+'</strong><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></div>').join('')+
 '<p>'+t('内部版接入过 Kimi、DeepSeek 和通义千问。模型帮助归纳相似反馈，运营对照原文判断两个问题能不能合并，再结合交付日期调整优先级。','The internal version used Kimi, DeepSeek and Qwen. The models helped group similar feedback. Operators checked the source text before merging requests and adjusted priorities around deadlines.')+'</p>'+
 '<p>'+t('我交给产品同学的是一组带有原始反馈、使用场景和建议优先级的需求。小U团队决定排期和功能改动。我再向最初提问的人核实改动是否有效。公开原型不连接企业系统。','I passed the product team a list of requests with the original reports, use cases and suggested priorities. The Xiao U team decided what to change and when. I checked the outcome with the people who had raised the issues. The public prototype is separate from company systems.')+'</p></div>';
}
function loopChecks(){
 const rows=[
 ['归类','Grouping','一条解析很慢，另一条说无法同时处理多条。','One video is slow. Several cannot run together.','保留两条需求，分别检查单条耗时和并行启动能力。','Keep two requests. Check elapsed time and concurrent starts separately.'],
 ['排序','Prioritisation','高频的拆解问题，遇上有固定交付日的生日海报。','Frequent analysis issues compete with a fixed poster deadline.','能查看原话、截止日和影响范围，运营可以改排序。','The operator can check the source, deadline and impact, then change the order.'],
 ['回访','Follow-up','提报人近期没试过新版本。','The reporter has not tried the release.','保留待验证状态，不计入已解决。','Keep the request pending and exclude it from resolved issues.'],
 ['重开','Reopening','改版后，同一位编导仍无法同时解析两条视频。','The same producer still cannot start two videos together.','原需求带着回访记录回池，避免新增重复项。','Reopen the original request with its history intact.']
 ];
 return '<div class="field" id="checks"><small>'+t('评测设计 · 待验证','EVALUATION PLAN')+'</small><h2>'+t('四个容易误判的场景','Four cases to test')+'</h2><p>'+t('我会先请运营独立判断，再对照 AI 建议，逐条记录分歧。下表列出预期行为，尚无实测通过率。','I would ask an operator to judge each case independently, then compare the AI suggestion and log disagreements. These are expected behaviours. Pass rates have yet to be measured.')+'</p><table class="checks"><thead><tr><th>'+t('环节','Step')+'</th><th>'+t('测试输入','Input')+'</th><th>'+t('通过条件','Pass condition')+'</th></tr></thead><tbody>'+rows.map(([a,b,c,d,e,f])=>'<tr><th scope="row">'+t(a,b)+'</th><td>'+t(c,d)+'</td><td>'+t(e,f)+'</td></tr>').join('')+'</tbody></table></div>';
}

function reflection(id){
 const entries={
  insightloop:['为什么我保留了人工排序？','Why keep a person in the ranking process?',
   '写工具之前，生日海报的需求已经出现在问卷里。只看提及次数，团队很容易先盯着高频的解析问题。把生日档期放回去，决定就变了。我希望 AI 帮我找出相似的说法，再由运营把交付时间和受影响的人带回讨论。','The poster requests predated the tool. Frequency alone drew attention to video analysis. The birthday deadline changed my recommendation. I want AI to surface similar wording and an operator to bring timing and the people affected back into the discussion.'],
  biskery:['顾客看完，能说出饼干特别在哪里吗？','What makes this biscuit different?',
   '到店拍摄让我发现，打印照片的那几秒最能说明产品的特别之处。实拍探店适合让人认识店主，AI 短片则能把利兹的下单和远方的拆礼放进同一条故事里。店方愿意分享是创意反馈。要判断曝光，我会再看发布后的非粉丝触达、观看完成率和定制页访问。','Seeing the printer at work changed my brief. A shop visit introduces the baker. The animated film connects ordering in Leeds to opening a gift far away. The shop’s willingness to share tells me how the story landed with the client. To assess reach I would also check non-follower reach, completion rate and visits to the customisation page.'],
  zeekr:['从邀约到现场，哪里最容易掉人？','Where might people drop out?',
   '在极氪实习时，我协办了领克的这场活动。下次我会按邀约渠道分别记录报名、行前确认和到场，再把现场提问与自愿留下的后续咨询分开统计。这样能判断下一场该优先改提醒时间、邀约内容，还是对谈环节。','I supported this Lynk & Co event during my ZEEKR internship. Next time I would track registrations, confirmations and attendance by channel, then separate questions on the night from voluntary requests for follow-up. That would help me choose between changing reminders, invitations or the discussion itself.'],
  didi:['先填写常用地的人，本来就更活跃吗？','Were early adopters already more active?',
   '下次复盘，我会先按活动前的充电频次和最近一次下单时间分组，再在同类用户中比较七日复访与复购。若差距缩小，就需要重新估计原有活跃度对结果的影响。','I would group drivers by charging frequency and recency before the campaign, then compare seven-day returns and repeat purchases within each group. A narrower gap would prompt a closer look at prior engagement.'],
  rush:['如何解释报名回升的 35%？','What could explain the 35% rise?',
   '线路介绍和旅行者笔记同时发生了变化，季节和可售名额也会影响报名。我会用相同天数的招募窗口，逐条核对线路、价格和名额，再看从笔记进入详情页的人有多少完成报名。','Trip descriptions and traveller posts changed together. Season and capacity also affect bookings. I would compare equal recruitment windows, check price and capacity route by route, and then trace visits from traveller posts through to registration.'],
  fusion:['播放量能回答客户的问题吗？','What can a view count tell a client?',
   '转换插头视频的播放数据属于团队的单条内容。它说明一个具体使用问题可以吸引陌生观众。面对本地商户，我还会追问想要附近的人到店，还是希望异地用户下单，再决定把地址和定制链接中的哪一个放在结尾。','The adapter Reel shows how one practical question reached people beyond our followers. For a local client, I would first ask whether they want nearby visitors or orders from further away. That decides whether the final shot should give directions or a link to personalise a gift.']
 };
 const item=entries[id];
 if(!item)return '';
 return '<div class="field reflection"><small>'+t('个人复盘','REFLECTION')+'</small><h2>'+t(item[0],item[1])+'</h2><p>'+t(item[2],item[3])+'</p></div>';
}
function followPrompt(choice){
 const options=[
  ['生日海报 · 这周的达人海报能用新版模板按时交付吗？','Birthday posters · Could the designer deliver this week’s posters on time using the new templates?'],
  ['爆款拆解 · 编导现在能同时启动两条视频的解析吗？','Video analysis · Can the producer now start two videos at once?'],
  ['两条线并行 · 先核对视频这条线。单条提速后，编导能同时启动两条解析吗？海报另行回访。','Parallel work · Check the video track first. A single video is faster, but can the producer start two at once? Check posters separately.']
 ];
 return t(...options[choice]);
}


function caseHighlights(id){
 if(id==='insightloop')return loopOpening();
 if(id==='zeekr')return factStrip([['266','同场报名人数','Registrations'],['78','现场签到人数','Event check-ins'],['29.3%','签到率 · 78 ÷ 266','Check-in rate · 78 ÷ 266']]);
 if(id==='media')return '<small class="team-year">'+t('2023–2024 学年 · 宣传策划部团队成果','2023–24 · Planning team output')+'</small>'+
  factStrip([['12','《学长浙漾说》总期数','Student interview editions'],['2','其中的线下宣讲场次','Live sessions included in the 12'],['22','「青年大学习」图文','Youth learning articles']]);
 return '';
}
function feedbackHandover(){
 const cases=[
  [t('单条解析慢','A long wait for one video'),t('单条视频解析要等很久。','Analysing one video takes too long.'),t('记录单条解析从提交到出结果的耗时。','Measure the time from submitting one video to receiving the result.')],
  [t('多条无法并行','Videos have to run in sequence'),t('比对多条视频时，要等上一条结束才能提交下一条。','When comparing videos, I have to wait for one to finish before starting the next.'),t('确认第一条仍在解析时，能否启动第二条。','Check whether a second video can start while the first is still running.')]
 ];
 return '<div class="field handover"><small>'+t('InsightLoop · 需求交接示例','INSIGHTLOOP · SAMPLE HANDOVER')+'</small><h2>'+t('同样是「等太久」，为什么拆成两条需求？','Why split two reports about waiting?')+'</h2>'+
 '<div class="issue-pair">'+cases.map(([name,report,check])=>'<div><small>'+name+'</small><p>'+report+'</p><h3>'+t('建议核实','Check')+'</h3><p>'+check+'</p></div>').join('')+'</div><p>'+
 t('如果把两条合成「提升解析速度」，第一条即使变快，编导仍得排队提交。我把等待时间和并行能力分开整理，交给产品同学分别评估。','A faster result for one video can still leave an editor queuing to submit the next. I separated processing time from parallel use so the product team could assess them independently.')+'</p></div>';
}
function inDevelopment(){
 const projects=[
  ['Yuti',t('从收藏的拍法，到自己的分镜','From saved references to an original shot list'),
   t('把参考视频的拆解和原创脚本分开。前者保存开头、镜头与节奏，后者从自己的主题、口播和素材出发。','I separated reference analysis from original writing. The library captures hooks, shots and pacing. A new script starts with my own subject, narration and footage.'),
   t('我用乌兰布统攻略整理了 4 个版本、6 段口播和 16 镜主稿。下一步要验证只给类别和主题时，选出的参考片段是否真能用来拍。','My winter travel case includes four versions, six spoken sections and a 16-shot master script. Next I want to test whether a category and a topic are enough to retrieve useful filming references.')],
  ['Inspiration AI',t('先明确营销目标，再写活动方案','Choosing a campaign objective before writing the plan'),
   t('我把简报中笼统的目标人群拆成年龄、身份和用户阶段。使用者可以修改推荐组合，主目标决定后续复盘指标。','I split the audience brief into age, role and customer stage. Planners can edit the suggested audience, and the main objective determines the metric to review.'),
   t('原型把策略草稿拆成可分别检查的步骤。下一步用同一场活动切换新客和已有用户，检查渠道、内容和衡量方式是否随之改变。','The prototype breaks a strategy into reviewable steps. Next I would switch the same event brief between new and existing customers and compare the channels, messaging and measures.')]
 ];
 return '<div class="field studio" id="studio"><small>'+t('开发中 · 设计记录','IN DEVELOPMENT · DESIGN NOTES')+'</small><h2>'+t('正在打磨的 AI 工具','AI tools in progress')+'</h2>'+projects.map(([name,heading,detail,next])=>'<div class="studio-row"><strong>'+name+'</strong><div><h3>'+heading+'</h3><p>'+detail+'</p><p>'+next+'</p></div></div>').join('')+'<a href="'+routePath('notes')+'">'+t('阅读项目之外','Read Beyond Projects')+' →</a></div>';
}
function renderContacts(){
 const links=[
  [t('求职邮箱','Email'),'yllld8848@gmail.com','mailto:yllld8848@gmail.com'],
  ['LinkedIn','Lily Yang','https://www.linkedin.com/in/lily-yang-98312b439/'],
  ['GitHub','yllld8848Lilyang','https://github.com/yllld8848Lilyang']
 ];
 return folioNav()+'<small>LILY YANG</small><h1 id="heading">'+t('联系','Contact')+'</h1><p>'+t('欢迎联系我，聊聊 AI 产品运营、内容运营和品牌营销的工作机会。','I’d love to hear about opportunities in AI product operations, content and brand marketing.')+'</p>'+
 '<div class="contact-list">'+links.map(([name,label,url])=>'<a href="'+url+'"'+(url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'><small>'+name+'</small><span>'+label+'</span><i aria-hidden="true">↗</i></a>').join('')+
 '<div><small>'+t('微信','WeChat')+'</small><span>yllld8848</span><button type="button" id="copy-wechat">'+t('复制微信号','Copy ID')+'</button></div></div><p id="copy-status" role="status"></p><a class="primary-live" href="#/resume">'+t('查看简历','View CV')+' →</a>';
}

