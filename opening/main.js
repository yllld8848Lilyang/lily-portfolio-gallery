const images = {};
const $ = s=>document.querySelector(s);
const {works,education}=window.portfolio;
const english = window.portfolioEnglish;
const preferenceKey = 'lily-portfolio-language';
let lang = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
try {
 const saved = localStorage.getItem(preferenceKey);
 if(saved === 'zh' || saved === 'en') lang = saved;
} catch {} // Local file previews can run without storage.
const t = (zh, en) => lang === 'zh' ? zh : en;
function companyContext(id){
 const profile=window.portfolioEnglish.companyContext[id];
 return lang==='en'&&profile?'<aside class="company-context" aria-label="Company or project background"><strong>'+profile[0]+'</strong>'+profile[1]+'</aside>':'';
}
function localise(w){
 if(lang === 'zh') return w;
 const translation = english.works[w.id];
 if(!translation) return w;
 return {...w, ...translation, links:w.links.map((link,i)=>({...link,name:translation.links?.[i] || link.name}))};
}
const src=file=>images[file]||'art/'+file;
const photos=window.projectImages;
const stepsByCase=window.caseProcess||{};
// Each entrance, directory preview and video uses the same bilingual plate.
const cover=id=>'plates/'+id+'-'+lang+'.webp';
const plateCopy={
 "insightloop": [
  "InsightLoop · 把小U问卷反馈整理成迭代建议",
  "InsightLoop · Turn Xiao U survey replies into product priorities"
 ],
 "yunshiji": [
  "孕食记 · 按孕期选食谱、设饮食提醒",
  "Yunshiji · Plan meals and reminders for each stage of pregnancy"
 ],
 "biskery": [
  "The Biskery · 用一块定制饼干讲想家的故事",
  "The Biskery · A biscuit, a family photo and a story of home"
 ],
 "fusion": [
  "FUSION UGC · 为本地商户和日常好物拍短片",
  "FUSION UGC · Short films for local brands and everyday products"
 ],
 "yuti": [
  "UTi · 把参考视频拆成分镜",
  "UTi · Break down a reference video shot by shot"
 ],
 "inspiration": [
  "Inspiration AI · 从营销简报生成策略和预算",
  "Inspiration AI · Turn a marketing brief into a strategy and budget"
 ],
 "coverlab": [
  "小羊封面机 · 给短视频封面排标题、加贴纸",
  "Lily Cover Studio · Compose a cover with a headline and stickers"
 ],
 "places": [
  "我们与世界 · 把多座城市的合照拼成旅行长图",
  "Our Places · Make one travel print from photos across cities"
 ],
 "courier": [
  "星星邮差 · 找回礼盒，解开反向影子谜题",
  "The Star Courier · Retrieve the gifts and outsmart a mirror shadow"
 ],
 "treegift": [
  "圣诞树礼物 · 写下回忆，送一棵能点亮的树",
  "Christmas Tree Gift · Send a tree that lights up with memories"
 ],
 "house": [
  "灵感小屋 · 转动扭蛋机，抽回收藏的点子",
  "Inspiration House · Spin the machine to rediscover a saved idea"
 ],
 "piano": [
  "圣诞钢琴树 · 弹响琴键，点亮照片里的回忆",
  "Christmas Piano Tree · Play the keys to light up photo memories"
 ],
 "luozi": [
  "落子 · 古风 AI 漫剧的人物与分镜设计",
  "Luozi · Characters and storyboards for an AI period drama"
 ],
 "didi": [
  "滴滴出行 · 小桔充电春节促销与效果复盘",
  "DiDi · Planning and reviewing a New Year charging campaign"
 ],
 "zeekr": [
  "极氪 · 新车主之夜的招募与现场运营",
  "ZEEKR · Bringing new owners together for a live Q&A"
 ],
 "wuyou": [
  "无忧传媒 · 把编导和剪辑的痛点带给小U团队",
  "Wuyou Media · Bring editors’ feedback to the Xiao U product team"
 ],
 "xingyao": [
  "星耀集团 · 车载用品的短视频策划与拍摄",
  "Xingyao Group · Planning and filming in-car product demos"
 ],
 "rush": [
  "热石户外 · 用旅行内容招募下一团旅伴",
  "Rush Outdoors · Turn trip stories into sign-ups for the next outing"
 ],
 "media": [
  "校青年融媒体中心 · 统筹四个部门，把校园栏目带到线下",
  "University Youth Media Centre · Leading four teams from campus broadcasts to live talks"
 ],
 "visual": [
  "视觉与视频创作 · 旅行短片、城市故事与实用攻略",
  "Visual Storytelling · Travel films, city stories and practical guides"
 ],
 "lily": [
  "Lily 小羊 · 从毛毡角色到会动的表情贴纸",
  "Lily the Lamb · From a felt character to animated stickers"
 ],
 "xingyao-fire": [
  "车载灭火器 · 新手操作教程",
  "Car Fire Extinguisher · A first-time user’s guide"
 ],
 "xingyao-hammer": [
  "口红式破窗器 · 小巧车载工具的使用演示",
  "Pocket Window Breaker · See the compact tool in use"
 ],
 "xingyao-seat": [
  "车载坐垫 · 看清材质、安装与实际乘坐效果",
  "Car Seat Cushion · A closer look at the fabric, fit and finish"
 ]
};
const plateLabel=id=>t(...plateCopy[id]);
const demoPosters={
 courier:['01','帮 Pip 找回礼盒，解开影子谜题','Collect the gifts and solve the shadow puzzle','试玩星星邮差','Play The Star Courier'],
 treegift:['02','给一个人做一棵会亮的树','Turn your memories into a gift','制作圣诞树礼物','Make a Christmas tree'],
 fusion:['03','一次看全团队作品与分工','Explore the team’s work and contributions','打开 FUSION 小组网站','Open the FUSION team website'],
 insightloop:['04','一次反馈，怎样走到下一轮迭代？','How does feedback lead to the next iteration?','体验反馈闭环','Try the feedback loop'],
 piano:['05','弹开一份装着回忆的圣诞礼物','Unwrap a Christmas gift filled with memories','在线试玩圣诞钢琴树','Play the Christmas Piano Tree'],
 house:['06','转一下，抽回一个旧点子','Turn the dial and rediscover an idea','打开灵感小屋','Open Inspiration House'],
 places:['07','把一起走过的城市排成一张图','Make one print for a shared journey','打开我们与世界','Open Our Places']
};
const publicDemos=Object.freeze({
 courier:'https://yllld8848lilyang.github.io/star-courier/',
 treegift:'https://yllld8848lilyang.github.io/newchrismastree/',
 fusion:'https://yllld8848lilyang.github.io/UGC-PROFILE/',
 insightloop:'https://yllld8848lilyang.github.io/Small-U-Feedback-Assistant/#loop',
 piano:'https://yllld8848lilyang.github.io/xmas-piano-tree/',
 house:'https://yllld8848lilyang.github.io/inspiration-house/',
 places:'https://our-places-lily.cappedbrownie32.chatgpt.site/'
});
const demoFor=id=>publicDemos[id]?{url:publicDemos[id]}:null;
const hasLeadFilm=id=>id==='biskery'||id==='xingyao';
const strategyCases=new Set(['insightloop','piano','house','courier','treegift','fusion','yuti','inspiration','coverlab','places','lily']);
function demoArt(id){
 return '<img width="1280" height="720" alt="'+plateLabel(id)+'" src="'+src(cover(id))+'">';
}
function liveLink(w,cls){
 const link=demoFor(w.id);
 if(!link)return '';
 const [, , ,zh,en]=demoPosters[w.id];
 return '<a class="'+cls+'" href="'+link.url+'" target="_blank" rel="noopener noreferrer" aria-label="'+w.title+'：'+t(zh,en)+'">'+t(zh,en)+' <span aria-hidden="true">↗</span></a>';
}
function renderDemoShelf(){
 return folioNav()+'<h2 id="heading">'+t('在线体验','Playground')+'</h2><div class="trial-links"><a href="#studio" data-jump="studio">'+t('工具与角色演示','Studio demos')+' ↓</a></div><p class="demo-intro">'+t('点击封面读案例，或通过下方链接直接体验。','Pick a cover to read the story, or open the live project.')+'</p><div class="demo-shelf">'+
 Object.keys(demoPosters).map(id=>{
  const w=localise(works.find(x=>x.id===id));
  return '<div class="demo-tile"><button type="button" class="demo-cover" data-case="'+id+'"><span class="demo-art" data-demo="'+id+'">'+demoArt(id)+'</span>'+zoneTag(id)+'<small>'+t('读案例','Read case')+'　↗</small></button>'+liveLink(w,'demo-link')+'</div>';
 }).join('')+'</div>'+projectShelf(true);
}
const graphemes=text=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(lang,{granularity:'grapheme'}).segment(text)].map(x=>x.segment):Array.from(text);
function newGlyph(text,index,count){
 const span=document.createElement('b');
 span.className='type-glyph';
 span.textContent=text===' '?'\u00a0':text;
 const phase=count>1?index/(count-1):0;
 span.style.setProperty('--glyph-delay',Math.min(index,25)*14+'ms');
 span.style.setProperty('--glyph-retreat',(1-phase)*112+'ms');
 span.style.setProperty('--glyph-rise',(-12+Math.sin(phase*Math.PI*2)*10)+'px');
 span.style.setProperty('--glyph-fall',(14+phase*20)+'px');
 return span;
}
function typeLine(node,text){
 const glyphs=graphemes(text);
 node.dataset.fullText=text;
 const isLatin=/[A-Za-z]/.test(text)&&!/[\u3400-\u9fff]/.test(text);
 if(!isLatin)node.replaceChildren(...glyphs.map((g,i)=>newGlyph(g,i,glyphs.length)));
 else {
  let ix=0;
  node.replaceChildren(...text.split(/(\s+)/).filter(Boolean).map(word=>{
   if(/^\s+$/.test(word)){ix+=graphemes(word).length;return document.createTextNode(word);}
   const group=document.createElement('span');group.className='type-word';
   group.append(...graphemes(word).map(g=>newGlyph(g,ix++,glyphs.length)));return group;
  }));
 }
 node.classList.remove('letter-play');
 if(!reducedMotion.matches){
  void node.offsetWidth;
  node.classList.add('letter-play');
 }
}
function releaseCredit(){
 if(reducedMotion.matches||!credit.classList.contains('active'))return;
 const clone=credit.cloneNode(true);
 clone.removeAttribute('id');
 clone.className='credit-exit';
 $('#gallery').append(clone);
 setTimeout(()=>clone.remove(),415);
}
function animateWords(text){
 const letters=graphemes(text);
 $('#words').replaceChildren(...letters.map((letter,i)=>{
  const glyph=document.createElement('i');
  glyph.textContent=letter;
  const part=i/Math.max(1,letters.length-1);
  glyph.style.setProperty('--exit',(i*18)+'ms');
  glyph.style.setProperty('--arrive',(i*23)+'ms');
  glyph.style.setProperty('--intro-rise',(8+Math.sin(i*.7)*8)+'px');
  glyph.style.setProperty('--intro-exit',(-9-i*2.6)+'px');
  glyph.style.setProperty('--start',(-1.2-part*2.7)+'s');
  glyph.style.setProperty('--lift',(-t(.83,1.42)*Math.cos(part*Math.PI*2))+'em');
  return glyph;
 }));
}
// A cylindrical exhibition: a virtual camera turns from -90 to +90 degrees.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const scene=$('#frames');
scene.classList.add('arc');
// Gallery and index share one primary zone per project. Career lenses
// are a separate index control and do not change the primary zones.
const zones=[
 {id:'product',num:'01',zh:'产品运营',en:'Product Operations',tint:'#e4c9a3',bearing:-84,max:-72,groups:[
  {ids:['insightloop','yunshiji']}]},
 {id:'lab',num:'02',zh:'AI 产品与创意开发',en:'AI Products & Creative Development',tint:'#b9ddd0',bearing:-27,max:37,groups:[
  {id:'lab-tools',zh:'创作工具与助手',en:'Creator Tools & Assistants',ids:['yuti','inspiration','coverlab','places','house']},
  {id:'lab-interactive',zh:'游戏与互动体验',en:'Games & Interactive Experiences',ids:['courier','treegift','piano']},
  {id:'lab-film',zh:'AI 影像创作',en:'AI Filmmaking',ids:['biskery','luozi']}]},
 {id:'marketing',num:'03',zh:'市场营销',en:'Marketing',tint:'#f1bca5',bearing:45,max:55,groups:[
  {ids:['fusion']}]},
 {id:'internships',num:'04',zh:'实习经历',en:'Internships',tint:'#d3d2a9',bearing:70,max:93,groups:[
  {ids:['didi','zeekr','wuyou','xingyao','rush']}]},
 {id:'creative',num:'05',zh:'校园与独立创作',en:'Campus & Independent Work',tint:'#ebc4df',bearing:115,max:Infinity,groups:[
  {ids:['media','lily','visual']}]}
];
const zoneOf=new Map(zones.flatMap(zone=>zone.groups.flatMap(group=>group.ids.map(id=>[id,zone]))));
const zoneById=id=>zones.find(zone=>zone.id===id);
// id, bearing, vertical wall position, width, emphasis, angular half-span
const frames=[
 ['insightloop',-99,29,32,2,12.4],
 ['yunshiji',-86,67,19,1,7.4],
 ['yuti',-67,35,20,2,8.0],
 ['inspiration',-45,25,29,2,10.6],
 ['places',-22,23,26,1,10.5],
 ['house',-62,67,24,1,9.0],
 ['coverlab',-37,71,18,1,7.4],
 ['courier',-13,74,17,0,7.5],
 ['piano',9,72,28,2,10.6],
 ['treegift',31,63,18,1,8.1],
 ['luozi',25,35,19,1,7.7],
 ['biskery',2,23,27,2,10.4],
 ['fusion',44,23,29,1,9.0],
 ['didi',65,28,31,2,10.3],
 ['zeekr',86,36,20,1,8.0],
 ['wuyou',104,21,18,1,7.6],
 ['xingyao',55,73,16,0,6.9],
 ['rush',79,66,26,2,10.7],
 ['media',105,72,14,0,6.5],
 ['visual',124,70,19,1,8.5],
 ['lily',125,29,17,1,7.5]
];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const trail=$('#cursor-trail'), letters=trail.firstElementChild;
const rootStyle=getComputedStyle(document.documentElement);
const token=(name,fallback)=>rootStyle.getPropertyValue('--'+name).trim()||fallback;
const time=(name,fallback)=>{
 const value=token(name,fallback+'ms');
 return parseFloat(value)*(value.endsWith('ms')?1:1000);
};
const motion=Object.freeze({
 yaw:90, cameraTau:148, pointerTau:74, focusDwell:time('focus-dwell',128),
 focusGrace:time('focus-grace',168), turnStep:30, settle:0.16, dragPx:8,
 dragGuard:time('drag-guard',230), maxFrame:48,
 intro:time('sample-arrival-time',3500), hold:time('sample-type-hold',280),
 arrivalDepth:Number(token('sample-arrival-depth',2720)), arrivalDepthMobile:Number(token('sample-arrival-depth-mobile',1900)), sand:time('sample-sand-time',1800), cueOut:time('cue-out',230),
 cueStagger:time('cue-stagger',84), close:time('portal-close',225),
 open:time('portal-open',270), content:time('portal-content',380),
 flight:time('portal-flight',520), ease:token('ease-cinema','cubic-bezier(.22,.72,.22,1)'),
 leave:token('ease-exit','cubic-bezier(.38,.12,.74,.62)')
});
let arrivalMs=null;
const openingBearing=zones[0].bearing;
const camera={introAt:null,base:openingBearing,yaw:openingBearing,hover:0,pitch:0,level:0,drag:null,raf:0,last:0,suppressUntil:0,absolute:false};
const marker={x:0,y:0,tx:0,ty:0,cx:0,cy:0,visible:false,inside:false,burst:false,lit:null,tail:[],dx:0,dy:0,candidate:null,changedAt:0,lastHit:0};
const coarseMotion=matchMedia('(pointer: coarse)');
const compact=matchMedia('(max-width: 680px)');
const lightweight=matchMedia('(prefers-reduced-data: reduce)');
const staticSpace=()=>!CSS.supports('transform','matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)');
let lastMobile=null;
const mobileMode=()=>compact.matches||coarseMotion.matches;
// The zone controls and the frames share the same angular scale on narrow screens.
const wallBearing=angle=>angle*(mobileMode()?.86:1);
const lastBearing=()=>wallBearing(zones.at(-1).bearing);
const gallery=$('#gallery');
const quiet=()=>reducedMotion.matches;
let introTimer=0;

