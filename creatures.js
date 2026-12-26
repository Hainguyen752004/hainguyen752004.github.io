/* The animals of this sea, drawn in a 400 x 300 box. --c is the body colour, the rest is mixed from it. */
const N = '#0c265c',
  O = 'stroke="var(--d)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"',
  B = `fill="var(--c)" ${O}`,
  L = 'fill="var(--l)"';
const eye = (x, y, r = 11) =>
  `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.36}" fill="#fff"/></g>`;
const chk = (x, y, r = 13) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.62}" fill="#ff7fab" opacity=".75"/>`;
const mou = (x, y, s = 10) =>
  `<path d="M${x - s} ${y}q${s} ${s * 1.1} ${s * 2} 0" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`;
const face = (x, y, g = 30, r = 11) =>
  eye(x - g, y, r) +
  eye(x + g, y, r) +
  chk(x - g - 14, y + 21, r * 1.2) +
  chk(x + g + 14, y + 21, r * 1.2) +
  mou(x, y + 14, r * 0.8);
const arm = (d, w, c = '') =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round" ${c}><path d="${d}" stroke="var(--d)" stroke-width="${w + 13}"/><path d="${d}" stroke="var(--c)" stroke-width="${w}"/></g>`;
export const K = {
  cakiem: {
    n: 'Cá kiếm',
    h: [224, 94, 44, 62],
    side: 1,
    g: () =>
      `<g class="wag" style="transform-origin:100% 50%"><path ${B} d="M84 158C52 138 26 104 14 62c34 14 62 38 84 72z"/><path ${B} d="M84 162c-28 22-48 52-56 90 32-12 56-34 74-66z"/></g><path ${B} d="M138 108c4-40 32-72 76-88-12 34-8 60 14 82z"/><path d="M300 136l92 14c5 1 5 7 0 8l-92 12z" fill="#eaf6fd" ${O}/><path d="M318 153h62" stroke="#a9c8de" stroke-width="4"/><path ${B} d="M66 160c44-72 158-92 232-36 16 12 24 24 24 32-14 42-86 72-158 62-46-7-78-28-98-58z"/><path ${L} d="M88 178c54 26 158 28 222-10-20 34-84 56-146 46-34-5-58-18-76-36z"/><rect x="300" y="120" width="15" height="70" rx="7" fill="#ffce40" stroke="#a8691a" stroke-width="6"/><path class="wag" style="transform-origin:90% 10%" ${B} d="M206 176c-10 32-36 58-72 68 4-32 18-56 42-74z"/>${eye(266, 140, 13)}${chk(240, 166, 14)}${mou(277, 167, 9)}`,
  },
  meo: {
    n: 'Mèo đuôi cá',
    h: [250, 52, 84, 72],
    g: () =>
      `<g class="wag" style="transform-origin:90% 70%"><path ${B} d="M92 200C54 206 22 184 10 146c30-4 52 4 72 20-8-28 0-56 22-76 18 30 18 66 4 96z"/></g><path ${B} d="M204 160C190 226 134 230 88 180l-18 26c50 92 222 98 236-28z"/><path d="M120 224q10-18 28-12M150 242q8-20 28-16M184 250q8-20 28-16M176 222q8-18 26-16M216 236q8-18 26-16" fill="none" stroke="var(--d)" stroke-width="5" stroke-linecap="round" opacity=".55"/><path ${B} d="M180 92l-8-66c26 4 46 16 60 34zM320 92l8-66c-26 4-46 16-60 34z"/><path d="M190 72l-4-28c12 4 20 10 28 18zM310 72l4-28c-12 4-20 10-28 18z" fill="#ff9dbd"/><ellipse cx="250" cy="120" rx="88" ry="72" ${B}/><path d="M250 52v22M228 56l5 18M272 56l-5 18" stroke="var(--d)" stroke-width="8" stroke-linecap="round" opacity=".6"/><ellipse cx="250" cy="150" rx="40" ry="28" ${L}/>${eye(216, 118, 13)}${eye(284, 118, 13)}${chk(192, 146, 14)}${chk(308, 146, 14)}<path d="M242 134h16l-8 9z" fill="${N}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M250 144c0 12-16 14-20 5M250 144c0 12 16 14 20 5" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M176 132l-34-7M176 146l-34 5M324 132l34-7M324 146l34 5" stroke="var(--d)" stroke-width="5" stroke-linecap="round"/><ellipse cx="208" cy="196" rx="22" ry="17" ${B}/><ellipse cx="292" cy="196" rx="22" ry="17" ${B}/>`,
  },
  sua: {
    n: 'Sứa',
    h: [200, 46, 100, 74],
    g: () =>
      [
        [128, 0],
        [168, 1],
        [208, 0],
        [246, 1],
        [280, 0],
      ]
        .map(([x, i]) =>
          arm(
            `M${x} 158c${i ? -18 : 18} 30 ${i ? 18 : -18} 54 0 ${i ? 112 : 92}`,
            10,
            `class="wag" style="transform-origin:50% 0"`,
          ),
        )
        .join('') +
      `<path ${B} d="M84 158C76 8 324 8 316 158c-2 22-26 24-38 8-10 22-32 22-40 0-10 22-30 22-38 0-8 22-30 22-40 0-8 22-32 22-40 0-12 16-34 14-36-8z"/><path d="M120 92c10-26 28-40 54-46" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".65"/>${face(200, 116, 38, 13)}`,
  },
  bachtuoc: {
    n: 'Bạch tuộc',
    h: [200, 30, 96, 86],
    g: () =>
      [
        'M132 178C96 190 78 218 44 204',
        'M154 196c-22 34-40 60-78 62',
        'M182 204c-4 34-16 60-38 80',
        'M218 204c4 34 16 60 38 80',
        'M246 196c22 34 40 60 78 62',
        'M268 178c36 12 54 40 88 26',
      ]
        .map((d, i) =>
          arm(
            d,
            22,
            `class="wag" style="transform-origin:${i < 3 ? 100 : 0}% 0;animation-delay:-${i * 0.4}s"`,
          ),
        )
        .join('') +
      `<path ${B} d="M200 30c70 0 104 48 100 104-3 46-40 84-100 84s-97-38-100-84C96 78 130 30 200 30z"/><path d="M130 96c6-22 20-34 40-40" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/>${face(200, 134, 38, 13)}`,
  },
  rua: {
    n: 'Rùa biển',
    h: [322, 86, 44, 46],
    g: () =>
      `<path ${B} d="M66 186c-22 0-38 12-48 30 24 8 46 2 62-14z"/><path class="wag" style="transform-origin:90% 0" ${B} d="M120 196c-22 26-52 42-86 40 12-32 34-52 64-60z"/><circle cx="322" cy="134" r="50" ${B}/><path d="M56 192C58 90 142 50 200 60c58 6 92 58 92 132-60 26-176 26-236 0z" fill="var(--k)" ${O}/><path d="M142 78l38 38-22 52-52-4-14-44zM180 116h52l34-26M232 116l20 46 36-2M158 168l16 40M252 162l-14 46M106 164l-22 34" fill="none" stroke="var(--d)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".6"/><path d="M54 190c60 28 180 28 240 0l-4 20c-60 24-172 24-232 0z" ${L} stroke="var(--d)" stroke-width="7" stroke-linejoin="round"/><path class="wag" style="transform-origin:20% 0" ${B} d="M214 206c2 38-16 66-48 84-12-32-6-62 12-84z"/>${eye(334, 128, 12)}${chk(316, 150, 13)}${mou(350, 150, 8)}`,
  },
  canoc: {
    n: 'Cá nóc',
    h: [204, 42, 108, 100],
    g: () =>
      `<path class="wag" style="transform-origin:100% 50%" ${B} d="M98 148C70 150 44 134 26 106c-6 32-4 62 4 90 18-24 42-36 70-34z"/><path d="${Array.from(
        { length: 18 },
        (_, i) => {
          const a = (i * Math.PI) / 9,
            c = Math.cos,
            s = Math.sin,
            p = (r, b) => (204 + r * 1.03 * c(b)).toFixed(0) + ' ' + (152 + r * 0.97 * s(b)).toFixed(0);
          return `M${p(104, a - 0.09)}L${p(133, a)}L${p(104, a + 0.09)}z`;
        },
      ).join(
        '',
      )}" ${B}/><ellipse cx="204" cy="152" rx="112" ry="106" ${B}/><path ${L} d="M108 186c40 26 152 26 192 0-16 44-54 68-96 68s-80-24-96-68z"/><path class="wag" style="transform-origin:0 50%" ${B} d="M302 142c20-20 42-28 66-26-2 26-18 46-46 56z"/>${face(208, 136, 42, 16)}`,
  },
  cua: {
    n: 'Cua',
    h: [200, 112, 70, 40],
    g: () =>
      ['M98 204l-46 12-14 36', 'M112 224l-34 24-4 32', 'M302 204l46 12 14 36', 'M288 224l34 24 4 32']
        .map((d) => arm(d, 12))
        .join('') +
      arm('M104 170C70 160 56 136 60 112', 18) +
      arm('M296 170c34-10 48-34 44-58', 18) +
      `<g class="wag" style="transform-origin:50% 100%"><path ${B} d="M62 116C24 104 18 56 50 30c0 22 8 34 22 42 4-16 14-28 30-34 14 38-2 76-40 78z"/></g><g class="wag" style="transform-origin:50% 100%;animation-delay:-.7s"><path ${B} d="M338 116c38-12 44-60 12-86 0 22-8 34-22 42-4-16-14-28-30-34-14 38 2 76 40 78z"/></g>${arm('M172 128V96', 8) + arm('M228 128V96', 8)}<ellipse cx="200" cy="184" rx="112" ry="70" ${B}/><path d="M118 160c12-18 28-26 48-30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".6"/><circle cx="172" cy="88" r="20" fill="#fff" ${O}/><circle cx="228" cy="88" r="20" fill="#fff" ${O}/>${eye(174, 89, 10)}${eye(226, 89, 10)}${chk(134, 190, 16)}${chk(266, 190, 16)}${mou(200, 184, 14)}`,
  },
  canhcut: {
    n: 'Chim cánh cụt',
    h: [200, 22, 74, 72],
    g: () =>
      `<path d="M160 276c-22-4-40 4-44 16h70zM240 276c22-4 40 4 44 16h-70z" fill="#ffb32e" stroke="#a8691a" stroke-width="6" stroke-linejoin="round"/><path class="wag" style="transform-origin:100% 0" ${B} d="M126 138c-32 20-50 52-52 90 26-4 46-16 60-36z"/><path class="wag" style="transform-origin:0 0;animation-delay:-.6s" ${B} d="M274 138c32 20 50 52 52 90-26-4-46-16-60-36z"/><path ${B} d="M200 20c56 0 78 42 78 84 0 26 12 54 12 92 0 56-38 88-90 88s-90-32-90-88c0-38 12-66 12-92 0-42 22-84 78-84z"/><path d="M200 82c14-22 60-14 58 26-1 24 12 48 12 82 0 48-30 76-70 76s-70-28-70-76c0-34 13-58 12-82-2-40 44-48 58-26z" fill="#fff"/>${eye(172, 110, 11)}${eye(228, 110, 11)}${chk(154, 134, 12)}${chk(246, 134, 12)}<path d="M182 124c10-7 26-7 36 0-4 14-12 20-18 20s-14-6-18-20z" fill="#ffb32e" stroke="#a8691a" stroke-width="5" stroke-linejoin="round"/>`,
  },
};
export const HAT = {
  '': 'Không đội gì',
  vuongmien: 'Vương miện',
  tainghe: 'Tai nghe',
  mungu: 'Mũ ngủ',
  totnghiep: 'Mũ tốt nghiệp',
};
const hat = (k, q) => {
  if (!k || !q) return '';
  const [x, y, w, e] = q.h,
    s = ((w / 72) * (q.side ? 1.05 : 0.9)).toFixed(2);
  if (k === 'tainghe')
    return q.side
      ? `<g fill="none" stroke-linecap="round"><path d="M${x - 14} ${y + e - 6}C${x - 34} ${y + 20} ${x - 30} ${y - 8} ${x - 8} ${y - 14}" stroke="${N}" stroke-width="20"/><path d="M${x - 14} ${y + e - 6}C${x - 34} ${y + 20} ${x - 30} ${y - 8} ${x - 8} ${y - 14}" stroke="#ffce40" stroke-width="8"/></g><circle cx="${x - 12}" cy="${y + e - 8}" r="25" fill="${N}"/><circle cx="${x - 12}" cy="${y + e - 8}" r="13" fill="#ffce40"/>`
      : `<path d="M${x - w - 4} ${y + e}C${x - w - 8} ${y - 42} ${x + w + 8} ${y - 42} ${x + w + 4} ${y + e}" fill="none" stroke="${N}" stroke-width="16"/><g fill="#ffce40" stroke="${N}" stroke-width="9"><rect x="${x - w - 20}" y="${y + e - 28}" width="30" height="58" rx="15"/><rect x="${x + w - 10}" y="${y + e - 28}" width="30" height="58" rx="15"/></g>`;
  if (k === 'vuongmien')
    return `<g transform="translate(${x} ${y + 8}) rotate(${q.side ? -8 : 4}) scale(${s})"><path d="M-44 0l-8-54 28 24L0-66l24 36 28-24-8 54c-24 9-64 9-88 0z" fill="#ffce40" stroke="#a8691a" stroke-width="7" stroke-linejoin="round"/><circle cy="-15" r="8" fill="#c41478"/><circle cx="-25" cy="-14" r="5" fill="#fff"/><circle cx="25" cy="-14" r="5" fill="#fff"/></g>`;
  if (k === 'totnghiep')
    return `<g transform="translate(${x} ${y + 14}) rotate(${q.side ? -6 : 5}) scale(${(s * 1.25).toFixed(2)})"><path d="M-40-26v24c16 14 64 14 80 0v-24z" fill="#1d2f6b" stroke="#0a1b45" stroke-width="7" stroke-linejoin="round"/><path d="M0-66l82 32-82 32-82-32z" fill="#2b469c" stroke="#0a1b45" stroke-width="7" stroke-linejoin="round"/><path d="M0-34l54 14v36" fill="none" stroke="#ffce40" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="10" fill="#ffce40"/></g>`;
  return `<g transform="translate(${x} ${y + 16}) scale(${s})"><path d="M-62 0C-54-70 22-96 74-44c18 18 22 40 18 58-14-26-28-26-34-14z" fill="#c41478" stroke="#7d0c4c" stroke-width="7" stroke-linejoin="round"/><path d="M-64 2c36-20 90-20 126 0" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/><circle cx="92" cy="20" r="17" fill="#fff" stroke="#cee2f0" stroke-width="4"/></g>`;
};
export const tint = (c) =>
  `--c:${/^#[0-9a-f]{6}$/i.test(c) ? c : '#4aa3f0'};--d:color-mix(in srgb,var(--c) 42%,#141c4e);--l:color-mix(in srgb,var(--c) 26%,#fff);--k:color-mix(in srgb,var(--c) 72%,#1d3a78)`;
export const pet = (f, x = '') => {
  const q = K[f.kind] || K.canoc;
  return `<svg viewBox="0 0 400 300" style="${tint(f.color)}" aria-hidden="true" ${x}>${q.g()}${hat(f.hat, q)}</svg>`;
};
