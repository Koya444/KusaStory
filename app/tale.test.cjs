const a=require('node:assert/strict'),t=require('./tale'),c=require('./cycle')
const make=(o={},x={})=>t.init({brew:{real:true,step:1,direct:false,top:2,ripe:false,...o},...x}),zero=()=>0
// ガセでも、ふつうの話は出て外れる。最終話だけは、ガセには絶対に出ない。演出控えめなら出ない
let s=make({real:false});t.cast(s,zero);a.equal(s.brew.tale,'kappa1');s.brew.ripe=true;a.equal(t.tell(s,1).end,'miss');c.open(s);a.equal(s.notice,'')
s=make({real:false,fade:true});t.cast(s,zero);a.deepEqual([s.brew.tale,s.brew.sign],['','kappa'],'消える前兆は、しるしだけ')
s=make({real:false},{tale:{seen:{kappa1:1,kappa2:1,kappa3:1},given:{}}});t.cast(s,zero,4,true);a.equal(s.brew.tale,'');a.equal(s.brew.direct,false)
s=make({},{quiet:true});t.cast(s,zero);a.equal(s.brew.tale,'')
// 順番どおりに進む。最終話の前まではATに引き上げない
const seen=[]
for(let i=0;i<4;i++){
 s=make({},{tale:{seen:Object.fromEntries(seen.map(x=>[x,1])),given:{}}});t.cast(s,zero);seen.push(s.brew.tale)
 a.equal(s.brew.direct,i===3);a.equal(t.tell(s,1),null,'答えの直前まで出ない');s.brew.ripe=true
 const x=t.tell(s,20261227);a.deepEqual([x.id,x.end],['kappa'+(i+1),i===3?'sure':'hit']);a.equal(s.tale.seen[x.id],20261227);a.equal(t.tell(s,1),null,'一度きり')
}
c.open(s);a.equal(s.notice,'at','最終話はAT確定')
// ATへの引き上げは一度だけ。見のがしても、自然に当たったATで見られる
s=make({},{tale:{seen:{kappa1:1,kappa2:1,kappa3:1},given:{kappa4:1}}});t.cast(s,zero);a.equal(s.brew.tale,'');a(!s.brew.direct)
s=make({direct:true},{tale:{seen:{kappa1:1,kappa2:1,kappa3:1},given:{kappa4:1}}});t.cast(s,zero);a.equal(s.brew.tale,'kappa4')
// 結果は、出なかったときに変えない
s=make();t.cast(s,()=>99);a.equal(s.brew.tale,'');a(!s.brew.direct);t.cast(s,zero);a.equal(s.brew.tale,'','引き直さない')
// トンは手がかりしだい。気づく日が来たら、つぎの本物で必ず
s=make();a.deepEqual(t.next(s,0,false),['kappa1']);a.deepEqual(t.next(s,2,false),['kappa1','ton1'])
t.cast(s,()=>99>1?0:0,4,true);a.equal(s.brew.tale,'ton4');a(s.brew.direct)
// 全部見たあとは、AT確定のときだけ、たまに
const all={tale:{seen:Object.fromEntries(t.ids.map(x=>[x,1])),given:{}}}
s=make({},structuredClone(all));t.cast(s,zero,5);a.equal(s.brew.tale,'');s=make({real:false},structuredClone(all));t.cast(s,zero,5);a.equal(s.brew.tale,'');s=make({direct:true},structuredClone(all));t.cast(s,zero,5);a(s.brew.tale&&s.brew.tale!=='ton4')
a(t.ids.every(id=>t.lasts(id)>5000&&t.lasts(id)<20000));a(t.ids.every(id=>id==='ton4'||t.lines[id].length))
// 前の版でトンに気づいていても、１〜３話は見られる
s=make({},{ton:{met:true}});a.equal(s.tale.seen.ton4,1);a.deepEqual(t.next(s,5,false),['kappa1','ton1'])
console.log('tale OK')
