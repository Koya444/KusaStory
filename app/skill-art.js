'use strict'
// 覚醒の絵。店の札では小さく、発動したときは大きく使う
const skillArt=(()=>{
 const box=body=>'<svg viewBox="0 0 24 24" width="100%" height="100%"><g fill="none" stroke="#43281c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>'
 const seven=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="#fa5f58" d="M-5 -6H5V-3Q2 1 2 6H-3Q-2 1 1 -3H-5Z"/>'
 const bands=['#ff7f8f','#ffc24d','#63c48b','#6aa8f0'],arc=(cy,r)=>bands.map((c,i)=>'<path stroke="'+c+'" stroke-width="2.200" d="M'+(12-r+i*2)+' '+cy+'A'+(r-i*2)+' '+(r-i*2)+' 0 0 1 '+(12+r-i*2)+' '+cy+'"/>').join('')
 const leaf=(x,y,r)=>'<path transform="translate('+x+' '+y+') rotate('+r+')" fill="#90d774" d="M0 0C-5 -3 -5 -10 0 -13C5 -10 5 -3 0 0Z"/>'
 const star=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="#ffe27a" d="M0 -6L1.800 -1.900L6 -1.500L2.800 1.400L3.800 5.600L0 3.300L-3.800 5.600L-2.800 1.400L-6 -1.500L-1.800 -1.900Z"/>'
 const flower=(x,y,k,c='#ffd3e2')=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+[0,72,144,216,288].map(r=>'<circle cx="0" cy="-3.200" r="2.500" fill="'+c+'" stroke-width="1.400" transform="rotate('+r+')"/>').join('')+'<circle r="1.800" fill="#ffce37" stroke-width="1.200"/></g>'
 const grass=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+leaf(-4,0,-26)+leaf(4,0,26)+leaf(0,0,0)+'</g>'
 const acorn=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#e0a35a" d="M-5 -1Q-5 7 0 9Q5 7 5 -1Z"/><path fill="#a86f3c" d="M-6.500 -1Q-6 -6 0 -6T6.500 -1Z"/><path d="M0 -6V-8.500"/></g>'
 const cherry=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#f0505c"/>'
 const gem=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="#b7e6ff" d="M0 -7L5.500 -2L3.500 6H-3.500L-5.500 -2Z"/><path transform="translate('+x+' '+y+') scale('+k+')" stroke-width="1.200" d="M-5.500 -2H5.500M0 -7L-1.500 -2L0 6"/>'
 const bug=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-2 -8L-4 -11M2 -8L4 -11"/><circle cy="-6" r="4" fill="#5a4038"/><circle cy="1.500" r="8" fill="#f2554e"/><path d="M0 -6.500V9.500"/><g fill="#43281c" stroke="none"><circle cx="-4" cy="-1" r="1.500"/><circle cx="4" cy="-1" r="1.500"/><circle cx="-3.500" cy="5" r="1.500"/><circle cx="3.500" cy="5" r="1.500"/></g></g>'
 const duo={
  wedding:box('<path stroke-width="1.500" d="M12 1.500V4M9 4H15"/><path fill="#f58a4b" d="M8 5H16Q21 11 16 18H8Q3 11 8 5Z"/><path fill="#fff" stroke-width="1.300" d="M7.500 7.500L10.500 9.500H13.500L16.500 7.500L16 13L12 16L8 13Z"/><path stroke-width="1.200" d="M9.800 12L10.800 12.500M14.200 12L13.200 12.500"/><path d="M12 18V22"/>'),
  rabbit:box('<circle cx="12" cy="12" r="10" fill="#ffe27a"/><path fill="#fff" stroke-width="1.500" d="M8.500 12L7 6Q9.500 5.500 11 11M15.500 12L17 6Q14.500 5.500 13 11"/><circle cx="12" cy="14.500" r="4.600" fill="#fff" stroke-width="1.500"/><path stroke-width="1.300" d="M10.300 14V14.600M13.700 14V14.600"/>'),
  pirate:box('<path fill="#c07a3e" d="M3 12H21V21H3Z"/><path fill="#d9964f" d="M3 12Q3 5 9 5H15Q21 5 21 12Z"/><path fill="#ffd447" d="M10 10H14V15H10Z"/><path stroke="#f3a52b" d="M5 2L6 3.500M12 1V2.500M19 2L18 3.500"/>'),
  stall:box('<circle cx="10" cy="9" r="7.500" fill="#eaf7ff"/><path stroke-width="2.600" d="M15.500 14.500L21 21"/><path fill="#fa6a4e" stroke-width="1.400" d="M6 9Q9.500 5.500 12.500 9L15 7V11L12.500 9.500Q9.500 12.500 6 9Z"/>')
 }
 const icon={
  rainbow:box(arc(17,10)+seven(12,16.5,.9)),dewdrop:box('<path fill="#9fdcff" d="M12 2C17 9 20 12 20 16A8 7 0 0 1 4 16C4 12 7 9 12 2Z"/>'+seven(12,15.500,.8)),
  moon:box('<circle cx="12" cy="12" r="9.500" fill="#ffe27a"/><path stroke="#fff" stroke-width="2.200" d="M12 6V18M7 9L17 15M17 9L7 15"/>'),
  moonsickle:box('<path fill="#ffe27a" d="M15 2A10 10 0 1 0 22 16A8 8 0 0 1 15 2Z"/><path d="M17 8H23M20 5V11"/>'),
  stardust:box(star(9,15,1.2)+star(18,7,.8)+'<path d="M15 3L12 6M21 13L18 15"/>'),
  cloud:box('<path fill="#ffc93f" d="M5 11L6 4L10 7L12 3L14 7L18 4L19 11Z"/><path fill="#fff" d="M5 20Q1 19 3 15Q5 12 8 14Q10 10 14 12Q20 10 21 16Q22 20 18 20Z"/>'),
  sickle:box(leaf(6,21,-14)+leaf(12,20,0)+leaf(18,21,14)),
  bell:box('<path fill="#ffce37" d="M12 3C17 3 17 8 18 13L21 17H3L6 13C7 8 7 3 12 3Z"/><circle cx="12" cy="19.500" r="2" fill="#ffeb81"/><path d="M2 8Q1 5 3 3M22 8Q23 5 21 3"/>'),
  bow:box('<path stroke="#ee5165" stroke-width="3" d="M19 7A8.500 8.500 0 1 0 20.500 13"/><path fill="#ee5165" d="M22 2L21 10L14 6Z"/>'),
  bag:box('<path fill="#f2ac53" d="M7 8Q3 12 3 17Q3 22 12 22Q21 22 21 17Q21 12 17 8Z"/><path fill="#b16f3a" d="M8 8L6 3H18L16 8Z"/><path fill="#90d774" stroke-width="1.400" d="M12 19Q7 17 9 12Q14 13 12 19Z"/>'),
  icicle:box('<path stroke="#5aa9e0" stroke-width="2.200" d="M12 2V22M3.500 7L20.500 17M20.500 7L3.500 17M9 3.500L12 6L15 3.500M9 20.500L12 18L15 20.500"/>'),
  crown:box('<path fill="#ffc747" d="M3 12L2 4L8 8L12 2L16 8L22 4L21 12Z"/><path stroke="#e2574c" stroke-width="2.600" d="M12 15V22M8 19L12 22.500L16 19"/>'),
  straw:box('<path fill="#ffcf69" d="M6 13Q6 4 12 4T18 13Z"/><ellipse cx="12" cy="14" rx="10" ry="3" fill="#ffdc82"/>'+leaf(12,23,0).replace('d="M0 0C','transform-origin="0 0" d="M0 0C')),
  cap:box('<path fill="#8fca62" d="M3 14Q3 6 11 6Q18 6 19 14Z"/><path fill="#6ba648" d="M2 14H23Q21 18 12 17Z"/>'+flower(17,6,1)),
  hood:box(bug(12,12,1)),
  captain:box('<circle cx="12" cy="13" r="9" fill="#fff8e6"/><path d="M12 8V13L16 15"/><path stroke="#4b93cf" d="M7 2H3V6M3 2A13 13 0 0 1 12 1"/>'),
  knit:box('<path fill="#f3f8ff" d="M12 2L21 5V12Q21 19 12 22Q3 19 3 12V5Z"/><path stroke="#e8687c" stroke-width="2.200" d="M7 10L10 13L12 10L14 13L17 10"/>'),
  fox:box('<path fill="#a9d86d" d="M4 9Q3 2 11 3Q10 10 4 9Z"/><path stroke="#d9772f" d="M12 5Q19 5 18 11M15.500 9L18 12L20.500 9"/>'+grass(13,22,.95)),
  acorn:box(acorn(8,9,.95)+acorn(17,14,.75)),
  morning:box('<circle cx="12" cy="12" r="10" fill="#6a56a8"/><path fill="#ffe9a0" d="M14 5A7.500 7.500 0 1 0 19 16A6.500 6.500 0 0 1 14 5Z"/>'),
  conch:box('<path fill="#ffd9b8" d="M3 13Q3 5 10 5Q15 6 14 12Q13 18 6 21Q9 17 6 16Q3 16 3 13Z"/><path d="M10 8Q6 8 6 12Q8 14 10 11"/><path stroke="#4b9fd8" stroke-width="2.200" d="M17 8Q19 12 17 16M20.500 5Q24 12 20.500 19"/>'),
  earflap:box('<circle cx="12" cy="6" r="4.500" fill="#fff"/><path stroke="#e2574c" stroke-width="2" d="M7 12L12 9L17 12"/>'+cherry(5,18)+cherry(12,18)+cherry(19,18)),
  flowerhat:box(flower(6,7,1)+flower(18,7,1,'#ffb3cd')+flower(12,14,1.25,'#ffd447')+'<path stroke="#d9772f" stroke-width="2.200" d="M9 21.500H15M12 18.500V24"/>'),
  rod:box(flower(8,8,1.35)+grass(15,22.5,.72)),
  blade:box('<circle cx="12" cy="12" r="5" fill="#ffd447"/><path stroke="#ed8a2f" stroke-width="2.200" d="M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M20 4L18 6M4 20L6 18"/>'),
  mill:box([0,90,180,270].map(r=>'<path transform="rotate('+r+' 12 12)" fill="'+(r%180?'#ffb3a0':'#fff3c9')+'" d="M12 12V2Q18 3 18 8Z"/>').join('')+'<circle cx="12" cy="12" r="1.600" fill="#ffc747"/>'),
  anchor:box('<circle cx="12" cy="4" r="2.200" fill="#fff"/><path stroke="#5d7f9c" stroke-width="3.200" d="M12 7V21M7 10H17M3 14Q4 21 12 21.500Q20 21 21 14"/>'),
  candy:box('<path stroke-width="2.400" d="M12 14V23"/><circle cx="12" cy="9" r="7" fill="#f0505c"/><path stroke="#fff" stroke-width="2" d="M8 8Q8.500 5 11 4.500"/><path stroke="#ed8a2f" stroke-width="2.200" d="M20 15V22M16.500 18.500H23.500"/>'),
  leafsword:box('<path fill="#8fce62" d="M3 21Q3 8 14 3Q17 13 7 19Z"/><path d="M3 22L10 11"/>'+grass(16.5,22.5,.58)),
  wheat:box([-22,0,22].map(r=>'<g transform="rotate('+r+' 12 23)"><path d="M12 23V10"/><path fill="#ffce52" d="M12 11Q7 8 12 1Q17 8 12 11Z"/></g>').join('')),
  coral:box('<path fill="#c98747" d="M3 11H21V21H3Z"/><path fill="#e3a45c" d="M3 11Q3 4 12 4T21 11Z"/><path fill="#ffd447" d="M10 9H14V14H10Z"/>'),
  snowstaff:box('<circle cx="12" cy="13" r="9" fill="#e5f6ff"/><path d="M12 8V13H16"/><path stroke="#4b9fd8" stroke-width="2" d="M12 1V4M9 1H15"/>'),
  uchiwa:box('<path fill="#ffdf9a" d="M12 2Q17 8 16 12A5.500 5.500 0 0 1 6.500 12Q6 8 9 7Q10 9 11 9Q12 6 12 2Z" stroke="#e2762f"/><path stroke="#5d9fd0" d="M3 20Q7 17 11 20T20 20"/>'),
  clover:box([45,135,225,315].map(r=>'<path transform="rotate('+r+' 12 11)" fill="#7cc75a" d="M12 11Q6 6 9.500 3Q12 2 12 5Q12 2 14.500 3Q18 6 12 11Z"/>').join('')+'<path d="M12 12Q12 18 16 22"/>'),
  shell:box('<path fill="#ff8fa6" d="M12 20Q3 14 3 8.500Q3 4 7.500 4Q11 4 12 7Q13 4 16.500 4Q21 4 21 8.500Q21 14 12 20Z"/><path stroke="#4b9fd8" d="M2 22Q5 19.500 8 22T14 22T20 22"/>'),
  bunny:box('<path fill="#fff" d="M4 18Q3 11 10 11Q9 3 12 3Q14 4 13 11Q21 11 20 18Q19 21 12 21T4 18Z"/><circle cx="9.500" cy="15.500" r=".7" fill="#43281c"/><path stroke="#ed8a2f" stroke-width="2" d="M17 8V2M14.500 4.500L17 2L19.500 4.500"/>'),
  lantern:box('<path d="M12 1V4M9 4H15M9 19H15M12 19V23"/><ellipse cx="12" cy="11.500" rx="8" ry="7.500" fill="#ff9a4a"/><path fill="#fff0b0" d="M12 6Q16 11 12 16Q8 11 12 6Z" stroke="none"/><path stroke-width="1.200" d="M7 6Q5 12 7 17M17 6Q19 12 17 17"/>'),
  sunflower:box('<path fill="#ffb84a" d="M4 17A8 8 0 0 1 20 17Z"/><path d="M1 17H23"/><path stroke="#ed8a2f" stroke-width="2.200" d="M12 3V6M3 7L5.500 9M21 7L18.500 9"/><path stroke="#7cb95a" stroke-width="2" d="M8 21H16"/>'),
  feather:box('<path fill="#6db8f0" d="M2 13Q8 14 10 9Q12 4 17 5Q20 5 20 8L23 9L20 11Q19 19 11 19Q5 19 2 13Z"/><path fill="#d8f0ff" d="M8 14Q13 15 14 10Q17 16 11 17Q9 17 8 14Z"/><circle cx="16.500" cy="8" r=".8" fill="#43281c"/>'),
  pearl:box('<path fill="#ffc9b8" d="M12 21Q2 20 2 13Q8 15 12 15T22 13Q22 20 12 21Z"/><path fill="#ffdccf" d="M3 10Q4 3 12 3T21 10Q16 7 12 7T3 10Z"/><circle cx="12" cy="12.500" r="3.600" fill="#fff"/>'),
  pinecone:box(gem(8,9,1)+gem(16,16,1)),
  goldfish:box('<path fill="#ff7a4a" d="M2 12Q7 5 14 9Q18 4 22 5Q20 10 22 16Q18 17 14 14Q7 18 2 12Z"/><circle cx="6.500" cy="11" r=".9" fill="#43281c"/><path stroke="#4b9fd8" d="M3 21Q6 18.500 9 21T15 21T21 21"/>')
 }
 const flake='<svg viewBox="0 0 100 100" width="100%" height="100%"><path fill="#c9f0ffcc" stroke="#3f87bd" stroke-width="3.500" stroke-linejoin="round" d="M14 88L6 42L26 14L58 5L88 24L95 62L82 92Z"/><path fill="#ffffffcc" d="M20 44L31 21L48 14L31 46L28 76Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M62 16L78 30M70 82L84 66"/></svg>'
 const arrow='<svg viewBox="0 0 140 34" width="100%" height="100%"><g fill="none" stroke-width="5">'+['#ff6f8d','#ffc24d','#5fcf8b','#5fb4ff'].map((c,i)=>'<path stroke="'+c+'" d="M0 '+(9.500+i*5)+'H104" opacity=".9"/>').join('')+'</g><path fill="#fff6c9" stroke="#43281c" stroke-width="3" stroke-linejoin="round" d="M98 13H112V4L137 17L112 30V21H98Z"/></svg>'
 const crescent='<svg viewBox="0 0 200 120" width="100%" height="100%"><path fill="#fff6b8" d="M4 100C60 104 150 70 196 6C176 82 88 128 4 100Z"/></svg>'
 // 出番のときだけ使う絵
 const wind='<svg viewBox="0 0 120 50" width="100%" height="100%"><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M4 16H74Q88 16 86 7Q82 0 75 6M20 28H100Q115 29 112 40Q106 48 99 41M2 40H60"/></svg>'
 const flat=(k,art)=>'<svg viewBox="'+k+'" width="100%" height="100%" overflow="visible"><g fill="none" stroke="#43281c" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">'+art+'</g></svg>'
 const pompom=flat('0 0 24 24','<path fill="#fff" d="M12 2L15 4L19 4L20 8L22.500 11L21 15L20 19L16 20L12 22.500L8 20.500L4 19L3.500 15L1.500 12L4 8L5 4L9 4Z"/><path stroke="#cfdcea" d="M9 9L12 12L10 16M15 8L14 12L17 15"/>')
 const one={leaf:c=>flat('-8 -15 16 17',leaf(0,0,0)),flower:c=>flat('-7 -7 14 14','<g stroke="#a8645a">'+flower(0,0,1,c).replace(/stroke-width="1\.[24]00"/g,'stroke-width=".8"')+'</g>'),acorn:()=>flat('-8 -10 16 20',acorn(0,0,1)),gem:()=>flat('-7 -8 14 16',gem(0,0,1)),apple:()=>flat('0 0 24 24','<path stroke-width="2.400" d="M12 15V23"/><circle cx="12" cy="9" r="7.500" fill="#f0505c"/><path stroke="#fff" stroke-width="2" d="M8 8Q8.500 5 11 4.500"/>'),ear:()=>flat('4 0 16 24','<path stroke="#c9912f" stroke-width="1.800" d="M12 24V8"/><path fill="#ffce52" stroke="#a86a10" d="M12 10Q7 7 12 0Q17 7 12 10ZM12 14Q6 14 7 8Q12 9 12 14ZM12 14Q18 14 17 8Q12 9 12 14Z"/>')}
 // 専用LoRAで描いた一枚絵。3匹と同じ画風
 const pic=n=>'<img alt="" draggable="false" src="fx/'+n+'.png">'
 const fx=Object.fromEntries(['fox','bride','usagi','hare','chest','hoard','ship','kingyo','bird','wave','moon','usu','poi','flame','bug','poof'].map(n=>[n,pic(n)]))
 return {duo,...fx,wind,pompom,one,icon,flake,arrow,crescent,star:(k=1)=>'<svg viewBox="-8 -8 16 16" width="100%" height="100%"><g stroke="#a86a10" stroke-width="1.200" stroke-linejoin="round">'+star(0,0,k)+'</g></svg>'}
})()
