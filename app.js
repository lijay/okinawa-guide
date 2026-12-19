'use strict';
// 僅保存可分享的景點摘要，不引用私人 Markdown 或訂單資料。
const places = {
 airport:['那霸機場','那覇空港 沖縄県那覇市鏡水150','交通','抵達後先休息；返程日保留報到與交通緩衝。'],
 shuri:['首里城','首里城公園 沖縄県那覇市','替換選項','只走確認合適的短程路線；替換當天其他觀光，不累加。'],
 village:['琉球村','琉球村 沖縄県恩納村','主要景點','半日分段參觀，挑有興趣的區域或表演；午餐後回房休息。路面、座椅與場次待確認。'],
 cape:['萬座毛','万座毛 沖縄県恩納村','主要景點','換宿途中短程看海。停車至觀景點的動線與階梯待確認，不合適即跳過。'],
 aquarium:['美麗海水族館','沖縄美ら海水族館 沖縄県本部町','主要景點','分段看展、中途休息，午餐後返回住宿；不安排走完整個海洋博公園。'],
 bise:['備瀨福木林道','備瀬のフクギ並木 沖縄県本部町','短程選配','仍有體力才短走約 15～20 分鐘，累了折返。'],
 farm:['Bunagaya Farm 香蕉農園','Bunagaya Farm 沖縄県名護市我部祖河','已到訪・不再安排',"12/19已參訪，未遇到邊土名先生；後續不再安排或作為備案。"],
 cave:["CAVE OKINAWA 鐘乳洞", "CAVE OKINAWA 沖縄県うるま市石川嘉手苅394", "主要景點", "12/20午餐後參觀；官方09:00～17:30，最終受理17:00，洞內約30分鐘／250公尺，有階梯，購票前評估。2026/12/19查核。"],
 flipper:["潛水夫牛排 Restaurant Flipper", "Restaurant Flipper 沖縄県名護市宇茂佐162", "12/20午餐", "12/20午餐目標11:30，10:30抵達候位；營業、候位規則待確認，非訂位。"],
 island:['古宇利島','古宇利島 沖縄県今帰仁村','主要景點','12/19安排古宇利大橋與島上短停、午餐；不環島步行，午餐後回今歸仁休息。'],
 school:['舊塩屋小學校','大宜味ユーティリティーセンター 沖縄県大宜味村','替換選項','參觀範圍與接待待確認，不能擅入。以短程參觀為主，海邊階梯不列必走；拍攝地關係待確認。'],
 hedo:['邊戶岬','辺戸岬 沖縄県国頭村','北部遠行替換','只選一套北部方案。逐段車程、安全停靠與返程餘裕確認後再出發。'],
 rocks:['大石林山（現行名稱待確認）','大石林山 沖縄県国頭村','北部遠行替換','短程路線、坡度、階梯與退出條件待確認；不預設走完整圈，不與其他遠行點全部累加。'],
 senaga:['瀨長島','瀬長島 沖縄県豊見城市','短程選配','交通與還車緩衝充裕才短停；不走完整露台、不爬梯。'],
 road:['海中道路','海中道路 沖縄県うるま市','南下替換','會繞行；替換其他觀光，以看海短停為主，保留休息和還車緩衝。'],
 lights:['東南植物樂園','東南植物楽園 沖縄県沖縄市','夜間替換','先回房休息，晚間活動替換當天下午或晚上其他安排。燈飾日期、入場時間與步行條件待確認。'],
 gangala:['Gangala 之谷','ガンガラーの谷 沖縄県南城市','替換選項','導覽約 90 分鐘；須先確認步行、休息與退出條件，合適才預約，替換首里城及其他觀光。'],
 sefa:['齋場御嶽','斎場御嶽 沖縄県南城市','替換選項','路面、坡度、階梯及可縮短範圍待確認；與其他南部景點擇一。'],
 chinen:['知念岬','知念岬公園 沖縄県南城市','替換選項','停車與短程觀景條件確認後再選，不與南部其他活動全部累加。']
};
Object.assign(places, {
 steak88:['88 牛排・恩納店','ステーキハウス88 恩納店 沖縄県恩納村前兼久167-2','用餐候選','12/17 已用餐。後續不再安排 88 牛排館。'],
 jacks:["Jack’s Steak House",'ジャッキーステーキハウス 沖縄県那覇市西1-7-3','用餐候選','那霸牛排候選。不接受預約，通常週三休；排隊影響休息或交通時改另一餐，不硬等。'],
 taira:['平良製麵所・Sunrise 通店','タイラ製麺所 サンライズ通り店 沖縄県那覇市壺屋1-1-4','用餐候選','軟骨豬肋沖繩麵候選，無專用停車場。先確認停車與步行動線；不使用營業狀態待確認的國際通分店。'],
 mikado:['Mikado・みかど','お食事処みかど 沖縄県那覇市松山1-3-18','用餐候選','沖繩ちゃんぽん、午餐肉雞蛋定食候選。無專用停車場，還車後依位置選短程步行或計程車；營業與休息日待確認。']
});
const mealDays={0:['jacks'],1:['taira','steak88'],2:['steak88'],3:[],6:['jacks','mikado'],7:['taira','jacks','mikado']};
const mealNotes={
 0:{jacks:'晚餐候選：休息後仍有精神、交通方便才去，不硬排隊。'},
 1:{taira:'午餐候選：取車後約 11:00 順路用餐，再分段北上；停車不方便就留到返程日。',steak88:'晚餐候選：入住、休息後再出門。'},
 2:{steak88:'12/17 已到訪 88 牛排館；後續不再安排。'},
 6:{jacks:'其他用餐候選：與 Mikado／原版飯店晚餐擇一，保留休息與還車緩衝；牛排已於12/17吃過，無須補吃。',mikado:'海景慢遊版：還車後晚餐安排，未訂位、營業待確認。完整路線版：僅作替換候選，原版保留飯店晚餐。'},
 7:{taira:'午餐候選：和其他午餐擇一，保留前往機場的交通及報到緩衝。',jacks:'其他午餐候選：排隊過久就改吃附近餐點，保留機場緩衝；無須補吃牛排。',mikado:'午餐備案：若前一天沒吃，可取代其他午餐，不另外加餐。'}
};
const foodSources={steak88:'https://s88.co.jp/shop/steak88/onna/',jacks:'https://steak.co.jp/',taira:'https://tairaseimen.com/restaurant/',mikado:'https://www.okinawastory.jp/gourmet/600011715'};
if(typeof dining!=='undefined'){
 for(const [id,d] of Object.entries(dining)){places[id]=[d.name,d.address,d.status||'用餐候選',d.reason];foodSources[id]=d.source;}
 for(const [day,ids] of Object.entries({1:['onnaMarket','kyodaFood'],2:['onnaMarket'],3:['airando'],4:['oceanBlue'],6:['blueSealNago','kyodaFood']})){mealDays[day]=[...(mealDays[day]||[]),...ids];}
}
const days = [
 ['抵達那霸','入住、附近用餐，保留休息，不安排長距離逛街。',['airport']],
 ['分段北上','取車後熟悉操作，途中午餐與安全停靠，入住後休息。',['shuri']],
 ['琉球村，慢慢逛','半日參觀，下午回房休息；需要時直接改為休息日。',['village']],
 ['美麗海與今歸仁換宿','退房後分段前往美麗海；備瀨有餘力才短走，之後入住休息。',['aquarium','bise']],
 ['古宇利島慢遊','今歸仁出發，古宇利大橋與島上短停、午餐後回房休息。',['island']],
 ["潛水夫牛排、鐘乳洞", "午餐後去CAVE OKINAWA，再自由活動、分段北上回今歸仁飯店；農園已去過，不再安排。", ["flipper", "cave"]],
 ['萬座毛與分段南下','西岸南下順路短停萬座毛；先到那霸卸行李、休息再還車。',['cape']],
 ['從容返程','附近用餐後前往機場，不再安排郊區景點。',['airport']]
];
places.ys=['那霸小祿站前 Y’s 旅館','ワイズイン那覇小禄駅前 沖縄県那覇市金城5丁目9番1','住宿','12/15入住一晚，訂房受理16:00～24:00。抵達後先放行李、休息；地址導航與實際入口請核對。'];
days[0][2].push('ys');
places.monterey=['沖繩蒙特利水療度假飯店','ホテルモントレ沖縄 スパ＆リゾート 〒904-0413 沖縄県恩納村冨着1550-1','住宿','12/16～12/18，2晚。15:00後入住、11:00前退房；停車與充電設備待確認。'];
places.buena=['リットホテル今帰仁','〒905-0423 沖縄県国頭郡今帰仁村字平敷306','住宿','12/18～12/21，3晚。15:00後入住、11:00前退房；停車與充電設備待確認。'];
for(let i=1;i<=5;i++)days[i][2].push(dailyStayIds[i]);
const extra = {1:['gangala','sefa','chinen'],2:['lights'],6:['senaga','road']};
// 概略方位用代表點，非已核實的車輛入口；查閱紀錄見 map-sources.md。
const coordinates={buena:[26.689004,127.963975],farm:[26.6260121,127.9993158],airport:[26.2065,127.6522],shuri:[26.2170,127.7193],village:[26.4296,127.7746],cape:[26.5048,127.8501],aquarium:[26.6945,127.8781],bise:[26.704,127.881],island:[26.704,128.018],hedo:[26.872,128.264],rocks:[26.854,128.258],senaga:[26.176,127.643],road:[26.333,127.899],lights:[26.3757,127.8066],gangala:[26.1408,127.7467],sefa:[26.173,127.828],chinen:[26.168,127.83]};
Object.assign(coordinates,{steak88:[26.448,127.805],jacks:[26.212,127.671],taira:[26.212,127.689],mikado:[26.218,127.679]});
let map,markerLayer;
let mapFailed=false;
function initMap(){
 if(!window.L){$('map').textContent='地圖載入失敗，請確認網路後重新整理。上方 Apple 地圖連結仍可使用。';$('overview').disabled=true;return;}
 map=L.map('map',{scrollWheelZoom:false}).setView([26.5,127.95],9);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).on('tileerror',()=>{mapFailed=true;$('map-note').textContent=translate('底圖載入失敗，請確認網路後重新整理；圖釘與上方地圖連結仍可使用。');}).addTo(map);
 markerLayer=L.layerGroup().addTo(map);
 $('overview').onclick=()=>map.fitBounds([[26.10,127.60],[26.90,128.33]],{padding:[18,18]});
}
function renderMap(ids){
 $('map-legend').replaceChildren();
 if(!map)return;
 markerLayer.clearLayers();const points=[];const missing=[];
 ids.forEach((id,i)=>{
  const p=places[id],point=coordinates[id];if(!point){missing.push(p[0]);return;}
  const food=Boolean(foodSources[id]);
  const optional=p[2]!=='主要景點'&&p[2]!=='交通';
  const marker=L.marker(point,{icon:L.divIcon({className:'number-pin '+(food?'food':optional?'optional':''),html:'<span>'+(i+1)+'</span>',iconSize:[32,40],iconAnchor:[16,40],popupAnchor:[0,-36]}),title:translate(p[0]),alt:translate(p[0])});
  const popup=document.createElement('div');const title=document.createElement('strong');title.textContent=p[0];popup.append(title);
  const note=document.createElement('p');note.textContent=p[2]+(id==='farm'?' · Google Maps 地點標記，訪客入口待確認':' · 概略位置，入口待確認');popup.append(note);
  const link=newLink();link.href=mapURL(p);link.textContent='在 Apple 地圖確認地點';popup.append(link);popup.append(document.createTextNode(' · '));appendGoogleMap(popup,p);translateElement(popup);annotateFurigana(popup);marker.bindPopup(popup).addTo(markerLayer);points.push(point);
  const button=document.createElement('button');button.type='button';button.textContent=(i+1)+' · '+p[0];button.onclick=()=>{map.setView(point,13);marker.openPopup();};$('map-legend').append(button);
 });
 if(points.length)map.fitBounds(L.latLngBounds(points),{padding:[40,40],maxZoom:12});else map.fitBounds([[26.10,127.60],[26.90,128.33]]);
 if(!mapFailed)$('map-note').textContent=missing.length?'未放圖釘：'+missing.join('、')+'（圖釘座標待確認，可使用卡片的地址地圖連結）。':points.length?'點選圖釘或下方名稱查看景點。':'目前沒有符合的圖釘。';
}
let selected=0;
const $=id=>document.getElementById(id);
function notify(message){$('status').textContent=translate(message);clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('status').textContent='',6500);}
// 所有導覽連結（包含稍後建立的地圖彈窗）均以新分頁開啟。
function newLink(){const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';return a;}
function googleMapURL(p){
 if(p===places.buena)return 'https://www.google.com/maps/place/?q=place&ftid=0x34e4f8111f0aba8b:0xb6e66e30729ee53';
 if(p===places.farm)return guide.farm[3];
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p===places.island?'古宇利島 沖縄県今帰仁村':p[1]);
}
function appendGoogleMap(root,p,label='Google 地圖',className=''){
 const a=newLink();a.href=googleMapURL(p);a.textContent=label;a.className=className;root.append(a);
}
function mapURL(p){
 if(p===places.buena)return 'https://maps.apple.com/?ll=26.689004,127.963975&q='+encodeURIComponent('リットホテル今帰仁');
 if(p===places.island)return 'https://maps.apple.com/?ll=26.704,128.018&q='+encodeURIComponent('古宇利島');
 return 'https://maps.apple.com/?q='+encodeURIComponent(p[1])+(p===places.farm?'&ll=26.6260121,127.9993158':'');
}
async function share(p){
 try {
  if(navigator.share){await navigator.share({title:translate(p[0]),text:translate(p[0])+'\n'+p[1],url:mapURL(p)});}
  else {await copy(p);}
 } catch(e){if(e.name!=='AbortError')notify('分享未完成，請開啟 Apple 地圖後分享，或複製地點。');}
}
async function copy(p){const text=translate(p[0])+'\n'+p[1]+'\n'+mapURL(p);try{await navigator.clipboard.writeText(text);notify('已複製景點名稱、地址及 Apple 地圖連結。');}catch{window.prompt(translate('請長按複製地點資訊'),text);}}
function renderDayOne(){
 const root=$('day-plan');root.replaceChildren();root.hidden=selected<0;
 if(selected<0)return;
 const h=document.createElement('h2');h.textContent=selected===0?'12/15（二）完整行動本':`12/${15+selected} · 每日行動本`;root.append(h);
 const intro=document.createElement('p');intro.textContent=selected!==0?'日本時間；時段為既有規劃的建議安排，接待、交通與營業待當日確認。連續乘車約1小時內，步行20～40分鐘拆段，保留回房休息。':'台灣時間 UTC+8；抵達後改看日本時間 UTC+9。表定／截止時間與建議時段分開標示；抵達後不硬排分鐘表。';root.append(intro);
 for(const [time,kind,title,body] of (selected===0?dayOnePlan:dailyPlans[selected])){const row=document.createElement('article');row.className='timeline-row';const clock=document.createElement('strong');clock.className='timeline-time';clock.textContent=time;row.append(clock);const tag=document.createElement('small');tag.textContent=kind;row.append(tag);const h=document.createElement('h3');h.textContent=title;row.append(h);const p=document.createElement('p');p.textContent=body;row.append(p);root.append(row);}
 if(selected!==0){const stay=dailyStayIds[selected];const p=document.createElement('p');p.textContent=stay?translate(places[stay][0])+' · '+places[stay][1]+'。'+translate(places[stay][3]):selected===6?'住宿：那霸最後一晚待確認；地址與導航待補。':'今晚不住宿沖繩；16:50日本時間返程。';root.append(p);if(stay){const a=newLink();a.href=mapURL(places[stay]);a.textContent='住宿地圖';a.className='plan-link';root.append(a);appendGoogleMap(root,places[stay],'Google 地圖','plan-link');}return;}
 for(const [label,url] of [['星威停車場導航','https://maps.apple.com/?q='+encodeURIComponent('星威停車場 桃園市大園區平安路166號')],['致電星威停車場','tel:+88633866777'],['匯豐停車優惠（官方）','https://www.hsbc.com.tw/credit-cards/benefits/airport-parking/'],['住宿地圖',mapURL(places.ys)],['櫃檯與登機規定（樂桃官方）','https://www.flypeach.com/tw/lm/ai/airports/airportguide_international/tpe'],['小祿站交通（官方）','https://www.yui-rail.co.jp/routemap/oroku/']]){const a=newLink();a.href=url;a.textContent=label;a.className='plan-link';root.append(a);}
 appendGoogleMap(root,places.ys,'住宿 Google 地圖','plan-link');
 const parking=newLink();parking.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('星威停車場 桃園市大園區平安路166號');parking.textContent='星威停車場 Google 地圖';parking.className='plan-link';root.append(parking);
 const note=document.createElement('small');note.textContent='時間依原訂單及既有規劃整理，公共交通與機場規定查閱2026/12/14；非即時航班資訊。';root.append(note);
}
// 日期與景點書籤保存在網址，可分享、重新整理與使用上一頁。
function pageURL(placeId=''){
 const url=new URL(window.location.href);url.search='';
 url.searchParams.set('version',$('version').value==='full'?'full':'slow');
 url.searchParams.set('lang',$('language').value==='ja'?'ja':'zh-Hant');
 url.hash=(selected===-1?'notebook':'day'+(selected+1))+(placeId?'/place-'+placeId:'');
 return url.href;
}
function savePageURL(push=false,placeId=''){
 const url=pageURL(placeId);
 if(url!==window.location.href)window.history[push?'pushState':'replaceState'](null,'',url);
}
function readPageURL(){
 const url=new URL(window.location.href),match=url.hash.match(/^#(day([1-8])|notebook)(?:\/place-([a-zA-Z0-9]+))?$/);
 selected=match?(match[1]==='notebook'?-1:Number(match[2])-1):0;
 $('version').value=url.searchParams.get('version')==='full'?'full':'slow';
 const lang=url.searchParams.get('lang');if(lang==='ja'||lang==='zh-Hant'){language=lang;$('language').value=lang;}
 $('search').value='';
 return match?.[3]||'';
}
function scrollToBookmark(id){if(id)document.getElementById('place-'+id)?.scrollIntoView({block:'start'});}
function selectDay(day){selected=day;$('search').value='';savePageURL(true);render();}
async function copyPageLink(placeId=''){
 const url=pageURL(placeId);
 try{await navigator.clipboard.writeText(url);notify('已複製書籤連結，可傳給同行旅伴。');}
 catch{window.prompt(translate('請複製書籤連結'),url);}
}
function restorePage(){const id=readPageURL();render();scrollToBookmark(id);}
// 目錄獨立標明主行程與選配，避免把卡片清單誤認為全部必去。
const attractionDirectory = [
 [[],[], '抵達、入住休息'],
 [[],['shuri','gangala','sefa','chinen'], '取車與換宿；觀光擇一'],
 [['village'],['lights'], '燈飾日期待確認；先回房休息'],
 [['aquarium'],['bise'], '備瀨有餘力才短走15～20分鐘'],
 [['island'],[], '古宇利大橋與島上短停，午餐後回房'],
 [['cave'],[], '午餐、鐘乳洞後自由活動；農園已到訪，不再安排'],
 [[],['cape','road','senaga'], '觀光最多選一套，保留休息與還車緩衝'],
 [[],[], '退房、機場返程，不排郊區']
];
function renderAttractionDirectory(){
 const root=$('attraction-directory');root.replaceChildren();root.hidden=selected!==-1;
 if(root.hidden)return;
 const h=document.createElement('h2');h.textContent='景點目錄總覽';root.append(h);
 const p=document.createElement('p');p.textContent='景點日期與候選如下；農園12/19已到訪，後續不再安排。點日期看當天安排，點景點看介紹。';root.append(p);
 const wrap=document.createElement('div');wrap.className='directory-scroll';
 const table=document.createElement('table'),head=document.createElement('thead'),tr=document.createElement('tr');
 for(const label of ['日期','主行程景點','選配／替換','安排提醒']){const th=document.createElement('th');th.textContent=label;th.setAttribute('scope','col');tr.append(th);}head.append(tr);table.append(head);
 const body=document.createElement('tbody');
 attractionDirectory.forEach(([main,options,note],day)=>{
  const row=document.createElement('tr'),date=document.createElement('th');date.setAttribute('scope','row');
  const a=newLink(),url=new URL(pageURL());url.hash='day'+(day+1);a.href=url.href;a.textContent='Day '+(day+1)+' · 12/'+(15+day);date.append(a);row.append(date);
  for(const ids of [main,options]){const td=document.createElement('td');if(!ids.length)td.textContent='未安排景點';
   ids.forEach(id=>{const a=newLink();a.href=pageURL(id);a.textContent=id==='island'?'古宇利大橋、古宇利島':id==='road'?'海中道路、平安座島一帶':places[id][0];td.append(a);});row.append(td);}
  const td=document.createElement('td');td.textContent=note;row.append(td);body.append(row);
 });table.append(body);wrap.append(table);root.append(wrap);
 const foot=document.createElement('p');foot.textContent='保留分段乘車、短程步行與回房休息。選配未去不補到隔天；營業、交通與接待沿用既有資料，出發前再確認。整理：2026/12/18。';root.append(foot);
}
function render(){
 const bookmark=window.location.hash.match(/\/place-([a-zA-Z0-9]+)$/)?.[1]||'';
 savePageURL(false,bookmark);
 $('page-bookmark').href=pageURL();
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
 const book=selected===-1;
 renderDayOne();
 renderAttractionDirectory();
 $('notebook-mode').setAttribute('aria-pressed',String(book));
 const [title,summary,ids]=book?['想去哪一站？先翻翻導遊本','一次查閱所有景點與美食。每站先看重點，再選適合自己的體驗；要看當天安排，點上方 Day 1～8。',[]]:days[selected];
 $('dayLabel').textContent=book?'POCKET NOTEBOOK':'DAY '+(selected+1);$('title').textContent=title;$('summary').textContent=summary;
 const query=$('search').value.trim().toLowerCase();
 const list=book?Object.keys(places).filter(id=>id!=='airport'&&id!=='ys'):[...ids,...($('version').value==='full'?(extra[selected]||[]):[]),...(mealDays[selected]||[])];
 const visible=list.filter(id=>!query||[...places[id],...(typeof guide!=='undefined'?(guide[id]||[]):[]),...(typeof notebook!=='undefined'?(notebook[id]||[]).flat():[]),...(typeof dining!=='undefined'&&dining[id]?Object.values(dining[id]):[])].some(text=>String(text).toLowerCase().includes(query)||translate(String(text)).toLowerCase().includes(query)));
 renderMap(visible);
 $('cards').replaceChildren();
 for(const id of visible){
  const p=places[id];
  const card=document.createElement('article');card.className='card';card.id='place-'+id;
  for(const [tag,cls,text] of [['div','tag',p[2]],['h3','',(visible.indexOf(id)+1)+' · '+p[0]],['p','',(mealNotes[selected]?.[id]?mealNotes[selected][id]+'\n':'')+p[3]],['p','address',p[1]||'入口待確認 · 暫不導航']]){const el=document.createElement(tag);el.className=cls;el.textContent=text;card.append(el);}
  if(p[1]){const actions=document.createElement('div');actions.className='actions';const link=newLink();link.href=mapURL(p);link.textContent='Apple 地圖';actions.append(link);appendGoogleMap(actions,p);
   for(const [label,fn] of [['分享地點',share],['複製地址／連結',copy]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>fn(p);actions.append(b);}card.append(actions);}
  if(foodSources[id]){const source=newLink();source.href=foodSources[id];source.textContent='店家／官方觀光資訊 ↗';source.className='food-source';card.classList.add('food-card');card.append(source);}
  if(typeof dining!=='undefined'&&dining[id]){const d=dining[id],box=document.createElement('section');box.className='visit-guide';for(const [label,text] of [['推薦吃什麼',d.dish],['怎麼排才順路',d.route],['營業與停車',d.hours]]){const h=document.createElement('h4');h.textContent=label;const p=document.createElement('p');p.textContent=text;box.append(h);box.append(p);}if(d.extra){const a=newLink();a.href=d.extra;a.textContent='補充官方資訊 ↗';box.append(a);}const stamp=document.createElement('small');stamp.textContent=d.checked?'查核：'+d.checked+' · '+d.status:'查核：2026/12/14 · 候選，尚未訂位。';box.append(stamp);card.append(box);}
  if(typeof nearbyDining!=='undefined'&&nearbyDining[id]){const box=document.createElement('section');box.className='nearby-food';const h=document.createElement('h4');h.textContent='這一帶吃什麼';box.append(h);for(const foodId of nearbyDining[id]){const p=document.createElement('p'),a=newLink();a.href=mapURL(places[foodId]);a.textContent=places[foodId][0]+' ↗';p.append(a);const text=document.createElement('span');text.textContent=' — '+(typeof dining!=='undefined'&&dining[foodId]?dining[foodId].route:'原有牛排候選，依當日用餐安排擇一。');p.append(text);box.append(p);}card.append(box);}
  if(typeof guide!=='undefined'&&guide[id]){
   const g=guide[id],box=document.createElement('section');box.className='visit-guide';
   if(typeof placeFeatures!=='undefined'&&placeFeatures[id]){const h=document.createElement('h4');h.textContent='這裡的特色';const p=document.createElement('p');p.textContent=placeFeatures[id];box.append(h,p);}
   if(typeof notebook!=='undefined'&&notebook[id]){const n=notebook[id];const hook=document.createElement('p');hook.className='guide-hook';hook.textContent=n[0];box.append(hook);const h=document.createElement('h4');h.textContent='來這站，可以這樣玩';box.append(h);const ul=document.createElement('ul');n[1].forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});box.append(ul);const route=document.createElement('p');route.className='guide-route';route.textContent='建議順序｜'+n[2];box.append(route);}

   ['到這裡做什麼','輕鬆逛法'].forEach((label,i)=>{if(i===0&&typeof notebook!=='undefined'&&notebook[id])return;const h=document.createElement('h4');h.textContent=label;const p=document.createElement('p');p.textContent=g[i];box.append(h);box.append(p);});
   const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='背景小知識';details.append(summary);const text=document.createElement('p');text.textContent=g[2];details.append(text);
   if(g[3]){const a=newLink();a.href=g[3];a.textContent='查閱來源 ↗';details.append(a);}const date=document.createElement('small');date.textContent='整理／查閱：2026/12/14。逛法為建議；當日開放與接待另確認。';details.append(date);box.append(details);card.append(box);
  }
  const bookmarkActions=document.createElement('div');bookmarkActions.className='actions bookmark-actions';
  const permalink=newLink();permalink.href=pageURL(id);permalink.textContent='景點書籤 ↗';bookmarkActions.append(permalink);
  const copyLink=document.createElement('button');copyLink.type='button';copyLink.textContent='複製景點書籤';copyLink.onclick=()=>copyPageLink(id);bookmarkActions.append(copyLink);card.append(bookmarkActions);
  $('cards').append(card);
 }
 if(!book&&!query&&!(mealDays[selected]||[]).length){const note=document.createElement('p');note.className='meal-empty';note.textContent='這一天的順路餐廳尚待補齊，保留午餐與休息時間，不為用餐往返恩納或那霸。';$('cards').append(note);}
 if(!$('cards').children.length){const p=document.createElement('p');p.textContent='這一天沒有符合的景點，請換一天或清除搜尋。';$('cards').append(p);}
 updateLanguage();
}
days.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.textContent='Day '+(i+1);b.onclick=()=>selectDay(i);$('days').append(b);});
$('notebook-mode').onclick=()=>selectDay(-1);
$('copy-page-link').onclick=()=>copyPageLink();
$('search').oninput=render;$('version').onchange=()=>{savePageURL(true);render();};setupLanguage();setupFurigana();
const initialBookmark=readPageURL();initMap();render();scrollToBookmark(initialBookmark);
window.addEventListener('popstate',restorePage);
window.addEventListener('hashchange',restorePage);
