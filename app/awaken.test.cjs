// 装備覚醒：★５で着けている品だけが効き、当たり方は決めた割合どおり。夜逃げしても証は残る
const a=require('node:assert/strict'),{randomInt:r}=require('node:crypto')
const m=require('./model'),g=require('./gear'),b=require('./battle'),c=require('./cycle'),d=require('./debt'),reels=require('./reels')
const make=(set=[],lv=5,x={})=>{const s=d.init(b.init(g.init({...m.fresh(),total:1e9,nextRank:1,wins:[1,1,1]})));for(const id of set){s.levels[id]=lv;s.outfits[0][g.items.find(i=>i.id===id).slot]=id}return Object.assign(s,x)}
for(const id in g.skills){a(g.items.some(i=>i.id===id),id);a(g.awake(make([id]),id));a(!g.awake(make([id],4),id));const off=make([id]);off.hero=1;a(!g.awake(off,id),'着けていない相棒には効かない')}
a.deepEqual(Object.keys(g.skills).sort(),g.items.map(i=>i.id).sort(),"42種すべてに力がある")
// ★５になると証が残り、夜逃げしても消えない
{const s=make(['bow'],4,{grass:1e6});a(g.change(s,{type:'up',id:'bow',lv:4,hero:0}));a(s.medals.bow);s.grass=0;s.clock=d.period;s.stand=false;const x=d.collect(s,r);a.equal(x.type,'flee');a(s.medals.bow)
 const old=g.init({...m.fresh(),levels:{moon:5,cap:4}});a.deepEqual(old.medals,{moon:true})}
// 覚醒していなければ、くじを１つも余計に引かない
{const s=make(['rainbow','dewdrop'],4);a.equal(g.turn(s,()=>a.fail()),null)}
// 777の割合：普段の約2%に、弓は+0.6、しずくは+0.4、共鳴で+2（合計２倍）。戦闘中とATでは変わらない
const rate=(set,x={},N=60000)=>{let n=0,turned=0;for(let i=0;i<N;i++){const s=make(set,5,structuredClone(x));m.play(s,r);if(s.pending.faces.every(f=>f===4))n++;if(s.pending.turn){turned++;const p=s.pending;if(p.turn.hit){a.deepEqual(reels.shown(p,1200),p.turn.from);a.deepEqual(reels.shown(p,2600),p.faces);a(!p.turn.from.every(f=>f===p.turn.from[0]))}else a.deepEqual(reels.shown(p,1200),p.faces);a(!p.decoy&&!p.mode&&!p.cue)}}return [n/N*100,turned/N*100]}
const near=(v,x,e,t)=>a(Math.abs(v-x)<e,t+' '+v)
near(rate(['rainbow'])[0],2.6,.35,'弓');near(rate(['dewdrop'])[0],2.4,.35,'しずく');near(rate(['rainbow','dewdrop'])[0],4,.45,'共鳴')
{const at=rate(['rainbow','dewdrop'],{at:9},20000);a.equal(at[1],0,'AT中は書きかえない')}
{const s=make(['rainbow','dewdrop']);b.enterCZ(s);for(let i=0;i<300;i++){const t=structuredClone(s);m.play(t,r);a(!t.pending.turn)}}
{const s=make(['rainbow'],5,{quiet:true});for(let i=0;i<3000;i++){const t=structuredClone(s);m.play(t,r);a(!t.pending.turn,'演出控えめでは、止まり方を変えない')}}
// リボン：継続率が５％ぶん上がる
{const hit=set=>{let n=0;const s=make(set);for(let i=0;i<60000;i++)n+=c.trial(s,r).win;return n/600};const k=hit(['bow'])-hit([]);a(k>3.7&&k<6.3,'継続 '+k)}
// 王冠：CZの始まりに１割。氷：反撃を止める
{const s=make(['crown'],5,{brew:{ripe:true,real:true,direct:false}});const t=make([],5,{brew:{ripe:true,real:true,direct:false}});c.open(s);c.open(t);a.equal(s.fight.left+s.fight.struck,t.fight.left);a.equal(s.fight.struck,Math.ceil(t.fight.left*.1))}
{const s=make(['icicle']);b.enterCZ(s);s.pending={run:s.run,faces:[0,1,2],atk:5,def:0,hero:0,ice:true,value:0};b.resolve(s,s.pending);a(s.fight.iced);a.equal(s.fight.hp,b.max)}
// 鈴：消えるはずの前兆が、本物になって最後まで進む
{const s=make(['bell'],5,{brew:{step:2,end:2,total:4,top:2,grade:1,real:false,direct:false,fade:true,ring:true,ripe:false}});const p={faces:[0,1,2],value:0};s.spins=7;c.complete(s,p,()=>1);a(s.brew.real&&s.brew.rung===7);for(let i=0;i<3&&!s.brew.ripe;i++)c.complete(s,p,()=>1);a(s.brew.ripe);c.open(s);a.equal(s.notice,'cz')}
// へそくり：返済の１割
{const s=make(['bag'],5,{grass:1e5,clock:d.period});const cost=d.bill(s),x=d.collect(s,r);a.equal(x.back,Math.round(cost*.1));a.equal(s.grass,1e5-cost+x.back)}
// ロングフリーズの時間割
{const p={mode:'freeze',long:true},t=reels.long;a.equal(reels.duration(p),t.stops[2]+800);a.equal(reels.mask(p,t.title),0);a(!reels.canStop({...p,hand:true},reels.ice.unlock+50,0));a(t.walk.at(-1)<t.grow[0]&&t.grow.at(-1)<t.still&&t.still<t.title)}
console.log('awaken OK')
