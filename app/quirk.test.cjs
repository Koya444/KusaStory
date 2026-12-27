const a=require('node:assert/strict'),q=require('./quirk')
const make=(o={},x={})=>({spins:10,brew:{real:true,step:1,total:3,end:3,direct:false,fade:false,ripe:false,...o},...x})
const at=(...n)=>max=>Math.min(max-1,n.length?n.shift():max-1)
// ハッと起きるのは、答えまで続く前兆だけ
let s=make();a.deepEqual(q.step(s,at(0)),{type:'nod'});s.spins++;s.brew.step=2;a.equal(q.step(s,at(0)),null);s.spins++;s.brew.step=3;a.deepEqual(q.step(s,at()),{type:'wake'});a.equal(s.nod,null)
s=make({real:false,fade:true});a.equal(q.step(s,at(0)).type,'nod');s.spins+=2;a.equal(q.step(s,at()).type,'snooze','消える前兆では起きない')
s={spins:5};a.equal(q.step(s,at(0)).type,'nod');s.spins+=2;a.equal(q.step(s,at()).type,'snooze','何もないときは起きない')
// 金の住人は本物だけ、ちゅっはATだけ
for(let n=0;n<100;n++)for(const o of [{real:false},{real:false,fade:true}]){const t=q.step(make(o),at(n));a(!t||t.type!=='gold'&&t.type!=='kiss')}
for(let n=0;n<100;n++){const x=make();q.step(x,at(n));a.notEqual(x.brew.quirk,'kiss')}
s=make({direct:true});a.equal(q.step(s,at(0,1)),null);a.equal(s.brew.kiss,3);s.brew.step=2;a.equal(q.step(s,at()),null);s.brew.step=3;a.equal(q.step(s,at()).type,'kiss');a.equal(q.step(s,at()),null,'一度だけ')
// 物語のしるしや、ほかの場面とは重ねない。演出控えめでは出ない
a.equal(q.step(make({sign:'kappa'}),at(0)),null);for(const x of [{at:3},{back:2},{omen:{}},{notice:'cz'},{quiet:true},{fight:{status:'active'}}]){s=make({},{nod:{until:99},...x});a.equal(q.step(s,at(0)),null);a.equal(s.nod,null)}
console.log('quirk OK')
