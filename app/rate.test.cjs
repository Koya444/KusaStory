// くさ回しのレート：代金ももらえるくさも同じ倍率。台は別々で、切り替えても得をしない
const a=require('node:assert/strict'),{randomInt:r}=require('node:crypto')
const m=require('./model'),g=require('./gear'),b=require('./battle'),c=require('./cycle'),d=require('./debt')
const make=(x={},set=[])=>{const s=d.init(b.init(g.init({...m.fresh(),grass:1e6,total:1e6})));for(const id of set){s.levels[id]=5;s.outfits[0][g.items.find(i=>i.id===id).slot]=id}return Object.assign(s,x)}
const miss={faces:[0,1,2],value:0},one=d.price(make())
for(const k of d.rates)a.equal(d.price(make({rate:k})),Math.ceil(one*k))
a.equal(d.price(make({rate:99})),one,'知らないレートは１倍');a.equal(d.price(make({rate:NaN})),one)
// 押すたびに 1→2→4→½→1。くさ回し中は払えないレートを飛ばす
{const s=make(),seen=[];for(let i=0;i<4;i++){a(d.shift(s));seen.push(s.rate)}a.deepEqual(seen,[2,4,.5,1])
 s.grass=Math.ceil(one*2.5);s.burn={from:s.grass,floor:0,goal:null,spins:0};d.shift(s);a.equal(s.rate,2);d.shift(s);a.equal(s.rate,.5)}
// 台ごとにハマり・夜・おまけを覚えている
{const s=make({drought:300,phase:2,age:3,nuts:19,slump:4,reserved:true});a(d.sit(s,4));a.equal(s.seat,4);a(!s.drought&&!s.phase&&!s.nuts&&!s.slump&&!s.reserved)
 s.drought=7;a(d.sit(s,1));a.deepEqual([s.drought,s.phase,s.age,s.nuts,s.slump,s.reserved],[300,2,3,19,4,true]);d.sit(s,4);a.equal(s.drought,7);a(!d.sit(s,4))}
// 勝負の途中では席を立てず、代金も元のレートのまま
for(const x of [{at:3},{back:1},{brew:{step:1}},{fight:{status:'active'}}]){const s=make({seat:4,rate:.5,...x});a(!d.sit(s,.5));a.equal(d.price(s),one*4)}
// くさ回しを止めても、決着までは払い続ける。１倍の台はストックへ戻る
{const s=make({seat:4,rate:1,brew:{step:1}}),h=s.grass;a(d.bound(s));a(d.fuel(s));a.equal(h-s.grass,one*4);s.brew=null;a(!d.bound(s));a(!d.fuel(s));a(!d.bound(make({brew:{step:1}})))
 const t=make({seat:4,at:5}),q=t.grass;a(d.fuel(t));a.equal(t.grass,q,'AT中は無料')}
// もらえるくさ：同じ出目なら、ちょうど倍率ぶん
for(const k of [.5,2,4])for(let i=0;i<300;i++){const q=[];const rec=n=>{const v=r(n);q.push(v);return v};const s=make(),t=make({seat:k});m.play(s,rec);let j=0;m.play(t,()=>q[j++]);a.equal(t.pending.value,Math.round(s.pending.value*k))}
{const s=make({seat:4,spins:9});g.give(s,'acorn');a.equal(s.grass,1e6);s.levels.acorn=5;s.outfits[0][0]='acorn';g.give(s,'acorn');a.equal(s.grass,1e6+600)}
// 風車のおまけは、その台の１回ぶん
{const s=make({seat:4,rate:4},['mill']),e=s.extra;c.complete(s,miss,n=>n===20?0:1);a.equal(s.extra,e);a(s.gratis);s.burn={from:0,floor:0,goal:null,spins:0};s.brew=null;const h=s.grass;a(d.fuel(s));a.equal(s.grass,h);a(!s.gratis);d.fuel(s);a.equal(h-s.grass,d.price(s))}
// 最後の勝負では、払えるレートまで下げてねばる
{const s=make({rate:4,trips:1,grass:one*3,stand:true,clock:d.period,dun:3});const x=d.collect(s,r);a.equal(x.type,'stand');a.equal(s.rate,2);d.fuel(s);d.fuel(s);a.equal(s.grass,0);a.equal(s.rate,1)}
{const s=make({rate:4,seat:4,seats:{1:{drought:9}},grass:0,clock:d.period});a.equal(d.collect(s,r).type,'flee');a(!s.seat&&!s.seats)}
console.log('rate OK')