let entryDust=null;
function destroyEntryDust(){
 if(!entryDust)return;
 entryDust.canvas.remove();entryDust=null;
 document.body.classList.remove('entry-grains');
}
function prepareEntryDust(){
 destroyEntryDust();
 const canvas=document.createElement('canvas');
 const w=innerWidth,h=innerHeight;
 const scale=Math.min(1.5,devicePixelRatio||1);
 canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale);
 const ctx=canvas.getContext('2d');
 const stamp=document.createElement('canvas');
 const sw=Math.ceil(w*.77),sh=Math.min(250,h);
 const sx=Math.floor((w-sw)/2),sy=Math.floor((h-sh)/2);
 stamp.width=sw;stamp.height=sh;
 const paper=stamp.getContext('2d',{willReadFrequently:true});
 const glyphs=[...document.querySelectorAll('#words i')];
 if(!ctx||!paper||!glyphs.length)return;
 for(const glyph of glyphs){
  const rect=glyph.getBoundingClientRect(),style=getComputedStyle(glyph);
  paper.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
  paper.textAlign='center';paper.textBaseline='middle';
  paper.fillStyle=style.color;
  paper.globalAlpha=Number(style.opacity)||.93;
  const letter=getComputedStyle($('#listen')).textTransform==='uppercase'?glyph.textContent.toLocaleUpperCase(lang):glyph.textContent;
  paper.fillText(letter,rect.left+rect.width/2-sx,rect.top+rect.height/2-sy);
 }
 const pixels=paper.getImageData(0,0,sw,sh).data, dots=[];
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  const alpha=pixels[(y*sw+x)*4+3]/255;
  if(alpha<.21)continue;
  const seed=Math.random(), angle=Math.random()*Math.PI*2, edge=(x/sw-.5);
  dots.push({x:x+sx,y:y+sy,alpha,delay:105+(1-x/sw)*380+seed*255,
   duration:640+seed*415,dx:38+Math.cos(angle)*(35+seed*140)+edge*74,
   dy:-40+Math.sin(angle)*(25+seed*125),size:.7+seed*.85,tone:Math.min(3,Math.floor(seed*4))});
 }
 if(!dots.length)return;
 canvas.id='entry-dust';canvas.setAttribute('aria-hidden','true');
 document.body.append(canvas);document.body.classList.add('entry-grains');
 ctx.scale(scale,scale);entryDust={canvas,ctx,w,h,dots};
 drawEntryDust(0);
}
function drawEntryDust(ms){
 if(!entryDust)return;
 if(ms>motion.sand){destroyEntryDust();return;}
 const {ctx,w,h,dots}=entryDust;
 ctx.clearRect(0,0,w,h);
 const tones=['#f5e6ce','#f4eee4','#f0d8aa','#a99479'];
 for(const d of dots){
  const life=clamp((ms-d.delay)/d.duration,0,1);
  if(life>=1)continue;
  const drift=life*(.35+life*.65);
  ctx.fillStyle=tones[d.tone];ctx.globalAlpha=d.alpha*Math.pow(1-life,1.35);
  ctx.fillRect(d.x+d.dx*drift,d.y+d.dy*drift+life*life*21,d.size*(1-.36*life),d.size*(1-.36*life));
 }
 ctx.globalAlpha=1;
}
// An unframed-looking composition in the entrance gradually becomes a
// curated hanging. Each item's independent scattered pose eases into place;
// the shared zoom provides the forward camera sensation, with no rebound.
function arrivalFlight(item,narrow){
 const idle=!document.body.classList.contains('open');
 if(arrivalMs===null&&!idle)return null;
 const ms=idle?0:arrivalMs;
 const wing=clamp(Math.abs(item.bearing)/90,0,1);
 const u=clamp((ms-motion.hold)/(motion.intro-motion.hold),0,1);
 const k=.79, exponent=1.72, d=1/(k/exponent+(1-k)/2);
 const progress=u<k?d*k/exponent*(u/k)**exponent:1-d*(1-k)/2*((1-u)/(1-k))**2;
 const settle=smooth(clamp((u-.13)/.82,0,1));
 const raw=item.scatter;
 const start=narrow?.36:.30;
 return {zoom:start+(1-start)*progress, bearing:raw.angle*(1-settle), lane:raw.lane*(1-settle),
  twist:raw.tilt*(1-settle), stretch:1+raw.scale*(1-settle),
  alpha:idle?.76:(.50+.50*smooth(clamp((ms-motion.hold)/1050,0,1)))};
}
const credit=$('#space-credit');
const panels=[];
const zoneNav=$('#zone-nav'), zonePlate=$('#zone-plate');
const zoneButtons=zones.map(zone=>{
 const button=document.createElement('button');button.type='button';button.dataset.zone=zone.id;
 button.style.setProperty('--zone-tint',zone.tint);
 button.innerHTML='<small aria-hidden="true">'+zone.num+'</small><span></span>';
 button.onclick=()=>{
  hideMarker();camera.base=wallBearing(zone.bearing);camera.absolute=false;camera.hover=0;camera.pitch=0;scheduleOrbit();
 };
 zoneNav.append(button);return button;
});
let shownZone=null;
function syncGalleryZone(force=false){
 const zone=zones.find(x=>camera.yaw<wallBearing(x.max))||zones.at(-1);
 if(!force&&shownZone===zone)return;
 shownZone=zone;
 for(const p of panels)p.el.classList.toggle('zone-active',p.el.dataset.zone===zone.id);
 zonePlate.style.setProperty('--zone-tint',zone.tint);
 zonePlate.querySelector('small').textContent=zone.num+' / 05';
 zonePlate.querySelector('strong').textContent=t(zone.zh,zone.en);
 zonePlate.querySelector('span').textContent=zone.id==='lab'?t('创作工具与助手 · 游戏与互动 · AI 影像','TOOLS & ASSISTANTS · GAMES & INTERACTION · FILM'):'';
 for(const button of zoneButtons){
  if(button.dataset.zone===zone.id)button.setAttribute('aria-current','true');
  else button.removeAttribute('aria-current');
 }
}
for(const [id,bearing,lane,width,depth,span] of frames){
 const el=document.createElement(id?'button':'div');
 el.className=id?'frame':'memory-plane';
 if(id){
  el.type='button';el.dataset.id=id;el.dataset.zone=zoneOf.get(id).id;
  el.style.setProperty('--zone-tint',zoneOf.get(id).tint);
  el.classList.toggle('demo-frame',Boolean(demoFor(id)));
 }
 else el.setAttribute('aria-hidden','true');
 const fileName=cover(id);
 el.innerHTML='<img alt="" draggable="false" decoding="async"><span class="media-recovery" aria-hidden="true"></span><small class="frame-zone" aria-hidden="true">'+zoneOf.get(id).num+'</small>';
 el.style.setProperty('--delay',(.24+Math.abs(bearing%30)*.022+Math.max(0,depth)*.07)+'s');
 el.style.setProperty('--card-light',depth<0?.31:.45+depth*.12);
 if(id)el.onclick=e=>{
  if(performance.now()<camera.suppressUntil||dialog.open||gallery.dataset.phase==='arrival')return;
  const selected=marker.inside&&marker.lit&&!mobileMode()&&e.detail>0 ? marker.lit : el;
  const targetId=selected.dataset.id;
  scatterLabel();
  beginCase('space',selected);detail(targetId,selected.querySelector('img'));
 };
 const img=el.querySelector('img');
 el.dataset.art=fileName;
 el.dataset.fit='contain';
 el.style.setProperty('--card-light',depth<0?.36:['fusion','insightloop','didi','wuyou'].includes(id)?.77:.78+depth*.045);
 const n=panels.length+1, scramble=Math.sin(n*12.731);
 const entryAngles={insightloop:-23,yunshiji:-26,biskery:4,fusion:14,yuti:-12,inspiration:2};
 const scatter={angle:entryAngles[id]??Math.sin(n*7.37)*21,lane:Math.cos(n*5.13)*33,tilt:scramble*17,scale:Math.cos(n*4.22)*.27};
 panels.push({id,el,img,file:fileName,bearing,lane,width,aspect:16/9,depth,span,scatter,loaded:false});

 scene.append(el);
}
function refreshTrailText(){
 const pieces=graphemes(t('了解更多','Learn More'));
 marker.tail=pieces.map((piece,i)=>{
  const el=document.createElement('span');
  el.textContent=piece===' '?'\u00a0':piece;
  el.style.setProperty('--scatter-x',((i%3-1)*8)+'px');
  el.style.setProperty('--scatter-y',(-9-i%4*5)+'px');
  el.style.setProperty('--scatter-delay',(i/Math.max(1,pieces.length-1)*motion.cueStagger)+'ms');
  const shell=document.createElement('i');
  shell.append(el);shell.style.setProperty('--letter-time',(i/Math.max(1,pieces.length-1)*motion.cueStagger)+'ms');
  return {shell,ink:el,x:marker.x,y:marker.y,vx:0,vy:0};
 });
 letters.replaceChildren(...marker.tail.map(p=>p.shell));
}
function stepTrail(){
 let residual=0;
 for(let i=0;i<marker.tail.length;i++){
  const p=marker.tail[i];
  const bias=(i/Math.max(marker.tail.length-1,1));
  const stiffness=.168-bias*.077, damping=.61-bias*.038;
  if(reducedMotion.matches){
   p.x=marker.tx;p.y=marker.ty;p.vx=0;p.vy=0;
  }else{
   p.vx=(p.vx+(marker.tx-p.x)*stiffness)*damping;
   p.vy=(p.vy+(marker.ty-p.y)*stiffness)*damping;
   p.x+=p.vx;p.y+=p.vy;
  }
  p.shell.style.transform='translate3d('+clamp(p.x-marker.x,-42,42)+'px,'+clamp(p.y-marker.y,-25,25)+'px,0) rotate('+clamp(p.vy*.7,-12,12)+'deg)';
  residual=Math.max(residual,Math.abs(marker.tx-p.x)+Math.abs(marker.ty-p.y)+Math.abs(p.vx)+Math.abs(p.vy));
 }
 return residual;
}
function trailExit(kind){
 for(let i=0;i<marker.tail.length;i++){
  const p=marker.tail[i],portion=i/Math.max(marker.tail.length-1,1);
  const dx=clamp(marker.dx*.7,-18,18)*(.5+portion);
  const dy=clamp(marker.dy*.36,-12,12);
  p.ink.style.setProperty('--scatter-x',(kind==='click'?(9+portion*24)*(marker.dx<0?-1:1):-dx-5*portion)+'px');
  p.ink.style.setProperty('--scatter-y',(kind==='click'?(-9-portion*19):dy-5-15*portion)+'px');
 }
}
// All media planes occupy one cylindrical world; project each through the same camera.
const deg=Math.PI/180;
const smooth=x=>x*x*(3-2*x);
function assignImage(part,visible){
 if(part.loaded||!visible||!part.img)return;
 part.loaded=true;
 const img=part.img;
 img.onload=()=>{
  part.el.classList.remove('media-failed');
  part.el.classList.add('media-ready');
 };
 img.onerror=()=>part.el.classList.add('media-failed');
 img.src=src(part.file);
}
function paintOrbit(){
 const w=scene.clientWidth||innerWidth,h=scene.clientHeight||innerHeight;
 const narrow=mobileMode(), halfW=w/2, halfH=h/2;
 const f=halfW*(narrow?2.55:1.17), orbit=Math.cos(camera.level*deg), lift=Math.sin(camera.level*deg);
 const painted=[];
 for(const item of panels){
  const flight=arrivalFlight(item,narrow);
  const delta=wallBearing(item.bearing)+(flight?.bearing??0)-camera.yaw;
  const theta=delta*deg, sn=Math.sin(theta), cs=Math.cos(theta);
  const radius=790;
  const projectionF=f*(flight?.zoom??1);
  const x=radius*sn, y=((item.lane+(flight?.lane??0))/100-.5)*h*radius/f*(narrow?.86:1), z=radius*cs;
  const cy=y*orbit-z*lift, cz=y*lift+z*orbit;
  // Cap each plate by both the available angular gap and the row height.
  const maxWidth=2*radius*Math.tan(item.span*(narrow?.86:1)*deg);
  const verticalCap=h*radius/f*(narrow?(h<500?.18:.24):.23)*item.aspect;
  const worldW=Math.min(item.width*w*(narrow?2.54:1)/100,maxWidth,verticalCap)*(flight?.stretch??1);
  const worldH=worldW/item.aspect;
  const twist=(flight?.twist??0)*deg, c=Math.cos(twist), si=Math.sin(twist);
  const ux=cs*c, uy=sn*lift*c+orbit*si, uz=-sn*orbit*c+lift*si;
  const vx=-cs*si,vy=-sn*lift*si+orbit*c,vz=sn*orbit*si+lift*c;
  const left=x-ux*worldW/2, top=cy-uy*worldW/2-vy*worldH/2, depth=cz-uz*worldW/2-vz*worldH/2;
  const arc=68;
  const vis=smooth(clamp((arc-Math.abs(delta))/16,0,1))*smooth(clamp((depth-radius*.18)/(radius*.1),0,1))*(flight?.alpha??1);
  const el=item.el;
  assignImage(item,vis>0||Math.abs(delta)<77||(!lightweight.matches&&Math.abs(delta)<94));
  el.style.setProperty('--orbit-visibility',vis);
  el.classList.toggle('outside-arc',vis===0);
  if(item.id&&el!==document.activeElement)el.tabIndex=vis>.26&&gallery.dataset.phase!=='arrival'?0:-1;
  if(!vis)continue;
  const d=1/depth;
  const cols=[
   (projectionF*ux+halfW*uz)*d,(projectionF*uy+halfH*uz)*d,0,uz*d,
   (projectionF*vx+halfW*vz)*d,(projectionF*vy+halfH*vz)*d,0,vz*d,
   0,0,1,0,
   (projectionF*left+halfW*depth)*d,(projectionF*top+halfH*depth)*d,0,1
  ];
  el.style.setProperty('--plane-width',worldW+'px');el.style.setProperty('--plane-height',worldH+'px');
  el.style.setProperty('--projected','matrix3d('+cols.map(n=>n.toFixed(7)).join(',')+')');
  painted.push({item,cz,x:halfW+projectionF*x/cz,y:halfH+projectionF*cy/cz,vis});
 }
 painted.sort((a,b)=>b.cz-a.cz);
 painted.forEach(({item},i)=>{item.el.style.setProperty('--plane-order',i+1);});
 syncGalleryZone();
 scene.style.setProperty('--glow-x',(.5-camera.yaw/520)*100+'%');
 const degrees=Math.round(camera.yaw);
 scene.dataset.yaw=String(degrees);
 $('#orbit-angle').textContent=(degrees>0?'+':'')+degrees+'°';
 $('#orbit-left').disabled=degrees<=-motion.yaw;
 $('#orbit-right').disabled=degrees>=Math.round(lastBearing());
 if(narrow&&!staticSpace()){
  const nearest=painted.filter(p=>p.item.id&&p.vis>.55&&p.x>0&&p.x<w&&p.y>0&&p.y<h).sort((a,b)=>
    Number(zoneOf.get(b.item.id)===shownZone)-Number(zoneOf.get(a.item.id)===shownZone)||
    Math.hypot(a.x-halfW,(a.y-halfH)*.95)-Math.hypot(b.x-halfW,(b.y-halfH)*.95))[0];
  const mobile=$('#mobile-case'), id=nearest?.item.id;
  mobile.hidden=!id;
  if(id&&mobile.dataset.id!==id){mobile.dataset.id=id;mobile.firstElementChild.textContent=localise(works.find(w=>w.id===id)).title;}
 }else $('#mobile-case').hidden=true;
}
function cue(show){
 if(marker.visible===show)return;
 clearTimeout(exitTimer);
 if(show){
  marker.visible=true;marker.x=marker.tx;marker.y=marker.ty;
  for(const p of marker.tail){p.x=marker.x;p.y=marker.y;p.vx=0;p.vy=0;}
  trail.classList.remove('soft-exit','scatter');trail.classList.add('shown');
 }else{
  if(!quiet()&&marker.visible&&!marker.burst){
   trailExit('leave');trail.classList.add('soft-exit');
   exitTimer=setTimeout(()=>trail.classList.remove('shown','soft-exit'),motion.cueOut+motion.cueStagger);
  }else if(!marker.burst)trail.classList.remove('shown','soft-exit');
  marker.visible=false;
 }
}
function alignFocus(now,angularVelocity){
 const candidate=document.elementFromPoint(marker.cx,marker.cy)?.closest('.frame:not(.outside-arc)');
 if(candidate!==marker.candidate){marker.candidate=candidate;marker.changedAt=now;}
 if(candidate&&candidate===marker.lit){marker.lastHit=now;}
 else if(candidate && (quiet()||angularVelocity<46) && now-marker.changedAt>=motion.focusDwell){
  setLit(candidate);marker.lastHit=now;
 }else if(marker.lit&&now-marker.lastHit>motion.focusGrace&&(!candidate||angularVelocity>46))setLit(null);
 cue(Boolean(marker.lit));
 return Boolean((marker.lit||candidate)&&candidate!==marker.lit);
}
function tickOrbit(now){
 camera.raf=0;
 const dt=camera.last?clamp(now-camera.last,1,motion.maxFrame):16.7;
 camera.last=now;
 const k=quiet()?1:1-Math.exp(-dt/motion.cameraTau);
 const target=clamp(camera.absolute?camera.hover:camera.base+camera.hover,-motion.yaw,lastBearing());
 const previous=camera.yaw;
 camera.yaw+=(target-camera.yaw)*k;
 camera.level+=(camera.pitch-camera.level)*k;
 const mk=quiet()?1:1-Math.exp(-dt/motion.pointerTau);
 marker.x+=(marker.tx-marker.x)*mk;marker.y+=(marker.ty-marker.y)*mk;
 if(camera.introAt!==null){
  const elapsed=now-camera.introAt;
  arrivalMs=elapsed;drawEntryDust(elapsed);
  if(elapsed>=motion.intro){finishIntro();if(document.activeElement===document.body)$('#replay').focus({preventScroll:true});}
 }
 paintOrbit();
 const angularVelocity=Math.abs(camera.yaw-previous)*1000/dt;
 scene.style.setProperty('--sweepblur',quiet()?'0px':Math.min(2.2,angularVelocity*.019)+'px');
 const candidatePending=marker.inside&&!marker.burst&&!camera.drag&&alignFocus(now,angularVelocity);
 let letterLag=0;
 if(marker.visible||marker.burst){
  trail.style.transform='translate3d('+marker.x+'px,'+marker.y+'px,0)';
  letterLag=stepTrail();
 }
 if(Math.abs(target-camera.yaw)+Math.abs(camera.pitch-camera.level)+Math.abs(marker.tx-marker.x)+Math.abs(marker.ty-marker.y)+letterLag>motion.settle||candidatePending||camera.introAt!==null)scheduleOrbit(true);
 else camera.last=0;
}
function scheduleOrbit(continueFrame=false){
 if(camera.raf)return;
 if(continueFrame!==true)camera.last=0;
 camera.raf=requestAnimationFrame(tickOrbit);
}
function rotate(degrees){
 hideMarker();
 camera.base=clamp((camera.absolute?camera.yaw:camera.base)+degrees,-motion.yaw,lastBearing());
 camera.absolute=false;camera.hover=0;camera.pitch=0;
 scheduleOrbit();
}
function setLit(frame){
 if(marker.lit===frame)return;
 if(marker.lit&&!frame)releaseCredit();
 marker.lit?.classList.remove('in-focus');
 marker.lit=frame||null;
 scene.classList.toggle('is-focused',!!frame);
 trail.classList.toggle('over-art',!!frame);
 credit.classList.toggle('active',!!frame);
 $('#directory').classList.toggle('behind-credit',!!frame);
 if(!frame)return;
 frame.classList.add('in-focus');
 const work=localise(works.find(x=>x.id===frame.dataset.id));
 typeLine(credit.querySelector('strong'),work.title);
 typeLine(credit.querySelector(':scope > span'),work.tagline);
}
let exitTimer=0, burstTimer=0;
function hideMarker(keepBurst=false){
 marker.inside=false;marker.candidate=null;marker.changedAt=0;
 cue(false);
 if(!keepBurst){clearTimeout(burstTimer);marker.burst=false;trail.classList.remove('scatter');}
 setLit(null);
}
function scatterLabel(){
 if(!marker.visible||quiet())return;
 clearTimeout(exitTimer);clearTimeout(burstTimer);trail.classList.remove('soft-exit');
 marker.burst=true;trailExit('click');trail.classList.add('scatter');
 burstTimer=setTimeout(()=>{
  marker.burst=false;trail.classList.remove('scatter','shown');
 },motion.cueOut+motion.cueStagger);
}
scene.addEventListener('pointermove',e=>{
 if(camera.introAt!==null)return;
 const w=scene.clientWidth||innerWidth,h=scene.clientHeight||innerHeight;
 if(camera.drag&&camera.drag.id===e.pointerId){
  const dx=e.clientX-camera.drag.x,dy=e.clientY-camera.drag.y;
  if(!camera.drag.moved&&Math.abs(dx)>motion.dragPx&&Math.abs(dx)>Math.abs(dy)){
   camera.drag.moved=true;scene.setPointerCapture(e.pointerId);scene.classList.add('dragging');
  }
  if(camera.drag.moved){
   camera.base=clamp(camera.drag.base-dx*180/w,-motion.yaw,lastBearing());camera.absolute=false;
   camera.hover=0;camera.pitch=0;hideMarker();scheduleOrbit();return;
  }
 }
 if(!document.body.classList.contains('open')||gallery.dataset.phase==='arrival'||marker.burst||e.pointerType!=='mouse'||mobileMode())return;
 const nx=clamp((e.clientX/w-.5)*2,-1,1),ny=e.clientY/h-.5;
 camera.absolute=!quiet();
 camera.hover=quiet()?0:openingBearing+Math.sign(nx)*Math.pow(Math.abs(nx),1.15)*(nx<0?motion.yaw+openingBearing:lastBearing()-openingBearing);camera.pitch=quiet()?0:ny*3.6;
 marker.dx=marker.inside?e.clientX-marker.cx:0;marker.dy=marker.inside?e.clientY-marker.cy:0;
 marker.cx=e.clientX;marker.cy=e.clientY;marker.inside=true;
 const cueWidth=Math.max(54,letters.offsetWidth);
 const shift=smooth(clamp((e.clientX-(w-cueWidth-67))/(cueWidth+40),0,1));
 marker.tx=clamp(e.clientX+16-shift*(cueWidth+34),9,Math.max(9,w-cueWidth-13));
 marker.ty=clamp(e.clientY+16,10,h-30);
 scheduleOrbit();
});
scene.addEventListener('pointerleave',()=>{
 hideMarker();if(!camera.drag){camera.base=camera.yaw;camera.absolute=false;camera.hover=0;camera.pitch=0;scheduleOrbit();}
});
scene.addEventListener('pointerdown',e=>{
 if(e.button!==0||marker.burst)return;
 camera.drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:camera.yaw,moved:false};
});
function releaseOrbit(e){
 if(camera.drag?.id!==e.pointerId)return;
 if(camera.drag.moved)camera.suppressUntil=performance.now()+motion.dragGuard;
 camera.drag=null;scene.classList.remove('dragging');
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(name,releaseOrbit);
scene.addEventListener('dragstart',e=>e.preventDefault());
$('#orbit-left').onclick=()=>rotate(-motion.turnStep);
$('#orbit-right').onclick=()=>rotate(motion.turnStep);
gallery.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest('#zone-nav'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-motion.turnStep:motion.turnStep);}
});
gallery.addEventListener('focusin',e=>{
 if(e.target.matches('.frame:focus-visible')){hideMarker();setLit(e.target);}
 else if(!marker.inside)setLit(null);
},{passive:true});
$('#mobile-case').onclick=()=>{
 const tile=panels.find(p=>p.id===$('#mobile-case').dataset.id);
 if(tile){beginCase('space',$('#mobile-case'));detail(tile.id,tile.img);}
};
function refreshInputMode(){
 $('#orbit-hint').textContent=t(mobileMode()?'左右滑动探索':'移动鼠标探索',mobileMode()?'SWIPE TO EXPLORE':'MOVE TO EXPLORE');
 if(mobileMode()!==lastMobile){hideMarker();lastMobile=mobileMode();}
 scene.classList.toggle('static-space',staticSpace());
 scheduleOrbit();
}
window.addEventListener('resize',refreshInputMode);
coarseMotion.addEventListener?.('change',refreshInputMode);
function clearParallax(){destroyEntryDust();camera.introAt=null;arrivalMs=null;camera.absolute=false;camera.base=openingBearing;camera.hover=0;camera.pitch=0;camera.yaw=openingBearing;camera.level=0;hideMarker();paintOrbit();}
reducedMotion.addEventListener?.('change',()=>{clearParallax();finishIntro();});
// Original ambient score: eight slow bars and a felt-piano-like attack.
let ctx,on=false,master,musicGain,musicSource,musicBuffer;
function makeAmbientScore(){
 const sr=22050, beat=60/68, bars=[
  [45,52,55,59,60],[43,50,54,57,59],[41,48,52,55,57],[48,55,59,62,64],
  [45,52,55,59,60],[40,47,55,59,62],[41,48,52,55,60],[43,50,55,57,62]
 ];
 const len=Math.round(bars.length*4*beat*sr);
 const buffer=ctx.createBuffer(2,len,sr), left=buffer.getChannelData(0),right=buffer.getChannelData(1);
 function note(midi,start,hold,amp,pan,pad=false){
  const hz=440*2**((midi-69)/12),base=Math.round(start*sr);
  const duration=hold+(pad?1.1:1.35), stop=Math.ceil(duration*sr);
  const l=Math.sqrt((1-pan)/2),r=Math.sqrt((1+pan)/2);
  for(let i=0;i<stop;i++){
   const t=i/sr,phase=2*Math.PI*hz*t;
   const release=Math.max(0,1-Math.max(0,t-hold)/(duration-hold));
   const env=pad ? Math.min(1,t/.55)*release**2 : (1-Math.exp(-t*26))*Math.exp(-t*1.52)*release**2;
   const tone=Math.sin(phase)+(pad?.15:.28)*Math.sin(phase*2.001)+.055*Math.sin(phase*3.006);
   const index=(base+i)%len,v=amp*env*tone;
   left[index]+=v*l;right[index]+=v*r;
  }
 }
 bars.forEach(([root,a,b,c,d],i)=>{
  const t=4*i*beat;
  for(const [j,n] of [root,a,c].entries())note(n,t,3.65*beat,.055,(j-1)*.28,true);
  [[a,0,-.25],[b,.8,.18],[d,1.85,.32],[c,2.95,-.15]].forEach(([n,step,p])=>note(n,t+step*beat,1.38*beat,.135,p));
 });
 return buffer;
}
function syncAmbient(){
 if(!musicGain)return;
 const filmPlaying=[...document.querySelectorAll('article video')].some(v=>!v.paused&&!v.ended);
 const now=ctx.currentTime, gain=musicGain.gain;
 gain.cancelScheduledValues(now);
 gain.setTargetAtTime(on&&!document.hidden?(filmPlaying?.035:.4):0,now,filmPlaying?.16:.34);
}
function startAmbient(){
 if(musicSource)return;
 musicBuffer??=makeAmbientScore();
 musicSource=ctx.createBufferSource();musicSource.buffer=musicBuffer;musicSource.loop=true;
 musicSource.connect(musicGain);musicSource.start();
}
for(const event of ['play','pause','ended','emptied'])document.addEventListener(event,e=>{
 if(e.target instanceof HTMLVideoElement)syncAmbient();
},true);
document.addEventListener('visibilitychange',syncAmbient);

