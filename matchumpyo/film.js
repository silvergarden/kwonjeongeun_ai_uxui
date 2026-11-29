const {chromium}=require('playwright');const C=require('./common');const fs=require('fs');
(async()=>{
 fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--force-device-scale-factor=1']});
 const c=await b.newContext({viewport:{width:1920,height:1080},timezoneId:'Asia/Seoul',locale:'ko-KR'});
 const p=await c.newPage();await p.clock.install({time:new Date('2026-11-23T10:00:00+09:00')});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const f=async()=>{await wait(700);return {text:"중요도가 높고 마감이 가까운 자료구조부터 넣었어요. 나머지 과목은 남은 평일 빈 시간에 이어서 넣었어요."}};
  f.json=async(q)=>{await wait(900);return {reply:"강의계획서에서 4과목의 강의 4개와 과제 4건, 시험 2건을 찾고, 공부 계획도 준비했어요. 확인하고 반영해 주세요.",source:"강의계획서 · 4과목",items:[
   {type:"강의",name:"인공지능개론",days:[1,3],start:9,end:11,room:"공학관 301호",credits:3},
   {type:"과제",title:"탐색 알고리즘 보고서",course:"인공지능개론",date:"2026-11-26",hours:3},
   {type:"시험",title:"중간고사",course:"인공지능개론",date:"2026-12-02",hours:5},
   {type:"강의",name:"컴퓨터 네트워크",days:[2,4],start:10,end:12,room:"공학관 405호",credits:3},
   {type:"과제",title:"소켓 프로그래밍 실습",course:"컴퓨터 네트워크",date:"2026-11-30",hours:3},
   {type:"강의",name:"선형대수",days:[1,3],start:13,end:15,room:"자연관 112호",credits:3},
   {type:"과제",title:"행렬 문제 풀이",course:"선형대수",date:"2026-11-25",hours:3},
   {type:"시험",title:"기말고사",course:"선형대수",date:"2026-12-04",hours:5},
   {type:"강의",name:"대학 영어",days:[5],start:10,end:12,room:"인문관 207호",credits:2},
   {type:"과제",title:"영어 에세이 초안",course:"대학 영어",date:"2026-12-01",hours:3}]}};
  f.limits=async()=>({images:true});window.claude={use:async()=>f}});

 await p.goto('file://'+require('path').resolve(__dirname,'stage.html'));
 await p.addStyleTag({content:C.fontCss()});
 const fr=p.frame({name:'app'});await fr.waitForSelector('#nav');
 const IW=1440,IH=1080;
 await fr.addStyleTag({content:C.fontCss()+`
 #fcur{position:fixed;z-index:99999;left:0;top:0;width:40px;height:40px;pointer-events:none;transform:translate(680px,520px)}
 #fring{position:fixed;inset:0;z-index:99996;pointer-events:none}
 #proto{display:none!important}
 .frip{position:fixed;z-index:99997;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:rgba(255,198,41,.5);pointer-events:none;animation:frip .5s ease-out forwards}
 @keyframes frip{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}`});
 await fr.evaluate(([IW,IH])=>{
  const cur=document.createElement('div');cur.id='fcur';cur.innerHTML='<svg viewBox="0 0 28 28" width="40" height="40"><path d="M5 3l17 10-7.5 1.8L18 22l-3.2 1.5-3.4-7.3L6 21z" fill="#191919" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';document.body.appendChild(cur);
  const ring=document.createElementNS('http://www.w3.org/2000/svg','svg');ring.id='fring';ring.setAttribute('width',IW);ring.setAttribute('height',IH);document.body.appendChild(ring);
  window.__seg=(g,x1,y1,x2,y2,op)=>{let G=ring.querySelector('#'+g);if(!G){G=document.createElementNS('http://www.w3.org/2000/svg','g');G.id=g;G.style.transition='opacity .6s';ring.appendChild(G)}const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);l.setAttribute('stroke','#FFC629');l.setAttribute('stroke-width',10);l.setAttribute('stroke-linecap',op>=1?'round':'butt');l.setAttribute('stroke-opacity',op);G.appendChild(l)};
  window.__segclear=()=>{ring.querySelectorAll('g').forEach(G=>{G.style.transition='opacity .15s';G.style.opacity=0;setTimeout(()=>G.remove(),200)})};
  window.__segdone=g=>{const G=ring.querySelector('#'+g);if(!G)return;setTimeout(()=>{G.style.opacity=0},1100);setTimeout(()=>G.remove(),1800)};
  document.addEventListener('mousemove',e=>{cur.style.transform=`translate(${e.clientX-7}px,${e.clientY-4}px)`},true);
  document.addEventListener('mousedown',e=>{const r=document.createElement('div');r.className='frip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),600)},true);
 },[IW,IH]);
 await p.evaluate(()=>document.fonts.ready);await fr.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
 let fb=await p.locator('#appf').boundingBox();let S=fb.width/IW,OX=fb.x,OY=fb.y;console.log('frame',JSON.stringify(fb),S.toFixed(4),await fr.locator('#title').innerText().catch(()=>''));
 const inn=(x,y)=>[(x-OX)/S,(y-OY)/S];
 let pos=[OX+fb.width/2,OY+fb.height*.6];await p.mouse.move(...pos);
 const W=ms=>p.waitForTimeout(ms);
 const recal=async()=>{const li=inn(...pos);fb=await p.locator('#appf').boundingBox();S=fb.width/IW;OX=fb.x;OY=fb.y;pos=[OX+li[0]*S,OY+li[1]*S]};
 const zoom=async(sel,k=1.46)=>{const c=await fr.locator(sel).first().evaluate(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await p.evaluate(a=>window.__zoom(...a),[c[0],c[1],k]);await W(800);await recal()};
 const unzoom=async()=>{await p.evaluate(()=>window.__zoom(0,0,0));await W(800);await recal()};
 const step=async(chip,head,sub,cur,done)=>{await fr.evaluate(()=>window.__segclear&&window.__segclear());await p.evaluate(a=>window.__step(...a),[chip,head,sub||'',cur,done])};
 const ckr=async(sel,opt={})=>{await circ(sel,{pad:opt.pad??6,keep:true,after:250});await mv(sel);await W(150);await press();await W(opt.after??500)};
 const strip=(kind,t)=>p.evaluate(a=>window.__strip(...a),[kind,t]);
 const glide=async(x,y)=>{const d=Math.hypot(x-pos[0],y-pos[1]);const n=Math.max(8,Math.round(d/34));for(let i=1;i<=n;i++){const t=i/n,e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;await p.mouse.move(pos[0]+(x-pos[0])*e,pos[1]+(y-pos[1])*e);await W(14)}pos=[x,y]};
 const mv=async(sel,opt={})=>{const el=fr.locator(sel).first();await el.scrollIntoViewIfNeeded();const bb=await el.boundingBox();await glide(bb.x+bb.width*(opt.fx??.5),bb.y+bb.height*(opt.fy??.5))};
 const circ=async(sel,o={})=>{const el=fr.locator(sel).first();const bb=await el.boundingBox();const pad=(o.pad??18)*S,padY=(o.padY??o.pad??18)*S;const cx=bb.x+bb.width/2,cy=bb.y+bb.height/2,rx=Math.min(bb.width/2+pad,(o.maxrx??900)*S),ry=Math.min(bb.height/2+padY,(o.maxry??420)*S);
   const a0=-Math.PI*0.62,sweep=Math.PI*2*1.1,tilt=-0.07,ph=(cx*0.013+cy*0.007)%6.28;
   const pt=t=>{const a=a0+sweep*t,k=1+0.03*Math.sin(2*a+ph)+0.02*Math.sin(3*a+ph*1.7)+0.055*t;const x=rx*k*Math.cos(a),y=ry*k*Math.sin(a);return [cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy+x*Math.sin(tilt)+y*Math.cos(tilt)]};
   const [sx,sy]=pt(0);await glide(sx,sy);
   const N=56,gid='g'+Date.now();let prev=[sx,sy];
   for(let i=1;i<=N;i++){const t=i/N,q=pt(t),tm=(i-.5)/N,op=Math.max(.06,tm<.18?1:1-(tm-.18)/.82*.94);
     await fr.evaluate(([g,a,b,op])=>window.__seg(g,a[0],a[1],b[0],b[1],op),[gid,inn(...prev),inn(...q),op]);
     await p.mouse.move(q[0],q[1]);prev=q;await W(14)}
   pos=prev;if(!o.keep)await fr.evaluate(g=>window.__segdone(g),gid);await W(o.after??500)};
 const press=async()=>{await fr.evaluate(()=>window.__segclear());await p.mouse.down();await W(60);await p.mouse.up()};
 const ck=async(sel,opt)=>{await mv(sel,opt);await W(110);await press();await W(opt?.after??500)};
 // screencast
 const cdp=await c.newCDPSession(p);const frames=[];let n=0;
 cdp.on('Page.screencastFrame',async f=>{const name=`frames/${String(n++).padStart(5,'0')}.jpg`;fs.writeFileSync(name,Buffer.from(f.data,'base64'));frames.push([name,f.metadata.timestamp]);cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{})});
 await step('시작','처음 열면<br>비어 있어요','대학생 주간 플래너 맞춤표',0,0);await W(500);
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:1920,maxHeight:1080,everyNthFrame:1});
 const t0=Date.now();const mark=l=>console.log(l,((Date.now()-t0)/1000).toFixed(1));
 await W(900);
 // TASK 1 시작하기
 await step('Task 1 · 1/3','첫 화면에<br>붙여 넣어요','4과목 강의계획서',1,0);
 await zoom('.intake',1.25);await ck('[data-act=quick][data-q=syllabus]',{after:1300});
 await ck('#intake-send',{after:200});await unzoom();await W(900);
 await step('Task 1 · 2/3','찾은 것과<br>제안을 나눠 봐요','공부 계획은 앱이 제안해요',1,0);
 await W(600);await fr.evaluate(()=>{const d=document.querySelector('.dlg .cbody');d.scrollTo({top:d.scrollHeight*0.42,behavior:'smooth'})});await W(1100);await recal();await zoom('.dlg .ch.sub',1.2);await mv('.dlg .ch.sub',{fx:.3});await W(900);await fr.evaluate(()=>{const d=document.querySelector('.dlg .cbody');d.scrollTo({top:d.scrollHeight,behavior:'smooth'})});await W(1000);await recal();await zoom('.dlg .hrs',1.4);await mv('.dlg .hrs',{fx:.85,fy:.3});await W(900);await unzoom();
 await step('Task 1 · 2/3','확인 한 번에<br>넣어요','공부 시간은 바꿀 수 있어요',1,0);
 await ckr('.dlg [data-act=confirm-apply]',{pad:8,after:250});
 await step('Task 1 · 3/3','새로 들어온 것이<br>반짝여요','시간표로 바로 돌아와요',1,0);
 await mv('.blk.study.fresh');await W(1300);mark('t1');
 // TASK 2 오늘 하기
 await step('Task 2 · 1/2','오늘 할 일이<br>보여요','열자마자 5초 안에',2,1);
 await zoom('.today-c',1.38);await mv('.today-c .trow.study',{fx:.35});await W(700);
 await step('Task 2 · 2/2','끝내면<br>체크해요','한 번 눌러 남겨요',2,1);
 await ckr('.today-c .trow.study input',{pad:4,after:1100});await unzoom();mark('t2');
 // 이틀 뒤
 await step('이틀 뒤','화요일 공부를<br>놓쳤어요','수요일 아침',0,2);
 await fr.evaluate(()=>{for(const b of S.blocks)if(b.date==='2026-11-23')b.done=true;save()});console.log('tue',await fr.evaluate(()=>S.blocks.filter(b=>b.date==='2026-11-24').map(b=>b.title+' '+b.start).join(', ')));
 await p.clock.setSystemTime(new Date('2026-11-25T09:30:00+09:00'));await fr.evaluate(()=>render());await W(500);
 await mv('.dh.today');await W(900);mark('wed');
 // TASK 3 바뀌면 맞추기
 await step('Task 3 · 1/3','앱이 먼저<br>물어봐요','“화요일 공부, 했어요?”',3,2);
 await zoom('.card.ask',1.38);await W(900);
 await ck('.card.ask [data-act=miss-done]',{after:900});
 await step('Task 3 · 2/3','못 했으면<br>옮겨 줘요','옮길 곳을 보여 주고, 그 자리에서',3,2);
 await ckr('.card.ask [data-act=miss-no]',{after:1700});
 await ckr('.card.ask [data-act=miss-move]',{after:500});await unzoom();
 await step('Task 3 · 3/3','옮겼어요','마음에 안 들면 되돌려요',3,2);
 await zoom('.blk.study.fresh',1.55);await mv('.blk.study.fresh');await W(900);await unzoom();
 await mv('.card.ask [data-act=undo]');await W(1200);mark('t3');
 // 끝
 await step('v5.0','맞춤표','조금 더 여유로운 대학 생활',0,3);
 await W(500);await fr.evaluate(()=>document.querySelector('[data-act=reset-all]').click());await W(300);await glide(OX+fb.width*.93,OY+fb.height*.2);await W(2400);mark('end');
 await cdp.send('Page.stopScreencast');await W(300);
 let out='';
 for(let i=0;i<frames.length;i++){const d=(i+1<frames.length?frames[i+1][1]:frames[i][1]+0.5)-frames[i][1];out+=`file '${frames[i][0]}'\nduration ${Math.max(d,0.001).toFixed(4)}\n`}
 out+=`file '${frames[frames.length-1][0]}'\n`;fs.writeFileSync('list.txt',out);
 console.log('frames',frames.length,'span',(frames[frames.length-1][1]-frames[0][1]).toFixed(1));
 await b.close();
})();
