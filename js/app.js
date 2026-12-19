// Copyright (c) 2026 Jong Seo Im. All rights reserved.
/* 화면 동작: 목차, 레슨, 실행 따라가기, 채점, Spring 흐름, SQL 실행, 진도 저장 */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* 데이터 준비 */
L.forEach(x=>{x.lines=x.code.split('\n')});
Object.values(F).forEach(p=>{if(p.code)p.lines=p.code.split('\n')});
[...LO,...LC].forEach(x=>{x.lines=x.code.split('\n')});
[...LJ,...LM,...LS,...LR].forEach(x=>{x.lines=x.code.split('\n')});
const fs={sc:0,st:0};
const LU=[{t:'Java 기초',ls:L},{t:'객체지향',ls:LO},{t:'컬렉션·예외',ls:LC},{t:'JDBC',ls:LJ},{t:'MyBatis',ls:LM},{t:'Spring 핵심',ls:LS},{t:'REST API',ls:LR}];
const ALL=[];LU.forEach(u=>u.ls.forEach((x,i)=>{x.u=u;x.ui=i;ALL.push(x)}));


/* 코드 색칠 */
const JK='public|private|protected|class|interface|static|void|int|double|boolean|long|char|new|return|if|else|for|while|break|continue|true|false|null|this|super|try|catch|finally|throw|throws|final|extends|implements|import|package';
const SK='SELECT|FROM|WHERE|ORDER|BY|GROUP|HAVING|JOIN|LEFT|INNER|ON|AS|AND|OR|NOT|IN|IS|NULL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|COUNT|AVG|SUM|MAX|MIN|DESC|ASC|LIKE|INT|INTEGER|VARCHAR|TEXT|DATETIME|AUTO_INCREMENT|NOW|DISTINCT';
const RX={
 java:[new RegExp('(\\/\\/.*$)|("(?:[^"\\\\]|\\\\.)*")|(@\\w+)|\\b('+JK+')\\b|\\b(\\d+(?:\\.\\d+)?)\\b','g'),['cm','sx','an','kw','nu']],
 sql:[new RegExp("(--.*$)|('(?:[^']|'')*')|\\b("+SK+")\\b|\\b(\\d+(?:\\.\\d+)?)\\b",'gi'),['cm','sx','kw','nu']],
 xml:[new RegExp('(<!--.*?-->)|(#\\{[^}]*\\}|\\$\\{[^}]*\\})|(<\\/?[\\w:.-]+|\\/?>)|("[^"]*")|\\b('+SK+')\\b','g'),['cm','pr','tg','sx','kw']]
};
function hl(s,lang){const [re,cls]=RX[lang];let o='',last=0,m;re.lastIndex=0;
 while((m=re.exec(s))){if(!m[0]){re.lastIndex++;continue}o+=esc(s.slice(last,m.index));const k=m.slice(1,cls.length+1).findIndex(x=>x!==undefined);o+='<span class="'+cls[k]+'">'+esc(m[0])+'</span>';last=m.index+m[0].length}
 return o+esc(s.slice(last))}
const codeLines=(ls,lang,notes)=>ls.map((t,i)=>'<div class="ln'+(notes&&notes[i]?' has':'')+'" data-i="'+i+'"'+(notes&&notes[i]?' tabindex="0" role="button" aria-label="'+(i+1)+'번 줄 설명 보기"':'')+'><span class="no">'+(i+1)+'</span><span class="tx">'+(hl(t,Array.isArray(lang)?lang[i]:lang)||' ')+'</span></div>').join('');
function codePanel(o){return '<div class="panel'+(o.fixed?' fixed':'')+(o.cls?' '+o.cls:'')+'"'+(o.id?' id="'+o.id+'"':'')+'><div class="ph"><span class="fn">'+esc(o.file)+'</span>'+(o.role?'<span class="role">'+esc(o.role)+'</span>':'')+'<span class="sp"></span>'+(o.hint?'<span class="hint">'+esc(o.hint)+'</span>':'')+(o.copy?'<button type="button" data-copy>복사</button>':'')+'</div><div class="code">'+codeLines(o.lines,o.lang,o.notes)+'</div></div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const t=[...b.closest('.panel').querySelectorAll('.ln .tx')].map(n=>n.textContent).join('\n');
 try{navigator.clipboard.writeText(t).then(()=>{b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1500)},()=>b.textContent='복사 실패')}catch(err){b.textContent='복사 실패'}});


