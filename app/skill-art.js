'use strict'
// 覚醒の絵。店の札では小さく、発動したときは大きく使う
const skillArt=(()=>{
 const box=body=>'<svg viewBox="0 0 24 24" width="100%" height="100%"><g fill="none" stroke="#43281c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>'
 const seven=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="#fa5f58" d="M-5 -6H5V-3Q2 1 2 6H-3Q-2 1 1 -3H-5Z"/>'
 const bands=['#ff7f8f','#ffc24d','#63c48b','#6aa8f0'],arc=(cy,r)=>bands.map((c,i)=>'<path stroke="'+c+'" stroke-width="2.200" d="M'+(12-r+i*2)+' '+cy+'A'+(r-i*2)+' '+(r-i*2)+' 0 0 1 '+(12+r-i*2)+' '+cy+'"/>').join('')
 const leaf=(x,y,r)=>'<path transform="translate('+x+' '+y+') rotate('+r+')" fill="#90d774" d="M0 0C-5 -3 -5 -10 0 -13C5 -10 5 -3 0 0Z"/>'
 const star=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="#ffe27a" d="M0 -6L1.800 -1.900L6 -1.500L2.800 1.400L3.800 5.600L0 3.300L-3.800 5.600L-2.800 1.400L-6 -1.500L-1.800 -1.900Z"/>'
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
  straw:box('<path fill="#ffcf69" d="M6 13Q6 4 12 4T18 13Z"/><ellipse cx="12" cy="14" rx="10" ry="3" fill="#ffdc82"/>'+leaf(12,23,0).replace('d="M0 0C','transform-origin="0 0" d="M0 0C'))
 }
 const flake='<svg viewBox="0 0 100 100" width="100%" height="100%"><path fill="#c9f0ffcc" stroke="#3f87bd" stroke-width="3.500" stroke-linejoin="round" d="M14 88L6 42L26 14L58 5L88 24L95 62L82 92Z"/><path fill="#ffffffcc" d="M20 44L31 21L48 14L31 46L28 76Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M62 16L78 30M70 82L84 66"/></svg>'
 const arrow='<svg viewBox="0 0 140 34" width="100%" height="100%"><g fill="none" stroke-width="5">'+['#ff6f8d','#ffc24d','#5fcf8b','#5fb4ff'].map((c,i)=>'<path stroke="'+c+'" d="M0 '+(9.500+i*5)+'H104" opacity=".9"/>').join('')+'</g><path fill="#fff6c9" stroke="#43281c" stroke-width="3" stroke-linejoin="round" d="M98 13H112V4L137 17L112 30V21H98Z"/></svg>'
 const crescent='<svg viewBox="0 0 200 120" width="100%" height="100%"><path fill="#fff6b8" d="M4 100C60 104 150 70 196 6C176 82 88 128 4 100Z"/></svg>'
 return {icon,flake,arrow,crescent,star:(k=1)=>'<svg viewBox="-8 -8 16 16" width="100%" height="100%"><g stroke="#a86a10" stroke-width="1.200" stroke-linejoin="round">'+star(0,0,k)+'</g></svg>'}
})()
