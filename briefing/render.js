// 사용: node render.js data.json out_dir  → out_dir/YYYY-MM-DD-1.png, -2.png
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const out=process.argv[3]||'.';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
for(const pg of data.pages){await p.setContent(fs.readFileSync(path.resolve(__dirname,'template.html'),'utf8').replace('<script>','<script>window.__D='+JSON.stringify(pg)+';'));
 await p.waitForTimeout(300);
 const over=await p.evaluate(()=>{const ft=document.querySelector('.ft').getBoundingClientRect();const last=[...document.querySelectorAll('.cards,.one')].pop().getBoundingClientRect();return Math.round(ft.top-last.bottom)});
 console.log('page',pg.page,'gap(px, 음수면 겹침)',over);
 await p.screenshot({path:path.join(out,data.date+'-'+pg.page+'.png')})}
await b.close()})();
