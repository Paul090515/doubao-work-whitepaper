const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'index.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=['06-口述摘记.txt','07-印制清单.csv','08-展品图版.png'].map(f=>f.endsWith('.png')?get('assets/proof.svg'):get('practice/'+f));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  const intro=$('.front > p:nth-of-type(2)').outerHTML;
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   if(num!==1)s.innerHTML=`<div class="running"><b>豆包工作　使用说明白皮书</b><span>${tag}</span></div><footer><a href="#toc">返回目录</a><span>DOUBAO WORK　 /　 实用手册　　1.0</span><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>实用手册　/　FIELD GUIDE</span><b>01</b></div><img alt="" src="${icon}"><h1>豆包工作<br><strong>使用说明白皮书</strong></h1><p>从整理一段口述到办好一场展览</p>
  <svg width="660" height="270" viewBox="0 0 660 270" role="img" aria-label="照相机、收音机与闹钟">
    <rect width="660" height="270" rx="18" fill="#e6efe7"/><path d="M31 204H629" stroke="#98b6a8" stroke-width="2"/>
    <g transform="translate(116 145) scale(1.28)" stroke="#183b3c" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"><ellipse rx="66" ry="5" cy="44" fill="#d7dfd3" stroke="none"/><rect x="-55" y="-32" width="20" height="10" rx="2" fill="#e7ac61"/><path d="M-30-21l9-16h34l12 16" fill="#9fbab1"/><rect x="-64" y="-24" width="128" height="65" rx="9" fill="#173d3f"/><rect x="-64" y="-24" width="128" height="20" rx="5" fill="#d5dfd5"/><rect x="-16" y="-32" width="22" height="9" rx="2" fill="#173d3f"/><rect x="32" y="-20" width="23" height="10" rx="2" fill="#fff1cb"/><circle cx="-50" cy="-13" r="4" fill="#cb5032"/><circle cx="0" cy="9" r="31" fill="#c9dacc"/><circle cx="0" cy="9" r="26" fill="#173d3f"/><circle cx="0" cy="9" r="20" fill="#31877a"/><circle cx="0" cy="9" r="13" fill="#173d3f"/><circle cx="6" cy="2" r="4" fill="#f9f8de"/><path d="M-52 6v23m7-23v23m7-23v23" stroke="#557370" stroke-width="2"/></g><g transform="translate(343 133) scale(1.54)" stroke="#183b3c" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"><ellipse rx="66" ry="5" cy="44" fill="#d7dfd3" stroke="none"/><rect x="-56" y="32" width="15" height="12" rx="3" fill="#173d3f"/><rect x="41" y="32" width="15" height="12" rx="3" fill="#173d3f"/><path stroke-width="5" d="M-42-26q0-13 10-13h61q12 0 12 13" fill="none"/><rect x="-70" y="-30" width="140" height="69" rx="8" fill="#a95932"/><rect x="-62" y="-23" width="124" height="54" rx="5" fill="#e09c5b"/><rect x="-55" y="-16" width="57" height="40" rx="4" fill="#85472d"/><path d="M-50-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-43-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-36-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-29-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-22-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-15-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-8-13v34" stroke="#f2bd79" stroke-width="3"/><path d="M-1-13v34" stroke="#f2bd79" stroke-width="3"/><rect x="11" y="-16" width="45" height="14" rx="1" fill="#fff1cb"/><path d="M39-14v9" stroke="#cb5032"/><circle cx="21" cy="13" r="9" fill="#173d3f"/><circle cx="21" cy="13" r="5" fill="#fff1cb"/><circle cx="45" cy="13" r="9" fill="#173d3f"/><circle cx="45" cy="13" r="5" fill="#fff1cb"/><path d="M47 10l4 5" stroke="#9b6d44" stroke-width="1.5"/></g><g transform="translate(553 142) scale(1.38)" stroke="#183b3c" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"><ellipse rx="66" ry="5" cy="44" fill="#d7dfd3" stroke="none"/><path d="M-29 43l12-19m46 19L17 24M0-31v-10m-6 0H6" stroke-width="6"/><path d="M-47-22q1-28 30-19zM47-22q-1-28-30-19z" fill="#cb5032"/><circle cx="0" cy="4" r="40" fill="#cb5032"/><circle cx="0" cy="4" r="34" fill="#fff1cb"/><path transform="rotate(0,0,4)" d="M0-26v5" stroke-width="3.5"/><path transform="rotate(30,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(60,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(90,0,4)" d="M0-26v5" stroke-width="3.5"/><path transform="rotate(120,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(150,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(180,0,4)" d="M0-26v5" stroke-width="3.5"/><path transform="rotate(210,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(240,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(270,0,4)" d="M0-26v5" stroke-width="3.5"/><path transform="rotate(300,0,4)" d="M0-26v3" stroke-width="1.6"/><path transform="rotate(330,0,4)" d="M0-26v3" stroke-width="1.6"/><path d="M-13-6L0 4l17-14" fill="none" stroke-width="4"/><circle cx="0" cy="4" r="3" fill="#cb5032"/></g>
    <g fill="#336159" font-family="PingFang SC, sans-serif" font-size="15" font-weight="600" letter-spacing="3" text-anchor="middle"><text x="116" y="239">照相机</text><text x="343" y="239">木壳收音机</text><text x="553" y="239">闹钟</text></g></svg>
  <div class="cstat"><span>20 篇图文指南</span><span>${manifest.prompts} 段指令示例</span><span>3 组实操练习与答案</span></div><div class="cbot"><span>电脑端　/　豆包　/　飞书</span><span>${book.checkedAt}　 /　 1.0 版</span></div>`;
  const toc=sheet('toc','阅读导航　／　CONTENTS');toc.id='toc';
  toc.insertAdjacentHTML('beforeend','<h2>今天想完成哪件事？</h2><p>第一次使用，从第 1 篇开始。想动手试一试，直接翻到第 6 篇给收音机写展签。<br>第 6 至 8 篇的材料和答案见书末，也可在配套离线网页里下载练习文件。</p>');
  const grid=el('div','tocgrid');toc.append(grid);
  for(let g=0;g<4;g++){
   const d=el('div','part',`<h3>${'一二三四'[g]}　${book.chapters[g*5].group}</h3>`);
   for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#task-${a+1}"><span>${pn(a+1)}</span>${book.chapters[a].title}<b>${pn(a*2+3)}</b></a>`);
   grid.append(d);
  }
  toc.insertAdjacentHTML('beforeend','<div class="apps"><a href="#exercises">练习原件　43</a><a href="#answers">核对答案　44</a></div><aside>'+intro+'</aside>');
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=pn(i+1);
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:'练习指令');
    const blocks=[...article.children],first=sheet('inside',c.group),second=sheet('inside',n+'　/　'+c.title);
    first.id='task-'+(i+1);
    const head1=`<div class="head"><b>${n}</b><div><h2>${c.title}</h2><span>${c.subtitle}</span></div></div>`;
    const head2=`<div class="continued">${c.title}　/　续</div>`;
    let a=el('div','copyarea',head1),b=el('div','copyarea',head2);first.append(a);second.append(b);
    let best;
    for(const pts of [18,17.5,17,16.5,16,15.5,15,14.5,14]){
     a.style.fontSize=b.style.fontSize=pts+'px';
     for(let j=2;j<=blocks.length-3;j++){
      if(blocks[j-1].tagName==='H3'||blocks[j].tagName==='UL'||blocks[j].textContent==='官方参考') continue;
      a.replaceChildren(a.firstElementChild,...blocks.slice(0,j));b.replaceChildren(b.firstElementChild,...blocks.slice(j));
      const h1=a.offsetHeight,h2=b.offsetHeight,max=Math.max(h1,h2);
      if(max>897)continue;
      const score=Math.abs(h1-h2)+(blocks[j].tagName==='H3'?0:104)+(blocks[j].classList.contains('prompt')?45:0)+(897-max)*.08;
      if(!best||best.score>score)best={j,pts,score,h1,h2};
     }
     if(best)break;
    }
    if(!best)throw Error('No printable layout for '+n);
    a.style.fontSize=b.style.fontSize=best.pts+'px';
    a.replaceChildren(a.firstElementChild,...blocks.slice(0,best.j));b.replaceChildren(b.firstElementChild,...blocks.slice(best.j));
    stats.push([n,best.pts,a.offsetHeight,b.offsetHeight]);
  }
  const ex=sheet('extraP','附录　／　练习原件');ex.id='exercises';
  ex.insertAdjacentHTML('beforeend','<h2>三份可以直接用的材料</h2><p>请从<a href="https://paul090515.github.io/doubao-work-whitepaper/#practice">配套网页</a>下载练习文件。也可以复制记录与表格，截取下方展品图版。<br>三组练习可以分别完成，原始数据和活动均为虚构。先独立完成，再翻页核对答案。</p>');
  for(const [k,name] of ['06-口述摘记.txt','07-印制清单.csv','08-展品图版.png'].entries()){
   if(k===2){ex.append(el('h3','',name),el('div','proof',materials[k]));continue}
   const pre=el('pre','raw');pre.textContent=materials[k];ex.append(el('h3','',name),pre);
  }
  const sol=sheet('extraP solution','附录　／　核对答案');sol.id='answers';
  sol.insertAdjacentHTML('beforeend','<h2>做完后，拿这页对一遍</h2>'+answers.join('')+'<aside><b>关于本书</b><p>本书为独立编写的教学资料。图解为原创示意，产品名称用于说明操作。章节末尾可点击查阅官方说明。示例均为模拟数据，使用真实账号时请先核对权限和费用。</p></aside>');
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css')});
 console.log(JSON.stringify(report));if(report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'豆包工作使用说明白皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
