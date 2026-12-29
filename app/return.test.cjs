// 継続ジャッジ：１セット終わるたびに３回転。答えは始まりに決まり、最後のクリックまで伏せる
const a=require('node:assert/strict'),m=require('./model'),c=require('./cycle'),{randomInt:r}=require('node:crypto')
const fresh=x=>({...m.fresh(),total:1e8,at:1,atTotal:0,lamps:0,...x}),reload=s=>JSON.parse(JSON.stringify(s))
function spin(s,faces=[0,1,2]){a(m.play(s,n=>n-1));s.pending.faces=faces;s=reload(s);const p=s.pending;a(m.finish(s));c.complete(s,p,n=>n-1);return s}
// ３回転のあとで幕がおり、開くまで回らない。途中で保存しても答えは同じ
for(const win of [true,false])for(const lamps of [0,1,2]){
 let s=spin(fresh({lamps}));a.deepEqual([s.at,s.back,s.notice],[0,3,'end']);Object.assign(s.judge,{win,games:8,rush:false})
 for(const left of [2,1]){s=spin(s);a.equal(s.back,left);a.equal(s.judge.win,win)}
 s=spin(s);a.equal(s.notice,'curtain');a(!s.at&&!m.play(s));s=reload(s);a(c.reveal(s));a(!c.reveal(s))
 a.deepEqual([s.at,s.back,s.lamps,s.upper||false,s.risen||false,s.notice,s.judge],win?[8,0,lamps+1,lamps===2,lamps===2,'return',undefined]:[0,0,0,false,false,'over',undefined])
}
// 天穹草原では、灯ろうは３つのまま。終わると消える
{const s=fresh({at:0,upper:true,lamps:3,back:1,notice:'curtain',judge:{win:true,games:5}});c.reveal(s);a(s.upper&&!s.risen);a.equal(s.lamps,3)
 Object.assign(s,{at:0,back:1,notice:'curtain',judge:{win:false}});c.reveal(s);a(!s.upper);a.equal(s.lamps,0)}
// 777が出れば、はずれの答えも継続にひっくり返り、豊穣ラッシュがつく
{let s=spin(fresh());Object.assign(s.judge,{win:false,rush:false});s=spin(s,[4,4,4]);a(s.judge.win&&s.judge.rush);s=spin(spin(s));c.reveal(s);a.equal(s.rush,3)}
// 継続率は設定どおり、天穹草原では高い。熱い見た目ほど当たり、静かなままでも当たる
const N=60000,seen=[[0,0],[0,0],[0,0]],rate=x=>{let n=0;for(let i=0;i<N;i++){const j=c.trial(x,r);n+=j.win;if(!x.upper){seen[j.tone][0]++;seen[j.tone][1]+=j.win}}return n/N*100}
let before=0;for(const level of [1,2,3,4,5,6]){const k=rate({daily:{level}});a(k>before,level+' '+k);before=k}
a(before>65&&before<69);a(Math.abs(rate({upper:true})-c.tune.sky)<1.2)
const [calm,warm,hot]=seen.map(([n,w])=>w/n);a(calm>.3&&calm<.55&&warm>calm+.1&&hot>warm+.1&&hot<1,[calm,warm,hot].join())
a.equal(c.tune.sets.reduce((n,[,w])=>n+w,0),1000)
// ジャッジの間は、普段の予告が割り込まない
for(let i=0;i<4000;i++){const s=fresh({at:0,back:2,judge:{win:true,tone:0,games:5}});m.play(s,r);a(!s.pending.cue&&!s.pending.from&&!s.pending.decoy)}
// v0.45のセーブ：残照の途中、答え待ち、天穹草原
{let s=c.adopt({back:5,pending:{backRoll:3,rescue:false}},r);a.equal(s.back,3);a(s.judge);a.equal(s.pending.back,3);a(!('backRoll' in s.pending));a.equal(s.lamps,0)
 for(const n of [0,6]){s=c.adopt({back:1,notice:'curtain',returnGames:n},r);a.equal(s.judge.win,n>0);c.reveal(s);a.equal(s.at||0,n)}
 a.equal(c.adopt({at:9,upper:true},r).lamps,3);s=c.adopt({at:9},r);a(!s.judge)}
console.log('judge, lamps, upgrade, rates and old saves OK')
