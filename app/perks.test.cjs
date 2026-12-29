// 残り29種の覚醒：それぞれの力が、★５で着けているときだけ、決めたとおりに働く
const a=require('node:assert/strict'),{randomInt:r}=require('node:crypto')
const m=require('./model'),g=require('./gear'),b=require('./battle'),c=require('./cycle'),d=require('./debt'),st=require('./stickers')
const make=(set=[],x={},lv=5)=>{const s=d.init(b.init(g.init({...m.fresh(),total:1e9,nextRank:1,wins:[1,1,1]})));for(const id of set){s.levels[id]=lv;s.outfits[0][g.items.find(i=>i.id===id).slot]=id}return Object.assign(s,x)}
const miss={faces:[0,1,2],value:0},near=(v,x,e,t)=>a(Math.abs(v-x)<=e,t+' '+v)
const got=(s,id)=>(s.perks||[]).filter(p=>p.id===id)
// くさをくれるもの。★４では何も起きない
const gives=(id,x,n,f)=>{for(const lv of [4,5]){const s=make([id],structuredClone(x),lv),h=s.grass;f(s);a.equal(s.grass-h,lv===5?n:0,id+lv);a.equal(got(s,id).length,lv===5?1:0,id)}}
gives('acorn',{nuts:19},150,s=>c.complete(s,miss,()=>1));gives('sunflower',{phase:0},120,s=>c.complete(s,{...miss,phase:2},()=>1))
gives('coral',{},1000,s=>c.complete(s,miss,n=>n===150?0:1))
gives('pearl',{run:3,fight:{id:2,status:'lost'}},800,s=>c.complete(s,{...miss,run:3},()=>1))
gives('fox',{brew:{ripe:true,real:false}},200,s=>a(c.open(s)));gives('fox',{brew:{step:2,end:2,total:4,fade:true}},200,s=>c.complete(s,miss,()=>1))
gives('wheat',{notice:'curtain',back:1,atTotal:5230,judge:{win:false}},523,s=>c.reveal(s))
{const s=make(['fox'],{brew:{ripe:true,real:true}});c.open(s);a.equal(s.notice,'cz');a.equal(got(s,'fox').length,0,'本物なら出ない')}
// 扇：火がひとつ残り、つぎのATが灯ろう１つから始まる。１度きり
{const s=make(['uchiwa'],{notice:'curtain',back:1,lamps:2,judge:{win:false}});c.reveal(s);a(s.ember);a.equal(s.lamps,0);for(const n of [1,0]){s.brew={ripe:true,real:true,direct:true};c.open(s);a.equal(s.lamps,n)}
 const t=make(['uchiwa'],{notice:'curtain',back:1,lamps:0,judge:{win:false}});c.reveal(t);a(!t.ember,'ともっていなければ残らない')}
