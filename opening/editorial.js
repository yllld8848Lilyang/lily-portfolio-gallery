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
 return folioNav()+'<div class="edition"><h1 id="heading">'+t('精选作品','Featured Work')+'</h1><div class="index-shortcuts"><a href="#recent" data-jump="recent">'+t('近期作品','Recent work')+' ↓</a><a href="#catalogue" data-jump="catalogue">'+t('全部作品','All work')+' ↓</a></div></div>'+
 '<div class="picks">'+selections.map((id,i)=>{
  return '<a class="pick" href="'+routePath(id)+'" data-feature="'+id+'"><picture class="still"><img src="'+src(cover(id))+'" alt="'+plateLabel(id)+'" width="1280" height="720"></picture>'+zoneTag(id)+'<span>'+picks[i][1]+'</span></a>';
 }).join('')+'</div>'+skillMap(true);
}
// The same six skills are available in the work index and in About.
const guideAssets={};
const guideURL=stem=>guideAssets[stem]||'art/guide/'+stem+'.webp';
const stops=[
 {name:['AI 产品运营','AI product operations'],label:['产品运营','Product'],place:['反馈邮局','Feedback Post Office'],x:18,y:38,pose:'look',
 text:['编导和剪辑说「等太久」，可能卡在处理速度，也可能卡在排队。我用 InsightLoop 整理问卷，回看反馈原文，再把需要分开验证的问题交给小U产品团队。','When editors said they were waiting too long, I checked whether processing or queuing caused the delay. I used InsightLoop to review the survey responses and sent the Xiao U team two distinct questions to investigate.'],ids:['insightloop','wuyou','yunshiji']},
 {name:['用户增长','User growth'],label:['用户增长','Growth'],place:['增长温室','Growth Greenhouse'],x:50,y:37,pose:'jump',
 text:['极氪车主活动有 266 人报名，78 人到场。我把招募、报名和签到分开看，找出下次活动最值得跟进的环节。','At ZEEKR, 266 people signed up and 78 checked in. I separated recruitment, registration and attendance to see where follow-up could help most.'],ids:['zeekr','didi','rush']},
 {name:['品牌与内容','Brand and content'],label:['品牌内容','Brand'],place:['故事烘焙坊','Story Bakery'],x:82.5,y:39,pose:'heart',
 text:['给利兹的 The Biskery 拍片时，我让同一张合照先出现在手机里，再出现在饼干上。两次露面，就把定制礼物和想家的心情连起来了。','For The Biskery in Leeds I showed a family photo on a phone, then on a biscuit. Repeating the image linked a personalised gift to missing home.'],ids:['biskery','fusion','inspiration']},
 {name:['团队管理','Team leadership'],label:['团队管理','Leadership'],place:['校园编辑部','Campus Newsroom'],x:18,y:81,pose:'hello',
 text:['担任校青年融媒体中心主任时，我统筹四个部门的内容协作，带成员练脚本、看数据，让一次活动从选题走到发布和复盘。','As Director of the University Youth Media Centre, I coordinated four teams. I coached members on writing scripts and reviewing data, from the first pitch to the post-publication review.'],ids:['media']},
 {name:['独立开发','Independent builds'],label:['独立开发','Building'],place:['创作工坊','Maker Workshop'],x:50,y:82,pose:'build',
 text:['拍旅行攻略时，我用 UTi 拆镜头，再用小羊封面机排标题。做游戏时，我把同样的拆解方法用在关卡上，让玩家先学会找钥匙，再试着和影子反向走。','For travel guides, I break shots down in UTi and lay out titles in Lily Cover Studio. I also break games into small steps. Players learn to find a key before tackling a mirror-image puzzle.'],ids:['yuti','coverlab','places','house','courier','piano','treegift']},
 {name:['影像创作','Visual storytelling'],label:['影像创作','Film'],place:['小羊放映室','Lily’s Cinema'],x:82,y:81,pose:'photo',
 text:['做短片时，我会先确定观众该看见的动作，再安排镜头和转场。从电商教程到角色动画，我都用这个方法检查画面能不能把故事讲明白。','I start by choosing the action the viewer needs to see, then plan the shots and transitions around it. I use that test for product tutorials, illustrated stories and character animation.'],ids:['visual','luozi','xingyao','lily']}
];
let currentStop=0,guideMotion=true;
function guideSrc(pose){
 return guideURL(pose+(quiet()||lightweight.matches||!guideMotion?'-still':''));
}
function stopNote(i){
 const d=stops[i],compact=d.ids.length>4;
 return '<div class="atlas-count">0'+(i+1)+' / 06　·　'+t(...d.place)+'</div><h3>'+t(...d.name)+'</h3><p>'+t(...d.text)+'</p><div class="atlas-links'+(compact?' atlas-grid':'')+'">'+d.ids.map(id=>{
  const label=compact?plateLabel(id).split(' · ')[0]:localise(works.find(w=>w.id===id)).title;
  return '<a href="'+routePath(id)+'" data-atlas-link>'+label+' <span aria-hidden="true">↗</span></a>';
 }).join('')+'</div>';
}
function stopPos(i){
 const s=stops[i];
 return [s.x+(i%3===2?-9:9),s.y-2];
}
function guideToggle(){
 if(quiet()||lightweight.matches)return '';
 return '<button class="guide-toggle" type="button" data-guide-toggle aria-pressed="'+guideMotion+'">'+(guideMotion?t('暂停动效','Pause motion'):t('开启动效','Play motion'))+'</button>';
}
function skillMap(fold){
 const s=stops[currentStop],[x,y]=stopPos(currentStop),h=t('能力地图','Skills map');
 const map='<div class="atlas"><div class="atlas-bar"><span>'+t('点选建筑，跟小羊去看相关作品。','Pick a building to explore the work inside.')+'</span>'+guideToggle()+'</div>'+
 '<div class="atlas-layout"><div class="atlas-art" role="group" aria-label="'+h+'"><img class="atlas-paper" alt="" width="1536" height="1024" loading="lazy" src="'+guideURL('town')+'">'+
 stops.map((d,i)=>'<button type="button" class="atlas-stop" data-stop="'+i+'" style="left:'+d.x+'%;top:'+d.y+'%" aria-pressed="'+(i===currentStop)+'" aria-label="'+t(...d.name)+' · '+t(...d.place)+'" aria-controls="atlas-note"><span>'+t(...d.label)+'</span></button>').join('')+
 '<img class="atlas-lamb" aria-hidden="true" alt="" loading="lazy" data-pose="'+s.pose+'" src="'+guideSrc(s.pose)+'" style="left:'+x+'%;top:'+y+'%"></div>'+
 '<div class="atlas-note" id="atlas-note" aria-live="polite" aria-atomic="true">'+stopNote(currentStop)+'</div></div></div>';
 return fold?'<details class="skill-map"><summary>'+h+' <small>'+t('从能力找案例','Browse by skill')+'</small></summary>'+map+'</details>':'<div class="field bio-atlas" id="skills"><h2>'+h+'</h2>'+map+'</div>';
}
function travelTo(i,root){
 const old=currentStop;
 currentStop=i;
 const stopsUI=root.querySelectorAll('[data-stop]');
 for(const el of stopsUI)el.setAttribute('aria-pressed',String(Number(el.dataset.stop)===i));
 const note=root.querySelector('.atlas-note');
 note.innerHTML=stopNote(i);
 const lamb=root.querySelector('.atlas-lamb');
 const [x,y]=stopPos(i),[px,py]=stopPos(old);
 lamb.dataset.pose=stops[i].pose;
 const box=root.querySelector('.atlas-art');
 const finish=()=>{lamb.src=guideSrc(lamb.dataset.pose);};
 if(lamb.trip){lamb.trip.onfinish=null;lamb.trip.cancel();lamb.trip=null;}
 lamb.style.left=x+'%';lamb.style.top=y+'%';
 if(!guideMotion||quiet()||lightweight.matches||!lamb.animate||old===i||!box.clientWidth){finish();return;}
 // Short trips follow the lanes between houses. Stop at the selected doorstep.
 const waypoints=[[px,py]];
 if(Math.abs(py-y)>22){
  const lane=px<50?32:66;
  waypoints.push([lane,py],[lane,56],[lane,y]);
 }
 waypoints.push([x,y]);
 const frames=waypoints.map(([left,top])=>({left:left+'%',top:top+'%'}));
 lamb.src=guideURL('walk');
 lamb.trip=lamb.animate(frames,{duration:Math.min(1120,400+Math.hypot(x-px,y-py)*8),easing:'ease-in-out'});
 lamb.trip.onfinish=()=>{lamb.trip=null;finish();};
}
const gestures=[
 ['hello','打招呼','Wave'],['walk','走路','Walk'],['look','看这里','Point'],['idea','有灵感','Idea'],
 ['build','敲电脑','Type'],['photo','拍照','Camera'],['jump','开心跳','Jump'],['heart','比心','Heart']
];
let gestureIndex=0;
const inUse=[
 ['winter','乌兰布统跨年攻略','A winter trip to Ulan Butong','把小羊放在肩膀旁，给雪地和人物留出空间。','A small shoulder companion leaves the landscape in view.'],
 ['keys','圣诞钢琴树','Christmas Piano Tree','小羊在琴键旁探头，和手势一起引出玩法。','A small figure by the keys points to the gesture controls.'],
 ['pip','星星邮差','The Star Courier','小羊抱着礼盒，呼应游戏里找回礼物的任务。','A gift in the lamb’s arms echoes the game’s mission.']
];
function lilyShow(){
 const [pose,zh,en]=gestures[gestureIndex];
 return '<div class="lily-live"><div class="lily-top"><h2>'+t('给小羊挑个动作','Pick a gesture')+'</h2>'+guideToggle()+'</div>'+
 '<div class="pose-lab"><div class="pose-scene"><img loading="lazy" class="pose-preview" width="208" height="208" src="'+guideSrc(pose)+'" alt="'+t(zh,en)+'" data-pose="'+pose+'"></div>'+
 '<div class="pose-keys" role="group" aria-label="'+t('小羊动作','Lily’s gestures')+'">'+gestures.map(([k,a,b],i)=>'<button type="button" data-gesture="'+i+'" aria-pressed="'+(i===gestureIndex)+'">'+t(a,b)+'</button>').join('')+'</div></div>'+
 '<h2>'+t('小羊出现在我的笔记里','Lily in my posts')+'</h2><div class="lily-examples">'+inUse.map(([file,a,b,c,d])=>'<figure><a href="'+guideURL(file)+'" target="_blank" rel="noopener" aria-label="'+t('查看原图','Open image')+' · '+t(a,b)+'"><img loading="lazy" width="800" height="1067" src="'+guideURL(file)+'" alt="'+t(a,b)+'"></a><figcaption><strong>'+t(a,b)+'</strong>'+t(c,d)+'</figcaption></figure>').join('')+'</div></div>';
}
function guideAction(e){
 const btn=e.target.closest('[data-stop],[data-guide-toggle],[data-gesture]');
 if(!btn)return false;
 if(btn.hasAttribute('data-stop'))travelTo(Number(btn.dataset.stop),btn.closest('.atlas'));
 if(btn.hasAttribute('data-gesture')){
  gestureIndex=Number(btn.dataset.gesture);
  const group=btn.closest('.pose-lab'),img=group.querySelector('.pose-preview');
  const [pose,zh,en]=gestures[gestureIndex];
  img.dataset.pose=pose;img.src=guideSrc(pose);img.alt=t(zh,en);
  for(const item of group.querySelectorAll('[data-gesture]'))item.setAttribute('aria-pressed',String(item===btn));
 }
 if(btn.hasAttribute('data-guide-toggle')){
  guideMotion=!guideMotion;
  btn.setAttribute('aria-pressed',String(guideMotion));
  btn.textContent=guideMotion?t('暂停动效','Pause motion'):t('开启动效','Play motion');
  for(const img of document.querySelectorAll('article [data-pose]')){
    if(img.trip){img.trip.onfinish=null;img.trip.cancel();img.trip=null;}
    img.src=guideSrc(img.dataset.pose);
  }
 }
 return true;
}
function readNotes(){
 const essays=[
  ['01　/　UTi · Yuti','拆解一条视频，应该留下什么？','What should survive a video breakdown?',
   '我在做 Yuti 时，把「拆解爆款」和「写原创」分开。拆解阶段需要保存的是开头提出了什么问题、哪个画面给出证据，以及观众为什么愿意继续看。到了创作阶段，再从自己的素材里选一个能回答问题的场景。',
   'While designing Yuti, I separated analysing an existing video from writing a new one. I want to capture the opening question, the shot that supplies evidence and the reason to keep watching. Only then do I look for a scene in my own footage that can answer the question.',
   '我想用同一个旅行选题试两次。一次只提供标题，一次再加入我收藏的开头和手头素材。逐镜检查哪些建议能拍、哪些要补录、哪些只是重复了参考视频。',
   'I would test one travel brief twice, first with a title alone and then with saved openings and available footage. For each shot I would check what I could film, what needed a new recording and what merely copied the reference.','yuti'],
  ['02　/　Inspiration AI','「车主」这个标签，能指导一场活动吗？','Is “car owner” a useful audience brief?',
   '设计营销简报时，我发现年龄和身份能描述一个人，却很难直接决定现场该讲什么。第一次接触车型的人想问补能需要多久，已经在用车的人有自己的长途经历。两类人坐在一起，对谈就比单向介绍更有价值。',
   'Age and occupation describe a person, yet they tell me little about the programme for an event. A prospective buyer may wonder about charging stops. A current owner has a road trip to talk about. Pairing the two gives the event a reason to be a conversation.',
   '我会给同一份活动简报换两次目标人群。如果渠道、内容和后续动作都没有变化，就要回头检查简报里有没有写清楚用户要做的决定。',
   'I would switch audiences in the same brief. If channels, content and follow-up stay identical, I would revisit the decision each audience needs to make.','inspiration'],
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
function renderContacts(){
 const links=[
  [t('求职邮箱','Email'),'yllld8848@gmail.com','mailto:yllld8848@gmail.com'],
  [t('中国手机','China mobile'),'+86 195 5810 7086','tel:+8619558107086'],
  [t('英国手机','UK mobile'),'+44 7349 282270','tel:+447349282270'],
  ['LinkedIn','Lily Yang','https://www.linkedin.com/in/lily-yang-98312b439/'],
  ['GitHub','yllld8848Lilyang','https://github.com/yllld8848Lilyang']
 ];
 return folioNav()+'<small>LILY YANG</small><h1 id="heading">'+t('联系','Contact')+'<a class="guide-friend" href="'+routePath('lily')+'" aria-label="'+t('看看小羊的其他动作','See Lily’s other gestures')+'"><img data-pose="heart" src="'+guideSrc('heart')+'" alt="" width="96" height="96"></a></h1><p>' +t('欢迎联系我，聊聊 AI 产品运营、内容运营和品牌营销的工作机会。','I’d love to hear about opportunities in AI product operations, content and brand marketing.')+'</p>'+
 '<div class="contact-list">'+links.map(([name,label,url])=>'<a href="'+url+'"'+(url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'><small>'+name+'</small><span>'+label+'</span><i aria-hidden="true">↗</i></a>').join('')+
 '<div><small>'+t('微信','WeChat')+'</small><span>yllld8848</span><button type="button" id="copy-wechat">'+t('复制微信号','Copy ID')+'</button></div></div><p id="copy-status" role="status"></p><a class="primary-live" href="#/resume">'+t('查看简历','View CV')+' →</a>';
}


// Recent independent work. Keep source files and personal drafts out of the gallery.
const recentProjects = [
 {
  id:'yuti',title:['UTi · Yuti 短视频工作台','UTi · Yuti Video Studio'],role:['内容产品设计','Content product design'],
  teaser:['从参考片到 16 镜原稿','From references to a 16-shot script'],
  tagline:['拆一条约克旅行视频，再为乌兰布统写脚本。我想留下的是拍法，换个目的地也能用。','I broke down a York travel clip and wrote a new script for a winter trip to Ulan Butong. What could I reuse when the destination changed?'],
  photos:[
   ['yuti-home.jpg','工作台把对标研究、原创创作和分镜整理分开。','Yuti separates video research, original writing and shot planning.'],
   ['yuti-clips.jpg','约克回程攻略 · 12 秒、288 帧，拆成 6 段。','A 12-second York return-trip clip split into six shots across 288 frames.'],
   ['yuti-technique.jpg','第 3 镜 · 给关键画面标记拍摄手法，留下复用线索。','Shot 3 · Saving a technique for future reference.'],
   ['yuti-library.jpg','乌兰布统攻略 · 回到案例库，对照不同版本。','Winter travel guide · Comparing versions in the case library.'],
   ['yuti-edit.jpg','原稿 · 逐镜对照口播、画面与素材。','Checking narration, visuals and source material shot by shot.'],
   ['yuti-options.jpg','保留 16 镜主稿，另存 3 个短版方案。','The 16-shot master stays alongside three shorter versions.']
  ],
  story:[
   ['收藏之后，怎么找回好拍法？','重看旅行攻略时，我常记得某个镜头很好用，却忘了它出现在第几秒。','Finding the moment again','I could remember a useful shot in a travel guide long after I had forgotten its timecode.'],
   ['给每一镜一个出处','我希望能从时间轴回到原片，也能把一条拍摄技巧带进新选题。','Keep the evidence close','I wanted a way back to the source clip and a way to carry a filming technique into another brief.'],
   ['拆镜和写稿分开','我在约克回程视频里选中第 3 镜，查看关键帧和节奏，再到乌兰布统案例里逐条检查口播和画面。','Separate research from writing','I checked the keyframes and timing of shot three in the York clip, then reviewed the narration and visuals in the winter guide.'],
   ['给原稿留一份底','乌兰布统案例保留 16 镜主稿，旁边能切换 3 个短版。试新开头时，随时可以回头核对素材。','Protect the original','I can try three shorter variants alongside the 16-shot master and return to the footage whenever I change the opening.']
  ]
 },
 {
  id:'inspiration',title:['灵光 · Inspiration AI','Inspiration AI'],role:['AI 营销工具设计','AI marketing tool design'],
  teaser:['一份简报，走到预算和复盘','A brief, a budget and a review'],
  tagline:['用 The Biskery 做一次模拟策划，从「想吸引谁」一路推到「如何判断这次活动有效」。','A planning exercise for The Biskery, from choosing an audience to deciding how to measure the campaign.'],
  photos:[
   ['spark-plan.jpg','策略草稿 · 把受众、创意和衡量方式放在同一张图里。','A strategy map connects the audience, the idea and the measure of success.'],
   ['spark-home.jpg','灵光工作室 · 从一份新简报开始，也能继续修改已有方案。','Start a brief or revisit a saved project.'],
   ['spark-brief.jpg','模拟简报 · 为「把想念寄回家」选择学生客群。','Sample brief · Choosing a student audience for a gift campaign.'],
   ['spark-budget.jpg','模拟预算 · £480 制作、£200 推广、£120 测试。','Example budget · £480 for production, £200 for promotion and £120 for testing.'],
   ['spark-review.jpg','功能测试 · 输入 670 和 1000，检查达成率是否为 67%。','Prototype test · 670 out of 1000 should return 67%.']
  ],
  story:[
   ['「年轻人」这个范围太大','同样是定制饼干，送给同学和寄给远方家人，需要的购买理由不一样。','A broad audience hides intent','A student buying biscuits for a friend needs a different reason to buy from someone sending a gift home.'],
   ['先约定目标','我把年龄、身份和用户阶段拆成可调整的选项，再让策划者选出一个主要目标。','Set the objective first','I split the audience into age, role and customer stage, then asked the planner to choose one primary objective.'],
   ['把策略画出来','在「把想念寄回家」这份模拟简报里，我先看策略图，再把 £800 分到制作、推广和素材测试。','Make the plan visible','I reviewed the strategy map before dividing an illustrative £800 budget between production, promotion and creative testing.'],
   ['复盘页能否算对？','我填入目标 1000、完成 670，页面返回 67%。这些数字仅用于测试计算，与品牌实际投放表现无关。','Check the calculation','A target of 1000 and a result of 670 returned 67%. The budget and results are test inputs. They do not describe a live campaign.']
  ]
 },
 {
  id:'coverlab',title:['小羊封面机','Lily Cover Studio'],role:['创作者工具','Creator tool'],
  teaser:['排标题、调颜色、选贴纸','Type, colour and stickers'],
  tagline:['一张「我用 AI 手搓游戏」封面，演示我怎样给人物、标题和小羊贴纸各留一个位置。','One gaming cover shows how I arrange a portrait, a two-line headline and a character sticker.'],
  photos:[
   ['lamb-stickers.jpg','贴纸库 · 从小羊的不同动作中选一个呼应标题的表情。','The sticker tray lets me choose a pose that fits the headline.'],
   ['lamb-edit.jpg','构图 · 人物放在下半部，标题留在上方。','Position the portrait below the headline.'],
   ['lamb-colours.jpg','文字 · 两行标题分开调色，突出「手搓游戏」。','Colour each line separately to emphasise the game.']
  ],
  story:[
   ['每期都要重排一次','换了一张人像，上期的标题就可能遮住脸，角落的贴纸也得跟着挪。','Every portrait changes the layout','A new portrait might sit under the old headline or crowd the corner sticker.'],
   ['留住账号的辨识度','我想保留常用字色和角色素材，同时让每期的主角都有足够空间。','Keep a familiar look','I wanted consistent colours and character art with space to adapt each composition.'],
   ['让预览一直可见','我把构图、文字、小羊贴纸放在画布旁，改动后直接检查手机竖图的阅读顺序。','Keep the preview in sight','Framing, type and stickers sit beside the canvas so I can check the reading order as I edit.'],
   ['用游戏选题试排','这张封面把重点词放在粉色第二行，人物在左下，小羊在右下。下一期可以单独替换其中一层。','Try a gaming cover','The pink second line carries the main idea. The portrait and sticker have their own corners, so I can change one layer at a time.']
  ]
 },
 {
  id:'places',title:['我们与世界 · Our Places','Our Places'],role:['旅行拼图工具','Travel collage tool'],
  teaser:['把一起走过的城市排成一张图','One print for a shared journey'],
  tagline:['上海、杭州、约克。把两个人一起走过的地方，做成一张能保存的旅行长图。','Shanghai, Hangzhou and York, brought together in a single keepsake for two travellers.'],
  photos:[
   ['places-studio.jpg','工作台 · 用内置示例插画预览三座城市。','The workspace uses sample illustrations for three cities.'],
   ['places-story.jpg','海报 · 调整城市顺序、风格和中英文字体，预览竖版排版。','Reorder the cities, choose a style and check bilingual type in portrait format.']
  ],
  body:[
   ['我希望一张长图能讲完一段同行经历。先选照片，再给每一站标上中英文地名，调整顺序时就能对照预览。','I wanted one image to tell a shared travel story. Each stop pairs a photo with a bilingual place name, and I can check the composition as I reorder the trip.'],
   ['我把故事风格和地名排版放在同一页。先看三座城市连起来的效果，再决定保存草稿还是导出高清长图。这里使用工具自带的示例插画。','The style and caption controls sit beside the preview. Once the sequence feels right I can save a draft or export the full image. These examples use the built-in illustrations.']
  ]
 },
 {
  id:'courier',title:['星星邮差','The Star Courier'],role:['手机解谜游戏','Mobile puzzle game'],
  teaser:['五关寻宝，最后和影子反着走','Five puzzles and a mirror shadow'],
  tagline:['平安夜，怪风吹散了礼盒。帮小邮差 Pip 在天亮前找回它们。','A gust scatters the gifts on Christmas Eve. Help Pip find them before dawn.'],
  photos:[
   ['star-journey.jpg','从启程到最后一关 · 标题、地图和影子谜题。','The title screen, route map and final shadow puzzle.'],
   ['star-title.jpg','启程 · 从夜色里的第一份委托开始。','The first delivery begins at night.'],
   ['star-map.jpg','地图 · 沿星光路线查看五关。','Follow the five stops on the star map.'],
   ['star-level.jpg','最后一关 · 一次操作，同时改变两个角色的位置。','The last puzzle moves two characters with one tap.']
  ],
  body:[
   ['我把第一步做成点地块移动，点机关互动。每关的目标相同，先拿钥匙，再开礼盒，让玩家把注意力放在路线变化上。','I kept the controls to taps on tiles and mechanisms. The goal stays the same in each level, so players can concentrate on the changing route to the key and the gift.'],
   ['到第五关，影子会朝反方向移动。走之前得同时想好两个落点。集齐五个隐藏金礼盒，还能解锁隐藏结局。','In the fifth level the shadow walks the opposite way. Players have to plan both landing spots before moving. Five hidden golden boxes unlock the hidden ending.']
  ]
 },
 {
  id:'treegift',title:['圣诞树礼物','A Christmas Tree for You'],role:['互动礼物设计','Interactive gift'],
  teaser:['点亮回忆，拆开一封信','Light a memory, open a letter'],
  tagline:['把回忆、照片和一封信装进一棵 3D 圣诞树。收礼人要亲手点亮它。','Memories, photographs and a letter hidden inside a 3D tree that the recipient lights up.'],
  photos:[['tree-gift.jpg','星星亮起后，就能打开树下的礼物。','Light the star to unwrap the presents.']],
  body:[
   ['我把制作和收礼拆成两段。制作人最多放入 6 段回忆、3 张照片、1 封信和 2 张兑换券。收礼人逐一点亮回忆，再开礼物，最后存一张纪念卡。','The maker can add six memories, three photos, a letter and two vouchers. The recipient lights the memories, opens the gifts and saves a keepsake card.'],
   ['内容保存在完整的分享链接里。拿到链接的人都能打开，所以请只发给想送礼的那个人。','The full sharing link carries the contents. Anyone with that link can open the gift, so share it only with the intended recipient.']
  ]
 },
 {
  id:'lily',title:['Lily 小羊角色','Lily the Lamb'],role:['角色与动作设计','Character and motion'],
  teaser:['同一组动作，两种材质','Two styles, one set of gestures'],
  tagline:['同一只小羊，做成像素和毛毡两个版本。缩到封面一角，还能认出她的动作吗？','Pixel art and soft felt versions of the same character. Can you still read the gesture at sticker size?'],
  photos:[
   ['lily-felt.jpg','毛毡版 · 用绒毛质感和轮廓表现动作。','Felt study · Texture and silhouette.'],
   ['lily-pixel.jpg','像素版 · 比较小尺寸下的表情和手势。','Pixel study · Expressions and gestures at small sizes.']
  ],
  body:[
   ['我把同一组表情和动作排成两张对照表，观察哪些动作靠轮廓就能看明白，哪些要放大才能辨认。','I arranged the same gestures in two sheets to see which poses read in silhouette and which need a closer look.'],
   ['在小羊封面机里，角色可以作为贴纸放进真实选题。把贴纸缩小后再看一遍，是我检查动作是否清楚的最后一步。','I can place the character on a real cover in Lily Cover Studio. My last check is to shrink the sticker and see whether the pose still reads.']
  ]
 }
];
for(const c of recentProjects){
 const copy=i=>({
  title:c.title[i],role:c.role[i],tagline:c.tagline[i],
  body:(c.body||[]).map(a=>a[i]),
  star:c.story?.map((a,n)=>[[['背景','任务','行动','结果'],['Situation','Task','Action','Result']][i][n],a[i*2],a[i*2+1]])
 });
 window.portfolio.works.push({id:c.id,group:c.id==='lily'?'creative':'lab',time:'2026',links:[],...copy(0)});
 window.portfolioEnglish.works[c.id]=copy(1);
 window.projectImages[c.id]=c.photos;
}
const cvFiles={};
function cvDocuments(){
 const docs=[['Yang-Li-CV-CN.pdf','中文简历','ZH'],['Li_Yang_CV_UK_Marketing.pdf','UK Marketing CV','EN']];
 return '<div class="cv-documents">'+(lang==='en'?docs.reverse():docs).map(([file,label,code])=>{
  const url=cvFiles[file]||'cv/'+file;
  const download='<a href="'+url+'" download="'+file+'" aria-label="'+t('下载','Download ')+label+'">'+t('下载 PDF','Download PDF')+' ↓</a>';
  return '<section class="cv-sheet"><div><h2 lang="'+code.toLowerCase()+'">'+label+'</h2><small>PDF · '+t('1 页','1 page')+'</small></div><div><a target="_blank" rel="noopener" href="'+url+'" aria-label="'+t('打开','Open ')+label+'">'+t('打开','Open')+' ↗</a>'+download+'</div></section>';
 }).join('')+'</div><div class="cv-preview">'+docs.map(([file,label])=>{
  const preview=file.replace('.pdf','.webp');
  const src=cvFiles[preview]||'cv/'+preview;
  return '<details name="pdf-preview"><summary>'+t('预览','Preview')+' · '+label+'</summary><div class="cv-paper"><button class="cv-zoom" type="button" aria-pressed="false" aria-label="'+t('放大或还原','Toggle zoom on ')+label+'"><img loading="lazy" src="'+src+'" alt="'+label+'"></button></div></details>';
 }).join('')+'</div>';
}
function projectShelf(studio=false){
 const cards=recentProjects.filter(c=>!studio||!demoFor(c.id));
 const shelf=studio?'studio':'recent';
 return '<section class="project-shelf" id="'+shelf+'" aria-labelledby="'+shelf+'-title"><div class="shelf-head"><h2 id="'+shelf+'-title">'+
 (studio?t('工具与角色演示','Studio demos'):t('近期作品','Recent work'))+'</h2><small>0'+cards.length+'　/　2026</small></div><div class="shelf-grid">'+
 cards.map(c=>{
  const title=t(...c.title),file=cover(c.id);
  const film=evidenceFilms[c.id]?.[0][0];
  const duration=filmDurations[film];
  const label=duration?'▶　'+Math.floor(duration/60)+':'+String(Math.round(duration%60)).padStart(2,'0'):demoFor(c.id)?t('可体验','LIVE'):t('界面预览','PREVIEW');
  const img=src(file);
  return '<a href="'+routePath(c.id)+'" class="shelf-card" data-shelf="'+shelf+'"><div class="shelf-art"><img alt="'+title+' · '+t(...c.role)+'" loading="lazy" width="1280" height="720"  src="'+img+'"></div><div class="plate-meta">'+zoneTag(c.id)+'<small>'+label+'　↗</small></div><span>'+t(...c.teaser)+'</span></a>';
 }).join('')+'</div></section>';
}