function clickSound(soft=false){
 if(!on||document.hidden)return;
 const len=soft?.08:.19;
 const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*len),ctx.sampleRate);
 const data=buffer.getChannelData(0);
 for(let i=0;i<data.length;i++){
   const t=i/ctx.sampleRate;
   data[i]=(Math.random()*2-1)*(.38*Math.exp(-t*175)+(soft?0:.12*Math.exp(-Math.abs(t-.038)*53)));
 }
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
 source.buffer=buffer;filter.type='lowpass';filter.frequency.value=soft?1900:3150;
 source.connect(filter).connect(master);source.start();
}
let ambientStartTimer=0;
function setSound(enable,deferScore=false){
 clearTimeout(ambientStartTimer);
 if(enable&&!ctx){
   try{
    ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);
    musicGain=ctx.createGain();musicGain.gain.value=0;musicGain.connect(master);
   }
   catch{enable=false}
 }
 on=enable;
 if(ctx){
   master.gain.value=enable?.6:0;
   if(enable){
    ctx.resume().catch(()=>setSound(false));
    if(deferScore&&!musicBuffer)ambientStartTimer=setTimeout(()=>{if(on){startAmbient();syncAmbient();}},75);
    else startAmbient();
   }else if(musicSource){
    musicSource.stop();musicSource.disconnect();musicSource=null;
   }
   syncAmbient();
 }
 $('#audio').setAttribute('aria-pressed',String(on));
 updateSoundLabel();
 clickSound();
}
function finishIntro(){
 clearTimeout(introTimer);
 camera.introAt=null;arrivalMs=null;destroyEntryDust();
 gallery.inert=!document.body.classList.contains('open');
 gallery.dataset.phase='ready';
 gallery.querySelector('footer').inert=false;
 $('#orbit-controls').inert=false;
 $('#directory').removeAttribute('aria-hidden');$('#directory').tabIndex=0;
}

