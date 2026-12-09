// the backdrop, full-bleed: lamplight breathing in from the lower left, a cool
// night glow at the upper right, faint rain across the whole field and dust
// rising through the lamp. a mask thins the motion toward the middle, where the
// words sit, so it lives in the edges.

const GRAPHITE = '#111418'
const MIDNIGHT_EDGE = '#0e1421'
const BRASS = '#b99a68'
const STEEL = '#7d93ad'
const RAIN = '#9fb3c9'
const MOTE = '#d9bf8f'

const WIDTH = 1600
const HEIGHT = 1000
const STREAK_COUNT = 46
const MOTE_COUNT = 22

// tiny seeded random so the scene is the same every load
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const rand = seeded(7)
const pick = (min: number, max: number) => min + rand() * (max - min)
const fixed = (n: number) => n.toFixed(1)

const streaks = Array.from({ length: STREAK_COUNT }, (_, i) => {
  const x = (WIDTH / STREAK_COUNT) * i + pick(-12, 12)
  const len = pick(26, 70)
  return `<line class="drop" x1="${fixed(x)}" y1="0" x2="${fixed(x - len * 0.08)}" y2="${fixed(len)}" style="animation-duration:${fixed(pick(9, 16))}s;animation-delay:-${fixed(pick(0, 16))}s"/>`
}).join('')

const motes = Array.from({ length: MOTE_COUNT }, () => {
  const x = pick(20, 620)
  const y = pick(720, 1000)
  return `<circle class="mote" cx="${fixed(x)}" cy="${fixed(y)}" r="${fixed(pick(0.9, 1.9))}" fill-opacity="${pick(0.16, 0.3).toFixed(2)}" style="animation-duration:${fixed(pick(45, 80))}s;animation-delay:-${fixed(pick(0, 80))}s"/>`
}).join('')

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
<defs>
<radialGradient id="ground" cx="50%" cy="45%" r="75%">
<stop offset="0" stop-color="${GRAPHITE}"/><stop offset="0.5" stop-color="${GRAPHITE}"/><stop offset="1" stop-color="${MIDNIGHT_EDGE}"/>
</radialGradient>
<radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx="0" cy="${HEIGHT}" r="900">
<stop offset="0" stop-color="${BRASS}" stop-opacity="0.11"/><stop offset="0.4" stop-color="${BRASS}" stop-opacity="0.04"/><stop offset="1" stop-color="${BRASS}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="night" gradientUnits="userSpaceOnUse" cx="${WIDTH}" cy="0" r="900">
<stop offset="0" stop-color="${STEEL}" stop-opacity="0.07"/><stop offset="0.5" stop-color="${STEEL}" stop-opacity="0.02"/><stop offset="1" stop-color="${STEEL}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="edges" cx="50%" cy="50%" r="70%">
<stop offset="0" stop-color="#fff" stop-opacity="0.15"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="1"/>
</radialGradient>
<mask id="quiet"><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#edges)"/></mask>
</defs>
<style>
.lamp{transform-box:fill-box;transform-origin:0% 100%;animation:lamp 48s ease-in-out infinite alternate}
@keyframes lamp{from{opacity:.75;transform:scale(1)}to{opacity:1;transform:scale(1.08)}}
.night{transform-box:fill-box;transform-origin:100% 0%;animation:night 62s ease-in-out infinite alternate}
@keyframes night{from{opacity:1;transform:scale(1.05)}to{opacity:.7;transform:scale(1)}}
.drop{stroke:${RAIN};stroke-opacity:.075;stroke-width:1.2;stroke-linecap:round;animation:fall linear infinite}
@keyframes fall{from{transform:translate(0,-80px)}to{transform:translate(-80px,${HEIGHT}px)}}
.mote{fill:${MOTE};opacity:0;animation:rise linear infinite}
@keyframes rise{0%{transform:translate(0,0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translate(60px,-620px);opacity:0}}
@media (prefers-reduced-motion:reduce){.lamp,.night,.drop,.mote{animation:none}.mote{opacity:1}}
</style>
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#ground)"/>
<rect class="night" width="${WIDTH}" height="${HEIGHT}" fill="url(#night)"/>
<rect class="lamp" width="${WIDTH}" height="${HEIGHT}" fill="url(#lamp)"/>
<g mask="url(#quiet)">
<g>${streaks}</g>
<g>${motes}</g>
</g>
</svg>`
