// Seeded value noise keeps the ridges in place across resizes.
function hash(x: number, y: number) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (x: number) => Math.max(0, Math.min(1, x))

function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y)
  return mix(mix(hash(i,j), hash(i+1,j), x-i), mix(hash(i,j+1), hash(i+1,j+1), x-i), y-j)
}

function rock(x: number, y: number) {
  return noise(x,y) + .5*noise(2*x,2*y) + .25*noise(4*x,4*y) + .125*noise(8*x,8*y) - .94
}

type Ridge = [number,number][]
const peaks: Ridge = [
  [-1,.64],[.26,.58],[.39,.43],[.46,.49],[.54,.36],[.57,.39],[.62,.34],
  [.65,.35],[.708,.25],[.735,.235],[.77,.16],[.795,.225],[.81,.24],
  [.85,.335],[.88,.36],[.94,.285],[.96,.30],[1.07,.45],[2,.6]
]

function paint(w: number, h: number, scale: number) {
  const compact = w <= h || w <= 600
  const water = Math.round(h * (compact ? .48 : .71))
  const span = compact ? Math.min(w * 1.72,h*1.35) : w
  const height = compact ? Math.min(h*.63,w*1.1) : Math.min(h,w*.82)
  const summit = w * (compact ? .64 : .77)
  const scene = document.createElement('canvas')
  scene.width = Math.ceil(w*scale)
  scene.height = Math.ceil(water*scale)
  const ctx = scene.getContext('2d')!
  ctx.scale(scale,scale)
  const sky = ctx.createLinearGradient(0,0,0,water)
  const colors = ['#050b17','#101e37','#284368','#925d70','#ff9967']
  colors.forEach((color,i) => sky.addColorStop(i/4,color))
  ctx.fillStyle = sky
  ctx.fillRect(0,0,w,water)
  const glow = ctx.createRadialGradient(summit,water*.79,0,summit,water*.79,height*.63)
  glow.addColorStop(0,'#ffad74')
  glow.addColorStop(.45,'#ff796348')
  glow.addColorStop(1,'#ff795000')
  ctx.fillStyle = glow
  ctx.fillRect(0,0,w,water)
  for(let i=0;i<w*water/950;i++){
    const x = hash(i,1)*w, y = hash(i,2)*water*.83
    const size = .5+hash(i,3)**6*1.6
    ctx.fillStyle = 'rgba(235,242,255,'+(.15+hash(i,4)*.7)+')'
    ctx.fillRect(x,y,size,size)
    if(size>2){
      ctx.fillRect(x-2,y+.6,6,.6)
      ctx.fillRect(x+.6,y-2,.6,6)
    }
  }

  // Project a ridge profile and shade the fluted rock faces below it.
  const step = compact ? 5 : Math.max(6.5,w/245)
  const row = step*1.38
  const glyphs = ' .:-=+x*#%@'
  ctx.font = '500 '+step*1.6+'px monospace'
  ctx.textBaseline = 'middle'
  for (let x=0; x<w; x+=step) {
    const u = (x-summit)/span+.77
    const k = peaks.findIndex(p => p[0] >= u)
    const [a,b] = peaks[k-1], [c,d] = peaks[k]
    const ridge = mix(b,d,(u-a)/(c-a)) + .034*rock(u*70,5) + .015*rock(u*230,2)
    const top = water + (ridge-.71)*height
    const distant = water - height*(.29+.1*rock(u*14,10)+.04*rock(u*75,1))
    const near = water-height*(.053+.22*Math.abs(u-.67)+.045*rock(u*17,7))
    for(let y=row/2; y<water+row; y+=row) {
      const random = hash(Math.round(x),Math.round(y))
      const z = (water-y)/height
      if(y<Math.min(top,distant,near)) continue
      let color = '#78617a', strength = .22, ink = '#e6a59f'
      if(y>=top) {
        const depth = (y-top)/height
        const side = u<.77 ? 1 : -1
        const warp = rock(u*24,z*12)*.012
        const f = (u-z*.19*side+warp)*62
        const relief = rock(f,z*7)*.72+rock(f*3,z*30)*.29
        const light = clamp(.45+relief*.95+(b>d ? .15 : -.21)+random*.15)
        const snow = clamp(.83-depth*3.4+(z-.35)*1.7+relief)
        const sun = clamp((light-.43)*3)*snow
        strength = clamp(.08+light*.4+snow*.18+sun*.44+random*.21-depth*.7)
        color = sun>.52 ? '#a14f46' : sun>.15 ? '#644056' : light>.61 ? '#283958' : '#132340'
        ink = sun>.75 ? '#ffdeaa' : sun>.4 ? '#ff996c' : sun>.1 ? '#ff8069' : snow>.44 ? '#afbadc' : '#6788bb'
      }
      if(y>=near){
        color = '#09172a'
        strength = .04+random*.22
        ink = '#466b96'
      }
      ctx.fillStyle = color
      ctx.fillRect(x,y-row/2,step+.5,row+.5)
      ctx.fillStyle = ink
      ctx.globalAlpha = clamp(strength*1.6)
      ctx.fillText(glyphs[Math.round(strength*10)],x,y)
      ctx.globalAlpha = 1
    }
  }
  // A tree line on each bank, receding into the valley.
  for(let x=0;x<w;x++){
    const u = (x-summit)/span+.77
    const bank = Math.abs(u-.69)
    const base = water-height*bank*(.21+.09*rock(u*22,3))
    const size = (2+bank*height*.16)*hash(x,20)
    ctx.fillStyle = '#060f1d'
    ctx.fillRect(x,base,1,water-base)
    if(hash(x,21)>.35) continue
    for(let t=0;t<size;t+=1){
      const r = t*(.07+.16*hash(x,t))
      ctx.fillRect(x-r,base-size+t,1+2*r,1.2)
    }
  }
  // Diffuse the bright snow into the sky once, before animating the lake.
  ctx.save()
  ctx.resetTransform()
  ctx.globalCompositeOperation = 'lighter'
  ctx.filter = 'blur('+12*scale+'px)'
  ctx.globalAlpha = .52
  ctx.drawImage(scene,0,0)
  ctx.restore()
  return scene
}