function enter(listen,instant=false){
 clearTimeout(introTimer);
 const already=document.body.classList.contains('open');
 setSound(listen,!instant);
 gallery.dataset.phase=instant||quiet()||already||staticSpace()?'ready':'arrival';
 const arriving=gallery.dataset.phase==='arrival';
 if(arriving)prepareEntryDust();
 document.body.classList.add('open');
 $('#entry').inert=true;gallery.inert=arriving;
 if(gallery.dataset.phase==='arrival'){
  gallery.querySelector('footer').inert=true;
  $('#orbit-controls').inert=true;
  $('#directory').setAttribute('aria-hidden','true');$('#directory').tabIndex=-1;
  camera.absolute=false;camera.base=openingBearing;camera.hover=0;camera.pitch=0;camera.yaw=openingBearing;camera.level=0;hideMarker();
  camera.introAt=performance.now();arrivalMs=0;paintOrbit();scheduleOrbit();
 }else finishIntro();
 refreshInputMode();
 if(!instant&&!arriving)$('#replay').focus({preventScroll:true});
}
$('#entry-brand').append($('#replay svg').cloneNode(true),$('#lamb svg').cloneNode(true));
$('#listen').onclick=()=>enter(true);$('#silent').onclick=()=>enter(false);
$('#audio').onclick=()=>setSound(!on);
$('#intro-again').onclick=()=>{
 setSound(false);clearParallax();clearTimeout(introTimer);
 document.body.classList.remove('open');
 $('#entry').inert=false;gallery.inert=true;$('#listen').focus({preventScroll:true});
};
$('#replay').onclick=()=>{
 if(location.hash)go('space');else clearParallax();
};
const dialog=$('dialog');
let page='index', photoIndex=0;
let caseOrigin={view:'index',top:0,id:'',ids:[]};
let focusedEntry=null;
let previewSerial=0;
let sourceVideo={};
let objectVideos=new Map();
let renderAnimation=null;
let historyClosing=null;

const routes={index:'work',notes:'notes',demos:'experiences',bio:'about',resume:'resume',contact:'contact'};
const validCases=new Set(works.map(w=>w.id));
const routePath=view=>view==='space'?'':'#/'+(routes[view]||'work/'+view);
function getRoute(){
 const parts=location.hash.split('?')[0].slice(1).split('/').filter(Boolean);
 if(parts[0]==='work'&&validCases.has(parts[1]))return parts[1];
 return Object.keys(routes).find(key=>routes[key]===parts[0])||'space';
}
function writeRoute(view,replace=false,from='space',layer=null){
 const hash=routePath(view)+(layer==='viewer'?'?image':'');
 const url=location.href.split('#')[0]+hash;
 const state={folio:true,view,from,layer,filter:activeFilter,origin:caseOrigin};
 try{
  if(replace)history.replaceState(state,'',url);else history.pushState(state,'',url);
 }catch{
  if(location.hash!==hash)location.hash=hash;
 }
}
function go(view,{from=null,replace=false}={}){
 if(view===getRoute()&&dialog.open&&!from)return;
 const previous=getRoute();
 writeRoute(view,replace,previous);
 syncRoute(from);
}
function beginCase(view,trigger){
 const rows=view==='index'?[...dialog.querySelectorAll('.row')].map(x=>x.dataset.id):
  view==='demos'?Object.keys(demoPosters):frames.map(([id])=>id).filter(Boolean);
 caseOrigin={view,top:dialog.open?dialog.scrollTop:0,id:trigger.dataset.id||trigger.dataset.case,ids:rows};
 if(view==='space')focusedEntry=trigger;
}
function returnFromCase(){
 if(!validCases.has(page)){if(history.state?.folio&&history.state.from==='space')history.back();else go('space');return;}
 const {view}=caseOrigin;
 if(history.state?.folio&&history.state.from===view){history.back();return;}
 go(view,{replace:true});
}
function closePortal(){
 if(!dialog.open)return;
 if(historyClosing){historyClosing.cancel();historyClosing=null;}
 if(quiet()||typeof dialog.animate!=='function'){dialog.close();return;}
 dialog.classList.add('closing');
 historyClosing=dialog.animate([{opacity:1},{opacity:0}],{duration:motion.close,easing:motion.leave});
 historyClosing.onfinish=()=>{historyClosing=null;dialog.close();};
}
function syncRoute(from=null){
 const hash=location.hash;
 const next=getRoute();
 const state=history.state;
 const old=page, previousOrigin=caseOrigin;
 if(state?.filter)activeFilter=state.filter;
 if(state?.origin)caseOrigin=state.origin;
 else if(validCases.has(next)&&next!==page)caseOrigin={view:'index',top:0,id:next,ids:zones.flatMap(g=>g.groups.flatMap(section=>section.ids))};
 if(!document.body.classList.contains('open')&&next!=='space')enter(false,true);
 if(next==='space'){if(viewer.open)viewer.close();closePortal();if(document.body.classList.contains('open'))finishIntro();return;}
 if(viewer.open&&!hash.endsWith('?image')){viewer.close();if(next===old)return;}
 if(!dialog.open||next!==old||historyClosing)openPage(next,from);
 if(hash.endsWith('?image')&&validCases.has(next)&&!hasLeadFilm(next)&&!viewer.open)enlarge(false);
 if(validCases.has(old)&&previousOrigin.view===next){
   if(previousOrigin.expanded&&$('.skill-map'))$('.skill-map').open=true;
  dialog.scrollTop=previousOrigin.top;
  if(previousOrigin.link){
   const link=dialog.querySelectorAll('article a')[previousOrigin.link-1];
   link?.focus({preventScroll:true});
  }else [...dialog.querySelectorAll(next==='index'?'.row':'[data-case]')].find(e=>(e.dataset.id||e.dataset.case)===previousOrigin.id)?.focus({preventScroll:true});
 }
}
window.addEventListener('popstate',()=>syncRoute());
window.addEventListener('hashchange',()=>syncRoute());
const railWide=matchMedia('(min-width: 1080px)');
function showIndexPeek(row){
 const aside=$('.index-peek');
 if(!aside||!railWide.matches)return;
 const w=works.find(x=>x.id===row.dataset.id);
 if(!w)return;
 const ticket=++previewSerial,image=new Image();
 const current=aside.querySelector('img');
 const file=cover(w.id);
 const show=()=>{
  if(ticket!==previewSerial||!aside.isConnected)return;
  current.src=image.src;
  current.style.objectFit='contain';
  current.alt=plateLabel(w.id);
  aside.querySelector('strong').textContent=localise(w).title;
  aside.querySelector('small').textContent=localise(w).tagline;
  aside.classList.add('is-on');
  if(!reducedMotion.matches)current.animate([{opacity:.25},{opacity:1}],{duration:time('peek-time',215),easing:motion.ease});
 };
 image.onload=show;image.src=src(file);
}
function hideIndexPeek(){previewSerial++;$('.index-peek')?.classList.remove('is-on');}
const panelArticle=dialog.querySelector('article');
panelArticle.addEventListener('pointerover',e=>{
 const row=e.target.closest('.row');
 if(row&&!row.contains(e.relatedTarget))showIndexPeek(row);
});
panelArticle.addEventListener('pointerout',e=>{
 if(e.target.closest('.row')&&!e.relatedTarget?.closest?.('.row'))hideIndexPeek();
});
panelArticle.addEventListener('focusin',e=>{
 const row=e.target.closest('.row'); if(row)showIndexPeek(row);
});
panelArticle.addEventListener('focusout',e=>{
 if(e.target.closest('.row')&&!e.relatedTarget?.closest?.('.row'))hideIndexPeek();
});
function openPage(next,from){
 hideMarker(true);finishIntro();
 if(historyClosing){historyClosing.cancel();historyClosing=null;dialog.classList.remove('closing');}
 if(renderAnimation)renderAnimation.cancel();
 const start=from?.getBoundingClientRect();
 const picture=from?.cloneNode(true);
 const animate=!reducedMotion.matches&&typeof dialog.animate==='function';
 const already=dialog.open;
 dialog.querySelectorAll('.cover-flight').forEach(x=>x.remove());
 page=next;photoIndex=0;renderPage();
 document.title=(page==='bio'?t('关于我','About'):$('#heading')?.textContent.trim()||t('作品集','Portfolio'))+' · Lily Yang';
 if(!already){
  if(!focusedEntry)focusedEntry=document.activeElement;
  dialog.showModal();
  if(animate)dialog.animate([{opacity:0},{opacity:1}],{duration:motion.open,easing:motion.ease});
 }
 dialog.scrollTop=0;$('#close').focus({preventScroll:true});
 if(!animate)return;
 document.body.classList.add('portal-open');
 const article=dialog.querySelector('article');
 const panel=renderAnimation=article.animate([{opacity:already?.55:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],
  {duration:motion.content,easing:motion.ease,fill:'none'});
 if(!start||!picture||!start.width||!start.height)return;
 const target=dialog.querySelector('.photo img,.fusion-site-preview img,.piano-preview video,.biskery-preview video');
 if(!target)return;
 // Full-bleed dissolve from the real cover into the same project, using viewport coordinates.
 panel.cancel();
 const end=target.getBoundingClientRect();
 if(!end.width||end.height<20)return;
 const flight=document.createElement('div');
 flight.className='cover-flight'; flight.setAttribute('aria-hidden','true');
 if(from?.closest('[data-fit]')?.dataset.fit==='contain'||next==='fusion')flight.dataset.fit='contain';
 for(const [k,v] of Object.entries({left:end.left,top:end.top,width:end.width,height:end.height}))flight.style[k]=v+'px';
 picture.removeAttribute('loading');flight.append(picture);dialog.append(flight);
 const tx=start.left-end.left,ty=start.top-end.top;
 renderAnimation=article.animate([{opacity:0},{opacity:0,offset:.35},{opacity:1}],
  {duration:motion.flight,easing:motion.ease});
 const scale=Math.max(start.width/end.width,start.height/end.height);
 const sx=tx+(start.width-end.width*scale)/2,sy=ty+(start.height-end.height*scale)/2;
 const cutX=Math.max(0,(1-start.width/(scale*end.width))*50),cutY=Math.max(0,(1-start.height/(scale*end.height))*50);
 const a=flight.animate([
  {transform:'translate('+sx+'px,'+sy+'px) scale('+scale+')',clipPath:'inset('+cutY+'% '+cutX+'%)',opacity:.95},
  {transform:'translate(0,0) scale(1,1)',clipPath:'inset(0)',opacity:.9,offset:.69},
  {transform:'translate(0,0) scale(1,1)',opacity:0}
 ],{duration:motion.flight,easing:motion.ease});
 const finish=()=>{flight.remove();}; a.onfinish=finish;a.oncancel=finish;
}
dialog.addEventListener('cancel',e=>{e.preventDefault();returnFromCase();});
dialog.addEventListener('close',()=>{
 dialog.classList.remove('closing');
 document.title='Lily Yang · '+t('作品集','Selected Work');
 dialog.querySelectorAll('video').forEach(v=>v.pause());
 syncAmbient();
 flushFilms();
 if(focusedEntry?.isConnected)focusedEntry.focus({preventScroll:true});
 focusedEntry=null;
 document.body.classList.remove('portal-open');
 dialog.querySelectorAll('.cover-flight').forEach(el=>el.remove());
});
const viewer=$('#viewer');
function detail(id,from){go(id,{from,replace:validCases.has(getRoute())})}
function albumFor(id){
 const photoset=photos[id]||[];
 return !plateCopy[id]||evidenceFilms[id]?.length||id==='fusion'?photoset:[[cover(id),...plateCopy[id]],...photoset];
}
function controls(expanded){
 const count=albumFor(page).length;
 const arrows=count>1;
 return '<div class="photo-info"><span class="caption" '+(expanded?'id="viewName"':'')+' aria-live="polite"></span>'+
 (arrows?'<small class="position"></small>':'')+'</div>'+
 (arrows?'<button data-step="-1" aria-label="'+t('上一张','Previous image')+'">←</button><button data-step="1" aria-label="'+t('下一张','Next image')+'">→</button>':'')+
 (expanded?'':'<button class="expand">'+t('放大','Expand')+' ↗</button>');
}
function refreshPhotos(){
 const group=albumFor(page);
 const [file,zh,en]=group[photoIndex];
 const label=t(zh,en);
 for(const container of [$('.album'),viewer.open?viewer:null]){
  if(!container)continue;
  const img=container.querySelector('img');
  img.parentElement.classList.remove('media-failed');
  img.alt=label;
  img.src=src(file);
  container.querySelector('.caption').textContent=label;
  const counter=container.querySelector('.position');
  if(counter)counter.textContent=String(photoIndex+1).padStart(2,'0')+' / '+String(group.length).padStart(2,'0');
 }
}
function changePhoto(step){
 const count=albumFor(page).length;
 photoIndex=(photoIndex+step+count)%count;
 if(viewer.open)setZoom(false);
 refreshPhotos();
}
function setZoom(enabled){
 $('#viewportPhoto').classList.toggle('enlarged',enabled);
 $('#zoom').setAttribute('aria-pressed',String(enabled));
 $('#zoom').textContent=enabled?t('适应屏幕','Fit to screen'):t('原始尺寸','Actual size');
 $('#viewportPhoto').scrollTo(0,0);
}
function enlarge(push=true){
 if(push)writeRoute(page,false,caseOrigin.view,'viewer');
 $('#viewer .image-controls').innerHTML=controls(true);
 $('#exitZoom').textContent=t('关闭　×','Close　×');
 viewer.showModal();
 setZoom(false);
 refreshPhotos();
 $('#exitZoom').focus();
}
function closeViewer(){
 if(history.state?.layer==='viewer'){history.back();return;}
 if(location.hash.endsWith('?image'))writeRoute(page,true,caseOrigin.view);
 viewer.close();
}
$('#exitZoom').onclick=closeViewer;
viewer.addEventListener('cancel',e=>{e.preventDefault();closeViewer();});
$('#zoom').onclick=()=>setZoom(!$('#viewportPhoto').classList.contains('enlarged'));
$('#viewportPhoto img').onclick=()=>$('#zoom').click();
viewer.onclose=()=>{
 $('#viewportPhoto img').removeAttribute('src');
 if(dialog.open)dialog.querySelector('.photo')?.focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{
 const pin=e.target.closest?.('[data-stop]');
 if(pin&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
  const i=Number(pin.dataset.stop);
  const next={ArrowRight:(i+1)%6,ArrowLeft:(i+5)%6,ArrowUp:(i+3)%6,ArrowDown:(i+3)%6,Home:0,End:5}[e.key];
  const root=pin.closest('.atlas');
  e.preventDefault();travelTo(next,root);
  root.querySelector('[data-stop="'+next+'"]').focus({preventScroll:true});return;
 }
 if(!dialog.open||!photos[page]||albumFor(page).length<2||e.ctrlKey||e.altKey||e.metaKey||(!viewer.open&&!e.target.closest?.('.album')))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();
  changePhoto(e.key==='ArrowRight'?1:-1);
 }
});
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-step]');
 if(button)changePhoto(Number(button.dataset.step));
});

