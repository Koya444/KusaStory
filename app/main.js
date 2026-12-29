const {app,BrowserWindow,Menu,Tray,ipcMain,screen,clipboard,shell}=require('electron')
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path')
const {fresh,play,finish,stock}=require('./model')
const gear=require('./gear'),debt=require('./debt'),ton=require('./ton'),stickers=require('./stickers')
const battle=require('./battle')
const cycle=require('./cycle'),omen=require('./omen')
const {randomInt}=require('node:crypto'),garden=require('./garden'),tale=require('./tale'),quirk=require('./quirk')
const rules=require('./reels'),daily=require('./daily'),counter=require('./counter'),market=require('./market')
let rustling=false,resting=null
// 答えの直前。画面を止め、次のクリックで開く。judged：もう開いた回転
let hush=null,judged=-1
let fieldHand=false
let view='mini',started=0,anchor
// セーブの置き場所。前からのセーブを読むため、名前を変えない（KusaStoryは別のゲームが使っている）
const dir=path.join(app.getPath('appData'),'KusaMate')
app.setPath('userData',dir)
const file=path.join(dir,'progress.json'),names=['もこ','カッパ','くるり']
let s=fresh(),win,tray,trayIcons=[],proc,active=false,quitting=false,err='',timer,queue,loadError=false
function save(){
 if(loadError)return
 counter.sample(s)
 try{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(file+'.tmp',JSON.stringify(s));fs.renameSync(file+'.tmp',file);return true}
 catch{err='保存できません'}
}
function inEvent(){return !!(battle.active(s)||s.at||s.back)}
function resumeField(){
 queue=null
 pump()
}
function send(event='state',amount=0,extra){
 if(win&&!win.isDestroyed())win.webContents.send('data',{...s,daily:undefined,garden:view==='garden'&&event!=='tap'?s.garden:undefined,blooms:garden.count(s),wreath:s.garden?.wear??null,judge:s.judge?{tone:s.judge.tone,odd:s.judge.win&&s.judge.tone===0}:null,bud:null,odd:null,nod:!!s.nod,report:view==='counter'&&event!=='tap'?counter.report(s):undefined,fieldHand,omen:undefined,brew:s.brew?{step:s.brew.step,total:s.brew.total,grade:s.brew.grade,sign:s.brew.sign||'',...(s.brew.rung===s.spins?{rung:true}:{}),...(s.brew.wedded===s.spins?{wedded:s.spins}:{}),...(s.brew.echo?{echo:true}:{})}:null,hush:hush?.kind||'',rustle:rustling?(s.omen.strong?2:1):0,eventOpen:inEvent(),view,active,err,event,amount,started,shown:win.isVisible?.()!==false&&!win.isMinimized?.(),scene:null,stuck:null,warn:0,...extra})
}
// 画面の大きさ。中身の並びは変えず、窓と絵をいっしょに拡大する
const scales={small:1,mid:1.25,large:1.5,huge:2}
const scale=()=>scales[s.size]||1
function dimensions(layout){
 const [w,h]=layout==='vertical'?[244,342]:[450,176],k=scale()
 return {width:Math.round(w*k),height:Math.round(h*k)}
}
// 店や帳面。たてに長いので、画面に入りきる倍率までにする
function page(){
 const high=screen.getDisplayMatching(anchor).workArea.height,k=Math.max(1,Math.min(scale(),high/690))
 return {k,size:{width:Math.round(450*k),height:Math.min(Math.round(690*k),high)}}
}
function frame(){
 const p=view==='mini'?{k:scale(),size:dimensions(s.layout)}:page()
 win.setBounds(fit(anchor,p.size));win.webContents.setZoomFactor(p.k)
}
function fit(base,size){
 const area=screen.getDisplayMatching(base).workArea
 const x=Math.max(area.x,Math.min(base.x+base.width-size.width,area.x+area.width-size.width))
 const y=Math.max(area.y,Math.min(base.y+base.height-size.height,area.y+area.height-size.height))
 return {x,y,...size}
}
function arrange(layout,size=s.size){
 if(layout===s.layout&&size===s.size)return
 const base=view==='mini'?win.getBounds():anchor
 s.layout=layout;s.size=size
 anchor=fit(base,dimensions(layout))
 frame()
 s.x=anchor.x;s.y=anchor.y
 save();send('layout');menu()
}
function switchView(next,event='state'){
 if(next==='shop'){market.refresh(s,Date.now(),randomInt);s.market.fresh=false;save()}
 if(next!==view){
  if(view==='mini')anchor=win.getBounds()
  view=next
  frame()
 }
 if(!win.isVisible())win.showInactive()
 send(event)
 if(next==='mini')pump()
}
// 花畑の写真。そのまま貼りつけられるようにして、ピクチャにも残す
let photoAt=''
async function photo({x,y,width,height}){
 let ok=''
 try{
  const k=page().k,shot=await win.webContents.capturePage({x:Math.round(x*k),y:Math.round(y*k),width:Math.round(width*k),height:Math.round(height*k)})
  if(!shot.isEmpty()){
   clipboard.writeImage(shot);ok=shot.toDataURL()
   const to=path.join(app.getPath('pictures'),'草物語'),d=new Date(),two=n=>String(n).padStart(2,'0')
   fs.mkdirSync(to,{recursive:true})
   const name=path.join(to,'花畑_'+d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())+'_'+two(d.getHours())+two(d.getMinutes())+two(d.getSeconds())+'.png')
   fs.writeFileSync(name,shot.toPNG());photoAt=name
  }
 }catch{}
 send('photo',0,{photo:ok})
}
// 新しい荷。店を開いていなければ、バッグの印でそっと知らせる
function restock(){
 if(loadError||!market.refresh(s,Date.now(),randomInt))return
 if(view==='shop')s.market.fresh=false
 save();send('stock')
}
function transact(op){
 const old=s
 s=structuredClone(old)
 const quest=op.type==="retreat"
 if(!(quest?battle:gear).change(s,op)||(quest||counter.book(s,'shop'),!save())){s=old;send('rejected');return}
 // 店で帽子をかぶりなおしたら、花かんむりは外れる
 if(!quest&&s.garden&&s.outfits.some((o,h)=>o[0]!==old.outfits[h][0]))s.garden.wear=null
 if(!loadError)err=err==='保存できません'?'':err
 if(quest){
  fieldHand=false
  syncControl()
 }
 send(quest?'quest':'gear',0,op.type==='up'&&s.levels[op.id]===5?{awoken:op.id}:{})
}
function settle(){
 timer=null
 if(s.pending.decoy&&!s.pending.replaying){
  Object.assign(s.pending,{replaying:true,held:7,hand:false})
  started=Date.now()
  save();send('revive');schedule()
  return
 }
 if(judged!==s.spins&&battle.decisive(s)){hold('judge');return}
 const p=s.pending,reward=p.value,before=s.grass,sky=s.phase,foe=s.fight?.status
 finish(s)
 omen.settle(s,p,randomInt)
 tale.cast(s,randomInt,ton.stage(s),ton.ready(s))
 const pod=blossom(),odd=pod||quirk.step(s,randomInt)
 if(odd?.type==='wake')garden.cue(s,'wake')
 if(foe==='active'&&s.fight?.status==='won')garden.cue(s,'beat')
 if(s.drought===250)garden.cue(s,'cold')
 if(sky===2&&s.phase===0)garden.cue(s,'dawn')
 if(s.notice==='rush')garden.cue(s,'rush')
 if(s.notice==='add'&&s.added>=10)garden.cue(s,'burst')
 counter.settled(s,p,before)
 if(!battle.active(s))fieldHand=false
 if(p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.cz&&!battle.active(s)){
  s.bossLosses=s.fight.status==='lost'?(s.bossLosses||0)+1:0
  s.nextRank=battle.rank(randomInt,s.bossLosses,s)
 }
 debt.tick(s)
 const stuck=stickers.commemorate(s)
 const calm=!debt.busy(s)&&!s.notice&&watching(),bud=garden.step(s,randomInt,!calm),gained=s.grass
 if(bud&&gear.awake(s,'cap')){s.garden.next=s.spins+Math.ceil((s.garden.next-s.spins)/2);s.perks.push({id:'cap'})}
 if(bud&&gear.give(s,'rod'))counter.earned(s,gained)
 const ring=bud||odd?null:garden.wreath(s,!calm||s.quiet)
 const warn=!s.burn&&debt.left(s)===30&&s.grass<debt.bill(s)?debt.bill(s)-s.grass:0
 save();send('win',reward+s.converted,{stuck,warn,bud,odd:odd||ring})
 // 花かんむりが届く間は、つぎの回転を待つ
 queue=setTimeout(resumeField,s.notice==='curtain'?900:ring?3400:rules.after(s,p))
}
function beginRustle(){
 rustling=true
 send('rustle')
 queue=setTimeout(()=>{
  rustling=false
  omen.reveal(s)
  save();send('uncover')
  queue=setTimeout(resumeField,s.notice?1650:640)
 },s.omen.strong?2600:2050)
}
function manual(){
 return !s.pending?.replaying&&fieldHand&&battle.active(s)&&s.fight.id===2&&s.pending?.run===s.run
}
function schedule(){
 const p=s.pending
 if(p.landed){timer=setTimeout(settle,800);return}
 if(p.hand)return
 const duration=rules.duration(p)
 timer=setTimeout(settle,Math.max(0,duration-(Date.now()-started)))
}
function syncControl(){
 const p=s.pending
 if(!active||!p||!!p.hand===manual())return
 const elapsed=Date.now()-started
 const held=rules.mask(p,elapsed)
 if(held===7)return
 clearTimeout(timer);timer=null
 p.held=held
 p.hand=manual()
 if(!p.hand&&p.mode!=='freeze')started=Date.now()
 save();send('control');schedule()
}
const watching=()=>view==='mini'&&!!win?.isVisible?.()
// 見えていないときは止めずに進める
function hold(kind){
 // 最終話は、見ていないあいだに終わらせない
 if(kind==='brew'&&!watching()&&!s.quiet&&!s.brew.told&&s.brew.tale&&tale.last(s.brew.tale))return
 if(!watching()){open(kind);return}
 hush={kind,at:Date.now()}
 save();send('hush')
}
// つぼみの答え。当たっていれば、花畑に特別な花が増える
function blossom(){
 const end=quirk.pod(s)
 if(!end)return null
 return end==='shut'?{type:'shut'}:{type:'bloom',best:end==='best',...garden.bloom(s,end==='best',randomInt)}
}
function open(kind){
 hush=null
 if(kind==='brew'&&story())return
 const rainbow=s.brew?.grade===4,before=s.grass
 if(kind==='judge'){judged=s.spins;settle();return}
 if(kind==='curtain'){if(!cycle.reveal(s))return}
 else if(!cycle.open(s))return
 const odd=blossom()
 const stuck=stickers.commemorate(s)
 const hint=kind==='curtain'?daily.award(s,randomInt):''
 counter.opened(s,before)
 if(hint)menu()
 save();send(kind==='curtain'?'reveal':'open',0,{stuck,hint,odd})
 queue=setTimeout(resumeField,Math.max(rules.encore(s),kind==='curtain'?(s.notice==='return'?rules.hold(s):hint?4500:2450):s.notice==='at'?rules.ceremony(rainbow?5:3)+150:s.notice?1900:1100))
}
// 取り立て・夜逃げ・シール袋・旅行。回転の合間に自動で起きる。
// お店を開いている間や、しまっている間は起こさない（見逃さないように）。
// 前兆の答えの直前に、物語が割り込む。終わったところで答えが開く
let rerun=''
function story(){
 if(!s.brew?.tale||s.brew.told||!watching()||s.quiet)return false
 const d=new Date(),scene=tale.tell(s,d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate())
 if(!scene)return false
 if(scene.id==='ton4')s.ton.met=true
 garden.cue(s,'tale')
 save();send('scene',0,{scene})
 queue=setTimeout(()=>open('brew'),tale.lasts(scene.id))
 return true
}
function happen(){
 if(debt.busy(s))return false
 const seen=view==='mini'&&win?.isVisible(),due=debt.due(s)
 if(!seen)return due // 取り立ての時だけ、戻ってくるまで回転も待つ
 const old=structuredClone(s)
 let scene=null
 // 返済で受け取った袋は元の町で開き、くさ回し中でも旅立てる。
 if(s.packs>0)scene=debt.gift(s,randomInt)
 else if(s.packed)scene=debt.travel(s)
 else if(due)scene=debt.collect(s,randomInt)
 else if(debt.canPack(s))scene=debt.buyPack(s,randomInt)
 if(!scene)return false
 if(scene.type==='paid')garden.cue(s,'paid')
 if(scene.type==='flee')s.nextRank=battle.rank(randomInt,0,s)
 market.refresh(s,Date.now(),randomInt)
 counter.book(s,scene.type==='flee'?'flee':scene.type==='pack'?'seal':'debt')
 const stuck=stickers.commemorate(s)
 if(!save()){s=old;send();return true}
 clearTimeout(resting)
 resting=setTimeout(()=>{resting=null;pump()},debt.lasts(scene))
 send('scene',0,{scene,stuck});menu()
 return true
}
// ストックが切れたら、くさを払って回す。最後の勝負では必ず払って回す。
function refuel(){
 if(s.burn?.last)debt.ease(s)
 const end=debt.burnEnd(s)
 if(end){
  if(end==='goal')s.burnSaved=(s.burnSaved||0)+1
  s.burn=null
  save();send('burnEnd',0,{stuck:stickers.commemorate(s),scene:{type:'burnEnd',end}});menu()
 }
 // レートを変えた台では、クリックのストックより先に、くさで回す
 const pay=s.burn?s.burn.last||debt.live(s)!==1||stock(s)<1:debt.bound(s)
 if(debt.sit(s,pay?debt.chosen(s):1))s.nextRank??=battle.rank(randomInt,0,s)
 return pay?debt.fuel(s):false
}
function pump(){
 if(!active||hush||resting||timer||queue||s.pending?.hand&&started)return
 if(s.omen){beginRustle();return}
 if(s.notice==='curtain'){hold('curtain');return}
 if(s.brew?.ripe){hold('brew');return}
 if(rerun&&!s.pending&&watching()){
  const id=rerun;rerun=''
  send('scene',0,{scene:{type:'tale',id,again:true}})
  resting=setTimeout(()=>{resting=null;pump()},tale.lasts(id))
  return
 }
 if(!s.pending){
  if(happen())return
  const before=s.grass,burning=refuel()
  if(!burning&&happen())return
  if(stock(s)>0&&daily.roll(s,randomInt))menu()
  if(!play(s))return
  if(burning){counter.init(s,before).net+=s.grass-before;counter.book(s,'fuel')}
  s.pending.burn=burning
 }
 s.pending.hand=manual()
 started=Date.now()
 save();send('spin');schedule()
}
function count(n){
 if(!active||!Number.isSafeInteger(n)||n<1)return
 s.total+=n;send('tap',n);save()
 if(hush&&watching()&&Date.now()-hush.at>=rules.breath(s))open(hush.kind)
 pump()
}
// Give the renderer's pointerdown IPC priority over the latest raw input.
let tail
function raw(n){
 if(!active||!Number.isSafeInteger(n)||n<1)return
 if(tail){clearTimeout(tail);n++}
 if(n>1)count(n-1)
 tail=setTimeout(()=>{tail=null;count(1)},90)
}
function stop(pointer=false){
 if(tail){
  clearTimeout(tail);tail=null
  if(!pointer)s.total++
 }
 hush=null;judged=-1;rustling=false;active=false;started=0;clearTimeout(timer);clearTimeout(queue);clearTimeout(resting);timer=queue=resting=null
 if(proc){const old=proc;proc=null;old.stdin.end()}
}
function start(){
 if(proc||loadError)return
 err=''
 const child=proc=spawn(path.join(__dirname,'ClickCount.exe'),[],{windowsHide:true,stdio:['pipe','pipe','ignore']})
 const fail=()=>{if(proc!==child||quitting)return;proc=null;active=false;err='計測エラー・再試行';stop();send();menu()}
 child.on('error',fail);child.on('exit',fail);child.stdin.on('error',()=>{})
 require('node:readline').createInterface({input:child.stdout}).on('line',line=>{
 if(proc!==child)return
 if(line==='READY'){active=true;send();menu();pump()}
 else raw(Number(line))
 })
}
function action(a){
 if(active&&s.pending?.replaying&&(a?.type==='retreat'||a?.type==='brake'||a==='reelStop'))return
 if(hush&&(a==='reelStop'||a==='fieldMode'||a?.type==='brake'||a?.type==='retreat'))return
 if(a==='pausePointer'||a==='pauseKey'){
  if(proc||active){s.enabled=false;stop(a==='pausePointer');save();send();menu()}
  return
 }
 if(a==='resume'){if(proc||active)return;a='pause'}
 if(a==='quiet'){
  s.quiet=!s.quiet
  save();send('quiet');menu();return
 }
 if(a==='freezeSound'){s.freezeSound=!s.freezeSound;save();menu();return}
 if(active&&s.pending?.mode==='freeze'&&Date.now()-started<rules.iceOf(s.pending).unlock){
  if(Number.isInteger(a)||a==='shop'||a==='album'||a==='counter'||a==='garden'||a?.type==='photo'||a==='reelStop'||a?.type==='brake'||a?.type==='retreat')return
 }
 if(a==='fieldMode'){
  if(view!=='mini'||!battle.active(s)||s.fight.id!==2||s.pending?.replaying||s.pending?.mode==='freeze')return
  fieldHand=!fieldHand
  syncControl();send();return
 }
 if(a?.type==='brake'){
  if(active&&manual()&&a.spin===s.spins&&a.run===s.run&&rules.press(s.pending,Date.now()-started,a.index)){
   if(s.pending.held===7){
    // Leave the final manual stop visible before a freeze pays out.
    if(s.pending.mode==='freeze'){
     s.pending.landed=true
     save();send('brake');timer=setTimeout(settle,800)
    }else settle()
   }
   else{save();send('brake')}
  }
  return
 }
 if(a==='reelStop'){
  if(active&&timer&&rules.land(s.pending,Date.now()-started)){
   clearTimeout(timer)
   settle()
  }
  return
 }
 if(a==='aimToggle'){s.aim=s.aim===false;save();menu();return}
 if(a==='intro')return switchView('mini','intro')
 if(['shop','mini','album','counter','garden'].includes(a))return switchView(a)
 if(a?.type==='wreath'){if(garden.wear(s,a.n)){save();send('wreath')}return}
 if(a?.type==='photo'){photo(a);return}
 if(a==='photos'){if(photoAt&&fs.existsSync(photoAt))shell.showItemInFolder(photoAt);return}
 // 見た話は、シール帳の「思い出」から何度でも見られる
 if(a?.type==='tale'){if(active&&!s.quiet&&s.tale.seen[a.id]){rerun=a.id;switchView('mini')}return}
 if(a==='burn'){
  const ok=debt.toggle(s)
  if(ok)save()
  send(ok?'burn':'burnNo');menu();pump();return
 }
 if(a==='rate'){
  send(debt.shift(s)?'rate':'burnNo');save();pump();return
 }
 if(a?.type==='sound'){s.sound=a.value;save();send('sound');menu();return}
 if(['bgm','bgmScope','seScope'].includes(a?.type)){s[a.type]=a.value;save();send('bgm');menu();return}
 if(a?.type==='size'){if(scales[a.value])arrange(s.layout,a.value);return}
 if(a==='standToggle'){s.stand=!s.stand;save();menu();return}
 if(a?.type==='stopAt'){s.stopAt=a.value;save();menu();return}
 if(a&&typeof a==='object')return transact(a)
 if(Number.isInteger(a)&&a>=0&&a<3){s.hero=a;send('switch')}
 else if(a==='pause'){
 if(proc){s.enabled=false;stop()}
 else{s.asked=true;s.enabled=true;start()}
 }else if(a==='top'){s.top=!s.top;win.setAlwaysOnTop(s.top)}
 else if(a==='hide'){win.hide();return}
 else if(a==='exit'){app.quit();return}
 else if(a==='menu'){menu().popup({window:win});return}
 else if(a==='home')return switchView('mini')
 else return
 save();send();menu()
}
// 画面にボタンがあるもの（店・相棒・計測・くさ回し）は、ここに並べない
function menu(){
 const pick=(key,now,rows)=>rows.map(([value,label])=>({label,type:'radio',checked:now===value,click:()=>action({type:key,value})}))
 const check=(label,checked,click)=>({label,type:'checkbox',checked:!!checked,click})
 const line={type:'separator'},title=label=>({label,enabled:false})
 const volume=[['off','切'],['small','小'],['mid','中'],['large','大']]
 const items=[
  {label:'花畑',click:()=>action('garden')},
  {label:'シール帳',click:()=>action('album')},
  {label:'くさの通帳と日記',click:()=>action('counter')},
  {label:'今日の設定示唆',submenu:daily.history(s).map(title)},
  line,
  check('演出控えめ（消音）',s.quiet,()=>action('quiet')),
  {label:'効果音',submenu:[title('音量'),...pick('sound',s.sound??'mid',volume),line,
   title('鳴らす場面'),...pick('seScope',s.seScope??'all',[['scene','取り立て・シール・旅行などの場面だけ'],['play','戦闘・予告・ATも'],['all','リールの音も（すべて）']]),line,
   check('フリーズ効果音',s.freezeSound,()=>action('freezeSound'))]},
  {label:'BGM',submenu:[title('音量'),...pick('bgm',s.bgm??'small',volume),line,
   title('流す場面'),...pick('bgmScope',s.bgmScope??'at',[['rush','豊穣ラッシュだけ'],['at','ATと豊穣ラッシュ'],['all','通常時も流す']])]},
  {label:'設定',submenu:[{label:'画面の大きさ',submenu:pick('size',s.size??'small',[['small','小'],['mid','中'],['large','大'],['huge','特大']])},
   check('縦並び',s.layout==='vertical',()=>arrange(s.layout==='vertical'?'horizontal':'vertical')),
   check('常に手前に表示',s.top,()=>action('top')),line,
   check('目押しチャンス',s.aim!==false,()=>action('aimToggle')),
   check('取り立てに足りないとき、３匹が最後の勝負に出る',s.stand,()=>action('standToggle')),line,
   title('くさ回しの止めどき'),...pick('stopAt',s.stopAt,[['half','半分まで減ったら止める'],['tenth','１割まで減ったら止める'],['all','なくなるまで回す']])]},
  line,
  {label:'トレイにしまう',click:()=>action('hide')},{label:'終了',click:()=>app.quit()}]
 // 画面をしまっていても使えるように、トレイにだけ「表示」と「計測」を足す
 tray.setContextMenu(Menu.buildFromTemplate([{label:'草物語を表示',click:()=>action('home')},
  {label:active?'計測を一時停止':s.asked?'計測を再開':'計測の説明を開く',click:()=>action(s.asked?'pause':'intro')},line,...items]))
 tray.setImage(trayIcons[active?1:0])
 tray.setToolTip('草物語 ｜ '+names[s.hero]+(active?' ・ 計測中':' ・ 停止中'))
 return Menu.buildFromTemplate(items)
}
if(!app.requestSingleInstanceLock())app.quit()
else{
app.on('second-instance',()=>win?.show())
app.on('before-quit',()=>{quitting=true;stop();save()})
app.whenReady().then(async()=>{
 try{if(fs.existsSync(file))s={...s,...JSON.parse(fs.readFileSync(file,'utf8'))}}
 catch{err='保存データ読込エラー';loadError=true}
 // 夜逃げのない版（v0.22まで）のセーブは、初回だけ控えを残してから引き継ぐ
 if(s.town===undefined&&!loadError&&fs.existsSync(file))try{fs.copyFileSync(file,path.join(dir,'progress-before-v0.23.json'),fs.constants.COPYFILE_EXCL)}catch{}
 s.trips??=0
 tale.init(garden.init(ton.init(debt.init(battle.init(gear.init(s)))),randomInt))
 rules.restore(s.pending)
 // 残照の途中で止まっていた前の版のセーブは、継続ジャッジに引き継ぐ
 cycle.adopt(s,randomInt)
 let exchanged=0
 if(s.upper&&!loadError){
  if(s.at>cycle.upperCap){
   try{
    fs.copyFileSync(file,path.join(dir,'progress-before-v0.38-'+Date.now()+'.json'),fs.constants.COPYFILE_EXCL)
    exchanged=cycle.migrateUpper(s)
    save()
   }catch{loadError=true;err='移行前の控えを保存できません'}
  }
  // A rush saved before the update still uses its original reel result.
  if(s.rush&&s.pending?.at)s.pending.boosts=cycle.boosts(randomInt,true,true)
 }
 market.refresh(s,Date.now(),randomInt)
 if(!loadError&&(daily.roll(s,randomInt)||!s.daily.counter))save()
 s.nextRank??=s.fight?.id===2&&battle.active(s)?1:battle.rank(randomInt,0,s)
 const a=screen.getPrimaryDisplay().workArea
 const size=dimensions(s.layout)
 const saved=Number.isFinite(s.x)&&Number.isFinite(s.y)
 const initial=fit(saved?{x:s.x,y:s.y,...size}:{x:a.x+a.width-size.width-10,y:a.y+a.height-size.height-10,...size},size)
 win=new BrowserWindow({...initial,icon:path.join(__dirname,'icon.ico'),transparent:true,frame:false,resizable:false,maximizable:false,show:false,skipTaskbar:true,alwaysOnTop:s.top,hasShadow:false,webPreferences:{zoomFactor:scale(),preload:path.join(__dirname,'bridge.js'),backgroundThrottling:false}})
 win.on('moved',()=>{if(view!=='mini')return;[s.x,s.y]=win.getPosition();save()})
 win.on('close',e=>{if(!quitting){e.preventDefault();if(view==='mini')win.hide();else switchView('mini')}})
 win.on('show',()=>{send();pump()});win.on('restore',()=>send())
 win.on('hide',()=>{fieldHand=false;syncControl();send()})
 win.on('minimize',()=>{fieldHand=false;syncControl();send()})
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 // 計測を止めているあいだは、トレイの「草」の色が抜ける
 trayIcons=['tray-off.ico','tray.ico'].map(f=>path.join(__dirname,f))
 tray=new Tray(trayIcons[0])
 tray.on('click',()=>win.isVisible()?win.hide():win.showInactive())
 ipcMain.on('action',(_,a)=>action(a));menu()
 await win.loadFile('index.html')
 send('state',0,{exchanged})
 if(s.asked&&s.enabled)start()
 setInterval(restock,15000)
 win.showInactive()
})
}