// 花笠：４回転
for(const [set,n] of [[[],3],[['flowerhat'],4]]){const s=make(set,{notice:'curtain',back:1,lamps:0,judge:{win:true,games:5,rush:true}});c.reveal(s);a.equal(s.rush,n)}
// りんご飴：チェリーの上乗せ 1.5倍
{const rate=sweet=>{let n=0;for(let i=0;i<60000;i++)n+=c.boosts(r,false,false,false,sweet).cherry.length>0;return n/600};near(rate(true)/rate(false),1.5,.22,'りんご飴')}
// 前兆：青い鳥は直行1.5倍、うさぎは350回転で天井、貝の音は本物だけ
{const direct=set=>{let n=0;const s=make(set);for(let i=0;i<30000;i++){s.reserved=true;s.brew=null;c.complete(s,miss,r);n+=s.brew.direct}return n/300};near(direct(['feather'])/direct([]),1.5,.2,'青い鳥')}
for(const [set,ok] of [[[],false],[['bunny'],true]]){const s=make(set,{drought:349});c.complete(s,miss,n=>n-1);a.equal(!!s.brew,ok);a.equal(got(s,'bunny').length,+ok);a(!s.leap)}
{const s=make(['conch']);let n=0;for(let i=0;i<4000;i++){s.brew=null;s.fight=null;s.reserved=i%2===0;s.drought=0;c.complete(s,miss,r);if(s.brew){if(s.brew.echo){n++;a(s.brew.real)}}}near(n/2000,.5,.06,'貝')}
{const nights=set=>{let n=0;const s=make(set);for(let i=0;i<30000;i++){Object.assign(s,{phase:2,age:3});m.play(s,r);n+=s.pending.next.phase===0;s.pending=null}return n/300};near(nights(['morning'])/nights([]),.5,.06,'すみれ')}
// リール：５回外れたら、つぎは必ずそろう。毛糸帽は２つ揃いから変わる
{const s=make(['hood']);for(let i=0;i<5;i++){s.pending={...miss,hero:0};m.finish(s,r);s.fight=null}a.equal(s.slump,5);m.play(s,r);a.equal(new Set(s.pending.faces).size,1);a.equal(s.pending.turn.by,'hood');m.finish(s,r);a.equal(s.slump,0)
 const t=make([],{slump:9});let same=0;for(let i=0;i<400;i++){m.play(t,r);same+=new Set(t.pending.faces).size===1;t.pending=null}a(same<150)}
{const s=make(['earflap']);let n=0;for(let i=0;i<30000;i++){m.play(s,r);const p=s.pending;if(p.turn?.by==='earflap'){n++;a.equal(new Set(p.turn.from).size,2);a.equal(new Set(p.faces).size,1);a.equal(p.turn.from[0],p.faces[0]);a.equal(p.turn.from[2],p.faces[2])}s.pending=null}near(n/300,1.5,.35,'毛糸帽')}
{const s=make(['mill'],{extra:0});const before=m.stock(s);c.complete(s,miss,n=>n===20?0:1);a.equal(m.stock(s),before+1)}
{const s=make(['lantern'],{phase:2}),t=make([],{phase:2});s.outfits[0]=[null,null,'lantern'];let n=0;const seq=k=>{let i=0;return x=>(i++===0?50:1)%x};m.play(s,seq());m.play(t,seq());a(s.pending.lit);a.equal(s.pending.value,Math.ceil((t.pending.value+s.pending.bonus)*1.5));const day=make(['lantern'],{phase:0});m.play(day,seq());a(!day.pending.lit)}
// 戦い
const cz=(set,x={})=>{const s=make(set);b.enterCZ(s);Object.assign(s.fight,x);return s},hit=(s,p={})=>b.resolve(s,{run:s.run,hero:0,faces:[0,1,2],atk:10,def:0,value:0,...p})
{const s=cz(['knit']);hit(s);a(s.fight.shield);a.equal(s.fight.hp,b.max);hit(s);a(!s.fight.shield);a(s.fight.hp<b.max,'ふせぐのは１回だけ')}
{const s=cz(['shell'],{hp:20}),t=cz([],{hp:20});hit(s);hit(t);a.equal(s.fight.hp-t.fight.hp,3)}
{const s=cz(['blade']);hit(s);a(!s.fight.special);hit(s);a(s.fight.special,'２回目で必殺技')}
{const s=cz(['anchor'],{left:9999}),t=cz([],{left:9999});for(const x of [s,t])hit(x,{faces:[1,1,1]});a.equal(s.fight.damage,t.fight.damage*2);hit(s);a(!s.fight.heavy)}
for(const [set,n] of [[[],8],[['snowstaff'],9]]){const s=cz(set,{left:1e6});let k=0;while(b.active(s)){s.fight.hp=b.max;hit(s);k++}a.equal(k,n);a.equal(s.fight.status,'lost')}
{const rate=set=>{let n=0;const s=cz(set);for(let i=0;i<30000;i++){m.play(s,r);n+=s.pending.guts;s.pending=null}return n/300};near(rate(['goldfish'])-rate([]),8,1.6,'金魚')}
{const win=set=>{const s=make(set);s.run=1;s.fight={id:0,tier:1,elite:0,hp:40,left:1,status:'active',turn:0,gauge:[0,0,0]};hit(s);return s.fight.reward};a.equal(win(['leafsword']),win([])*2)}
// 集めもの・返済
{const dust=set=>{const s=make(set);s.stones[0]={rank:4,plus:0};g.drop(s,{id:0},()=>0);return s.dust};a.equal(dust(['pinecone']),dust([])*2)}
for(const [set,n] of [[[],2],[['clover'],3]])a.equal(d.gift(make(set,{packs:1}),r).got.length,n)
{const s=make(['captain'],{clock:d.period});a(!d.due(s));a.equal(d.left(s),20);for(let i=0;i<40;i++)d.tick(s);a(d.due(s));s.levels.captain=4;a(d.due(s))}
// 夜逃げで、持ち越しの火や連敗は消える
{const s=make([],{ember:true,slump:4,clock:d.period,grass:0});a.equal(d.collect(s,r).type,'flee');a(!s.ember&&!s.slump)}
console.log('perks OK')
