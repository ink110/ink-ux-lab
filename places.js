// Original vector illustrations. No requests for tiles, photos or user data.
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const art = (w, h, body, cls = '') =>
  `<svg class="place-art ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${body}</svg>`
const gulls = `<path d="M223 30q5-2 10 5 3-6 10-6m9 10q4-2 7 3 3-5 7-6m-66 14q4-1 7 4 2-5 6-6" fill="none" stroke="#273764" stroke-width="2" stroke-linecap="round"/>`
export function coast(i = 1) {
  const sunset = i === 2
  const [sky, sea, sun, hill, sand] = sunset
    ? ['#f69981', '#906695', '#fff6be', '#542f64', '#ffb07b']
    : ['#94d8fd', '#1a99b1', '#fffcdc', '#115a6a', '#ffe5bb']
  return art(
    400,
    174,
    `<path fill="${sky}" d="M0 0H400V174H0z"/>${repeat(7, (n) => `<rect y="${n * 14}" width="400" height="14" fill="#fff5d1" opacity="${n * 0.07}"/>`)}
 <circle cx="279" cy="70" r="52" fill="${sun}" opacity=".18"/><circle cx="279" cy="70" r="31" fill="${sun}"/>
 <path d="M0 84Q40 55 67 58L183 98 249 90 311 98 365 72 400 75V130H0" fill="${hill}" opacity=".34"/>
 <path fill="${sea}" d="M0 96H400V174H0Z"/>
 ${repeat(30, (n) => `<path d="M${248 + ((n * 7) % 47)} ${97 + 2.3 * n}h${18 + (n % 6) * 5}" stroke="${sun}" stroke-width="2" opacity="${0.9 - n * 0.02}"/>`)}
 <path fill="${sand}" d="M0 154q24-12 129-9c179 5 160 25 271 0v29H0Z"/><path fill="${hill}" d="M0 21 45 51l44 16 23 42 88 23H0ZM400 60 344 94l-36 16h92Z"/>
 ${gulls}<path fill="#fff8e3" d="M118 109l6-58h11l6 58Z"/><path fill="#d75032" d="M120 86h19l-1-12h-17zm-2-34h23l-12-12Z"/><path fill="#17364a" d="M114 110h32v6h-32zM122 53h15v8h-15z"/>
 <path d="M68 106q21-12 60-3l38 9 20 18H60" fill="${hill}"/>
 <path d="M192 112h21l-5 5h-10z" fill="#213451"/><path d="M202 110V85l-12 25h20l-5-16v16Z" fill="#fff"/>
 ${repeat(14, (n) => `<path d="M${(n * 43) % 388} ${120 + n * 3}h${8 + (n % 4) * 5}" stroke="#ffe7d2" stroke-width="2" opacity=".55"/>`)}`,
  )
}
export function books() {
  return art(
    400,
    164,
    `<path fill="#b7daf2" d="M0 0H400V164H0z"/><path fill="#f3d6a4" d="M0 45H400V164H0z"/>
 <path fill="#a04d37" d="M0 45 200 5 400 45v9H0Z"/><path d="M0 62h400v85H0Z" fill="#274464"/>
 ${repeat(13, (n) => `<path d="M${n * 34 - 7} 55h9v96h-9z" fill="#f7ce93"/>`)}
 <path d="M0 98h400v4H0zM0 143h400v21H0" fill="#edb983"/><path d="M155 143V95a45 45 0 0190 0v48Z" fill="#ffe2bb"/><path d="M166 143V97a34 34 0 0168 0v46Z" fill="#412e36"/><path d="M148 143h104v6H148zm-10 10h124v6H138z" fill="#ffecd2"/>
 ${[42, 357].map((x) => `<circle cx="${x}" cy="97" r="44" fill="#236958"/><circle cx="${x - 11}" cy="83" r="30" fill="#42886b"/><path stroke="#473531" stroke-width="6" d="M${x} 104v58"/>`).join('')}`,
  )
}
export const room = art(
  480,
  177,
  `<path fill="#eed8ba" d="M0 0H480V177H0z"/><path fill="#9d6749" d="M0 67H242V177H0z"/>
 ${repeat(24, (i) => `<path d="M${i * 10} 67v71" stroke="#744531" opacity=".35" stroke-width="3"/>`)}
 <path d="M217 0h263v177H217Z" fill="#92d1f5"/><path fill="#1f95ad" d="M217 83H480V177H217z"/><path fill="#418495" d="M217 65 284 71 318 86H217zm263-21-66 31-57 9h123"/>
 <circle cx="367" cy="42" r="24" fill="#fff3bf"/>${gulls}
 ${repeat(12, (i) => `<path d="M${333 + ((i * 17) % 47)} ${85 + i * 3}h27" stroke="white" opacity=".72"/>`)}
 <path d="M236 118H480V177H236z" fill="#e5b483"/><path d="M248 0V128M336 0V128M426 0V128M217 110H480" stroke="#743f22" stroke-width="5"/>
 <path d="M196 0h70l-25 99 16 44h-61ZM446 0h34v150h-36l16-65z" fill="#fff1d7"/>
 <path d="M71 0v35" stroke="#714829" stroke-width="2"/><path d="M49 58q21-55 44 0Z" fill="#df8a39"/><path d="M48 58h46" stroke="#fff8d6" stroke-width="4"/>
 <path d="M0 103 198 95l169 50v32H0" fill="#f7f5ee"/><path d="M0 121 367 147v30H0" fill="#d0cbc4"/>
 <path fill="#fffefa" d="M16 86q29 9 70 0l6 28-86 5zm85-5q42 11 66 1l17 23-90 6Z"/>
 <path d="M91 115l152-7 75 21-181 7v41H91Z" fill="#237372"/><path d="M104 120v57m12-54v54" stroke="#7ac4b8" stroke-width="4"/>
 <path d="M382 98h59l-7 38h-62zM368 135h71v9h-71z" fill="#bd692c"/><path d="M373 142v24m61-24v24" stroke="#5e3627" stroke-width="5"/>`,
)
export const letter = art(
  210,
  122,
  `<ellipse cx="105" cy="108" rx="77" ry="7" fill="#dfe7fc"/><g transform="rotate(-8 100 61)"><path fill="#5374dd" d="M43 45 106 5l62 40v59H43z"/><rect x="62" y="22" width="87" height="71" rx="7" fill="#fff" stroke="#c3d4f9"/><path d="M76 38h51m-51 10h34" stroke="#c5d8fc" stroke-width="5" stroke-linecap="round"/><path fill="#6d96ff" d="M43 45l62 40 63-40v59H43z"/><path fill="#345ce1" d="M43 105l62-41 63 41Z"/></g><circle cx="157" cy="27" r="20" fill="#ff6959"/><path d="M157 18v11m0 5v2" stroke="white" stroke-width="4" stroke-linecap="round"/><path d="M34 22v20M24 32h20m143 34v12m-6-6h12" stroke="#efab37" stroke-width="4"/>`,
)
export const merch = art(
  148,
  126,
  `<circle cx="74" cy="63" r="57" fill="#ffd7a3"/><ellipse cx="77" cy="113" rx="45" ry="6" fill="#d4804266"/><g transform="rotate(12 77 65)">
 <path d="M52 22h55l-4 81q0 9-25 9t-23-9Z" fill="#fcfbf1"/><path d="M94 30h13l-5 76-14 5Z" fill="#e7debf"/><path d="M53 46h53l-3 38q-24 6-48 0Z" fill="#177462"/><path d="M48 17h62v14q-34 5-62 0Z" fill="#17372d"/><ellipse cx="79" cy="17" rx="31" ry="6" fill="#3c6856"/><path d="M79 64q-9-18-15-6t15 12q23-2 15-12t-15 6" fill="#fff2c8"/></g>`,
  'cupArt',
)
export function face(code) {
  const n = code.charCodeAt(0) % 3
  return art(
    60,
    60,
    `<circle cx="30" cy="30" r="30" fill="${['#dfe6ff', '#d0f1ec', '#ffe5c6'][n]}"/><path d="M6 64q1-22 24-22t24 22Z" fill="${['#5367bd', '#157564', '#ba5c24'][n]}"/><rect x="15" y="12" width="30" height="35" rx="15" fill="#ffbd8e"/><path d="M13 30q-4-25 17-25t17 25L36 17l-10 6 4-5Z" fill="#273048"/><path d="M24 28v2m12-2v2m-10 6q4 4 8 0" stroke="#4c3530" fill="none" stroke-linecap="round" stroke-width="2"/>${n === 1 ? '<path fill="#087166" d="M12 20q2-16 17-16t19 16H8Z"/>' : ''}`,
    'face',
  )
}
export function street(k) {
  const point = [
    [103, 95],
    [209, 184],
    [348, 31],
    [44, 212],
  ][+k[1]]
  return `<svg aria-hidden="true" viewBox="0 0 420 250" preserveAspectRatio="none" class="streets"><path fill="#ecf1f7" d="M0 0h420v250H0z"/><path d="M0 0h92L41 250H0Zm420 0-81 250h81" fill="#b3e5dc"/>
 <path d="M409 0 326 250" stroke="white" stroke-width="15"/>
 ${repeat(5, (i) => repeat(4, (j) => `<rect x="${78 + 63 * i - j * 4}" y="${j * 62 + 6}" width="${52 - (i % 2) * 4}" height="47" fill="${(i + j) % 4 ? '#d9e2ef' : '#b5e4cc'}" rx="5" stroke="#fff" stroke-width="2"/>`))}
 <path d="M160 0 192 250M27 70l395-23M0 215l388-33" stroke="white" stroke-width="9"/>
 ${repeat(10, (i) => `<circle cx="${25 + ((i * 42) % 340)}" cy="${18 + ((i * 47) % 215)}" r="6" fill="#83c8a6"/>`)}
 ${point ? `<path d="M241 95H173V${point[1]}H${point[0]}" fill="none" stroke="#2857ed" stroke-width="5" stroke-linejoin="round" class="walk"/>` : ''}</svg>`
}
