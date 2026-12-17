const coarseTouch=matchMedia('(pointer: coarse) and (max-width: 900px)')
const portrait=matchMedia('(orientation: portrait)')

export function landscapePrompt(){
 if(!coarseTouch.matches)return
 const gate=document.createElement('section')
 gate.id='landscapeGate'
 gate.setAttribute('role','dialog')
 gate.setAttribute('aria-modal','true')
 gate.setAttribute('aria-labelledby','landscapeTitle')
 gate.innerHTML=`
  <div class="landscape-card">
   <div class="landscape-device" aria-hidden="true"><i></i></div>
   <p class="landscape-kicker">AEGIS · FLIGHT DECK</p>
   <h1 id="landscapeTitle">Turn your device sideways</h1>
   <p class="landscape-copy">This game is designed for a wide screen. Switch to landscape to get the full cockpit, controls and city view.</p>
   <button type="button" id="landscapeEnter">Enter fullscreen &amp; landscape</button>
   <small>Tap to request landscape mode. If your browser cannot rotate automatically, turn your device sideways.</small>
  </div>`
 document.body.append(gate)
 const button=gate.querySelector('#landscapeEnter')
 let shown=null
 function update(){
  const visible=portrait.matches
  gate.hidden=!visible
  document.body.classList.toggle('landscape-required',visible)
  if(visible!==shown){
   if(visible)button.focus({preventScroll:true})
   else button.blur()
   shown=visible
  }
 }
 async function enter(){
  button.disabled=true
  button.textContent='Switching to landscape…'
  const root=document.documentElement
  if(!document.fullscreenElement&&typeof root.requestFullscreen==='function'){
   try{await root.requestFullscreen({navigationUI:'hide'})}catch{}
  }
  const orientation=screen.orientation
  if(typeof orientation?.lock==='function'){
   try{await orientation.lock('landscape')}catch{}
  }
  button.disabled=false
  button.textContent='Try landscape again'
  update()
 }
 button.addEventListener('click',enter)
 window.addEventListener('resize',update,{passive:true})
 window.addEventListener('orientationchange',update,{passive:true})
 portrait.addEventListener?.('change',update)
 screen.orientation?.addEventListener?.('change',update)
 document.addEventListener('fullscreenchange',update)
 update()
}