// Career lenses intentionally cut across the primary zones without moving cases.
const roleViews={
 product:new Set(['yuti','inspiration','coverlab','places','insightloop','yunshiji','didi','wuyou','rush','house']),
 lab:new Set(['insightloop','biskery','house','piano','luozi','wuyou']),
 marketing:new Set(['inspiration','coverlab','lily','yuti','biskery','fusion','didi','zeekr','xingyao','rush','luozi','media','visual'])
};
const zoneTag=id=>{
 const g=zoneOf.get(id);
 return g?'<span class="zone-tag" style="--zone-tint:'+g.tint+'">'+g.num+' · '+t(g.zh,g.en)+'</span>':'';
};
let activeFilter='all';
function renderIndex(){
 const filters=[['all',t('全部','All')],...zones.map(z=>[z.id,z.num+' '+t(z.zh,z.en)])];
 const careerLens=activeFilter.startsWith('role-')?activeFilter.slice(5):null;
 let counter=0;
 const body=zones.map(zone=>{
  if(activeFilter!=='all'&&!careerLens&&activeFilter!==zone.id)return '';
  const groups=zone.groups.map(group=>({...group,works:group.ids.map(id=>works.find(w=>w.id===id)).filter(w=>w&&(!careerLens
   ||(careerLens==='lab'&&zone.id==='lab')||roleViews[careerLens]?.has(w.id)||w.careerTracks?.includes(careerLens)))})).filter(group=>group.works.length);
  const total=groups.reduce((n,group)=>n+group.works.length,0);
  if(!total)return '';
  return '<section class="index-group" data-zone="'+zone.id+'" style="--zone-tint:'+zone.tint+'" aria-labelledby="group-'+zone.id+'"><h3 id="group-'+zone.id+'"><span class="zone-number">'+zone.num+'</span>'+t(zone.zh,zone.en)+' <small>'+String(total).padStart(2,'0')+'</small></h3>'+
   groups.map(group=>{
    const heading=group.zh?'<h4 class="zone-subgroup">'+t(group.zh,group.en)+'</h4>':'';
    return heading+group.works.map(localise).map(w=>{
     counter++;
     const thumb=cover(w.id);
     return '<button class="row" data-id="'+w.id+'"><small>'+String(counter).padStart(2,'0')+'</small><span class="index-thumb"><img loading="lazy" width="1280" height="720" alt="" src="'+src(thumb)+'"></span><span class="index-copy"><strong lang="'+(/[\u3400-\u9fff]/.test(w.title)?document.documentElement.lang:'en')+'">'+w.title+'</strong><span>'+w.tagline+'</span></span><small class="index-role">'+w.role+'　→</small></button>';
    }).join('');
   }).join('')+(zone.id==='lab'?'<a class="studio-path" href="'+routePath('demos')+'">'+t('查看工具与角色演示','View studio demos')+' →</a>':'')+'</section>';
 }).join('');
 const careerFilters=[['role-product',t('产品运营','Product Operations')],['role-lab',t('AI 项目','AI Projects')],['role-marketing',t('市场营销','Marketing')]];
 const filterButton=([id,label])=>'<button type="button" data-filter="'+id+'" aria-pressed="'+(activeFilter===id)+'">'+label+'</button>';
 return featuredWork()+projectShelf()+'<div id="catalogue"><h2>'+t('作品目录','Work Index')+'</h2><div class="index-filters" role="group" aria-label="'+t('按展区筛选','Filter by gallery zone')+'">'+
  filters.map(filterButton).join('')+'</div><details class="career-lenses"'+(careerLens?' open':'')+'><summary>'+t('按求职方向浏览（跨展区）','Browse by career focus (across zones)')+'</summary><div class="index-filters" role="group" aria-label="'+t('按求职方向筛选','Filter by career focus')+'">'+careerFilters.map(filterButton).join('')+
  '</div></details><div class="index-meta"><p class="index-count" role="status">'+counter+' '+t('项','entries')+'</p>'+
  '</div><div class="index-layout"><div class="index-list">'+body+'</div><aside class="index-peek" aria-hidden="true"><img alt=""><small></small><strong></strong></aside></div></div>'+folioNav();
}

