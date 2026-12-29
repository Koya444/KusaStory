'use strict'
const battle=require('./battle')
const daily=require('./daily')
const gear=require('./gear')
const ceiling=450,fakes=45,roam=[16,12,9]
// ATは珍しく、そのぶん１回転の配当が重い
const pay=4
// ATは１セットずつ。終わるたびに３回転の継続ジャッジがあり、続くと灯ろうが１つともる。３つで天穹草原へ
// sets：続いたあとの回転数（1000分率）。sky：天穹草原の継続率。king・cherry・ticket・rush：黄金獣・チェリー上乗せ・ラッシュの分母
const tune={first:10,sets:[[5,750],[8,180],[12,50],[20,15],[50,5]],sky:77,rush:20,king:20,cherry:40,ticket:40,wed:3}
const games=tune.first,trialSpins=3,lampGoal=3
// 残りが rich を超えたら、7は回転ではなく大量のくさで返す（ラッシュ突入のときは別）。稼ぎを変えずに、残りがちゃんと減るようにする
const rich=30,jackpot=2500
const upperCap=50,upperEntry=5,perGame=300
// Converted games pay once, after the final stop determines the symbol.
function exchange(s,games){
 const amount=games*perGame*(s.seat||1)
 s.grass+=amount
 s.atTotal+=amount
 return amount
}
function migrateUpper(s){
 if(!s.upper||s.at<=upperCap)return 0
 const amount=exchange(s,s.at-upperCap)
 s.at=upperCap
 return amount
}
function limitChain(s,before){
 let room=before>rich?0:upperCap-s.at
 const kept=[]
 for(const n of s.chain){
  const accepted=Math.min(n,Math.max(0,room))
  if(accepted)kept.push(accepted)
  room-=accepted
  if(n>accepted)s.converted+=exchange(s,n-accepted)
 }
 s.chain=kept
}
function temper(s,p){
 if(s.upper||s.rush||s.at<=rich)return
 p.boosts.cherry=[]
 if(p.faces[0]===4&&!p.rushHit){p.boosts.seven=[];p.value+=jackpot}
}
// Keep the entry draw with the spin, including potential skill-stop triples.
function ticket(p,draw){
 return p.faces[0]===4&&(p.star?draw(p.mode==='freeze'?30:200)<13:draw(p.mode==='freeze'?3:tune.ticket)===0)
}
// 上乗せ。普段は小さく、ごくまれに大きい。１割で次の上乗せが連鎖し、上限はない。[回転数, 重み(1000分率)]
const tables={
 cherry:[[3,750],[5,180],[10,50],[30,15],[50,4],[100,1]],
 seven:[[3,680],[5,230],[10,70],[30,14],[50,4],[100,2]],
 rush:[[2,640],[3,220],[5,100],[10,30],[30,7],[50,2],[100,1]],
 rushTriple:[[3,650],[5,245],[10,80],[30,18],[50,5],[100,2]],
 rushSeven:[[10,560],[30,270],[50,120],[100,50]]
}
function roll(table,draw){
 let n=draw(1000)
 return table.find(([,w])=>(n-=w)<0)[0]
}
// link：三日月の鎌が目ざめていると、つぎにつながりやすい
function chain(table,draw,link){
 const out=[roll(table,draw)]
 while(link?draw(20)<3:draw(10)===0)out.push(roll(table,draw))
 return out
}
// 目押しの結果で変わる分も含めて、回転の始めに全部決めておく
function boosts(draw,rush,upper=false,link=false,sweet=false){
 if(upper&&rush)return {miss:[1],triple:[2],seven:[5]}
 return rush?{miss:chain(tables.rush,draw,link),triple:chain(tables.rushTriple,draw,link),seven:chain(tables.rushSeven,draw,link)}
  :{miss:[],cherry:(sweet?draw(tune.cherry*2)<3:draw(tune.cherry)===0)?chain(tables.cherry,draw,link):[],seven:chain(tables.seven,draw,link)}
}
// 継続ジャッジ。答えと見せ方は、始まりの時点で決まっている
// tone：0静か 1ぬくもり 2熱い。静かなまま続くこともある
const tones={win:[25,70],lose:[55,95]}
function trial(s,draw){
 const keep=(s.upper?tune.sky:daily.rules(s).keep)+(gear.awake(s,'bow')?5:0)
 const win=draw(100)<keep,n=draw(100),[a,b]=tones[win?'win':'lose']
 return {win,tone:n<a?0:n<b?1:2,games:roll(tune.sets,draw),rush:draw(tune.rush)===0}
}
// v0.45までのセーブ。残照の残りはそのまま、答えだけ引きなおす。伏せてあった答えは変えない
function adopt(s,draw){
 s.lamps??=s.upper?lampGoal:0
 if(s.pending&&s.pending.backRoll!==undefined){delete s.pending.backRoll;delete s.pending.rescue;s.pending.back=Math.min(s.back||1,trialSpins)}
 if(s.back&&!s.judge){
  s.back=Math.min(s.back,trialSpins);s.judge=trial(s,draw)
  if(s.returnGames!==undefined)Object.assign(s.judge,{win:s.returnGames>0},s.returnGames?{games:s.returnGames}:{})
 }
 delete s.returnGames
 return s
}
// 祭りの花笠：豊穣ラッシュが１回転ながい
const feast=s=>{s.rush=gear.awake(s,'flowerhat')?4:3;s.rushTotal=0}
function startAT(s){
 s.upper=false;s.challenged=false;s.lamps=s.ember?1:0;delete s.ember;delete s.judge
 s.at=games;s.atTotal=0;s.rush=0;s.rushTotal=0;s.notice='at'
}
function settleAT(s,p,draw){
 const before=s.at
 s.atTotal+=p.value
 const symbol=p.faces.every(v=>v===p.faces[0])?p.faces[0]:-1
 const all=p.boosts??boosts(draw,!!s.rush,s.upper)
 if(s.rush>0)s.chain=symbol===4?all.seven:symbol>=0?all.triple:all.miss
 else{
  s.at--
  s.chain=symbol===4?all.seven:symbol===2?all.cherry:[]
 }
 // 夜店めぐり：チェリーの上乗せを、ポイがもうひとすくい
 if(!s.rush&&symbol===2&&s.chain.length&&gear.duo(s,'stall')&&draw(2)===0){s.chain=[...s.chain,roll(tables.cherry,draw)];(s.perks??=[]).push({id:'stall',at:s.chain.length-1})}
 if(s.upper)limitChain(s,before)
 s.added=s.chain.reduce((a,b)=>a+b,0)
 if(s.rush>0){
  s.rushTotal+=s.added
  s.notice=--s.rush?'add':'rushEnd'
 }else if(s.added){
  s.notice='add'
  if(p.rushHit??ticket(p,draw)){
   feast(s);s.notice='rush'
  }
 }
 s.at+=s.added
 if(s.at&&!s.added&&p.kingHit&&battle.king(s))s.notice='king'
 if(!s.at){s.back=trialSpins;s.judge=trial(s,draw);s.notice='end'}
}
// 前兆。３〜５回転かけて、空の色が育ち、仲間が集まる。結果は始まりの時点で決まっている。
// grade：1青 2緑 3赤 4虹。虹はAT直撃のときだけ。
function begin(real,draw,bird=false){
 const total=3+draw(3),direct=real&&(bird?draw(16)<3:draw(8)===0),n=draw(100)
 const top=direct?(n<35?3:4):real?(n<8?1:n<40?2:3):n<50?1:n<90?2:3
 // ガセの半分は、答えを見る前に静かに消える
 const fade=!real&&draw(2)===0
 return {step:1,total,end:fade?1+draw(total-1):total,real,direct,fade,top,grade:1,ripe:false}
}
function brew(s){
 const b=s.brew
 if(b.step<b.end){
  b.step++
  b.grade=Math.max(1,Math.round(b.top*b.step/b.total))
 }else if(b.ring){
  // 消えるはずの前兆を、鈴が呼びもどす
  Object.assign(b,{ring:false,fade:false,real:true,end:b.total,top:3,rung:s.spins})
 }else if(b.wed){
  // 狐の嫁入り：夜に消えるはずの前兆が、本物に化ける
  Object.assign(b,{wed:false,fade:false,real:true,end:b.total,top:3,wedded:s.spins})
 }else if(b.fade){s.brew=null;gear.give(s,'fox')}
 else b.ripe=true
}
// 前兆の答え。次のクリックで呼ばれる
function open(s){
 const b=s.brew
 if(!b?.ripe)return false
 s.brew=null;s.notice='';s.perks=[]
 if(b.direct){startAT(s);if(b.rabbit)s.perks.push({id:'mochi'})}
 else if(b.real&&battle.enterCZ(s)){
  s.notice='cz'
  if(gear.awake(s,'crown')){const f=s.fight;f.struck=Math.ceil(f.left*.1);f.left-=f.struck}
 }
 if(!s.notice)gear.give(s,'fox')
 return true
}
// 答えを開く。続けば、つぎのセットが始まる
function reveal(s){
 if(s.notice!=='curtain')return false
 const j=s.judge||{win:false}
 s.back=0;delete s.judge
 s.perks=[]
 if(!j.win){
  // 麦穂の槍：ATで稼いだぶんの１割を、まとめて刈り入れる
  if(s.atTotal>0)gear.give(s,'wheat',Math.round(s.atTotal*.1),true)
  // 祭りの扇：最後の火をひとつ守り、つぎのATへ渡す
  if(s.lamps&&gear.awake(s,'uchiwa')){s.ember=true;s.perks.push({id:'uchiwa'})}
  s.lamps=0;s.upper=false;s.notice='over';return true
 }
 s.notice='return'
 s.at=j.games
 if(s.lamps<lampGoal){
  s.lamps++
  s.risen=s.lamps===lampGoal&&!s.upper
  if(s.risen)s.upper=true
  // 黄金獣は、１セットに１度まで。天穹草原には出ない
  s.challenged=s.upper
 }
 if(j.rush)feast(s)
 return true
}
function complete(s,p,draw){
 s.notice='';s.risen=false;s.added=0;s.chain=[];s.converted=0
 // どんぐりの兜：20回転ごと。ATの間も降ってくる
 if(gear.awake(s,'acorn')&&(s.nuts=(s.nuts||0)+1)>=20){s.nuts=0;gear.give(s,'acorn')}
 if(p.back){
  // ジャッジの間の777は、継続に豊穣ラッシュまでつく
  s.judge??=trial(s,draw)
  if(p.faces.every(f=>f===4))Object.assign(s.judge,{win:true,rush:true,tone:2})
  if(s.back>1)s.back--
  else s.notice='curtain'
  return
 }
 // 黄金獣戦の配当だけを計上。残りGと上乗せ抽選は休止。
 if(p.at&&p.run!==undefined&&p.run===s.run&&s.fight?.king){
  s.atTotal+=p.value
  if(s.fight.status==='won'){
   // 倒すと、たてがみの火が灯ろうをひとつともす。３つめなら、そのまま天穹草原へ
   s.lamps=Math.min(lampGoal,(s.lamps||0)+1);feast(s)
   if(s.lamps<lampGoal){s.notice='lamp';return}
   s.upper=true;s.notice='upper'
   s.entryG=Math.min(upperEntry,Math.max(0,upperCap-s.at))
   s.at+=upperEntry
   s.converted=migrateUpper(s)
  }else if(s.fight.status==='lost')s.notice='escape'
  return
 }
 if(p.at){
  settleAT(s,p,draw)
  return
 }
 if(p.run!==undefined&&p.run===s.run&&s.fight?.id===2){
  if(s.fight.status==='won'){
   startAT(s)
  }else if(s.fight.status==='lost'){s.notice='failed';gear.give(s,'pearl')}
  return
 }
 // 通常時のフリーズ：前兆の途中でも、そのままATへ
 if(p.mode==='freeze'&&p.run===undefined){
  s.brew=null;s.reserved=false;s.drought=0
  startAT(s)
  if(p.long){s.lamps=lampGoal;s.upper=true;s.challenged=true;s.at=upperCap}
  return
 }
 // 普段の回転と野の戦いの間に、目ざめた装備がくれるもの
 if(p.phase===2&&s.phase===0)gear.give(s,'sunflower')
 if(gear.awake(s,'coral')&&draw(150)===0)gear.give(s,gear.duo(s,'pirate')&&draw(3)===0?'pirate':'coral')
 if(gear.awake(s,'mill')&&draw(20)===0){if((s.seat||1)===1)s.extra=(s.extra||0)+1;else s.gratis=true;(s.perks??=[]).push({id:'mill'})}
 if(s.brew){brew(s);return}
 if(!s.reserved){
  s.drought=(s.drought||0)+1
  const leap=gear.awake(s,'bunny')&&s.drought>=ceiling-100&&s.drought<ceiling
  s.reserved=s.drought>=ceiling||leap||draw(daily.rules(s).odds[p.phase??0])===0
  if(leap)s.leap=true
 }
 if(battle.active(s))return
 if(s.reserved){
  s.brew=begin(true,draw,gear.awake(s,'feather'))
  // 月うさぎ：天井まで来たら、ヌシ戦を飛びこえる
  const moonlit=s.leap&&gear.duo(s,'rabbit')
  if(moonlit)Object.assign(s.brew,{direct:true,rabbit:true,top:4})
  if(s.leap)(s.perks??=[]).push({id:moonlit?'rabbit':'bunny'})
  delete s.leap
  // まき貝の兜：本物の前兆の半分で、波の音がする
  if(gear.awake(s,'conch')&&draw(2)===0)s.brew.echo=true
  s.drought=0;s.reserved=false
 }else if(p.run===undefined){
  // Only idle spins can start a roaming enemy or a false omen.
  if(draw(fakes)===0){
   s.brew=begin(false,draw)
   if(s.brew.fade&&gear.awake(s,'bell')&&draw(5)===0)s.brew.ring=true
   if(s.phase===2&&gear.duo(s,'wedding')&&draw(tune.wed)===0){const w=s.brew;w.wed=w.fade=true;w.end=Math.min(w.end,w.total-1)}
  }
  else if(draw(roam[p.phase??0])===0&&battle.encounter(s,draw))s.notice='encounter'
 }
}
module.exports={adopt,tune,tones,trial,trialSpins,lampGoal,upperCap,migrateUpper,complete,ticket,reveal,open,boosts,temper,rich,pay,games,ceiling,tables}
