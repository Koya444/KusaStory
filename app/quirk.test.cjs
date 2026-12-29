const a=require('node:assert/strict'),q=require('./quirk')
const make=(o={},x={})=>({spins:10,brew:{real:true,step:1,total:3,end:3,direct:false,fade:false,ripe:false,...o},...x})
const at=(...n)=>max=>Math.min(max-1,n.length?n.shift():max-1)
// ハッと起きるのは、答えまで続く前兆だけ
let s=make();a.deepEqual(q.step(s,at(45)),{type:'nod'});s.spins++;s.brew.step=2;a.equal(q.step(s,at(45)),null);s.spins++;s.brew.step=3;a.deepEqual(q.step(s,at()),{type:'wake'});a.equal(s.nod,null)
s=make({real:false,fade:true});a.equal(q.step(s,at(10)).type,'nod');s.spins+=2;a.equal(q.step(s,at()).type,'snooze','消える前兆では起きない')
s={spins:5};a.equal(q.step(s,at(0)).type,'nod');s.spins+=2;a.equal(q.step(s,at()).type,'snooze','何もないときは起きない')
// 金の住人は本物だけ、ちゅっはATだけ
for(let n=0;n<100;n++)for(const o of [{real:false},{real:false,fade:true}]){const t=q.step(make(o),at(n));a(!t||t.type!=='gold'&&t.type!=='kiss')}
for(let n=0;n<100;n++){const x=make();q.step(x,at(n));a.notEqual(x.brew.quirk,'kiss')}
s=make({direct:true});a.equal(q.step(s,at(0,1)),null);a.equal(s.brew.kiss,3);s.brew.step=2;a.equal(q.step(s,at()),null);s.brew.step=3;a.equal(q.step(s,at()).type,'kiss');a.equal(q.step(s,at()),null,'一度だけ')
// 物語のしるしや、ほかの場面とは重ねない。演出控えめでは出ない
a.equal(q.step(make({sign:'kappa'}),at(45)),null);for(const x of [{at:3},{back:2},{omen:{}},{notice:'cz'},{fight:{status:'active'}}]){s=make({},{nod:{until:99},...x});a.equal(q.step(s,at(45)),null);a.equal(s.nod,null)}
// つぼみ：CZで金、ATで虹、外れなら引っこむ
s=make({},{notice:''});a.equal(q.step(s,at(0)),null);a.equal(s.pod,'bud');a.equal(q.pod(s),'')
s.brew=null;s.notice='cz';s.fight={status:'active'};a.equal(q.pod(s),'gold');s.notice='';a.equal(q.pod(s),'','同じ戦いの間は待つ');a.equal(s.pod,'gold')
s.fight.status='won';s.notice='at';a.equal(q.pod(s),'best');a.equal(s.pod,'');a.equal(q.pod(s),'')
s={pod:'gold',notice:'failed',fight:{status:'lost'}};a.equal(q.pod(s),'');a.equal(s.pod,'')
s={pod:'bud',brew:null,notice:''};a.equal(q.pod(s),'shut')
s=make({},{quiet:true});q.step(s,at(0));a.equal(s.pod,'bud');s=make({},{quiet:true});a.equal(q.step(s,at(50)),null);a.equal(s.nod,undefined)
console.log('quirk OK')