// Existing film assets. New interaction captures are merged by the recording
// verifier, only after the actual MP4 is present on disk and has been inspected.
const evidenceFilms={
 visual:[
  ["visual-york", "visual-york-poster.jpg", "约克一日游｜利兹当天往返", "York in a day | A day trip from Leeds"],
  ["visual-ulan", "visual-ulan-poster.jpg", "乌兰布统｜跨年旅行攻略", "Ulan Butong | New Year winter travel guide"],
  ["visual-qingpu", "visual-qingpu-poster.jpg", "上海青浦｜皮划艇体验", "Shanghai Qingpu | Kayaking experience"],
  ["visual-pingtan", "visual-pingtan-poster.jpg", "平潭岛｜三天两晚旅行攻略", "Pingtan Island | Three days and two nights"],
  ["visual-qiantang", "visual-qiantang-poster.jpg", "年轻人逛钱塘是什么体验？", "What is it like to explore Qiantang?"]
 ],
 yuti:[['yuti-tour','yuti-clips.jpg','UTi · 界面步骤预览（截图剪辑）：拆镜、标记拍法、比较脚本','UTi · Screen previews edited into a walkthrough: shots, technique tags and scripts']],
 inspiration:[['spark-tour','spark-budget.jpg','Inspiration AI · 界面步骤预览（截图剪辑），预算和结果均为测试值','Inspiration AI · Screen previews edited into a walkthrough; illustrative budget and results']],
 coverlab:[['lamb-tour','lamb-colours.jpg','小羊封面机 · 界面步骤预览（截图剪辑）：构图、文字和贴纸','Lily Cover Studio · Screen previews edited into a walkthrough: layout, type and stickers']],
 lily:[['lily-motion','lily-pixel.jpg','小羊动作对照 · 像素版和毛毡版','Lily in motion · Pixel and felt motion studies']],
 piano:[['piano-gameplay','piano-gameplay-poster.jpg','圣诞钢琴树 · 试玩录像','Christmas Piano Tree · Gameplay recording']],
 biskery:[['biskery-ai','biskery-store-snow.jpg','A Little Taste of Home · AI 叙事短片','A Little Taste of Home · AI narrative short']],
 xingyao:[
  ['xingyao-hammer','xingyao-hammer-poster.jpg','种草短片 · 口红式破窗器','Discovery video · Lipstick-shaped window breaker'],
  ['xingyao-fire','xingyao-fire-poster.jpg','科普教程 · 灭火器','Educational video · Fire extinguisher'],
  ['xingyao-seat','xingyao-seat-poster.jpg','商品主图 · 车载坐垫','Listing video · Car seat cushion']
 ]
};
const filmDurations={'yuti-tour':24,'spark-tour':20,'lamb-tour':12,'lily-motion':18,'piano-gameplay':15};
/* VERIFIED-TOUR-MANIFEST-BEGIN */
evidenceFilms["yuti"]=[["yuti-tour","yuti-clips.jpg","UTi · 导入测试片段、时间轴拆镜、全片与拍法分析（实际录屏）","UTi · Recorded test-clip import, shot timeline, full-film and technique analysis"]];
filmDurations["yuti-tour"]=17;
evidenceFilms["inspiration"]=[["spark-tour","spark-budget.jpg","Inspiration AI · 模拟滴滴营销简报、策略、预算与复盘（实际原型录屏，数值为测试）","Inspiration AI · Recorded prototype campaign brief, strategy, budget and review; illustrative figures only"]];
filmDurations["spark-tour"]=16;
evidenceFilms["treegift"]=[["treegift-tour","tree-gift.jpg","圣诞树礼物 · 制作人编辑回忆、信件、兑换券并预览收礼人视角（实际录屏）","A Christmas Tree for You · Recorded editing of memories, a letter, vouchers and receiver preview"]];
filmDurations["treegift-tour"]=26;
evidenceFilms["insightloop"]=[["insightloop-tour","insightloop.png","InsightLoop · 原始反馈、人工排序、回访问卷及未解决需求回池（实际录屏）","InsightLoop · Recorded feedback review, manual priority adjustment and follow-up reopening"]];
filmDurations["insightloop-tour"]=21;
evidenceFilms["places"]=[["places-tour","places-studio.jpg","我们与世界 · 示例照片排序、风格切换与高清 PNG 导出（实际录屏）","Our Places · Recorded reordering, styling and PNG export using sample photos"]];
filmDurations["places-tour"]=17;
evidenceFilms["house"]=[["house-tour","house-selected.png","灵感小屋 · 保存灵感、标签归类和随机扭蛋（实际录屏）","Inspiration House · Recorded saving, tagging and gacha reveal"]];
filmDurations["house-tour"]=18;
evidenceFilms["courier"]=[["courier-tour","star-journey.jpg","星星邮差 · 收集星星与钥匙、打开礼盒、完成第一关（实际试玩）","The Star Courier · Recorded Level 1: collecting stars and key, opening gift, completing puzzle"]];
filmDurations["courier-tour"]=33;
evidenceFilms["piano"]=[["piano-gameplay","piano-gameplay-poster.jpg","圣诞钢琴树 · 组合圣诞树、键盘模式切换与弹奏（实际试玩）","Christmas Piano Tree · Recorded tree assembly, keyboard mode switching and key interaction"]];
filmDurations["piano-gameplay"]=29;
evidenceFilms["coverlab"]=[["lamb-tour","lamb-colours.jpg","小羊封面机 · 原有界面在本地测试预览中调整文字、配色与角色贴纸；未演示原生导出","Lily Cover Studio · Recorded local preview of the original editor: text, colour and character sticker; native export not demonstrated"]];
filmDurations["lamb-tour"]=18;
/* VERIFIED-TOUR-MANIFEST-END */
function filmURL(id){
 const embedded=sourceVideo[id];
 if(!embedded)return 'art/video/'+id+'.mp4';
 if(!objectVideos.has(id)){
  const bytes=Uint8Array.from(atob(embedded.slice(embedded.indexOf(',')+1)),c=>c.charCodeAt(0));
  objectVideos.set(id,URL.createObjectURL(new Blob([bytes],{type:'video/mp4'})));
 }
 return objectVideos.get(id);
}
function flushFilms(){
 for(const url of objectVideos.values())URL.revokeObjectURL(url);
 objectVideos.clear();
}
function renderXingyaoCover(){
 return '<img class="product-plate" width="1280" height="720" src="'+src(cover('xingyao'))+'" alt="'+plateLabel('xingyao')+'">';
}
function renderFilmFigures(project){
 const films=evidenceFilms[project];
 if(!films?.length)return '';
 return films.map(([id,poster,zh,en],n)=>
 '<figure class="film" data-reveal data-film="'+id+'"><div class="film-player"><video controls playsinline preload="none" poster="'+src(project==='visual'?poster:cover(project==='xingyao'?id:project))+'" '+(sourceVideo[id]?'':'src="'+filmURL(id)+'"')+' aria-label="'+t(zh,en)+'"></video><button type="button" class="film-play" aria-label="'+t('播放 ','Play ')+t(zh,en)+'"><span aria-hidden="true">▶</span>'+(id==='piano-gameplay'?t('播放试玩录像','Play gameplay'):id.endsWith('-tour')||id==='lily-motion'?t('播放演示','Play demo'):t('播放成片','Play film'))+'</button></div><figcaption><small>0'+(n+1)+'</small><span>'+t(zh,en)+'</span><a href="'+(sourceVideo[id]?'#film-'+id:filmURL(id))+'" target="_blank" rel="noopener" '+(sourceVideo[id]?'data-film-export="'+id+'"':'')+'>'+t('单独打开','Open film')+' ↗</a><span class="film-status" role="status"></span></figcaption></figure>').join('');
}
function renderEvidence(id){
 if(!evidenceFilms[id]?.length)return '';
 return '<section class="evidence'+(hasLeadFilm(id)?' '+id+'-preview':'')+'" aria-labelledby="media-heading"><h2 id="media-heading">'+(id==='biskery'?t('AI 成片','AI film'):id==='xingyao'?t('电商短视频 · 成片选集','E-commerce films · Selected work'):id==='lily'?t('动作对照','Motion studies'):id==='visual'?t('旅行与城市影像 · 成片选集','Travel & city films · Selected work'):t('操作演示','Walkthrough'))+'</h2>'+(id==='xingyao'?'<div class="xingyao-film-stack">':id==='visual'?'<div class="visual-film-stack">':'')+renderFilmFigures(id)+(['xingyao','visual'].includes(id)?'</div>':'')+'</section>';
}
function renderAlbum(){
 return '<figure class="album"><button class="photo" aria-label="'+t('放大图片','Enlarge image')+'"><img alt=""></button><figcaption class="image-controls">'+controls(false)+'</figcaption></figure>';
}
function renderStrategyMedia(w){
 // Keep the live recording and supporting stills as one coherent exhibit:
 // watch the interaction first, then examine the evidence at your own pace.
 return '<section class="case-strategy" aria-labelledby="strategy-heading"><div class="strategy-heading"><small>'+t('项目策略 / 体验','STRATEGY / EXPERIENCE')+'</small><h2 id="strategy-heading">'+(w.id==='lily'?t('角色设计与动作演示','Character design & motion'):t('产品策略与体验','Product strategy & experience'))+'</h2></div><div class="strategy-media">'+renderFilmFigures(w.id)+'<div class="strategy-stills"><h3>'+(w.id==='lily'?t('毛毡与像素动作表','Felt and pixel gesture sheets'):t('项目界面与关键步骤','Project screens & key steps'))+'</h3>'+renderAlbum()+'</div></div>'+(w.id==='lily'?lilyShow():'')+renderCaseNarrative(w)+'</section>';
}
function renderCaseNarrative(w){
 return (w.id==='insightloop'?renderLoopTrial()+renderCaseStar(w.star)+loopWorkflow():w.story?.length?renderStoryOverview(w.story):w.star?.length?renderCaseStar(w.star):w.body.map(line=>'<p>'+line+'</p>').join(''))+(w.id==='house'?renderHouseInstall():w.id==='didi'?renderDidiReview():'')+renderCaseSteps(w.id)+(w.id==='insightloop'?loopChecks():'')+reflection(w.id);
}
const reveals='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.classList.add('revealed');reveals.unobserve(target);
 });
},{root:dialog,rootMargin:'0px 0px 15% 0px',threshold:.13}):null;
function activateEvidence(article){
 reveals?.disconnect();
 for(const el of article.querySelectorAll('[data-reveal]')){
  if(!quiet()&&reveals){el.classList.add('reveal-armed');reveals.observe(el);}else el.classList.add('revealed');
 }
 for(const img of article.querySelectorAll('img'))img.addEventListener('error',()=>img.parentElement.classList.add('media-failed'),{once:true});
 for(const video of article.querySelectorAll('video')){
  const film=video.closest('.film'), status=film.querySelector('.film-status'), play=film.querySelector('.film-play');
  video.controls=false;
  video.addEventListener('click',()=>{if(!video.controls)play.click();});
  play.onclick=()=>{
   video.controls=true;
   film.classList.remove('media-failed');
   if(!video.hasAttribute('src'))video.src=filmURL(film.dataset.film);
   status.textContent='';
   video.play().catch(()=>{if(film.isConnected){video.controls=false;film.classList.add('media-failed');status.textContent=t('无法播放，请用「单独打开」重试。','Playback failed. Try Open film.');}});
  };
  video.addEventListener('playing',()=>{video.controls=true;film.classList.add('is-playing');status.textContent='';});
  video.addEventListener('play',()=>article.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();}));
  video.addEventListener('ended',()=>{
   film.classList.remove('is-playing');
   video.controls=false;
   video.load();
  });
  video.addEventListener('waiting',()=>{if(!video.paused)status.textContent=t('正在缓冲','Buffering');});
  video.addEventListener('error',()=>{video.controls=false;film.classList.remove('is-playing');film.classList.add('media-failed');status.textContent=t('无法播放，请用「单独打开」重试。','Playback failed. Try Open film.');});
 }

}
function renderFusionWebsite(w){
 const url=demoFor(w.id).url, label=t('打开 FUSION 小组网站','Open the FUSION team website');
 return '<a class="fusion-site-preview" href="'+url+'" target="_blank" rel="noopener noreferrer"><img src="'+src(cover(w.id))+'" alt="'+plateLabel(w.id)+'"><span><strong>'+label+'</strong><b aria-hidden="true">↗</b></span></a>';
}
function renderPage(){
 const article=$('article');
 article.dataset.activeCase=page;
 article.querySelectorAll('video').forEach(v=>v.pause());
 flushFilms();
 article.dataset.view=page==='index'||page==='demos'?page:'detail';
 $('#back').style.visibility='visible';
 const backSpace=!validCases.has(page)||caseOrigin.view==='space';
 $('#back').textContent=backSpace?t('←　返回展厅','←　Space View'):caseOrigin.view==='demos'?t('←　返回体验','←　Experiences'):caseOrigin.view==='index'?t('←　返回目录','←　Work Index'):t('←　返回','←　Back');
 if(page==='index'){
  article.innerHTML=renderIndex();
 } else if(page==='demos'){
  article.innerHTML=renderDemoShelf();
 } else if(page==='notes'){
  article.innerHTML=readNotes();
 } else if(page==='bio'){
  const intro=t(
   '我姓杨，所以你会在这里遇到一只小绵羊。',
   'My surname, Yang, sounds like the Mandarin word for sheep. That’s why a little lamb follows my name.'
  );
  const story=t(
   '我在利兹大学读国际市场营销管理，关注 AI 产品运营和品牌内容。在无忧传媒，我开发了问卷反馈工具 InsightLoop，把编导和剪辑使用「小U同学」时遇到的问题整理给产品团队。在利兹，我给一家能把照片印上饼干的小店拍了一支关于想家的广告。',
   'I study International Marketing Management at the University of Leeds. My work spans AI product operations and brand storytelling. At Wuyou Media, I built InsightLoop to collect and analyse feedback on Xiao U for the product team. In Leeds, I made a film about missing home for a bakery that prints photographs on biscuits.'
  );
  article.innerHTML=folioNav()+'<small>'+t('关于我','ABOUT ME')+'</small><h2 class="bio-name" id="heading" aria-label="Lily Yang"></h2><p>'+intro+'</p><p>'+story+'</p>'+
   education.map((e,i)=>{
    const course=t(e,english.education[i]);
    return '<p>'+course.title+'<br>'+course.role+'<br><small>'+e.time+'</small></p>';
   }).join('');
  article.insertAdjacentHTML('beforeend',skillMap(false));
  $('.bio-name').append($('#replay svg').cloneNode(true));
  $('.bio-name').insertAdjacentHTML('beforeend','<a class="guide-friend" href="'+routePath('lily')+'" aria-label="'+t('和小羊打招呼','Meet Lily the Lamb')+'"><img data-pose="hello" src="'+guideSrc('hello')+'" alt="" width="96" height="96"></a>');
 } else if(page==='resume'){
  const campus=localise(works.find(w=>w.id==='media'));
  const shown=['didi','zeekr','wuyou','xingyao','rush'].map(id=>localise(works.find(w=>w.id===id)));
  article.dataset.view='resume';
  article.innerHTML=folioNav()+'<small>LILY YANG / CV</small><h1 id="heading">'+t('简历','Curriculum vitae')+'</h1><p>'+t('杨莉 · AI 产品运营 / 内容运营 / 品牌营销','Lily Yang · AI Product Operations / Content / Brand Marketing')+'</p>'+cvDocuments()+'<button class="utility" id="print-cv">'+t('打印下方经历摘要','Print the summary below')+'</button><div class="resume-list"><h2>'+t('教育','Education')+'</h2>'+education.map((e,i)=>{
   const item=t(e,english.education[i]);return '<div><h3>'+item.title+'</h3><small>'+e.time+'</small><p>'+item.role+'</p></div>';
  }).join('')+'<h2>'+t('实习经历','Internships')+'</h2>'+shown.map(w=>'<div><h3><a href="'+routePath(w.id)+'">'+w.title+'</a></h3><small>'+w.time+'</small><p>'+w.role+' · '+w.tagline+'</p></div>').join('')+'</div>';
  article.querySelector('.resume-list').insertAdjacentHTML('beforeend','<h2>'+t('校园经历','Campus leadership')+'</h2><div><h3><a href="'+routePath('media')+'">'+campus.title+'</a></h3><small>'+campus.time+'</small><p>'+campus.tagline+'</p></div>');
  article.querySelector('.resume-list').insertAdjacentHTML('beforeend','<h2>'+t('计算机软件著作权','Software copyright')+'</h2><div><h3>'+t('乡韵集锦——特色乡村一站式综合服务平台 V1.0','Xiangyun Jijin · One-stop rural services platform V1.0')+'</h3><small>'+t('2025.02 · 共同著作权人','Feb 2025 · Joint copyright holder')+'</small></div>');
  $('#print-cv').onclick=()=>window.print();
 } else if(page==='contact'){
  article.dataset.view='contact';
  article.innerHTML=renderContacts();
  const status=$('#copy-status');
  $('#copy-wechat').onclick=async()=>{
   try{
    await navigator.clipboard.writeText('yllld8848');
    status.textContent=t('微信号已复制','WeChat ID copied');
   }catch{
    status.textContent=t('请长按或选中微信号复制','Select the WeChat ID to copy it manually.');
   }
  };
 } else {
  const w=localise(works.find(item=>item.id===page));
  const leadMedia=w.id==='visual'?renderEvidence(w.id)+renderAlbum():hasLeadFilm(w.id)?(w.id==='xingyao'?renderXingyaoCover():'')+renderEvidence(w.id):renderAlbum()+renderEvidence(w.id);
  const entryLink=w.id==='wuyou'?'<a class="primary-live" href="'+routePath('insightloop')+'">'+t('查看我开发的反馈工具 InsightLoop','Explore InsightLoop, the feedback tool I built')+' →</a>':liveLink(w,'primary-live');
  article.innerHTML=zoneTag(w.id)+'<small class="case-role">'+[w.role,w.time].filter(Boolean).join('　/　')+'</small>'+(w.honour?'<span class="case-honour">'+w.honour+'</span>':'')+'<h1 id="heading" lang="'+(/[\u3400-\u9fff]/.test(w.title)?document.documentElement.lang:'en')+'">'+w.title+'</h1><p>'+w.tagline+'</p>'+companyContext(w.id)+caseHighlights(w.id)+entryLink+
   (strategyCases.has(w.id)?renderStrategyMedia(w):leadMedia+renderCaseNarrative(w))+
   w.links.filter(link=>link.url!==demoFor(w.id)?.url&&!/\/(?:lily-portfolio|new_profile-v2)(?:\/|$)/i.test(new URL(link.url).pathname)).map(link=>'<a href="'+link.url+'" rel="noopener noreferrer" target="_blank">'+link.name+'　↗</a>').join('')+renderNextCase(w.id);
  if(!hasLeadFilm(w.id))refreshPhotos();
 }
 activateEvidence(article);
 if(page==='insightloop')bindLoopTrial(article);
}
const loopTape=[
 ['读反馈','Read reports','展开两组反馈，比较使用频率和交付时限。','Open both reports and compare frequency with deadlines.'],
 ['提建议','Recommend','你会向小U产品团队建议先评估什么？','Which issue would you recommend the Xiao U product team review first?'],
 ['看回访','Follow up','假设小U团队已发布改动，你会如何记录提报人的答复？','Suppose the Xiao U team has released an update. How would you record the response?']
];
const loopSignals=[
 ['生日海报','Birthday posters','档期固定，有时同一周要给两三位达人做海报，还得贴合各自人设。','Birthdays do not move. Some weeks needed two or three different posters, each matching a creator’s persona.'],
 ['爆款视频拆解','Video breakdown','单条解析要等；比对多条脚本时，又不能同时开始。这是两个不同的卡点。','One analysis takes too long; comparing several scripts is harder because they cannot run in parallel. These are two separate bottlenecks.']
];
const loopPriority=[
 ['海报优先','Posters first','海报有固定交期，建议先评估模板需求。视频解析等待时间和并行能力分开保留，下一轮继续跟进。','Review poster templates first because the dates are fixed. Keep single-video speed and parallel processing as separate requests for the next review.'],
 ['视频解析优先','Video analysis first','编导经常需要比对多条视频。建议分别评估单条耗时和并行处理，再确认近期海报能否用现有方式按时交付。','Producers often compare videos. Review single-video speed and parallel processing separately, and check whether the existing poster workflow can meet the next deadline.'],
 ['两类同时评估','Review both','海报受交付日限制，视频解析影响高频工作。建议产品团队同时评估资源，分别跟进两类问题。','Posters carry fixed deadlines and video analysis affects frequent tasks. Assess capacity for both and track their outcomes separately.']
];
const loopFollow=[
 ['还没解决','Still unresolved','回到需求池 · 重新排序','Reopened · Back to prioritisation','保留原提报与本次回访，不另建重复需求，也不标记完成。','Keep the original report and follow-up together without opening a duplicate or marking it done.'],
 ['已经解决','Resolved','待运营复核','Ready for operator review','原提报人确认后，再由运营复核；不是 AI 自动结项。','The original reporter confirmed the fix. An operator reviews it before closure.'],
 ['没试过新版','Have not tried it','继续待验证','Verification pending','没有新的使用证据，暂不结项，也不把沉默当成解决。','Without fresh usage evidence, leave it open. Silence does not prove a fix.']
];
let loopSession={step:0,read:[false,false],choice:null,follow:null};
function renderLoopTrial(){
 return '<section class="loop-trial" id="trial" aria-labelledby="loop-title"><div class="loop-head"><div><small>INSIGHT LOOP / '+t('交互试阅','INTERACTIVE CASE')+'</small><h2 id="loop-title">'+t('从问卷到产品评审','From survey to product review')+'</h2></div><a href="#case-star-heading" data-loop-read>'+t('跳到 STAR 案例','Skip to the STAR case')+' ↓</a></div><p class="loop-intro">'+t('站在运营的角度读反馈，给产品同学一份建议，再根据回访更新需求状态。','Read the reports, recommend priorities to the product team and update the request after a follow-up.')+'</p><div data-loop-host></div></section>';
}
function bindLoopTrial(article){
 const host=article.querySelector('[data-loop-host]');
 if(!host)return;
 function draw(focus){
  const {step,read,choice,follow}=loopSession;
  const allowed=step===0?read.every(Boolean):step===1?choice!==null:follow!==null;
  const opts=(items,kind,sel)=>'<div class="loop-options">'+items.map((v,i)=>'<button type="button" data-loop="'+kind+'" data-number="'+i+'" aria-pressed="'+(sel===i)+'">'+t(v[0],v[1])+'</button>').join('')+'</div>';
  let panel='';
  if(step===0){
   panel='<div class="loop-signals">'+loopSignals.map(([a,b,c,d],i)=>'<details data-signal="'+i+'"'+(read[i]?' open':'')+'><summary><small>0'+(i+1)+'</small>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('')+'</div>';
  }else if(step===1){
   panel=opts(loopPriority,'pick',choice)+(choice===null?'':'<div class="loop-result"><small>'+t('给产品团队的建议 · 交接预览','HANDOVER PREVIEW · FOR PRODUCT REVIEW')+'</small><p>'+t(loopPriority[choice][2],loopPriority[choice][3])+'</p><small>'+t('我的建议与产品团队的决定','MY RECOMMENDATION AND THE TEAM’S DECISION')+'</small><p>'+t('我建议优先评估有固定交期的海报需求。小U产品团队评审后决定，海报和视频解析两条线并行推进。','I recommended prioritising the time-sensitive posters. The Xiao U product team decided to work on posters and video analysis in parallel.')+'</p></div>');
  }else{
   panel='<p class="follow-context">'+followPrompt(choice)+'</p>'+opts(loopFollow,'follow',follow)+(follow===null?'':'<div class="loop-result"><small>'+t('同一条需求 · 回访后','SAME REQUEST · AFTER FOLLOW-UP')+'</small><h4>'+t(loopFollow[follow][2],loopFollow[follow][3])+'</h4><p>'+t(loopFollow[follow][4],loopFollow[follow][5])+'</p></div>');
  }
  host.innerHTML='<ol class="loop-tape" aria-label="'+t('体验步骤','Experience steps')+'">'+loopTape.map(([a,b],i)=>'<li'+(i===step?' aria-current="step"':'')+'><b>0'+(i+1)+'</b><span>'+t(a,b)+'</span></li>').join('')+'</ol><div class="loop-stage" data-loop-stage tabindex="-1"><h3>'+t(loopTape[step][2],loopTape[step][3])+'</h3><div aria-live="polite">'+panel+'</div><div class="loop-actions">'+(step?'<button type="button" data-loop="back">'+t('上一步','Back')+'</button>':'')+(step<2?'<button type="button" data-loop="next"'+(allowed?'':' disabled')+'>'+t(step===0?'给出建议':'去回访',step===0?'Recommend priorities':'Start follow-up')+' →</button>':'<button type="button" data-loop="reset">'+t('重新体验','Restart')+' ↻</button>')+'</div></div>';
  for(const detail of host.querySelectorAll('[data-signal]'))detail.addEventListener('toggle',()=>{
   if(!detail.open||!detail.isConnected||step!==0)return;
   loopSession.read[Number(detail.dataset.signal)]=true;
   const next=host.querySelector('[data-loop="next"]');
   if(next)next.disabled=!loopSession.read.every(Boolean);
  });
  if(focus==='stage'){
   host.querySelector('[data-loop-stage]').focus({preventScroll:true});
   host.querySelector('.loop-tape').scrollIntoView({block:'nearest'});
  }
  else if(focus)host.querySelector(focus)?.focus({preventScroll:true});
 }
 host.onclick=e=>{
  const b=e.target.closest('button[data-loop]');if(!b||b.disabled)return;
  const n=Number(b.dataset.number);
  if(b.dataset.loop==='next')loopSession.step=Math.min(loopSession.step+1,2);
  else if(b.dataset.loop==='back')loopSession.step=Math.max(0,loopSession.step-1);
  else if(b.dataset.loop==='reset')loopSession={step:0,read:[false,false],choice:null,follow:null};
  else if(b.dataset.loop==='pick'||b.dataset.loop==='follow'){
   const k=b.dataset.loop;
   if(k==='pick'&&loopSession.choice!==n)loopSession.follow=null;
   loopSession[k==='pick'?'choice':'follow']=n;draw('[data-loop="'+k+'"][data-number="'+n+'"]');return;
  }
  draw('stage');
 };
 article.querySelector('[data-loop-read]').onclick=e=>{
  e.preventDefault();const target=article.querySelector('.case-star');
  const heading=target?.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
  target?.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
 };
 draw();
}

const stepAnimations=new WeakMap();
panelArticle.addEventListener('click',e=>{
 const summary=e.target.closest('.process-step > summary');
 if(!summary||quiet()||typeof summary.animate!=='function')return;
 e.preventDefault();
 const details=summary.parentElement, body=details.querySelector('.process-detail');
 const previous=stepAnimations.get(details);
 const from=details.open?body.getBoundingClientRect().height:0;
 const expand=previous?!previous.expand:!details.open;
 if(previous){previous.animation.onfinish=null;previous.animation.cancel();}
 if(expand)details.open=true;
 details.dataset.expanding=String(expand);
 const target=expand?body.scrollHeight:0;
 const animation=body.animate([{height:from+'px',opacity:from>0?1:0},{height:target+'px',opacity:expand?1:0}],
  {duration:time('step-time',255),easing:motion.ease});
 stepAnimations.set(details,{animation,expand});
 animation.onfinish=()=>{details.open=expand;delete details.dataset.expanding;stepAnimations.delete(details);};
});
function renderStoryOverview(items){
 return '<section class="story-overview" aria-labelledby="story-overview-title"><small>'+t('故事设定','STORY DEVELOPMENT')+'</small><h2 id="story-overview-title">'+t('剧情与第一季走向','Story and season-one arc')+'</h2><div class="story-wide">'+items.map(([title,text])=>'<div class="story-block"><h3>'+title+'</h3><p>'+text+'</p></div>').join('')+'</div></section>';
}
function renderCaseStar(items){
 return '<section class="case-star" aria-labelledby="case-star-heading"><h2 class="sr-only" id="case-star-heading">'+t('STAR 项目概览','STAR case overview')+'</h2><div class="case-star-grid">'+items.map(([label,title,text],i)=>
  '<section class="case-star-item"><small class="case-star-label"><b lang="en">'+'STAR'[i]+'</b>'+label+'</small><h3>'+title+'</h3><p>'+text+'</p></section>'
 ).join('')+'</div></section>';
}
function renderProductDecisions(rows, heading=t('产品判断与设计取舍','Product Decisions & Trade-offs'), kicker=t('产品案例','PRODUCT CASE STUDY'), evidence = {}){
 return '<section class="case-decisions" aria-labelledby="steps-heading"><small>'+kicker+'</small><h2 id="steps-heading">'+heading+'</h2><ol class="decision-list" role="list">'+rows.map(([stageZh,stageEn,titleZh,titleEn,bodyZh,bodyEn],i)=>
 '<li class="decision-row"><div><small><b>'+String(i+1).padStart(2,'0')+'</b>'+t(stageZh,stageEn)+'</small><h3>'+t(titleZh,titleEn)+'</h3></div><div class="decision-content"><p>'+t(bodyZh,bodyEn)+'</p>'+renderDecisionEvidence(evidence[i])+'</div></li>').join('')+'</ol></section>';
}
function renderDecisionEvidence(items){
 if(!items?.length)return '';
 return '<div class="rush-evidence" data-count="'+items.length+'">'+items.map(([file,zh,en])=>'<figure><img loading="lazy" decoding="async" src="'+src(file)+'" alt="'+t(zh,en)+'"><figcaption>'+t(zh,en)+'</figcaption></figure>').join('')+'</div>';
}
function renderBiskeryProduction(){
 return '<section class="production-case" aria-labelledby="steps-heading"><small>'+t('创意与工艺','CREATIVE & PRODUCTION')+'</small><h2 id="steps-heading">'+t('广告创意与影像制作','Creative development & film production')+'</h2><ol class="production-list" role="list">'+window.biskeryProduction.map(([labelZh,labelEn,titleZh,titleEn,copyZh,copyEn,photos],i)=>{
 const figures=photos.length?'<div class="production-images" data-count="'+photos.length+'">'+photos.map(([file,zh,en])=>'<figure><img loading="lazy" src="'+src(file)+'" alt="'+t(zh,en)+'"><figcaption>'+t(zh,en)+'</figcaption></figure>').join('')+'</div>':'';
 const timeline=i===4?'<ol class="production-timeline" aria-label="'+t('剪辑节奏','Edit timeline')+'">'+window.biskeryTimeline.map(([time,zh,en])=>'<li><small>'+time+'</small>'+t(zh,en)+'</li>').join('')+'</ol>':'';
 return '<li class="production-stage"><div><small><b>'+String(i+1).padStart(2,'0')+'</b>'+t(labelZh,labelEn)+'</small><h3>'+t(titleZh,titleEn)+'</h3></div><div class="production-content"><p>'+t(copyZh,copyEn)+'</p>'+figures+timeline+'</div></li>';
 }).join('')+'</ol></section>';
}
function renderHouseInstall(){
 const apple='https://support.apple.com/en-ie/guide/iphone/iphea86e5236/27/ios/27';
 return '<section class="house-install" aria-labelledby="house-install-title"><div><small>WEB APP · iPHONE</small><h2 id="house-install-title">'+t('添加到 iPhone 主屏幕','Add to the iPhone Home Screen')+'</h2></div><div><p>'+t('用 Safari 打开灵感小屋 → 分享 → 添加到主屏幕 → 添加。如果看到「作为网页 App 打开」，把它打开。以后点主屏幕上的图标，就能独立打开灵感小屋。','Open Inspiration House in Safari → Share → Add to Home Screen → Add. If you see “Open as Web App”, turn it on. Then tap the icon on your Home Screen to open Inspiration House on its own.')+'</p><a href="'+apple+'" target="_blank" rel="noopener noreferrer">'+t('查看 Apple 官方步骤','See Apple’s instructions')+' ↗</a></div></section>';
}
function renderLuoziProduction(){
 return '<section class="production-case luozi-production" aria-labelledby="steps-heading"><small>'+t('漫剧制作','SERIES PRODUCTION')+'</small><h2 id="steps-heading">'+t('从七子局到逐镜成片','From a seven-move plan to the finished shots')+'</h2><ol class="production-list" role="list">'+window.luoziProduction.map(([num,labelZh,labelEn,titleZh,titleEn,copyZh,copyEn,photos])=>
  '<li class="production-stage"><div><small><b>'+num+'</b>'+t(labelZh,labelEn)+'</small><h3>'+t(titleZh,titleEn)+'</h3></div><div class="production-content"><p>'+t(copyZh,copyEn)+'</p><div class="production-images" data-count="'+photos.length+'">'+photos.map(([file,zh,en])=>'<figure><img loading="lazy" src="'+src(file)+'" alt="'+t(zh,en)+'"><figcaption>'+t(zh,en)+'</figcaption></figure>').join('')+'</div></div></li>'
 ).join('')+'</ol></section>';
}
function renderDidiReview(){
 return '<section class="didi-review" aria-labelledby="didi-review-title"><small>CIRCLE · SQL</small><h2 id="didi-review-title">'+t('双漏斗与七日分群复盘','Two funnels and a seven-day cohort review')+'</h2><div class="didi-lanes">'+window.didiReviewLanes.map(([zh,en,stepsZh,stepsEn])=>'<div class="didi-lane"><h3>'+t(zh,en)+'</h3><ol role="list">'+t(stepsZh,stepsEn).map(x=>'<li>'+x+'</li>').join('')+'</ol></div>').join('')+'</div></section>';
}
function renderCaseSteps(id){
 if(id==='rush')return renderProductDecisions(window.rushMarketingSOP,t('户外活动营销 SOP','Outdoor campaign playbook'),t('从线路招募到内容回流','FROM TRIP DISCOVERY TO TRAVELLER CONTENT'),window.rushSOPEvidence);
 if(id==='didi')return renderProductDecisions(window.didiDecisions);
 if(id==='zeekr')return renderProductDecisions(window.zeekrDecisions);
 if(id==='wuyou')return feedbackHandover()+renderProductDecisions(window.wuyouDecisions,t('我交给产品团队的内容','What I shared with the product team'),t('调研与反馈','RESEARCH AND FEEDBACK'));
 if(id==='xingyao')return renderProductDecisions(window.xingyaoDecisions,t('电商内容策划与制作','E-commerce content strategy & production'),t('制作流程','PRODUCTION WORKFLOW'));
 if(id==='luozi')return renderLuoziProduction();
 if(id==='piano')return renderProductDecisions(window.pianoDecisions);
 if(id==='house')return renderProductDecisions(window.houseDecisions);
 if(id==='biskery')return renderBiskeryProduction();
 if(id==='insightloop')return renderProductDecisions(window.insightLoopDecisions);
 if(id==='yunshiji')return renderProductDecisions(window.yunshijiDecisions);
 const steps=stepsByCase[id];
 if(!steps?.length)return '';
 return '<section class="case-process" aria-labelledby="steps-heading"><small>'+t('制作过程','BEHIND THE WORK')+'</small>'+
 '<h3 id="steps-heading">'+t('策划与执行','Planning and delivery')+'</h3>'+
 steps.map(([zh,en,detailZh,detailEn,picture],i)=>'<details class="process-step"'+(i===0?' open':'')+'><summary>'+
 '<small>'+String(i+1).padStart(2,'0')+'</small><strong>'+t(zh,en)+'</strong><span class="step-toggle" aria-hidden="true"></span></summary>'+
 '<div class="process-detail'+(picture?' has-proof':'')+'"><p>'+t(detailZh,detailEn)+'</p>'+
 (picture?'<figure><img loading="lazy" src="'+src(picture)+'" alt="'+t('过程图：','Process image: ')+t(zh,en)+'"></figure>':'')+
 '</div></details>').join('')+'</section>';
}
function renderNextCase(id){
 const list=caseOrigin.ids;
 const look=list.indexOf(id);
 const next=look>=0?works.find(w=>w.id===list[look+1]):null;
 if(!next)return '';
 return '<button type="button" class="next-case" data-next="'+next.id+'"><span><small>'+t('下一项目','NEXT PROJECT')+'</small><strong>'+localise(next).title+'</strong></span><span aria-hidden="true">→</span></button>';
}
$('article').onclick=e=>{
 if(guideAction(e))return;
 const zoom=e.target.closest('.cv-zoom');
 if(zoom){
  const large=zoom.getAttribute('aria-pressed')!=='true';
  zoom.setAttribute('aria-pressed',String(large));
  if(!large)zoom.parentElement.scrollTo(0,0);
  return;
 }
 const mediaLink=e.target.closest('[data-film-export]');
 if(mediaLink){mediaLink.href=filmURL(mediaLink.dataset.filmExport);mediaLink.download=mediaLink.dataset.filmExport+'.mp4';mediaLink.removeAttribute('target');return;}
 const jump=e.target.closest('[data-jump]');
 if(jump){
  e.preventDefault();
  const target=document.getElementById(jump.dataset.jump);
  if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});}
  return;
 }
 const anchor=e.target.closest('a[href^="#/"]');
 if(anchor&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();const suffix=anchor.hash.split('/').at(-1);
  const view=Object.keys(routes).find(k=>routes[k]===suffix)||suffix;
  if(view===page)return;
  if(validCases.has(view))caseOrigin={view:page,top:dialog.scrollTop,id:view,ids:anchor.hasAttribute('data-atlas-link')?stops[currentStop].ids:anchor.hasAttribute('data-feature')?selections:anchor.dataset.shelf?recentProjects.filter(c=>anchor.dataset.shelf==='recent'||!demoFor(c.id)).map(c=>c.id):[],expanded:!!$('.skill-map')?.open,link:1+[...panelArticle.querySelectorAll('a')].indexOf(anchor)};
  go(view);
  if(anchor.classList.contains('studio-path')){
   const studio=$('#studio');
   if(studio){studio.tabIndex=-1;studio.focus({preventScroll:true});studio.scrollIntoView({block:'start'});}
  }
  return;
 }
 const next=e.target.closest('[data-next]');if(next){detail(next.dataset.next);return;}
 const filter=e.target.closest('[data-filter]');
 if(filter){
  const filterId=filter.dataset.filter;
  const oldOffset=$('#catalogue').getBoundingClientRect().top;
  const expanded=$('.skill-map').open;
  activeFilter=activeFilter===filterId?'all':filterId;
  writeRoute('index',true,history.state?.from||'space');
  renderPage();
  $('.skill-map').open=expanded;
  dialog.scrollTop+=$('#catalogue').getBoundingClientRect().top-oldOffset;
  const nextFocus=$('button[data-filter="'+activeFilter+'"]');
  nextFocus?.focus({preventScroll:true});
  return;
 }
 const poster=e.target.closest('[data-case]');
 if(poster){beginCase('demos',poster);detail(poster.dataset.case,poster.querySelector('.demo-art'));return;}
 const row=e.target.closest('.row');
 if(row){beginCase('index',row);detail(row.dataset.id,row.querySelector('.index-thumb img'));return;}
 if(e.target.closest('.photo,.expand'))enlarge();
};
for(const [id,view] of Object.entries({browse:'index',directory:'index',work:'index','try-work':'demos',bio:'bio',resume:'resume',contact:'contact',lamb:'bio'})){
 $('#'+id).onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();go(view);};
}
$('#back').onclick=returnFromCase;
$('#close').onclick=()=>{if(validCases.has(page))go('space');else returnFromCase();};
document.addEventListener('click',e=>{
 if(e.target.closest('.frame,#directory,#work,#bio,#lamb,dialog button:not(.language)'))clickSound(true);
});
function updateSoundLabel(){
 $('#audio').title=on?t('静音','Mute'):t('开启声音','Turn sound on');
 $('#audio').setAttribute('aria-label',t('声音','Sound'));
}
function renderLanguage(){
 document.documentElement.lang=t('zh-CN','en');
 document.title='Lily Yang · '+t('作品集','Selected Work');
 for(const button of document.querySelectorAll('.language')){
  button.lang=t('en','zh-CN');
  button.textContent=t('EN','中文');
  button.title=t('Switch to English','切换至中文');
  button.setAttribute('aria-label',button.title);
 }
 const listen=t('开启声音进入','Enter with sound');
 animateWords(listen);
 $('#entry').setAttribute('aria-label',t('进入作品集','Enter portfolio'));
 $('#listen').setAttribute('aria-label',listen);
 $('#silent').textContent=t('静音进入','Enter in silence');
 $('#silent').setAttribute('aria-label',$('#silent').textContent);
 $('#gallery').setAttribute('aria-label',t('作品空间','Selected work'));
 $('#replay').title=t('返回展厅','Back to gallery');
 $('#intro-again').textContent=t('重看开场','Replay intro');
 $('#resume').textContent=t('简历','CV');
 $('#contact').textContent=t('联系','Contact');
 $('#replay').setAttribute('aria-label','Lily Yang · '+$('#replay').title);
 $('#lamb').title=t('小绵羊 · 关于我','Little lamb · About me');
 $('#lamb').setAttribute('aria-label',$('#lamb').title);
 $('#directory span').textContent=t('作品目录','Index');
 $('#work').textContent=t('作品','Work');
 $('#try-work').textContent=t('点击体验','Try the work');
 $('#bio').textContent=t('关于我','About me');
 zoneNav.setAttribute('aria-label',t('跳转至展区','Jump to gallery zone'));
 for(const button of zoneButtons){
  const zone=zoneById(button.dataset.zone), label=t(zone.zh,zone.en);
  button.querySelector('span').textContent=zone.id==='lab'?t('AI 产品与创意','AI & Creative'):zone.id==='creative'?t('校园与创作','Campus & Creative'):label;
  button.title=label;
  button.setAttribute('aria-label',zone.num+' '+label);
 }
 syncGalleryZone(true);
 refreshTrailText();
 $('#orbit-controls').setAttribute('aria-label',t('展厅方向','Gallery angle'));
 $('#orbit-left').setAttribute('aria-label',t('向左看','Look left'));
 $('#orbit-right').setAttribute('aria-label',t('向右看','Look right'));
 refreshInputMode();
 $('#mobile-case').removeAttribute('data-id');
 $('#entry-kicker').textContent=t('杨莉　/　AI 产品运营 · 品牌营销','AI PRODUCT OPERATIONS  /  BRAND MARKETING');
 $('#entry-focus').textContent=t('从创作者的反馈，到能用的工具。\n从一家小店的故事，到一支广告。','I turn creator feedback into tools and local stories into films.');
 $('#browse').textContent=t('直接浏览作品　↗','Browse work　↗');
 $('#arrival-work').textContent=t('走进杨莉的作品空间','LILY YANG · SELECTED WORK');
 $('#arrival-role').textContent=t('AI 产品运营 / 品牌营销','AI PRODUCT OPERATIONS / BRAND MARKETING');
 $('#close').textContent=t('关闭　×','Close　×');
 updateSoundLabel();
 for(const item of panels){
  const g=zoneOf.get(item.id);
  item.el.setAttribute('aria-label',plateLabel(item.id)+' · '+t(g.zh,g.en));
  item.el.querySelector('.media-recovery').textContent=plateLabel(item.id);
  const file=cover(item.id);
  if(item.file===file)continue;
  item.el.dataset.art=item.file=file;
  if(item.loaded)item.img.src=src(file);
 }
 if(dialog.open){
  const top=dialog.scrollTop, expanded=$('.skill-map')?.open;
  renderPage();
  if(expanded&&$('.skill-map'))$('.skill-map').open=true;
  document.title=(page==='bio'?t('关于我','About'):$('#heading')?.textContent.trim()||t('作品集','Portfolio'))+' · Lily Yang';
  dialog.scrollTop=top;
 }
}
for(const button of document.querySelectorAll('.language')){
 button.onclick=()=>{
  lang=t('en','zh');
  try{localStorage.setItem(preferenceKey,lang)}catch{}
  renderLanguage();
 };
}
renderLanguage();
syncRoute();