export function landscape(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0, visible = false, target = 0, offset = 0, last = 0
  let backdrop: ReturnType<typeof paint>
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    const scale = Math.min(devicePixelRatio,2)
    canvas.width = Math.round(w*scale)
    canvas.height = Math.round(h*scale)
    backdrop = paint(w,h,scale)
    sync()
  }
  function draw(time: number) {
    const scene = backdrop
    const w = canvas.width, line = scene.height, depth = canvas.height-line
    offset = motion.matches ? 0 : mix(offset,target,.08)
    ctx.drawImage(scene,offset-10,0,w+20,line)
    ctx.save()
    ctx.translate(0,line)
    ctx.scale(1,-1)
    for(let y=0;y<depth;y+=3){
      const t = y/depth
      const wave = Math.sin(y*.13+time*.0015)+Math.sin(y*.047-time*.001)+hash(y,6)*3-1.5
      const shift = wave*(2+t*9)
      const source = Math.max(0,line-4-t*line*.91-wave*t*14)
      ctx.drawImage(scene,0,source,w,4,offset-42+shift,-y-3,w+84,3)
    }
    ctx.restore()
    const fade = ctx.createLinearGradient(0,line,0,canvas.height)
    fade.addColorStop(0,'#17376177')
    fade.addColorStop(1,'#07132877')
    ctx.fillStyle = fade
    ctx.fillRect(0,line,w,depth)
  }
  function tick(time: number) {
    if(time-last>48){ draw(time); last=time }
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if(visible && backdrop && !motion.matches) frame = requestAnimationFrame(tick)
    else if(backdrop) draw(0)
  }
  function move(e: PointerEvent) { target = (e.clientX/window.innerWidth-.5)*16 }
  const size = new ResizeObserver(resize)
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
  size.observe(canvas)
  visibility.observe(canvas)
  motion.addEventListener('change',sync)
  window.addEventListener('pointermove',move)
  return () => {
    size.disconnect()
    visibility.disconnect()
    cancelAnimationFrame(frame)
    motion.removeEventListener('change',sync)
    window.removeEventListener('pointermove',move)
  }
}
