const a=require('assert/strict'),g=require('./garden'),day=new Date(2026,11,24),next=new Date(2026,11,25)
const zero=()=>0,seq=(...n)=>max=>Math.min(max-1,n.length?n.shift():0)
let seed=7;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/2147483648*n)}
a.equal(g.names.length,g.towns*4);a.equal(new Set(g.names).size,20)
// はじめての人は、６回転めにその日の花が咲く
let s=g.init({spins:0,far:1,town:1},rnd,day);a.equal(s.garden.total,0)
s.spins=5;a.equal(g.step(s,rnd,false,day),null)
s.spins=6;a.equal(g.step(s,rnd,true,day),null,'にぎやかな場面の間は待つ')
let x=g.step(s,rnd,false,day);a(x.daily&&x.isNew);a.equal(s.garden.days,1);a.equal(s.garden.total,1)
// つぎは30〜50回転あと。同じ日のうちは、町の花
s.spins=s.garden.next-1;a.equal(g.step(s,rnd,false,day),null);a(s.garden.next>=36&&s.garden.next<=56)
s.spins++;s.town=3;x=g.step(s,rnd,false,day);a(!x.daily);a.equal(Math.floor(x.id/4),2)
// 日が変わると、まだ持っていない花がひとつ。来たことのない町の花は出ない
s.spins=s.garden.next;x=g.step(s,rnd,false,next);a(x.daily&&x.isNew&&x.id<4);a.equal(s.garden.days,2)
// 種類がそろっていても、毎日の花はもらえる
for(const id of [0,1,2,3])s.garden.kinds[id]??=1
s.spins=s.garden.next;x=g.step(s,rnd,false,new Date(2026,11,26));a(x.daily&&!x.isNew&&g.rare(x.id)>=2)
// めずらしさの割合
const n=[0,0,0,0];s=g.init({spins:0,town:1},rnd,day);s.garden.day=20261224
for(let i=0;i<10000;i++){s.spins=s.garden.next;n[g.step(s,rnd,false,day).id]++}
a(n[0]>4100&&n[0]<4700&&n[3]>180&&n[3]<430,String(n));a.equal(s.garden.field.length,300);a.equal(s.garden.total,10000)
// 前から遊んでいる人は、歩いたぶんが咲いている。読み直しても変わらない
s=g.init({spins:4464,far:3,town:2},rnd,day);a.equal(s.garden.total,100);a(Object.keys(s.garden.kinds).every(id=>id<12))
const kept=JSON.stringify(s);a.equal(JSON.stringify(g.init(JSON.parse(kept),rnd,next)),kept)
// 夜逃げをしても、花畑はなくならない
const debt=require('./debt'),f=require('./gear').init({...require('./model').fresh(),spins:900,town:2,far:2,dun:1,garden:JSON.parse(kept).garden})
debt.init(f);const before=JSON.stringify(f.garden),flights=f.flights;f.clock=200;f.grass=0;f.stood=true
for(let i=0;i<3&&f.flights===flights;i++)debt.collect(f,()=>0)
a.equal(f.flights,flights+1);a.equal(JSON.stringify(f.garden),before)
// 当たりの花は、ふつうに歩いていても出ない。まだ持っていないものから咲く
a.equal(g.stars.length,10);a.equal(new Set(g.all).size,30);a(Object.keys(JSON.parse(kept).garden.kinds).every(id=>id<20))
const old=JSON.parse(kept);delete old.garden.stars;g.init(old,rnd,next);a.deepEqual(old.garden.stars,[])
const c0=g.count(old);for(let i=0;i<6;i++){const x=g.bloom(old,false,rnd,day);a(x.isNew&&x.id>=20&&x.id<26)}a(!g.bloom(old,false,rnd,day).isNew)
for(let i=0;i<3;i++){const x=g.bloom(old,true,rnd,day);a(x.isNew&&x.id>=26&&x.id!==g.night)}a(!g.bloom(old,true,rnd,day).isNew,'月下美人は夜だけ')
old.phase=2;x=g.bloom(old,true,rnd,day);a(x.isNew&&x.id===g.night);a.equal(g.count(old),c0+12);a.equal(old.garden.total,JSON.parse(kept).garden.total,'ふつうの花の場所は動かない')
// できごとで咲く花。１日１回、町は選ばない。間かくを待たずに咲く
s=g.init({spins:0,far:1,town:1},rnd,day);s.garden.day=20261224;s.garden.next=500;s.spins=100
g.cue(s,'paid',day);g.cue(s,'paid',day);a.deepEqual(s.garden.wish,[13]);a.equal(g.step(s,rnd,true,day),null)
x=g.step(s,rnd,false,day);a(x.id===13&&x.cued&&x.isNew);a.equal(g.step(s,rnd,false,day),null);g.cue(s,'paid',next);a.deepEqual(s.garden.wish,[13])
// 花かんむり：そろったらすぐ。前からそろっていた分は１日ひとつ
a.equal(g.wreath(s,false,day),null);for(const id of g.sets[1])s.garden.kinds[id]=1
a.equal(g.wreath(s,true,day),null);a.deepEqual(g.wreath(s,false,day),{type:'wreath',n:1});a.equal(s.garden.wear,1);a.equal(g.wreath(s,false,day),null)
a(g.wear(s,1));a.equal(s.garden.wear,null);a(g.wear(s,1));a.equal(s.garden.wear,1);a(!g.wear(s,2))
const full={spins:9,far:5,garden:{field:[],kinds:Object.fromEntries(Array.from({length:20},(_,i)=>[i,1])),first:{},total:20,days:1,day:0,next:0}}
g.init(full,rnd,day);a.equal(full.garden.owed.length,5);a.equal(g.wreath(full,false,day).n,0);a.equal(g.wreath(full,false,day),null);a.equal(g.wreath(full,false,next).n,1)
for(let i=20;i<30;i++)full.garden.kinds[i]=1;a.equal(g.wreath(full,false,next).n,5,'新しくそろった分は、その日のうちに')
console.log('garden OK')