/* 포인터 아래 영역을 휠로 바로 스크롤 */
(function(){
 const canY=(el,d)=>{const cs=getComputedStyle(el);if(!/(auto|scroll)/.test(cs.overflowY))return false;return d>0?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>0};
 const canX=(el,d)=>{const cs=getComputedStyle(el);if(!/(auto|scroll)/.test(cs.overflowX))return false;return d>0?el.scrollLeft+el.clientWidth<el.scrollWidth-1:el.scrollLeft>0};
 document.addEventListener('wheel',e=>{if(e.ctrlKey)return;
  const k=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1,dy=e.deltaY*k,dx=(e.deltaX||(e.shiftKey?e.deltaY:0))*k;
  for(let el=e.target instanceof Element?e.target:null;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
   if(dy&&!e.shiftKey&&/(auto|scroll)/.test(getComputedStyle(el).overflowY)&&el.scrollHeight-el.clientHeight>8){if(canY(el,dy))el.scrollTop+=dy;e.preventDefault();return}
   if(dx&&canX(el,dx)){el.scrollLeft+=dx;e.preventDefault();return}}
 },{passive:false});
 document.addEventListener('pointerover',()=>{try{if(!document.hasFocus())window.focus()}catch(err){}});
})();
/* 진도 */
const KEY='jss-progress-v1';
let P={done:{},last:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.done)P={done:v.done,last:v.last||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const ITEMS=[...ALL.map(x=>x.id),'flow',...T.map((x,i)=>'s'+(i+1))];
const doneN=()=>ITEMS.filter(k=>P.done[k]).length;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)}
function complete(k,label){if(P.done[k])return;P.done[k]=true;save();updProg();renderSide();toast(label+' 완료');document.querySelectorAll('#main h1[data-k]').forEach(h=>{if(h.dataset.k===k)h.classList.add('done')})}
function updProg(){const n=doneN();$('#pg-t').textContent=n+' / '+ITEMS.length+' 완료';$('#pg-b').style.width=(n/ITEMS.length*100)+'%'}

/* 경로 */
const FLOWR=[{r:'flow-list',t:'글 목록 조회',g:'Spring 요청 흐름'},{r:'flow-write',t:'글 등록',g:'Spring 요청 흐름'},{r:'flow-quiz',t:'흐름 확인 문제',g:'Spring 요청 흐름',k:'flow'}];
const R=[{r:'home',t:'학습 안내',g:''},{r:'terms',t:'용어 정리',g:''},...LU.flatMap(u=>[...u.ls.map(x=>({r:x.id,t:(x.ui+1)+'. '+x.t,g:u.t,k:x.id})),...(u.t==='Spring 핵심'?FLOWR:[])]),...T.map((x,i)=>({r:'sql-'+(i+1),t:(i+1)+'. '+x.t,g:'SQL 실습',k:'s'+(i+1)}))];
const cur=()=>{const h=location.hash.slice(1);return R.some(x=>x.r===h)?h:'home'};
const openG=new Set();
function renderSide(){
 const r=cur(),cg=(R.find(x=>x.r===r)||{}).g;if(cg&&!renderSide.seen){openG.add(cg)}if(cg&&renderSide.last!==r){openG.add(cg);renderSide.last=r}
 const cnt=gg=>{const ks=R.filter(x=>x.g===gg&&x.k).map(x=>x.k);return [ks.filter(k=>P.done[k]).length,ks.length]};
 let h='',g=null;
 R.forEach(x=>{
  if(x.g!==g){if(g)h+='</div>';g=x.g;
   if(g){const [d,t]=cnt(g),op=openG.has(g);h+='<button type="button" class="g" data-g="'+esc(g)+'" aria-expanded="'+op+'"><span class="cv">'+(op?'▾':'▸')+'</span><span class="gt">'+esc(g)+'</span><span class="gc'+(d===t?' ok':'')+'">'+d+'/'+t+'</span></button><div class="gi"'+(op?'':' hidden')+'>'}else h+='<div>'}
  const ok=x.k&&P.done[x.k];
  h+='<a href="#'+x.r+'" class="'+(x.r===r?'on':'')+'"'+(x.r===r?' aria-current="page"':'')+'><span class="ck'+(ok?' ok':'')+'">'+(ok?'✓':'')+'</span><span class="tt">'+esc(x.t).replace(/·/g,'·<wbr>')+'</span></a>'});
 $('#side').innerHTML=h+'</div><p class="cr">© 2026 <a href="https://github.com/Lahmless/fullstack-review" target="_blank" rel="noopener">Jong Seo Im</a></p>';
}
$('#side').addEventListener('click',e=>{const b=e.target.closest('button.g');if(!b)return;const g=b.dataset.g;openG.has(g)?openG.delete(g):openG.add(g);renderSide()});
$('#tocbtn').onclick=()=>{const s=$('#side'),o=!s.classList.contains('open');s.classList.toggle('open',o);$('#tocbtn').setAttribute('aria-expanded',o)};
$('#side').addEventListener('click',e=>{if(e.target.closest('a')){$('#side').classList.remove('open');$('#tocbtn').setAttribute('aria-expanded','false')}});
function pager(){return ''}
function head(eyebrow,title,key,desc){return '<p class="eyebrow">'+esc(eyebrow)+'</p><div class="hrow"><h1'+(key?' data-k="'+key+'"'+(P.done[key]?' class="done"':''):'')+'>'+esc(title)+'</h1></div>'+(desc?'<p class="desc">'+esc(desc)+'</p>':'')}

