// 사용: node render.js data.json out_dir  → out_dir/YYYY-MM-DD-1.png, -2.png, -3.png(신인용 그림 설명 · art = cardstyle/art 이름 3개)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const out=process.argv[3]||'.';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
const art=n=>{try{return 'data:image/webp;base64,'+fs.readFileSync(path.resolve(__dirname,'../cardstyle/art/'+n+'.webp')).toString('base64')}catch(e){console.log('[ART_MISS]',n);return ''}};
for(const pg of data.pages){pg.total=data.pages.length;if(pg.art)pg.img=pg.art.map(art);await p.setContent(fs.readFileSync(path.resolve(__dirname,'template.html'),'utf8').replace('<script>','<script>window.__D='+JSON.stringify(pg)+';'));
 await p.waitForTimeout(300);
 const over=await p.evaluate(()=>{const ft=document.querySelector('.ft').getBoundingClientRect();const last=[...document.querySelectorAll('.cards,.one')].pop().getBoundingClientRect();return Math.round(ft.top-last.bottom)});
 console.log('page',pg.page,'gap(px, 음수면 겹침)',over);
 await p.screenshot({path:path.join(out,data.date+'-'+pg.page+'.png')})}
await b.close()})();
