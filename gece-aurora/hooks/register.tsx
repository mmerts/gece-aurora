import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gece aurora: lacivert-siyah yüzeyler, camgöbeği vurgu, üstte yavaş dalgalanan kuzey ışıkları ve yıldızlar.
const { theme, problems } = makeColors({
  label: 'Gece aurora',
  only: 'dark',
  roles: { accent: '#3fd4e6', danger: '#ff5c7a', success: '#4ee39a', warning: '#ffb547', pro: '#b18cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0e1a',
        'surface-1': '#10162a',
        'surface-2': '#151c33',
        'surface-3': '#1a2240',
        'text-primary': '#e8f1ff',
        'text-secondary': '#b4c3e0',
        'text-muted': '#8c9cc0',
      },
    },
  },
})

const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 197) % 1600
  const y = (i * 131) % 520
  const r = i % 7 === 0 ? 1.6 : 0.9
  return `<circle class="s s${i % 3}" cx="${x}" cy="${y}" r="${r}"/>`
}).join('')

const scene = (fx = '', fxStyle = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a16"/><stop offset="1" stop-color="#0a0e1a"/></linearGradient>
<linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd4e6" stop-opacity="0"/><stop offset=".5" stop-color="#3fd4e6" stop-opacity=".35"/><stop offset="1" stop-color="#4ee39a" stop-opacity="0"/></linearGradient>
<linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b18cff" stop-opacity="0"/><stop offset=".55" stop-color="#b18cff" stop-opacity=".28"/><stop offset="1" stop-color="#3fd4e6" stop-opacity="0"/></linearGradient>
<filter id="b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
</defs>
<style>
.w1{animation:drift 26s ease-in-out infinite alternate}
.w2{animation:drift 34s ease-in-out infinite alternate-reverse}
.w3{animation:pulse 11s ease-in-out infinite}
.s{fill:#e8f1ff}
.s0{animation:tw 4s ease-in-out infinite}.s1{animation:tw 6s ease-in-out infinite 1s}.s2{opacity:.5}
@keyframes drift{from{transform:translateX(-90px) skewX(-4deg)}to{transform:translateX(90px) skewX(4deg)}}
@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes tw{0%,100%{opacity:.25}50%{opacity:.9}}
@media (prefers-reduced-motion: reduce){.w1,.w2,.w3,.s0,.s1{animation:none}}
${fxStyle}
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<g>${STARS}</g>
<g filter="url(#b)">
<path class="w1 w3" d="M-100 260 C 200 120, 420 330, 760 200 S 1300 90, 1700 230 L 1700 420 C 1300 300, 1100 470, 760 380 S 200 330, -100 450 Z" fill="url(#a1)"/>
<path class="w2" d="M-100 160 C 260 60, 520 250, 860 140 S 1400 40, 1700 150 L 1700 300 C 1350 220, 1100 340, 820 270 S 250 230, -100 330 Z" fill="url(#a2)"/>
</g>
${fx}
</svg>`

// Aksiyon efektleri: tek seferlik animasyonlar, aurora'nın üstüne biner; birkaç saniye sonra sahne normale döner.
const once = (name: string, dur: string) => `animation:${name} ${dur} cubic-bezier(.2,.7,.2,1) 1 both`
const FX: Record<string, string> = {
  // git merge: iki ışık dalı ortada birleşip yeşil bir patlama yapar
  merge: scene(
    `<g fill="none" stroke-width="12" stroke-linecap="round">
      <path class="br b1" d="M 200 120 C 500 140, 650 420, 800 500" stroke="#b18cff"/>
      <path class="br b2" d="M 1400 120 C 1100 140, 950 420, 800 500" stroke="#3fd4e6"/>
      <path class="br b3" d="M 800 500 L 800 900" stroke="#4ee39a"/>
    </g>
    <circle class="boom" cx="800" cy="500" r="60" fill="none" stroke="#4ee39a" stroke-width="14"/>
    <circle class="boom2" cx="800" cy="500" r="70" fill="#4ee39a"/>`,
    `.br{stroke-dasharray:1200;stroke-dashoffset:1200;filter:drop-shadow(0 0 22px #4ee39a)}
     .b1,.b2{${once('draw', '1.8s')}} .b3{${once('draw', '1.4s')};animation-delay:1.7s}
     .boom{transform-origin:800px 500px;${once('ring', '2.4s')};animation-delay:1.7s}
     .boom2{transform-origin:800px 500px;${once('flash', '1.8s')};animation-delay:1.7s}
     @keyframes draw{to{stroke-dashoffset:0}}
     @keyframes ring{0%{transform:scale(.2);opacity:1}100%{transform:scale(9);opacity:0}}
     @keyframes flash{0%{transform:scale(.3);opacity:.9}100%{transform:scale(3);opacity:0}}`,
  ),
  // git commit: ortadan camgöbeği halkalar yayılır
  commit: scene(
    [0, 1, 2, 3, 4].map(i => `<circle class="rg r${i}" cx="800" cy="500" r="70" fill="none" stroke="#3fd4e6" stroke-width="12"/>`).join(''),
    `.rg{transform-origin:800px 500px;${once('ring', '2.6s')};opacity:0;filter:drop-shadow(0 0 20px #3fd4e6)}
     .r3{animation-delay:1.05s}.r4{animation-delay:1.4s}
     .r1{animation-delay:.35s}.r2{animation-delay:.7s}
     @keyframes ring{0%{transform:scale(.2);opacity:1}100%{transform:scale(8);opacity:0}}`,
  ),
  // git push / deploy: alttan yukarı fırlayan ışık çizgileri
  push: scene(
    Array.from({ length: 24 }, (_, i) => `<line class="up u${i % 5}" x1="${40 + i * 66}" y1="1100" x2="${40 + i * 66}" y2="850" stroke="${i % 2 ? '#3fd4e6' : '#b18cff'}" stroke-width="10" stroke-linecap="round"/>`).join(''),
    `.up{${once('fly', '2.2s')};filter:drop-shadow(0 0 18px #3fd4e6)}
     .u1{animation-delay:.15s}.u2{animation-delay:.3s}.u3{animation-delay:.45s}.u4{animation-delay:.6s}
     @keyframes fly{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-1150px);opacity:0}}`,
  ),
  // testler geçti: yeşil-camgöbeği konfeti yağmuru
  pass: scene(
    Array.from({ length: 90 }, (_, i) => `<rect class="cf c${i % 4}" x="${(i * 173) % 1600}" y="${-40 - (i % 6) * 60}" width="26" height="40" rx="3" fill="${['#4ee39a', '#3fd4e6', '#b18cff', '#ffb547'][i % 4]}"/>`).join(''),
    `.cf{${once('fall', '3.4s')}}
     .c1{animation-delay:.2s}.c2{animation-delay:.4s}.c3{animation-delay:.6s}
     @keyframes fall{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(1100px) rotate(540deg);opacity:0}}`,
  ),
  // hata: kenarlardan kırmızı bir nabız
  fail: scene(
    `<rect class="red" x="0" y="0" width="1600" height="1000" fill="none" stroke="#ff5c7a" stroke-width="140"/>`,
    `.red{${once('pulse2', '2.6s')};filter:blur(28px)}
     @keyframes pulse2{0%,100%{opacity:0}15%,45%,75%{opacity:1}30%,60%{opacity:.3}}`,
  ),
}

// Komuta ve sonuca bakıp hangi efektin oynayacağını seçer
function pick(cmd: string, isError: boolean): string | undefined {
  if (isError) {
    return 'fail'
  }
  if (/\bgit\s+merge\b|\bgh\s+pr\s+merge\b/.test(cmd)) return 'merge'
  if (/\bgit\s+push\b|\bdeploy\b|\|\s*ssh\b|\bscp\b|\brsync\b/.test(cmd)) return 'push'
  if (/\bgit\s+commit\b/.test(cmd)) return 'commit'
  if (/\b(test|pytest|jest|vitest)\b/.test(cmd)) return 'pass'
  return undefined
}


const GLASS = { blur: 0, tint: '#0a0e1a', opacity: 0.35 }
const LOOK: ThemeSetArgs = { colors: theme, backdrop: { scene: 'aurora', glass: GLASS } }
const AURORA = scene()
const SCENES: Record<string, string> = { aurora: AURORA, ...FX }
let back: { cancel(): void } | undefined

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  // Bash/PowerShell komutu bitince: uygun efekti oynat, 4.5 sn sonra aurora'ya dön
  on('tool.call', async ($, e, next) => {
    const ran = await next(e)
    if (e.tool !== 'Bash' && e.tool !== 'PowerShell') {
      return ran
    }
    const cmd = e.command
    const fx = pick(cmd, ran.isError === true)
    if (fx === undefined || (fx === 'fail' && !/git|test|pytest|npm|deploy|ssh/.test(cmd))) {
      return ran
    }
    back?.cancel()
    void $.theme.set({ colors: theme, backdrop: { scene: fx, glass: { ...GLASS, opacity: 0.12 } } })
    back = $.clock.after(6000, () => {
      void $.theme.set(LOOK)
    })
    return ran
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENES[e.props.scene] ?? AURORA} alt="Yıldızlı gökyüzünde yavaşça dalgalanan aurora" isInteractive />
  })
}