let stepKeys=null;
function route(){
 const r=cur();stepKeys=null;renderSide();
 const m=$('#main');
 if(r==='home')viewHome(m);
 else if(r==='terms')viewTerms(m);
 else if(ALL.some(x=>x.id===r))viewLesson(m,ALL.find(x=>x.id===r));
 else if(r==='flow-quiz')viewFlowQuiz(m);
 else if(r.startsWith('flow'))viewFlow(m,r==='flow-list'?0:1);
 else viewSQL(m,+r.split('-')[1]-1);
 if(r!=='home'){P.last.route=r;save()}
 const it=R.find(x=>x.r===r);document.title=(r==='home'?'':it.t.replace(/^\d+\. /,'')+' · ')+'Java·Spring·SQL 코드 연습';
}
addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});
document.addEventListener('keydown',e=>{if(!stepKeys||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();stepKeys(1)}else if(e.key==='ArrowLeft'){e.preventDefault();stepKeys(-1)}});


/* 용어 정리 */
function viewTerms(m){
 const nm=k=>{const x=R.find(z=>z.r===k);return x?x.t.replace(/^\d+\. /,''):k};
 const total=G.reduce((n,g)=>n+g.items.length,0);
 let cat=P.last.gcat!=null&&G[P.last.gcat]?P.last.gcat:0;
 m.innerHTML=head('풀스택 과정 복습','용어 정리','','자주 나오는 용어를 단원별로 모았습니다. 관련 레슨은 링크로 바로 갈 수 있습니다.')+
 '<div class="gl-tabs" role="tablist" id="gtab">'+G.map((g,i)=>'<button type="button" role="tab" data-gi="'+i+'">'+esc(g.g)+'<i>'+g.items.length+'</i></button>').join('')+'</div>'+
 G.map((g,i)=>'<section class="gl-sec" data-gi="'+i+'"><h2>'+esc(g.g)+'</h2><div class="panel"><div class="pb gl-pb">'+g.items.map(it=>'<div class="gl-row"><div class="gl-t">'+esc(it.t)+'</div><div class="gl-d"><p>'+esc(it.d)+'</p>'+(it.v?'<p class="gl-v"><b>비교</b>'+esc(it.v)+'</p>':'')+(it.l?'<p class="gl-l">'+it.l.map(k=>'<a href="#'+k+'">'+esc(nm(k))+' ›</a>').join('')+'</p>':'')+'</div></div>').join('')+'</div></div></section>').join('')+
''; 
 const draw=()=>{
  m.querySelectorAll('#gtab button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.gi===cat));
  m.querySelectorAll('.gl-sec').forEach(sec=>{const gi=+sec.dataset.gi;
   sec.hidden=cat!==gi;sec.querySelector('h2').hidden=true})};
 $('#gtab').onclick=e=>{const b=e.target.closest('[data-gi]');if(!b)return;cat=+b.dataset.gi;P.last.gcat=cat;save();draw()};
 draw();
}

/* 학습 안내 */
function viewHome(m){
 const nx=P.last.route&&R.some(x=>x.r===P.last.route)?P.last.route:(R.find(x=>x.k&&!P.done[x.k])||R[1]).r;
 const nt=R.find(x=>x.r===nx);
 const rows=[['Java 기초',L.map(x=>x.id),'#j1','변수와 타입, 조건문·반복문, 배열, String 비교. 줄 설명 → 실행 따라가기 → 연습 문제 순서로 공부합니다.'],['객체지향',LO.map(x=>x.id),'#o1','클래스와 객체, 생성자, 캡슐화, 상속과 오버라이딩, 다형성, 인터페이스를 병원 직원·처방 예제로 익힙니다.'],['컬렉션·예외',LC.map(x=>x.id),'#c1','List·Set·Map, 반복과 제네릭, try-catch-finally 예외 처리를 다룹니다.'],['JDBC',LJ.map(x=>x.id),'#jd1','DB 연결 순서, PreparedStatement와 SQL 인젝션, 트랜잭션(commit·rollback)을 다룹니다.'],['MyBatis',LM.map(x=>x.id),'#mb1','Mapper 인터페이스와 XML 연결, #{}와 ${}의 차이, 동적 SQL(if·where·foreach)을 다룹니다.'],['Spring 핵심',LS.map(x=>x.id),'#sp1','Bean과 의존성 주입, @Controller와 @RestController, @Transactional을 다룹니다.'],['Spring 요청 흐름',['flow'],'#flow-list','게시판 글 목록 조회와 글 등록 요청이 Controller → Service → Mapper → XML → DB를 지나가는 과정을 단계별로 봅니다.'],['REST API',LR.map(x=>x.id),'#r1','HTTP 메서드와 URL 설계, @PathVariable·@RequestParam·@RequestBody, 상태 코드와 ResponseEntity를 다룹니다.'],['SQL 실습',T.map((x,i)=>'s'+(i+1)),'#sql-1','환자·약품·처방 테이블로 SELECT부터 JOIN, 서브쿼리, HAVING까지 직접 실행합니다.']];
 m.innerHTML='<div class="home">'+head('풀스택 과정 복습','학습 안내','', 'Java 기초부터 JDBC, MyBatis, Spring, REST API, SQL까지 풀스택 과정 내용을 코드로 다시 익힙니다. 왼쪽 목차 순서대로 진행하면 됩니다.')+
 '<div class="bar2" style="margin-top:24px"><a class="btn" href="#'+nx+'">'+(P.last.route?'이어서 학습':'처음부터 시작')+' · '+esc(nt.g?nt.g+' › ':'')+esc(nt.t.replace(/^\d+\. /,''))+'</a></div>'+
 '<h2>단원별 진도</h2><div class="panel"><div class="pb" style="padding:0"><table class="t"><thead><tr><th>단원</th><th>내용</th><th style="width:110px">진도</th></tr></thead><tbody>'+rows.map(([t,ks,h,d])=>{const n=ks.filter(k=>P.done[k]).length;return '<tr><td class="c"><a href="'+h+'">'+t+'</a></td><td>'+d+'</td><td class="c"><span class="st'+(n===ks.length?' ok':'')+'">'+n+' / '+ks.length+'</span></td></tr>'}).join('')+'</tbody></table></div></div>'+
 '<h2>공부하는 방법</h2><div class="panel"><div class="pb"><ol style="margin:0;padding-left:20px;line-height:1.9"><li><b>개념</b>에서 핵심 세 줄을 읽습니다.</li><li><b>코드 읽기</b>에서 번호가 파란 줄을 눌러 각 줄이 하는 일을 확인합니다.</li><li><b>실행 따라가기</b>에서 [다음 단계]나 키보드 → 키로 한 줄씩 실행하며 변수 값이 바뀌는 것을 봅니다.</li><li><b>연습 문제</b>를 모두 맞히면 그 레슨이 완료됩니다.</li><li><b>면접 답변</b>으로 같은 개념을 말로 설명하는 연습을 합니다.</li></ol></div></div></div>';
}

/* 문제 */
function quizHTML(qs,pre){
 return qs.map((q,i)=>{let body='';
  if(q.k==='blank'){const parts=q.code.split(/\{\{(.*?)\}\}/);
   body='<div class="snip"><div class="code"><div class="ln"><span class="no">›</span><span class="tx">'+parts.map((p,j)=>j%2?'<input class="blank" data-a="'+esc(p)+'" aria-label="빈칸" size="'+Math.max(4,p.length+2)+'" autocomplete="off" spellcheck="false">':hl(p,q.lang)).join('')+'</span></div></div></div>'}
  else body=(q.code?'<div class="snip"><div class="code">'+codeLines(q.code.split('\n'),q.lang)+'</div></div>':'')+'<div class="opts" role="radiogroup" aria-label="보기">'+q.opts.map((o,j)=>'<label><input type="radio" name="'+pre+i+'" value="'+j+'"><span>'+esc(o)+'</span></label>').join('')+'</div>';
  const ans=q.k==='blank'?'정답: <code>'+esc(q.code.match(/\{\{(.*?)\}\}/)[1])+'</code> ':'정답: '+esc(q.opts[q.a])+' — ';
  return '<div class="q" data-i="'+i+'"><div class="qt"><span class="no">'+(i+1)+'</span><span>'+esc(q.q)+'</span></div>'+body+'<div class="res"></div><div class="ex">'+ans+(q.ex?esc(q.ex):'')+'</div></div>'}).join('')+
  '<div class="qfoot"><span class="sum" data-act="sum">'+qs.length+'문제</span><span class="sp"></span><button class="btn sub" type="button" data-act="show">정답·해설 보기</button><button class="btn" type="button" data-act="grade">채점하기</button></div>';
}
function bindQuiz(box,qs,key,label){
 const grade=()=>{let ok=0;box.querySelectorAll('.q').forEach(el=>{const q=qs[+el.dataset.i];let g;
   if(q.k==='blank')g=[...el.querySelectorAll('input.blank')].every(n=>n.value.replace(/\s+/g,'')===n.dataset.a.replace(/\s+/g,''));
   else{const c=el.querySelector('input:checked');g=!!c&&+c.value===q.a}
   el.classList.remove('ok','ng','show');el.classList.add(g?'ok':'ng');el.querySelector('.res').textContent=g?'정답입니다':'오답입니다. 해설을 확인해 보세요.';if(g)ok++});
  const s=box.querySelector('[data-act=sum]');s.textContent=ok+' / '+qs.length+' 정답';s.style.color=ok===qs.length?'var(--ok)':'var(--bad)';
  if(ok===qs.length)complete(key,label)};
 box.onclick=e=>{const a=e.target.closest('[data-act]');if(!a)return;if(a.dataset.act==='grade')grade();if(a.dataset.act==='show')box.querySelectorAll('.q').forEach(el=>el.classList.add('show'))};
 box.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input.blank')){e.preventDefault();grade()}};
}

/* 레슨 */
const SUBS=[['concept','개념'],['read','코드 읽기'],['trace','실행 따라가기'],['quiz','연습 문제'],['iv','면접 답변']];
function viewLesson(m,x){
 const LG=x.xmlFrom!=null?x.lines.map((_,j)=>j>=x.xmlFrom?'xml':'java'):'java';
 const i=x.ui,file=x.file||x.lines[0].replace(/^public class (\w+).*/,'$1')+'.java';
 const sub=P.last.subOf===x.id&&P.last.sub?P.last.sub:'concept';
 m.innerHTML=head(x.u.t+' · 레슨 '+(i+1)+' / '+x.u.ls.length,x.t,x.id,'')+'<div class="tabs" role="tablist" id="tb">'+SUBS.map(([k,t],j)=>'<button type="button" role="tab" data-s="'+k+'" aria-selected="'+(k===sub)+'"><i>'+(j+1)+'</i>'+t+'</button>').join('')+'</div><div id="bd"></div>'+pager(x.id);
 const show=s=>{P.last.sub=s;P.last.subOf=x.id;save();stepKeys=null;
  m.querySelectorAll('#tb button').forEach(b=>b.setAttribute('aria-selected',b.dataset.s===s));
  const b=$('#bd'),nextBtn=(k,t)=>'<button class="btn" type="button" data-go="'+k+'">'+t+' ▶</button>';
  if(s==='concept'){
   b.innerHTML='<div class="bar2"><span class="cnt">핵심 세 줄을 읽고 코드를 훑어본 뒤 다음 단계로 넘어가세요.</span><span class="sp"></span>'+nextBtn('read','코드 읽기')+'</div><div class="pair rev"><div class="panel fixed"><div class="ph">핵심 정리</div><div class="pb concept"><ol>'+x.concept.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></div></div>'+codePanel({file,lines:x.lines,lang:LG,fixed:1,copy:1,hint:x.lines.length+'줄'})+'</div>';
  }else if(s==='read'){
   const ks=Object.keys(x.notes);
   b.innerHTML='<div class="bar2"><span class="cnt">번호가 파란 줄을 누르면 오른쪽에 설명이 나옵니다. ('+ks.length+'개 줄)</span><span class="sp"></span>'+nextBtn('trace','실행 따라가기')+'</div><div class="pair">'+codePanel({file,lines:x.lines,lang:LG,notes:x.notes,fixed:1,id:'rd'})+'<div class="panel fixed"><div class="ph">줄 설명<span class="sp"></span><span class="hint" id="rpos"></span></div><div class="pb rdpb"><div class="note" id="rn"></div></div></div></div></div>';
   const pick=k=>{k=String(k);const j=ks.indexOf(k);$('#rd').querySelectorAll('.ln').forEach(n=>n.classList.toggle('cur',n.dataset.i===k));$('#rpos').textContent=(j+1)+' / '+ks.length;$('#rn').innerHTML='<b class="l">'+(+k+1)+'번 줄</b><br>'+esc(x.notes[k]);const ln=$('#rd .cur'),cd=$('#rd .code');if(ln&&(ln.offsetTop<cd.scrollTop||ln.offsetTop>cd.scrollTop+cd.clientHeight-40))cd.scrollTop=Math.max(0,ln.offsetTop-12-ln.offsetHeight*3)};
   $('#rd').onclick=e=>{const ln=e.target.closest('.ln.has');if(ln)pick(ln.dataset.i)};
   $('#rd').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.ln.has')){e.preventDefault();pick(e.target.dataset.i)}};
   
   pick(ks[0]);
  }else if(s==='trace'){
   const S=x.trace;let t=0;
   b.innerHTML='<div class="bar2"><button class="btn sub" type="button" id="t0">처음</button><button class="btn sub" type="button" id="tp">◀ 이전</button><button class="btn" type="button" id="tn">다음 단계 ▶</button><span class="sp"></span>'+nextBtn('quiz','연습 문제')+'</div><div class="pair">'+codePanel({file,lines:x.lines,lang:LG,fixed:1,id:'tr',hint:'노란 줄 = 지금 실행 중'})+'<div class="panel fixed"><div class="ph">실행 상태<span class="sp"></span><span class="hint">키보드 ← → 로 이동</span></div><div class="pb"><div class="note" id="tnote"></div><p class="lbl2">변수</p><table class="t"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody id="tv"></tbody></table><p class="lbl2">출력</p><div class="out" id="to"></div></div></div></div>';
   const vAt=k=>{let v={};for(let j=0;j<=k;j++)if(S[j].v)v=S[j].v;return v};
   const draw=()=>{const st=S[t],v=vAt(t),pv=t?vAt(t-1):{};
    $('#tr').querySelectorAll('.ln').forEach(n=>n.classList.toggle('hi',+n.dataset.i===st.l));
    
    $('#tnote').innerHTML='<b class="l">'+(st.l+1)+'번 줄</b><br>'+esc(st.n);
    const ks=Object.keys(v);$('#tv').innerHTML=ks.length?ks.map(k=>'<tr class="'+(st.v&&pv[k]!==v[k]?'chg':'')+'"><td><code>'+esc(k)+'</code></td><td><code>'+esc(v[k])+'</code></td></tr>').join(''):'<tr><td colspan="2" class="muted">아직 만든 변수가 없습니다</td></tr>';
    const os=S.slice(0,t+1).filter(q=>q.o).map(q=>q.o);$('#to').innerHTML=os.length?os.map(o=>'<span class="p">›</span> '+esc(o)).join('\n'):'<span class="e">아직 출력이 없습니다</span>';
    $('#t0').disabled=$('#tp').disabled=t===0;$('#tn').disabled=t===S.length-1;
    const ln=$('#tr .hi'),cd=$('#tr .code');if(ln)cd.scrollTop=Math.max(0,ln.offsetTop-12-ln.offsetHeight*3)};
   const mv=d=>{const n=t+d;if(n>=0&&n<S.length){t=n;draw()}};
   $('#tn').onclick=()=>mv(1);$('#tp').onclick=()=>mv(-1);$('#t0').onclick=()=>{t=0;draw()};stepKeys=mv;draw();
  }else if(s==='quiz'){
   b.innerHTML='<div class="bar2"><span class="cnt">모두 맞히면 이 레슨이 완료됩니다. 빈칸은 노란 칸에 입력하세요.</span><span class="sp"></span>'+nextBtn('iv','면접 답변')+'</div><div id="qz">'+quizHTML(x.quiz,'q'+x.id)+'</div>';bindQuiz($('#qz'),x.quiz,x.id,x.u.t+' 레슨 '+(i+1));
  }else{
   b.innerHTML='<div class="bar2"><span class="cnt">정의를 한 문장으로 먼저 말하고, 차이나 예시를 한두 문장 덧붙이면 됩니다.</span></div><div class="panel"><div class="pb" style="padding:28px"><div class="iv"><div class="qq">Q. '+esc(x.iq)+'</div><p>'+esc(x.iv)+'</p></div></div></div>';
  }
  b.querySelectorAll('[data-go]').forEach(g=>g.onclick=()=>show(g.dataset.go));
 };
 $('#tb').onclick=e=>{const t=e.target.closest('[data-s]');if(t)show(t.dataset.s)};
 show(sub);
}

/* Spring 흐름 */
const FK=['ctrl','svc','mapper','xml','db'];
const FS={browser:'브라우저',ctrl:'Controller',svc:'Service',mapper:'Mapper',xml:'XML',db:'DB'};
function rowsTable(withNew,mark){const rows=withNew?[NEWROW,...ROWS]:ROWS;
 return '<table class="mini"><thead><tr><th>seq</th><th>id</th><th>title</th><th>regdate</th></tr></thead><tbody>'+rows.map(r=>'<tr class="'+(mark==='new'&&r===NEWROW?'new':mark==='all'?'hi':'')+'">'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
function viewFlow(m,sc){
 const S=SC[sc].steps;let t=0;
 m.innerHTML=head('Spring 요청 흐름 · '+(sc+1)+' / 2',SC[sc].t,'',sc===0?'게시판 목록을 열 때 요청이 Controller → Service → Mapper → XML → DB를 거쳐 화면으로 돌아오는 과정입니다.':'글을 등록할 때 폼 입력값이 DTO에 담겨 DB에 저장되고, 목록으로 다시 이동하는 과정입니다.')+
  '<div class="bar2" style="margin-top:28px"><button class="btn sub" type="button" id="f0">처음</button><button class="btn sub" type="button" id="fp">◀ 이전</button><button class="btn" type="button" id="fn">다음 단계 ▶</button><span class="sp"></span><span class="cnt" id="fc"></span></div>'+
  '<div class="steps" id="fs"></div><div class="fnote"><span class="k" id="fk"></span><p id="ft" aria-live="polite"></p></div>'+
  '<div class="fgrid">'+FK.map(k=>codePanel({file:F[k].t,lines:F[k].lines,lang:F[k].lang,role:F[k].role,id:'fe-'+k})).join('')+'<div class="panel" id="fe-browser"><div class="ph">브라우저 · 데이터<span class="sp"></span><span class="hint">예시</span></div><div class="pb" id="fb"></div></div></div>'+pager(sc===0?'flow-list':'flow-write');
 const draw=()=>{const st=S[t];
  $('#fs').innerHTML=S.map((q,i)=>'<button type="button" class="stp '+(i<t?'done':i===t?'now':'')+'" data-st="'+i+'" aria-label="'+(i+1)+'단계 '+FS[q.p]+'"><i>'+(i+1)+'</i>'+FS[q.p]+'</button>').join('');
  [...FK,'browser'].forEach(k=>{const el=$('#fe-'+k);el.classList.toggle('act',k===st.p);if(k!=='browser')el.querySelectorAll('.ln').forEach(n=>n.classList.toggle('hi',k===st.p&&(st.l||[]).includes(+n.dataset.i)))});
  $('#fk').textContent=(t+1)+'단계 · '+(st.p==='browser'?'브라우저':F[st.p].t);$('#ft').textContent=st.n;
  let bs=S[0];for(let i=t;i>=0;i--)if(S[i].p==='browser'){bs=S[i];break}
  let rm='';for(let i=0;i<=t;i++)if(S[i].rows)rm=S[i].rows;
  let v='';if(bs.view==='wait')v='<p class="muted" style="margin:0 0 12px;font-size:14px">응답을 기다리는 중…</p>';if(bs.view==='form')v='<p style="margin:0 0 12px;font-size:14px">작성자 hong · 제목 「처방 화면 오류 문의」 · [등록] 클릭</p>';
  $('#fb').innerHTML='<div class="req">'+esc(bs.req)+'</div>'+v+'<p class="lbl2" style="margin-top:4px">'+(bs.view==='list'||bs.view==='listNew'?'화면에 보이는 목록':'hkboard 테이블')+'</p>'+rowsTable(rm==='insert'||bs.view==='listNew',st.p==='db'?(rm==='insert'?'new':'all'):bs.view==='listNew'?'new':'');
  $('#fc').textContent=(t+1)+' / '+S.length+' 단계';$('#f0').disabled=$('#fp').disabled=t===0;$('#fn').disabled=t===S.length-1;
  if(st.p!=='browser'){const cd=$('#fe-'+st.p+' .code'),ln=cd.querySelector('.hi');if(ln)cd.scrollTop=Math.max(0,ln.offsetTop-12-ln.offsetHeight*2)}
  if(t===S.length-1&&!P.done.flow)$('#ft').textContent=st.n+' 이제 「흐름 확인 문제」를 풀어 보세요.';
 };
 const mv=d=>{const n=t+d;if(n>=0&&n<S.length){t=n;draw()}};
 $('#fn').onclick=()=>mv(1);$('#fp').onclick=()=>mv(-1);$('#f0').onclick=()=>{t=0;draw()};
 $('#fs').onclick=e=>{const b=e.target.closest('[data-st]');if(b){t=+b.dataset.st;draw()}};
 stepKeys=mv;draw();
}
function viewFlowQuiz(m){
 m.innerHTML=head('Spring 요청 흐름 · 확인','흐름 확인 문제','flow','글 목록 조회와 글 등록 흐름을 보고 풀어 보세요. 모두 맞히면 이 단원이 완료됩니다.')+'<div id="qz" style="margin-top:28px">'+quizHTML(FQ,'fq')+'</div>'+pager('flow-quiz');
 bindQuiz($('#qz'),FQ,'flow','Spring 요청 흐름');
}

/* SQL */
let SQL=null,db=null,sqlState='idle';const sqlWait=[];
function loadSQL(cb){
 if(sqlState==='ready'||sqlState==='fail'){cb();return}sqlWait.push(cb);if(sqlState==='loading')return;sqlState='loading';
 const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js';
 const fin=st=>{sqlState=st;sqlWait.splice(0).forEach(f=>f())};
 s.onload=()=>{window.initSqlJs().then(Q=>{SQL=Q;db=new SQL.Database();db.run(SEED);fin('ready')}).catch(()=>fin('fail'))};
 s.onerror=()=>fin('fail');document.body.appendChild(s);
}
const exec1=(d,q)=>{const r=d.exec(q);return r.length?r[r.length-1]:{columns:[],values:[]}};
const norm=(vals,o)=>{const a=vals.map(v=>JSON.stringify(v.map(x=>typeof x==='number'?Math.round(x*1000)/1000:x)));return o?a:a.slice().sort()};
function resTable(cols,vals){
 if(!cols.length)return '<div class="empty">결과 행이 없는 명령이 실행되었습니다.</div>';
 return '<table class="t"><thead><tr><th style="width:52px">#</th>'+cols.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+(vals.length?vals.map((v,i)=>'<tr><td class="n muted">'+(i+1)+'</td>'+v.map(x=>'<td'+(typeof x==='number'?' class="n"':'')+'>'+(x===null?'<span class="muted">NULL</span>':esc(x))+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+(cols.length+1)+'" class="muted">조회된 행이 없습니다</td></tr>')+'</tbody></table>';
}
function viewSQL(m,i){
 const x=T[i],k='s'+(i+1);
 m.innerHTML=head('SQL 실습 · 문제 '+(i+1)+' / '+T.length,x.t,k,x.d)+
 '<div class="pair" style="margin-top:28px"><div><div class="panel sqlbox"><div class="ph"><span class="fn">query.sql</span><span class="sp"></span><span class="hint">Ctrl + Enter 실행</span></div><textarea class="sql" id="sq" spellcheck="false" aria-label="SQL 입력" placeholder="여기에 SQL을 입력하세요"></textarea></div>'+
 '<div class="bar2" style="margin:14px 0 0"><button class="btn" type="button" id="run">▶ 실행</button><button class="btn sub" type="button" id="hint">힌트</button><button class="btn sub" type="button" id="ans">정답 보기</button><span class="sp"></span><button class="btn sub" type="button" id="rst">DB 초기화</button></div><div id="msg"></div>'+
 '<div class="res"><div class="panel"><div class="ph">실행 결과<span class="sp"></span><span class="hint" id="rc"></span></div><div class="pb" id="out"><div class="empty">[실행]을 누르면 결과가 여기에 표시됩니다.</div></div></div></div></div>'+
 '<div class="panel"><div class="ph">테이블 구조<span class="sp"></span><span class="hint">연습용 가상 데이터</span></div><div class="pb">'+SCH.map(s=>'<p class="lbl2">'+esc(s.t)+'</p><table class="t"><tbody>'+s.c.map(c=>'<tr><td style="width:34%"><code>'+c[0]+'</code></td><td style="width:26%" class="muted">'+c[1]+'</td><td>'+c[2]+'</td></tr>').join('')+'</tbody></table>').join('')+'</div></div></div>'+pager('sql-'+(i+1));
 const msg=(t,c)=>{$('#msg').innerHTML=t?'<div class="msg '+(c||'info')+'">'+esc(t)+'</div>':''};
 const showExp=()=>{$('#out').innerHTML=resTable(EXP[i].c,EXP[i].v);$('#rc').textContent='정답 결과 '+EXP[i].v.length+'건'};
 const run=()=>{
  if(sqlState!=='ready'){msg(sqlState==='fail'?'SQL 실행 엔진을 불러오지 못했습니다. [정답 보기]로 정답 SQL과 결과는 확인할 수 있습니다.':'SQL 실행 엔진을 불러오는 중입니다. 잠시 후 다시 눌러 주세요.','ng');return}
  const q=$('#sq').value.trim();if(!q){msg('SQL을 입력하세요.','ng');return}
  let r;try{r=exec1(db,q)}catch(e){msg('SQL 오류: '+e.message,'ng');return}
  $('#out').innerHTML=resTable(r.columns,r.values);$('#rc').textContent=r.columns.length?r.values.length+'건':'';
  const E=EXP[i];
  if(r.columns.length===E.c.length&&JSON.stringify(norm(r.values,x.o))===JSON.stringify(norm(E.v,x.o))){msg('정답입니다. '+x.x,'ok');complete(k,'SQL 문제 '+(i+1))}
  else msg('실행은 됐지만 정답과 결과가 다릅니다. 열 개수('+E.c.length+'개), 조건'+(x.o?', 정렬 순서':'')+', 행 수('+E.v.length+'행)를 확인해 보세요.','ng');
 };
 $('#run').onclick=run;
 $('#sq').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}};
 $('#hint').onclick=()=>msg('힌트: '+x.h,'info');
 $('#ans').onclick=()=>{$('#sq').value=x.a;msg('정답 SQL입니다. '+x.x,'info');if(sqlState==='ready')run();else showExp()};
 $('#rst').onclick=()=>{if(sqlState!=='ready')return;db.close();db=new SQL.Database();db.run(SEED);msg('DB를 처음 상태로 되돌렸습니다.','info')};
 loadSQL(()=>{if(cur()!=='sql-'+(i+1))return;if(sqlState==='fail')msg('SQL 실행 엔진을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로고침해 주세요. [정답 보기]로 정답 SQL과 결과는 확인할 수 있습니다.','ng')});
}

updProg();route();
