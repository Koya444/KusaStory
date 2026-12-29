// node return-sim.js [回数] ATが何セット続き、灯ろうが何個ともるかを設定ごとに数える（黄金獣と装備なし）
const m=require('./model'),c=require('./cycle'),{randomInt:draw}=require('node:crypto')
const N=+process.argv[2]||4000
for(let level=1;level<=6;level++){
 let sets=0,sky=0,spins=0;const lamps=[0,0,0,0]
 for(let i=0;i<N;i++){
  const s={...m.fresh(),total:1e8,at:c.games,atTotal:0,lamps:0,challenged:true,daily:{level}};let top=0
  sets++
  while(s.at||s.back){
   m.play(s,draw);const p=s.pending;m.finish(s);c.complete(s,p,draw);spins++
   if(c.reveal(s)&&s.at){sets++;top=Math.max(top,s.lamps)}
  }
  lamps[top]++;if(top===3)sky++
 }
 console.log('設定'+level,'平均',(sets/N).toFixed(2)+'セット',(spins/N).toFixed(0)+'回転','灯ろう 0〜3個',lamps.map(n=>(n/N*100).toFixed(1)+'%').join(' '))
}
