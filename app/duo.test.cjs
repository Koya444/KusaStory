// ２つそろえる力：どちらも★５で着けているときだけ働く
const a=require('node:assert/strict'),fs=require('node:fs'),{randomInt:r}=require('node:crypto')
const m=require('./model'),g=require('./gear'),b=require('./battle'),c=require('./cycle'),d=require('./debt')
const slot=id=>g.items.find(i=>i.id===id).slot
const make=(set=[],x={},lv=5)=>{const s=d.init(b.init(g.init({...m.fresh(),total:1e9,wins:[1,1,1]})));set.forEach((id,i)=>{s.levels[id]=Array.isArray(lv)?lv[i]:lv;s.outfits[0][slot(id)]=id});return Object.assign(s,x)}
const miss={faces:[0,1,2],value:0}
for(const [k,[ids,name,text]] of Object.entries(g.duos)){
 a.equal(ids.length,2);a.notEqual(slot(ids[0]),slot(ids[1]),name+'は同時に着けられる');a(name&&text)
 a(g.duo(make(ids),k));a(!g.duo(make(ids,{},[5,4]),k));a(!g.duo(make([ids[0]]),k));a(!g.duo(make(ids),k,1),'ほかの相棒には効かない')
 for(const id of ids)a.equal(g.duoOf(id),k)
}
// 狐の嫁入り：夜の外れだけ。消える回に本物へ化け、答えは当たり。外れのくさは出ない
{const s=make(['fox','lantern'],{brew:{step:2,end:2,total:4,wed:true,fade:true,real:false,top:1}}),h=s.grass
 c.complete(s,miss,()=>1);a(s.brew.real&&!s.brew.fade);a.equal(s.brew.wedded,s.spins);a.equal(s.grass,h);while(!s.brew.ripe)c.complete(s,miss,()=>1);c.open(s);a.equal(s.notice,'cz')}
for(const [set,phase,some] of [[['fox','lantern'],2,true],[['fox','lantern'],0,false],[['fox'],2,false]]){let n=0,f=0;const s=make(set);for(let i=0;i<60000;i++){Object.assign(s,{phase,brew:null,fight:null,reserved:false,drought:0});c.complete(s,{...miss,phase},r);if(s.brew&&!s.brew.real){f++;n+=!!s.brew.wed;if(s.brew.wed)a(s.brew.end<s.brew.total)}}a.equal(n>0,some);if(some)a(Math.abs(n/f-1/3)<.07)}
// 月うさぎ：天井ならヌシ戦を飛びこえる。普段の当たりは変わらない
for(const [set,ok] of [[['moon','bunny'],true],[['bunny'],false]]){const s=make(set,{drought:349});c.complete(s,miss,n=>n-1);a.equal(!!s.brew.rabbit,ok);a.equal(s.brew.direct,ok);a.equal(s.perks[0].id,ok?'rabbit':'bunny')
 if(ok){while(!s.brew.ripe)c.complete(s,miss,()=>1);c.open(s);a.equal(s.notice,'at');a.equal(s.perks[0].id,'mochi')}}
{const s=make(['moon','bunny'],{reserved:true});c.complete(s,miss,n=>n-1);a(!s.brew.rabbit)}
// 海賊のお宝：５倍。レートもかかる
for(const [set,seat,n] of [[['captain','coral'],1,5000],[['captain','coral'],2,10000],[['coral'],1,1000]]){const s=make(set,{seat}),h=s.grass;c.complete(s,miss,n=>n===150||n===3?0:1);a.equal(s.grass-h,n)}
// 夜店めぐり：チェリーの上乗せがあった回だけ、もうひとつ
for(const [set,cherry,len] of [[['candy','goldfish'],[5],2],[['candy','goldfish'],[],0],[['candy'],[5],1]]){const s=make(set,{at:9,atTotal:0,rush:0});c.complete(s,{faces:[2,2,2],value:0,at:true,rushHit:false,boosts:{miss:[],triple:[],cherry,seven:[]}},()=>0);a.equal(s.chain.length,len);a.equal(s.added,s.chain.reduce((x,y)=>x+y,0));a.equal(s.at,8+s.added)}
// 本体から画面へ、前兆のしるしが届く
{const main=fs.readFileSync(__dirname+'/main.js','utf8');for(const k of ['rung','wedded','echo'])a(main.includes('s.brew.'+k),k)}
// 絵がそろっている
{const src=fs.readFileSync(__dirname+'/skill-art.js','utf8').match(/fromEntries\((\[.*?\])/)[1].replace(/'/g,'"');for(const n of JSON.parse(src))a(fs.existsSync(__dirname+'/fx/'+n+'.png'),'絵 '+n)}
// 演出が終わる前に、つぎの回転が始まらない
{const q=require('./reels');a.equal(q.encore({perks:[]}),0);a(q.encore({perks:[{id:'rabbit'}]})>=3000);a(q.encore({perks:[{id:'mill'},{id:'pirate'}]})>=3900);a(q.after({spins:5,perks:[],brew:{wedded:5}},{})>=3300);a.equal(q.encore({quiet:true,perks:[{id:'pirate'}]}),0)}
console.log('duo OK')
