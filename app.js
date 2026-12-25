const $ = (s) => document.querySelector(s),
  esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => '&#' + m.charCodeAt() + ';'),
  uid = () => Math.random().toString(36).slice(2, 9);

/* ---- Where the diary lives: data.json and img/ in this repository ---- */
const REPO = 'Hainguyen752004/hainguyen752004.github.io',
  API = 'https://api.github.com/repos/' + REPO,
  BOX = 'bien-khoa';
let token = '';
try {
  token = localStorage.getItem(BOX) || '';
} catch {}
const gh = async (path, o = {}) => {
  const r = await fetch(API + path, {
    method: o.method || 'GET',
    cache: 'no-store',
    body: o.body && JSON.stringify(o.body),
    headers: {
      Accept: o.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      Authorization: 'Bearer ' + token,
    },
  });
  if (!r.ok) throw Object.assign(new Error('GitHub ' + r.status), { status: r.status });
  return o.raw ? r.text() : r.json();
};
let SRC = await fetch('data.json', { cache: 'no-cache' })
  .then((r) => {
    if (!r.ok) throw 0;
    return r.text();
  })
  .catch(() => {
    $('#root').textContent = 'Biển đang động, chưa tải được nhật ký. Tải lại trang giúp mình nha.';
    throw new Error('data.json');
  });
let D = JSON.parse(SRC),
  own = false,
  at = 'top',
  sub = {},
  pg = {},
  way = 'down';
const fresh = {};

/* ---- Creatures: 400 x 300, --c is the friend's colour ---- */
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
const K = {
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
const HAT = { '': 'Không đội gì', vuongmien: 'Vương miện', tainghe: 'Tai nghe', mungu: 'Mũ ngủ' };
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
  return `<g transform="translate(${x} ${y + 16}) scale(${s})"><path d="M-62 0C-54-70 22-96 74-44c18 18 22 40 18 58-14-26-28-26-34-14z" fill="#c41478" stroke="#7d0c4c" stroke-width="7" stroke-linejoin="round"/><path d="M-64 2c36-20 90-20 126 0" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/><circle cx="92" cy="20" r="17" fill="#fff" stroke="#cee2f0" stroke-width="4"/></g>`;
};
const tint = (c) =>
  `--c:${/^#[0-9a-f]{6}$/i.test(c) ? c : '#4aa3f0'};--d:color-mix(in srgb,var(--c) 42%,#141c4e);--l:color-mix(in srgb,var(--c) 26%,#fff);--k:color-mix(in srgb,var(--c) 72%,#1d3a78)`;
const pet = (f, x = '') => {
  const q = K[f.kind] || K.canoc;
  return `<svg viewBox="0 0 400 300" style="${tint(f.color)}" aria-hidden="true" ${x}>${q.g()}${hat(f.hat, q)}</svg>`;
};

/* ---- Page ---- */
$('#root').innerHTML =
  `<nav id="nav" aria-label="Các tầng biển"></nav><header class="hero" id="p-top"><canvas id="top" role="img" aria-label="Bé hải cẩu đội mũ ngủ đang ngủ trên lưng cá voi, trôi trên mặt biển"></canvas><div><h1>Nhật ký ZinZin</h1><p>Chỗ để kể chuyện vui. Mỗi người bạn là một con vật bơi dưới kia, chọn tên rồi lặn xuống chào nha.</p><div class="row"><button class="b hot" data-a="dive">Lặn xuống</button><button class="b" data-a="wake">Gọi Zin dậy</button></div></div><p id="zz" class="say" role="status"></p></header>
<canvas id="life" aria-hidden="true"></canvas><main class="sea" id="sea"><div id="pane" role="tabpanel" style="flex:1;display:flex;flex-direction:column"></div><div class="gap" id="gap" hidden></div></main>
<footer class="floor" id="p-floor" hidden><svg class="reef" viewBox="0 0 1200 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div class="in"><div><h2>Đáy biển còn rộng lắm</h2><p>Bóng nào đây? Có thể là bạn đó. Kết bạn Discord với mình rồi kể một chuyện vui, mình thả thêm một con vật xuống biển.</p><div class="row"><button class="b hot" data-a="copy">Chép Discord: zinzin5876</button><button class="b pale" data-a="fish">Vớt đại một chuyện</button></div></div><div class="shade" id="shade"></div></div></footer>
<div id="bar" role="status"><span>Chưa lưu</span><button class="b pale" data-a="undo">Bỏ</button><button class="b hot" data-a="save">Lưu lên biển</button></div><div id="toast" role="status" aria-live="polite"></div><dialog id="dlg"></dialog>`;
$('.reef').innerHTML = (() => {
  const k = (x, h, c, w = 17) =>
      `<path class="wag" style="transform-origin:50% 100%;animation-duration:${2.4 + (x % 5) * 0.3}s" d="M${x} 262c-${h * 0.16}-${h * 0.3} ${h * 0.16}-${h * 0.5} 0-${h * 0.75}s${h * 0.1}-${h * 0.2} 0-${h * 0.25}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
    cr = (x, y, s, c) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0v-90M0-34c-34-4-46-22-46-56M0-52c30-4 42-20 42-48M-46-66c-16-2-24-12-24-30M42-74c14-2 22-10 22-26M0-90c-12-8-16-18-14-32M0-90c12-6 16-14 16-26" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="M0 214C140 170 300 176 430 214s260 50 400 14 250-52 370-18v80H0z" fill="var(--sand2)"/>${k(70, 210, '#1f9e86') + k(104, 160, '#35bd9c') + k(1120, 220, '#1f9e86') + k(1086, 170, '#35bd9c') + k(1158, 140, '#35bd9c') + k(560, 110, '#1f9e86', 13) + k(584, 80, '#35bd9c', 13)}${cr(230, 244, 1.25, '#ff7d6e') + cr(330, 262, 0.72, '#ffb35c') + cr(930, 250, 1.1, '#e85a9c') + cr(1010, 266, 0.66, '#ff7d6e')}<path d="M0 252C200 214 380 236 560 256s420 30 640-14v52H0z" fill="var(--sand)"/><g transform="translate(700 248)"><path d="M-58 0c0-34 18-52 58-52s58 18 58 52z" fill="#a8602c" stroke="#5f3013" stroke-width="7" stroke-linejoin="round"/><path d="M-62-2h124v34H-62z" fill="#c2763a" stroke="#5f3013" stroke-width="7" stroke-linejoin="round"/><path d="M-28-46V30M28-46V30" stroke="#5f3013" stroke-width="7"/><rect x="-13" y="-12" width="26" height="26" rx="6" fill="#ffce40" stroke="#5f3013" stroke-width="6"/></g><path transform="translate(440 262) rotate(14)" d="M0-28l8 18 20 2-15 13 5 20L0 14l-18 11 5-20-15-13 20-2z" fill="#ff9b6a" stroke="#c4562c" stroke-width="5" stroke-linejoin="round"/>`;
})();
const dm = (s) => (/^\d{4}-\d\d-\d\d$/.test(s || '') ? s.split('-').reverse().join('/') : '');
const pick = (p) => fresh[p] || (/^(data:image\/|img\/[\w.-]+$)/.test(p || '') ? p : '');
const story = (f, s) =>
  `<li id="s-${esc(s.id)}"><h3>${esc(s.title)}</h3>${dm(s.date) ? `<time>${dm(s.date)}</time>` : ''}${pick(s.img) ? `<img src="${esc(pick(s.img))}" alt="Ảnh của chuyện ${esc(s.title)}">` : ''}<p>${esc(s.text)}</p>${own ? `<div class="row"><button class="b pale" data-a="story" data-f="${esc(f.id)}" data-s="${esc(s.id)}">Sửa chuyện</button></div>` : ''}</li>`;
/* Bragging: each line is "big | small | link" */
const cut = (l) =>
    String(l)
      .split('|')
      .map((x) => x.trim()),
  web = (u) => (/^https:\/\//.test(u || '') ? u : '');
const medal = (t) => {
  const c = /nhất|vàng/i.test(t)
    ? ['#ffd75e', '#a8691a']
    : /nhì|bạc/i.test(t)
      ? ['#dfe9f2', '#7d93a8']
      : /giải ba|đồng/i.test(t)
        ? ['#e79a5b', '#8a4a1c']
        : /khuyến khích/i.test(t)
          ? ['#ffce40', '#a8691a']
          : ['#8fdcf0', '#1f6fa8'];
  return `<svg viewBox="0 0 44 50" aria-hidden="true"><path d="M10 24L4 47l9-4 5 7 6-20zM34 24l6 23-9-4-5 7-6-20z" fill="#c41478"/><circle cx="22" cy="19" r="17" fill="${c[0]}" stroke="${c[1]}" stroke-width="3"/><path d="M22 9l3 6.500 7 .8-5.200 4.800 1.400 7L22 24.600 15.800 28.100l1.400-7L12 16.300l7-.8z" fill="${c[1]}"/></svg>`;
};
const some = (a) => (a || []).filter((x) => String(x).trim());
const gold = (f) => {
  const A = some(f.facts),
    K2 = some(f.links)
      .map(cut)
      .filter((x) => web(x[1]));
  return f.bio || A.length || K2.length
    ? `<div class="gold"><div><h3>Bảng vàng của ${esc(f.name)}</h3>${f.bio ? `<p>${esc(f.bio)}</p>` : ''}${
        A.length
          ? `<dl>${A.map(cut)
              .map(([a, b]) => `<div><dt>${esc(b)}</dt><dd>${esc(a)}</dd></div>`)
              .join('')}</dl>`
          : ''
      }${K2.length ? `<div class="row">${K2.map(([a, u]) => `<a class="b" href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join('')}</div>` : ''}</div></div>`
    : '';
};
const prize = (f) => {
  const W = some(f.awards);
  return W.length
    ? `<div class="gold"><ul>${W.map(cut)
        .map(([a, b]) => `<li>${medal(a)}<div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`)
        .join('')}</ul></div>`
    : '';
};
const made = (f) => {
  const M = some(f.works).map(cut);
  return M.length
    ? `<div class="made"><h3>Những thứ từng làm hồi đại học</h3>${f.note ? `<p>${esc(f.note)}</p>` : ''}<ul>${M.map(([a, b, u]) => `<li>${web(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">` : '<div>'}<b>${esc(a)}</b>${esc(b)}${web(u) ? '</a>' : '</div>'}</li>`).join('')}</ul></div>`
    : '';
};
/* Stories come a few at a time, so a tab never grows into a long scroll */
const pages = (f) => {
  const P = [];
  let n = 9;
  for (const s of f.stories) {
    const w = (s.img ? 2 : 1) + ((s.text || '').length > 420 ? 1 : 0);
    if (n + w > 2) {
      P.push([]);
      n = 0;
    }
    P[P.length - 1].push(s);
    n += w;
  }
  return P;
};
const tales = (f) => {
  const P = pages(f),
    i = (pg[f.id] = Math.min(pg[f.id] || 0, Math.max(0, P.length - 1)));
  return (
    (P.length
      ? `<ul class="st">${P[i].map((s) => story(f, s)).join('')}</ul>`
      : `<p class="none">${esc(f.name)} chưa có chuyện nào. Đang nhớ lại…</p>`) +
    (P.length > 1
      ? `<div class="pg"><button class="b ghost" data-a="page" data-n="-1" ${i ? '' : 'disabled'}>Chuyện trước</button><span>${i + 1} / ${P.length}</span><button class="b ghost" data-a="page" data-n="1" ${i < P.length - 1 ? '' : 'disabled'}>Chuyện sau</button></div>`
      : '')
  );
};
const panes = (f) =>
  [
    ['vang', 'Bảng vàng', gold(f)],
    ['giai', 'Giải thưởng', prize(f)],
    ['dh', 'Hồi đại học', made(f)],
    ['chuyen', 'Chuyện', f.stories.length || own ? tales(f) : ''],
  ].filter((p) => p[2]);
const order = () => ['top', ...D.list.map((f) => f.id), 'day'],
  name = (id) => (id === 'top' ? 'Mặt biển' : id === 'day' ? 'Đáy biển' : F(id).name);
function render() {
  const T = order();
  if (!T.includes(at)) at = 'top';
  const i = T.indexOf(at),
    f = F(at);
  $('#nav').innerHTML =
    `<b id="dep"></b><div role="tablist">${T.map((id) => `<button role="tab" id="t-${esc(id)}" aria-selected="${id === at}" aria-controls="${id === 'top' ? 'p-top' : id === 'day' ? 'p-floor' : 'pane'}" tabindex="${id === at ? 0 : -1}" data-a="go" data-f="${esc(id)}" ${F(id) ? `style="${tint(F(id).color)}"><i></i>` : '>'}${esc(name(id))}</button>`).join('')}</div>${own ? '<button data-a="friend" style="background:var(--cap)">Thêm bạn</button>' : ''}`;
  const on = $('#t-' + at),
    nv = $('#nav');
  nv.scrollLeft = on.offsetLeft - nv.clientWidth / 2 + on.offsetWidth / 2;
  $('#p-top').hidden = at !== 'top';
  $('#p-floor').hidden = $('#gap').hidden = at !== 'day';
  $('#sea').hidden = at === 'top';
  $('#pane').hidden = !f;
  if (f) {
    const P = panes(f),
      k = P.find((p) => p[0] === sub[at]) || P[0] || ['', '', tales(f)],
      nx = T[i + 1];
    $('#pane').innerHTML =
      `<section class="band ${i % 2 ? '' : 'flip'}" aria-label="${esc(f.name)}"><div class="in"><div class="who"><button class="pet" data-a="poke" data-f="${esc(f.id)}" aria-label="Chọc ${esc(f.name)}">${f.kind === 'haicau' ? '<canvas id="seal"></canvas>' : pet(f)}<span class="say" role="status"></span></button><h2>${esc(f.name)}</h2><p>${esc(f.line)}</p><div class="row">${own ? `<button class="b hot" data-a="story" data-f="${esc(f.id)}">Thêm chuyện</button><button class="b ghost" data-a="friend" data-f="${esc(f.id)}">Sửa ${esc(f.name)}</button>` : ''}<button class="b ghost nx1" data-a="go" data-f="${esc(nx)}">Lặn tiếp: ${esc(name(nx))}</button></div></div><div>${P.length > 1 ? `<div class="sub" role="tablist" aria-label="Về ${esc(f.name)}">${P.map((p) => `<button role="tab" aria-selected="${p === k}" tabindex="${p === k ? 0 : -1}" data-a="sub" data-k="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}<div id="body">${k[2]}</div><button class="b ghost nx2" data-a="go" data-f="${esc(nx)}">Lặn tiếp: ${esc(name(nx))}</button></div></div></section>`;
  } else $('#pane').innerHTML = '';
  const ks = Object.keys(K).filter((k) => !D.list.some((f) => f.kind === k)),
    kk = ks[D.list.length % ks.length] || 'sua';
  $('#shade').innerHTML =
    `<svg viewBox="0 0 400 300" style="--c:#0f3c78;--d:#0c265c;--l:#1a4f92;--k:#0c3166" aria-hidden="true"><g style="filter:brightness(.0) invert(.16) sepia(1) hue-rotate(178deg) saturate(3)">${K[kk].g()}</g><text x="200" y="196" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="120" fill="#ffce40">?</text></svg>`;
  fit();
}
let tt;
const toast = (m, ms = 3200) => {
  const e = $('#toast');
  e.textContent = m;
  e.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove('on'), ms);
};
const F = (id) => D.list.find((f) => f.id === id),
  nth = {};
const speak = (e, f) => {
  const a = (f.say || []).filter(Boolean);
  if (!a.length) return;
  nth[f.id] = ((nth[f.id] ?? -1) + 1) % a.length;
  e.textContent = a[nth[f.id]];
  e.classList.add('on');
  clearTimeout(e.tm);
  e.tm = setTimeout(() => e.classList.remove('on'), 2800);
};
/* Change tab: the water slides, the new scene swims in */
const link = (id) => location.pathname + (id === 'top' ? '' : '#' + encodeURIComponent(id)),
  spot = () => {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch {
      return '';
    }
  };
const open = (id, k, p, quiet) => {
  const T = order(),
    a = T.indexOf(at),
    b = T.indexOf(id);
  if (b < 0) return;
  if (k) sub[id] = k;
  if (p != null) pg[id] = p;
  way = b < a ? 'up' : 'down';
  const moved = id !== at;
  at = id;
  render();
  if (moved) {
    if (!quiet) history.pushState(null, '', link(id));
    scrollTo(0, 0);
    for (const e of [$('#pane'), $('#p-floor')]) {
      e.className = e.className.replace(/ ?in-(up|down)/g, '');
      void e.offsetWidth;
      e.className = (e.className + ' in-' + way).trim();
    }
  }
};
const show = (f, s) =>
  open(
    f.id,
    'chuyen',
    Math.max(
      0,
      pages(f).findIndex((p) => p.includes(s)),
    ),
  );

/* ---- Editing: only the owner gets here ---- */
const KEY = 'bien-nhap',
  keep = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ b: SRC, D }));
    } catch {}
  };
const dirty = () => JSON.stringify(D) !== JSON.stringify(JSON.parse(SRC));
const changed = () => {
  render();
  $('#bar').classList.toggle('on', dirty());
  keep();
};
const COL = [
  '#ff9b3d',
  '#f0475a',
  '#ff8cba',
  '#a884f3',
  '#4aa3f0',
  '#2cc6b8',
  '#8ccf4d',
  '#ffd04a',
  '#dfeaf4',
];
let ed = null;
const dlg = $('#dlg');
function friendForm(id) {
  const f = F(id),
    v = f || { kind: 'sua', color: COL[D.list.length % COL.length], hat: '', say: [] };
  ed = { t: 'f', id };
  const sel = (n, k, x) => `<input type="radio" name="${n}" value="${k}" ${v[n] === k ? 'checked' : ''}>${x}`;
  dlg.innerHTML = `<div class="f"><h2>${f ? 'Sửa ' + esc(f.name) : 'Thêm một người bạn'}</h2><div><label for="fn">Tên</label><input id="fn" maxlength="24" value="${esc(v.name)}" placeholder="Tên hay biệt danh"></div>${
    v.kind === 'haicau'
      ? ''
      : `<fieldset><legend>Xuống biển thành con gì?</legend><div class="pick">${Object.keys(K)
          .map((k) => `<label>${sel('kind', k, pet({ kind: k, color: v.color }))}${K[k].n}</label>`)
          .join(
            '',
          )}</div></fieldset><fieldset><legend>Màu</legend><div class="pick c">${COL.map((c) => `<label style="--c:${c}" aria-label="Màu ${c}">${sel('color', c, '')}</label>`).join('')}</div></fieldset><fieldset><legend>Đội gì trên đầu?</legend><div class="pick">${Object.keys(
          HAT,
        )
          .map((k) => `<label>${sel('hat', k, '')}${HAT[k]}</label>`)
          .join('')}</div></fieldset>`
  }<div><label for="fl">Một câu giới thiệu</label><input id="fl" maxlength="140" value="${esc(v.line)}" placeholder="Bạn này vui ở chỗ nào?"></div><div><label for="fs">Bấm vào thì nói gì? <small>Mỗi dòng một câu</small></label><textarea id="fs" class="s">${esc((v.say || []).join('\n'))}</textarea></div><details ${v.kind === 'haicau' ? 'open' : ''}><summary>Bảng vàng, để khoe</summary>${[
    ['bio', 'Tự giới thiệu', 'Vài câu về bản thân', 0],
    ['facts', 'Con số to', 'Mỗi dòng: 5 bài | hội nghị khoa học', 1],
    ['awards', 'Giải thưởng', 'Mỗi dòng: Giải Ba | tên cuộc thi', 1],
    ['works', 'Đồ từng làm hồi đại học', 'Mỗi dòng: tên | mô tả | link https', 1],
    ['note', 'Ghi chú kèm theo', 'Ví dụ: đồ công ty thì bí mật', 0],
    ['links', 'Nút link', 'Mỗi dòng: GitHub | link https', 1],
  ]
    .map(
      ([k, t, h, m]) =>
        `<div><label for="g-${k}">${t} <small>${h}</small></label><textarea id="g-${k}" class="s">${esc(m ? some(v[k]).join('\n') : v[k])}</textarea></div>`,
    )
    .join(
      '',
    )}</details>${f && v.kind !== 'haicau' ? `<div class="row"><button class="b pale" data-a="up">Dời tab lên trước</button><button class="b pale del" data-a="del">Xoá bạn này</button></div>` : ''}<div class="row end"><button class="b pale" data-a="x">Đóng</button><button class="b hot" data-a="ok">Xong</button></div></div>`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
function storyForm(fid, sid) {
  const f = F(fid),
    s = f.stories.find((q) => q.id === sid),
    n = new Date(),
    v = s || {
      date: [
        n.getFullYear(),
        String(n.getMonth() + 1).padStart(2, '0'),
        String(n.getDate()).padStart(2, '0'),
      ].join('-'),
    };
  ed = { t: 's', fid, sid, img: v.img || '' };
  dlg.innerHTML = `<div class="f"><h2>${s ? 'Sửa chuyện' : 'Chuyện mới của ' + esc(f.name)}</h2><div><label for="st">Tên chuyện</label><input id="st" maxlength="70" value="${esc(v.title)}" placeholder="Ví dụ: Đêm leo rank tới 4 giờ sáng"></div><div><label for="sd">Ngày <small>Không nhớ thì để trống</small></label><input id="sd" type="date" value="${esc(v.date)}"></div><div><label for="sx">Kể đi</label><textarea id="sx" maxlength="3000" placeholder="Chuyện gì đã xảy ra?">${esc(v.text)}</textarea></div><div><p style="font-weight:700;font-size:15px;margin-bottom:6px">Ảnh <small>Không có cũng được</small></p><div id="sp"></div><label class="b pale file" for="si">Chọn ảnh</label><input id="si" type="file" accept="image/*"></div><div class="row end">${s ? '<button class="b pale del" data-a="del">Xoá chuyện</button>' : ''}<button class="b pale" data-a="x">Đóng</button><button class="b hot" data-a="ok">Xong</button></div></div>`;
  pic();
  dlg.showModal();
  dlg.scrollTop = 0;
}
const pic = () => {
  $('#sp').innerHTML = ed.img
    ? `<img src="${esc(pick(ed.img))}" alt="Ảnh đã chọn"><button class="b pale" data-a="noimg" style="margin:0 8px 10px 0">Bỏ ảnh</button>`
    : '';
};
dlg.addEventListener('change', async (e) => {
  if (e.target.name === 'color')
    dlg.querySelectorAll('.pick svg').forEach((s) => (s.style.cssText = tint(e.target.value)));
  if (e.target.id !== 'si' || !e.target.files[0]) return;
  try {
    const b = await createImageBitmap(e.target.files[0]),
      k = Math.min(1, 1100 / Math.max(b.width, b.height)),
      c = document.createElement('canvas');
    c.width = b.width * k;
    c.height = b.height * k;
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(b, 0, 0, c.width, c.height);
    ed.img = c.toDataURL('image/jpeg', 0.8);
    pic();
  } catch {
    toast('Không đọc được ảnh này. Thử ảnh JPG hoặc PNG nha.');
  }
});
function done() {
  const val = (i) => $(i).value.trim();
  if (ed.t === 'f') {
    const name = val('#fn');
    if (!name) {
      $('#fn').focus();
      return toast('Bạn này tên gì?');
    }
    const f = F(ed.id) || { id: uid(), stories: [] },
      r = (n) => dlg.querySelector(`[name=${n}]:checked`)?.value;
    Object.assign(f, {
      name,
      line: val('#fl'),
      say: val('#fs')
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
    });
    for (const k of ['bio', 'facts', 'awards', 'works', 'note', 'links']) {
      const t = val('#g-' + k),
        x =
          k === 'bio' || k === 'note'
            ? t
            : t
                .split('\n')
                .map((q) => q.trim())
                .filter(Boolean);
      if (x.length || f[k]) f[k] = x;
    }
    if (f.kind !== 'haicau')
      Object.assign(f, {
        kind: r('kind') || 'sua',
        color: r('color') || f.color || COL[4],
        hat: r('hat') || '',
      });
    if (!ed.id) D.list.push(f);
    dlg.close();
    changed();
    open(f.id);
  } else {
    const title = val('#st'),
      text = val('#sx');
    if (!title) {
      $('#st').focus();
      return toast('Chuyện này tên gì?');
    }
    const f = F(ed.fid),
      s = f.stories.find((q) => q.id === ed.sid) || { id: uid() };
    Object.assign(s, { title, text, date: $('#sd').value, img: ed.img });
    if (!ed.sid) f.stories.unshift(s);
    dlg.close();
    changed();
    show(f, s);
  }
}
/* One save is one commit: new pictures, data.json, and pictures no story uses any more */
const shots = (d) =>
  new Set(d.list.flatMap((f) => f.stories.map((s) => s.img)).filter((p) => /^img\//.test(p || '')));
async function commit() {
  const head = (await gh('/git/ref/heads/main')).object.sha,
    base = (await gh('/git/commits/' + head)).tree.sha;
  if ((await gh('/contents/data.json?ref=' + head, { raw: 1 })).trim() !== SRC.trim()) throw { status: 409 };
  const next = JSON.parse(JSON.stringify(D)),
    tree = [],
    seen = {};
  for (const f of next.list)
    for (const s of f.stories)
      if (/^data:image\//.test(s.img || '')) {
        const blob = await gh('/git/blobs', {
            method: 'POST',
            body: { content: s.img.split(',')[1], encoding: 'base64' },
          }),
          path = 'img/' + uid() + uid() + '.jpg';
        seen[path] = s.img;
        s.img = path;
        tree.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
      }
  const kept = shots(next);
  for (const path of shots(JSON.parse(SRC)))
    if (!kept.has(path)) tree.push({ path, mode: '100644', type: 'blob', sha: null });
  const text = JSON.stringify(next, null, 2) + '\n';
  tree.push({ path: 'data.json', mode: '100644', type: 'blob', content: text });
  const t = await gh('/git/trees', { method: 'POST', body: { base_tree: base, tree } }),
    c = await gh('/git/commits', {
      method: 'POST',
      body: { message: 'Cập nhật nhật ký', tree: t.sha, parents: [head] },
    });
  await gh('/git/refs/heads/main', { method: 'PATCH', body: { sha: c.sha } });
  Object.assign(fresh, seen);
  D = next;
  SRC = text;
}
async function save(b) {
  b.disabled = true;
  b.textContent = 'Đang lưu…';
  try {
    await commit();
    changed();
    toast('Đã lưu lên GitHub. Chừng một phút nữa khách sẽ thấy.', 4200);
  } catch (e) {
    const c = e.status;
    toast(
      c === 401
        ? 'Chìa khoá hết hạn rồi. Tạo khoá mới để sửa tiếp nha, bản nháp vẫn còn đây.'
        : c === 403 || c === 404
          ? 'Chìa khoá này không có quyền ghi vào kho nhật ký.'
          : c === 409 || c === 422
            ? 'Nhật ký vừa được sửa ở máy khác. Chép lại chỗ đang viết rồi tải lại trang nha.'
            : 'Mạng trục trặc, chưa lưu được. Bấm Lưu lần nữa nha.',
      6500,
    );
    if (c === 401) keyForm();
  }
  b.disabled = false;
  b.textContent = 'Lưu lên biển';
}

/* The owner's key: a GitHub token for this one repository, kept in this browser only */
const NEWKEY =
  'https://github.com/settings/personal-access-tokens/new?name=Nhat+ky+ZinZin&description=Sua+nhat+ky+tren+web&target_name=Hainguyen752004&expires_in=365&contents=write';
function keyForm() {
  ed = null;
  dlg.innerHTML = `<div class="f"><h2>Chủ biển vào đây</h2><p>Nhật ký nằm trên GitHub, muốn sửa thì cần một chìa khoá. Làm một lần, trình duyệt này nhớ luôn.</p><ol><li><a href="${NEWKEY}" target="_blank" rel="noopener">Mở trang tạo khoá trên GitHub</a>, mọi thứ đã điền sẵn.</li><li>Ở <b>Repository access</b>, chọn <b>Only select repositories</b> rồi chọn <b>hainguyen752004.github.io</b>.</li><li>Bấm <b>Generate token</b>, chép khoá rồi dán vào ô dưới.</li></ol><div><label for="key">Chìa khoá <small>Chỉ lưu ở trình duyệt này, đừng gửi cho ai</small></label><input id="key" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></div><div class="row end">${token ? '<button class="b pale del" data-a="forget">Xoá khoá khỏi máy này</button>' : ''}<button class="b pale" data-a="x">Đóng</button><button class="b hot" data-a="key">Vào sửa</button></div></div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  $('#key').focus();
}
async function enter() {
  SRC = await gh('/contents/data.json?ref=main', { raw: 1 });
  D = JSON.parse(SRC);
  own = true;
  try {
    const n = JSON.parse(localStorage.getItem(KEY));
    if (n && n.b === SRC) D = n.D;
    else localStorage.removeItem(KEY);
  } catch {}
  render();
  $('#bar').classList.toggle('on', dirty());
}
async function useKey(b) {
  const k = $('#key').value.trim(),
    old = token;
  if (!k) return $('#key').focus();
  b.disabled = true;
  token = k;
  try {
    await gh('/git/blobs', { method: 'POST', body: { content: 'zz', encoding: 'utf-8' } });
    await enter();
    try {
      localStorage.setItem(BOX, k);
    } catch {}
    dlg.close();
    history.replaceState(null, '', link(at));
    toast('Mở khoá rồi, giờ thêm bạn thêm chuyện thoải mái.');
  } catch (e) {
    token = old;
    b.disabled = false;
    toast(
      e.status === 401
        ? 'Khoá này không đúng hoặc đã hết hạn.'
        : e.status === 403 || e.status === 404
          ? 'Khoá đúng nhưng chưa được ghi vào kho. Xem lại bước 2 nha.'
          : 'Mạng trục trặc, thử lại nha.',
      5500,
    );
  }
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a,
    f = F(b.dataset.f);
  if (a === 'key') useKey(b);
  else if (a === 'forget') {
    try {
      localStorage.removeItem(BOX);
    } catch {}
    token = '';
    own = false;
    dlg.close();
    D = JSON.parse(SRC);
    $('#bar').classList.remove('on');
    render();
    toast('Đã xoá khoá khỏi máy này.');
  } else if (a === 'x') dlg.close();
  else if (a === 'dive') open(order()[1]);
  else if (a === 'go') open(b.dataset.f);
  else if (a === 'sub') {
    sub[at] = b.dataset.k;
    render();
    $(`.sub [data-k=${b.dataset.k}]`).focus();
  } else if (a === 'page') {
    pg[at] = (pg[at] || 0) + +b.dataset.n;
    render();
  } else if (a === 'wake') speak($('#zz'), D.list[0]);
  else if (a === 'poke') {
    speak(b.querySelector('.say'), f);
    b.classList.remove('hi');
    void b.offsetWidth;
    b.classList.add('hi');
    setTimeout(() => b.classList.remove('hi'), 820);
    puff(b);
  } else if (a === 'fish') {
    const L = D.list.flatMap((f) => f.stories.map((s) => [f, s]));
    if (!L.length) return;
    const [p, s] = L[(Math.random() * L.length) | 0];
    show(p, s);
    $('#s-' + s.id).classList.add('glow');
  } else if (a === 'copy') {
    let ok = 1;
    try {
      await navigator.clipboard.writeText('zinzin5876');
    } catch {
      ok = 0;
    }
    toast(ok ? 'Đã chép zinzin5876' : 'Tên Discord nè: zinzin5876', ok ? 2600 : 7000);
  } else if (!own) return;
  else if (a === 'friend') friendForm(b.dataset.f);
  else if (a === 'story') storyForm(b.dataset.f, b.dataset.s);
  else if (a === 'ok') done();
  else if (a === 'noimg') {
    ed.img = '';
    pic();
  } else if (a === 'up') {
    const i = D.list.findIndex((q) => q.id === ed.id);
    if (i > 1) {
      D.list.splice(i - 1, 0, D.list.splice(i, 1)[0]);
      dlg.close();
      changed();
      open(ed.id);
    } else toast('Trước nữa là chỗ của Zin rồi.');
  } else if (a === 'del') {
    if (!b.dataset.y) {
      b.dataset.y = 1;
      b.textContent = 'Bấm lần nữa để xoá';
      return;
    }
    if (ed.t === 'f') D.list = D.list.filter((q) => q.id !== ed.id);
    else {
      const p = F(ed.fid);
      p.stories = p.stories.filter((q) => q.id !== ed.sid);
    }
    dlg.close();
    changed();
  } else if (a === 'undo') {
    D = JSON.parse(SRC);
    changed();
    toast('Đã bỏ thay đổi');
  } else if (a === 'save') save(b);
});

document.addEventListener('keydown', (e) => {
  const t = e.target.closest?.('[role=tab]'),
    d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!t || !d) return;
  const L = [...t.parentElement.children],
    n = L[(L.indexOf(t) + d + L.length) % L.length];
  e.preventDefault();
  n.click();
  (n.dataset.f ? $('#t-' + n.dataset.f) : $(`.sub [data-k=${n.dataset.k}]`))?.focus();
});

/* ---- Living water ---- */
const cv = $('#top'),
  lf = $('#life'),
  P = Math.PI,
  Q = 2 * P,
  sin = Math.sin,
  cos = Math.cos,
  still = matchMedia('(prefers-reduced-motion:reduce)');
let c = cv.getContext('2d');
const sp = (A, n = 9) => {
  const o = [],
    m = A.length;
  for (let i = 0; i < m; i++) {
    const a = A[(i + m - 1) % m],
      b = A[i],
      d = A[(i + 1) % m],
      e = A[(i + 2) % m];
    for (let k = 0; k < n; k++) {
      const t = k / n,
        f = (j) =>
          0.5 *
          (2 * b[j] +
            (d[j] - a[j]) * t +
            (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t +
            (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t);
      o.push([f(0), f(1)]);
    }
  }
  return o;
};
const path = (p, close = true) => {
  c.beginPath();
  p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
  if (close) c.closePath();
};
const el = (x, y, a, b, r = 0) => {
  c.beginPath();
  c.ellipse(x, y, a, b, r, 0, Q);
};
const Fi = (k) => {
    c.fillStyle = k;
    c.fill();
  },
  St = (k, w) => {
    c.strokeStyle = k;
    c.lineWidth = w;
    c.stroke();
  };
const spin = (p, ox, oy, a) =>
  p.map(([x, y]) => [ox + (x - ox) * cos(a) - (y - oy) * sin(a), oy + (x - ox) * sin(a) + (y - oy) * cos(a)]);
const WH = {
  body: sp([
    [152, 4],
    [140, -22],
    [100, -44],
    [40, -52],
    [-30, -42],
    [-90, -18],
    [-128, -6],
    [-128, 5],
    [-90, 14],
    [-30, 38],
    [40, 54],
    [100, 50],
    [138, 32],
  ]),
  belly: sp([
    [151, 8],
    [120, 16],
    [70, 20],
    [10, 26],
    [-60, 20],
    [-60, 60],
    [40, 75],
    [130, 70],
    [165, 30],
  ]),
  fluke: sp([
    [-118, 0],
    [-138, -10],
    [-152, -34],
    [-176, -44],
    [-168, -16],
    [-158, 0],
    [-168, 14],
    [-176, 38],
    [-150, 30],
    [-136, 10],
  ]),
  fin: sp([
    [52, 26],
    [30, 32],
    [2, 62],
    [-8, 80],
    [18, 76],
    [50, 56],
    [66, 36],
  ]),
};
function whale(t, x, y, k) {
  c.save();
  c.translate(x, y + 7 * k * sin(t * 1.1));
  c.rotate(0.045 * cos(t * 1.1 + 0.35));
  c.scale(k, k);
  const T = (p) =>
    p.map(([a, b]) => {
      const q = Math.min(1.3, Math.max(0, (50 - a) / 200)) ** 2;
      return [a, b + 30 * q * sin(t * 2.3 - 1.2)];
    });
  path(T(WH.fluke));
  Fi('#184a96');
  c.save();
  path(T(WH.body));
  c.clip();
  c.fillStyle = '#2662b8';
  c.fillRect(-200, -90, 400, 200);
  path(T(WH.belly));
  Fi('#e2f4fc');
  for (let i = 0; i < 4; i++) {
    path(
      T(
        Array.from({ length: 22 }, (_, j) => {
          const a = -30 + j * 8;
          return [a, 27 + i * 7 - (a - 60) ** 2 * 0.0012];
        }),
      ),
      false,
    );
    St('#96c4e4', 2);
  }
  for (const [a, b, r] of [
    [60, -32, 4],
    [42, -22, 2.6],
    [20, -34, 3.4],
    [-10, -26, 2.6],
    [-44, -20, 2.6],
    [80, -26, 2.4],
  ]) {
    const [X, Y] = T([[a, b]])[0];
    el(X, Y, r, r);
    Fi('#609cdc');
  }
  c.restore();
  path(T(spin(WH.fin, 52, 28, 0.36 * sin(t * 2.3))));
  Fi('#184a96');
  const [X, Y] = T([[108, 4]])[0];
  if (t % 5.2 < 0.13) {
    c.beginPath();
    c.moveTo(X - 6, Y);
    c.lineTo(X + 6, Y);
    St('#0c265c', 2.6);
  } else {
    el(X, Y, 5.5, 5.5);
    Fi('#0c265c');
    el(X + 1.8, Y - 1.8, 1.9, 1.9);
    Fi('#fff');
  }
  const [A, B] = T([[94, 13]])[0];
  el(A, B, 5, 5);
  Fi('rgba(244,130,180,.75)');
  c.restore();
}
const Z = {
  b: sp([
    [20, -60],
    [-70, -66],
    [-160, -38],
    [-236, 14],
    [-262, 44],
    [-236, 66],
    [-140, 84],
    [0, 96],
    [60, 60],
  ]),
  t1: sp([
    [-240, 30],
    [-286, -4],
    [-326, -22],
    [-334, -2],
    [-306, 30],
    [-250, 54],
  ]),
  t2: sp([
    [-240, 40],
    [-300, 40],
    [-340, 62],
    [-326, 82],
    [-280, 80],
    [-238, 62],
  ]),
  f: sp([
    [0, -16],
    [34, 2],
    [44, 44],
    [26, 96],
    [0, 112],
    [-16, 84],
    [-24, 30],
  ]),
};
const star = (x, y, r) => {
  path(
    Array.from({ length: 10 }, (_, i) => {
      const q = i % 2 ? r * 0.45 : r,
        a = -P / 2 + (i * P) / 5;
      return [x + q * cos(a), y + q * sin(a)];
    }),
  );
  Fi('#ffce40');
};
function seal(t, x, y, k) {
  const br = 0.5 - 0.5 * cos(t * 1.5),
    E = '#4a8ec8',
    st = sin(t * 2.3 + 0.6);
  c.save();
  c.translate(x, y + 7 * k * 3 * sin(t * 1.1 - 0.5) * 0.33);
  c.rotate(0.045 * cos(t * 1.1 - 0.2));
  c.scale(k, k);
  c.lineJoin = c.lineCap = 'round';
  const T = (p) =>
    p.map(([a, b]) => {
      const q = Math.min(1.3, Math.max(0, (-40 - a) / 240)) ** 1.7;
      return [a, b + 44 * q * sin(t * 2.3 - 0.4)];
    });
  const fin = (ox, oy, a, m) =>
    Z.f.map(([u, v]) => [ox + m * (u * cos(a) - v * sin(a)), oy + m * (u * sin(a) + v * cos(a))]);
  const far = fin(84, 100, -0.5 - 0.35 * st, 0.62),
    near = fin(-66, 84, 0.95 + 0.42 * st, 0.85),
    bd = T(Z.b),
    a1 = T(Z.t1),
    a2 = T(Z.t2);
  for (const p of [far, a2, a1, bd]) {
    path(p);
    St(E, 12);
  }
  for (const p of [far, a1, a2]) {
    path(p);
    Fi('#dcecf7');
  }
  path(bd);
  Fi('#f6fbff');
  c.save();
  path(bd);
  c.clip();
  path(
    T([
      [80, 60],
      [-60, 52],
      [-160, 44],
      [-280, 40],
      [-280, 130],
      [80, 140],
    ]),
  );
  Fi('#dcecf7');
  for (const [a, b, q] of [
    [-150, -14, 12],
    [-186, 6, 8],
    [-176, -26, 7],
    [-214, 18, 7],
  ]) {
    const [X, Y] = T([[a, b]])[0];
    el(X, Y, q * 1.2, q);
    Fi('#c4daec');
  }
  c.restore();
  c.save();
  c.rotate(0.06 + 0.03 * sin(t * 1.5));
  c.scale(-(1 + 0.018 * br), 1 + 0.03 * br);
  el(0, 10, 152, 132);
  St(E, 12);
  el(0, 10, 152, 132);
  Fi('#f6fbff');
  c.beginPath();
  c.moveTo(-124, -62);
  c.bezierCurveTo(-96, -150, -20, -176, 46, -150);
  c.bezierCurveTo(110, -136, 150, -92, 150, -30);
  c.bezierCurveTo(138, -58, 128, -64, 122, -64);
  c.bezierCurveTo(60, -102, -60, -102, -124, -62);
  c.closePath();
  Fi('#c41478');
  c.save();
  c.clip();
  star(-52, -112, 15);
  star(12, -134, 12);
  star(58, -96, 16);
  star(112, -84, 10);
  c.restore();
  c.beginPath();
  c.moveTo(-122, -62);
  c.bezierCurveTo(-60, -100, 60, -100, 122, -62);
  St('#fff', 36);
  c.beginPath();
  c.moveTo(-122, -46);
  c.bezierCurveTo(-60, -84, 60, -84, 122, -46);
  St('#cee2f0', 4);
  el(152, -16, 23, 23);
  Fi('#fff');
  St('#cee2f0', 4);
  for (const s of [-1, 1]) {
    c.beginPath();
    c.arc(s * 66, 2, 25, 0.18 * P, 0.82 * P);
    St('#0c265c', 10);
    el(s * 60, -34, 8, 5);
    Fi('#b0c8dc');
    el(s * 102, 46, 23, 15);
    Fi('rgba(250,150,190,.8)');
  }
  for (const s of [-1, 1]) {
    el(s * 27, 56, 36, 29);
    Fi('#dceaf5');
  }
  for (const s of [-1, 1]) {
    for (const [a, b] of [
      [24, 54],
      [36, 62],
      [38, 48],
    ]) {
      el(s * a, b, 3.4, 3.4);
      Fi('#7896b4');
    }
    for (const a of [-0.12, 0.1, 0.32]) {
      c.beginPath();
      c.moveTo(s * 58, 56 + a * 30);
      c.lineTo(s * 112, 52 + a * 90);
      St('#7896b4', 3.5);
    }
  }
  el(0, 34, 20, 14);
  Fi('#0c265c');
  el(-6, 29, 5, 3);
  Fi('#fff');
  el(0, 80, 7 + 2 * br, 5 + 5 * br);
  Fi('#96285a');
  const r = 14 + 34 * br;
  el(18 + r * 0.72, 42 + r * 0.55, r, r);
  Fi('rgba(190,234,250,.72)');
  St('#fff', 4);
  c.restore();
  path(near);
  St(E, 11);
  path(near);
  Fi('#e8f3fb');
  c.restore();
  for (let i = 0; i < 2; i++) {
    const p = (t / 2.8 + i / 2) % 1,
      s = (34 + 30 * p) * k,
      X = x - (170 + 200 * p) * k,
      Y = y - (70 + 150 * p) * k,
      a = Math.min(1, p * 6, (1 - p) * 4);
    c.globalAlpha = a;
    c.lineJoin = c.lineCap = 'round';
    c.beginPath();
    c.moveTo(X - s / 2, Y - s / 2);
    c.lineTo(X + s / 2, Y - s / 2);
    c.lineTo(X - s / 2, Y + s / 2);
    c.lineTo(X + s / 2, Y + s / 2);
    St('#fff', s * 0.72);
    St('#0c265c', s * 0.34);
    c.globalAlpha = 1;
  }
}
const res = (n) => {
  const i = document.createElement('i');
  i.style.color = `var(${n})`;
  document.body.append(i);
  const v = getComputedStyle(i).color;
  i.remove();
  return v;
};
let C = {};
const tones = () => {
  for (const n of ['s0', 's1', 'sun', 'lit', 'w0']) C[n] = res('--' + n);
  C.night =
    getComputedStyle(document.documentElement).colorScheme.trim() === 'dark' ||
    (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme:dark)').matches);
};
const wave = (w, y, t, a, b) => {
  c.beginPath();
  c.moveTo(0, y + 400);
  for (let x = 0; x <= w + 12; x += 12)
    c.lineTo(x, y + a * sin(x * 0.011 + t * 0.8 + b) + a * 0.5 * sin(x * 0.023 - t * 1.1 + b));
  c.lineTo(w + 12, y + 400);
};
const alpha = (s, a) =>
  s.replace(
    /^rgba?\(([^)]+)\)$/,
    (_, v) =>
      `rgba(${v
        .split(/[ ,/]+/)
        .slice(0, 3)
        .join(',')},${a})`,
  );
function top(t) {
  c = cv.getContext('2d');
  const w = cv.clientWidth,
    h = cv.clientHeight;
  if (!w) return;
  c.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0);
  const nar = w < 820,
    k = nar ? Math.min(1.05, w / 420) : Math.min(1.75, w / 800, h / 465),
    cx = nar ? w * 0.48 : w * 0.67,
    wl = nar ? h - 205 : h * 0.665;
  let g = c.createLinearGradient(0, 0, 0, wl);
  g.addColorStop(0, C.s0);
  g.addColorStop(1, C.s1);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const sx = w * (nar ? 0.84 : 0.9),
    sy = nar ? h * 0.42 : h * 0.17,
    sr = nar ? 34 : 58;
  for (const [r, a] of [
    [2.5, 0.16],
    [1.7, 0.26],
    [1, 1],
  ]) {
    el(sx, sy, sr * r, sr * r);
    Fi(alpha(C.sun, a));
  }
  if (C.night)
    for (let i = 0; i < 46; i++) {
      el(((i * 0.618) % 1) * w, ((i * 0.377) % 1) * wl * 0.85, 1 + (i % 3) * 0.6, 1 + (i % 3) * 0.6);
      Fi(`rgba(255,255,255,${0.45 + 0.4 * sin(t * 1.4 + i)})`);
    }
  for (const [x, y, s, v] of nar
    ? [
        [0.2, 0.47, 0.6, 5],
        [0.72, 0.545, 0.5, 8],
      ]
    : [
        [0.5, 0.12, 1, 7],
        [0.74, 0.36, 0.62, 10],
        [0.16, 0.6, 0.7, 5],
      ]) {
    const X = ((x * w + t * v + 200) % (w + 400)) - 200,
      Y = y * h;
    c.beginPath();
    for (const [a, b, r] of [
      [-62, 8, 24],
      [-28, -8, 36],
      [16, -16, 44],
      [56, 4, 28],
    ]) {
      c.moveTo(X + (a + r) * s, Y + b * s);
      c.arc(X + a * s, Y + b * s, r * s, 0, Q);
    }
    c.rect(X - 62 * s, Y + 4 * s, 120 * s, 28 * s);
    Fi(C.night ? 'rgba(160,190,240,.28)' : 'rgba(255,255,255,.92)');
  }
  wave(w, wl - 16 * k, t, 7 * k, 1.6);
  Fi(C.lit);
  whale(t, cx - 14 * k + 9 * sin(t * 0.4), wl + 26 * k, k * 1.12);
  const zx = cx + 26 * k + 9 * sin(t * 0.4),
    zy = wl - 62 * k;
  seal(t, zx, zy, k * 0.44);
  wave(w, wl + 14 * k, t, 8 * k, 0);
  g = c.createLinearGradient(0, wl, 0, h);
  g.addColorStop(0, alpha(C.lit, 0.34));
  g.addColorStop(0.55, alpha(C.w0, 0.62));
  g.addColorStop(1, C.w0);
  c.save();
  c.clip();
  c.fillStyle = g;
  c.fillRect(0, wl - 60, w, h);
  c.restore();
  c.beginPath();
  for (let x = 0; x <= w + 12; x += 12)
    c.lineTo(x, wl + 14 * k + 8 * k * sin(x * 0.011 + t * 0.8) + 4 * k * sin(x * 0.023 - t * 1.1));
  St('rgba(255,255,255,.75)', 4);
  const z = $('#zz');
  z.style.left = Math.min(w - 190, Math.max(12, zx - (nar ? 150 : 230) * k * 0.6 - 60)) + 'px';
  z.style.top = zy - (nar ? 150 : 138) * k + 'px';
}
let vy = null,
  seaH = 4500,
  puffs = [];
const STEP = 900;
const BUB = Array.from({ length: 34 }, (_, i) => [
    (i * 0.618) % 1,
    (i * 0.377) % 1,
    2.5 + ((i * 7) % 8),
    26 + (i % 6) * 9,
  ]),
  SCH = Array.from({ length: 60 }, (_, i) => ({
    y: STEP + 150 + i * 430,
    d: i % 2 ? 1 : -1,
    v: 20 + (i % 3) * 9,
    n: 5 + (i % 4) * 2,
    s: 0.8 + (i % 3) * 0.35,
    p: i * 0.37,
  }));
const puff = (b) => {
  const r = b.getBoundingClientRect();
  for (let i = 0; i < 14; i++)
    puffs.push([
      r.left + r.width * (0.25 + 0.5 * Math.random()),
      r.top + r.height * 0.6,
      4 + Math.random() * 10,
      performance.now() / 1000,
    ]);
};
function life(t) {
  const w = innerWidth,
    h = innerHeight,
    y0 = vy;
  c = lf.getContext('2d');
  c.setTransform(lf.width / w, 0, 0, lf.height / h, 0, 0);
  c.clearRect(0, 0, w, h);
  const far = 1 - Math.min(1, Math.max(0, (y0 - STEP) / (STEP * 2)));
  if (far > 0.02) {
    c.fillStyle = `rgba(190,238,255,${0.1 * far})`;
    const o = (STEP - y0) * 0.3 - 40;
    for (const [x, v] of [
      [0.04, 0.07],
      [0.24, 0.04],
      [0.42, 0.1],
      [0.66, 0.05],
      [0.84, 0.09],
    ]) {
      c.beginPath();
      c.moveTo(w * x + 90, o);
      c.lineTo(w * (x + v) + 90, o);
      c.lineTo(w * (x + v * 2) - 170, o + h * 1.7);
      c.lineTo(w * x - 190, o + h * 1.7);
      c.fill();
    }
  }
  for (const [x, p, r, v] of BUB) {
    const Y = h + 20 - ((p * (h + 40) + t * v + y0 * 0.8) % (h + 40));
    el(x * w + 7 * sin(t + p * 9), Y, r, r);
    Fi('rgba(255,255,255,.12)');
    St('rgba(255,255,255,.42)', 1.4);
  }
  for (const s of SCH) {
    const Y = s.y - y0;
    if (Y < -90 || Y > h + 90) continue;
    const L = w + 260,
      X0 = (s.p * L + t * s.v) % L;
    for (let i = 0; i < s.n; i++) {
      const X = (s.d > 0 ? X0 : L - X0) - 130 - s.d * ((i % 3) * 36 + ((i / 3) | 0) * 22),
        y = Y + ((i % 4) - 1.5) * 22 + 5 * sin(t * 2 + i),
        z = 9 * s.s;
      c.save();
      c.translate(X, y);
      c.scale(s.d * s.s, s.s);
      el(0, 0, 13, 6.5);
      c.moveTo(-10, 0);
      c.lineTo(-21, -7 + 2 * sin(t * 9 + i));
      c.lineTo(-21, 7 + 2 * sin(t * 9 + i));
      c.closePath();
      Fi('rgba(170,222,250,.24)');
      c.restore();
    }
  }
  puffs = puffs.filter((p) => t - p[3] < 1.6);
  for (const [x, y, r, b] of puffs) {
    const q = (t - b) / 1.6;
    el(x + 10 * sin(q * 6 + r), y - 190 * q, r, r);
    Fi(`rgba(255,255,255,${0.28 * (1 - q)})`);
    St(`rgba(255,255,255,${0.9 * (1 - q)})`, 2);
  }
}
function fit() {
  const d = Math.min(2, devicePixelRatio || 1),
    size = (e, w, h) => {
      const a = Math.round(w * d),
        b = Math.round(h * d);
      if (e.width !== a) e.width = a;
      if (e.height !== b) e.height = b;
    };
  size(cv, cv.clientWidth, cv.clientHeight);
  size(lf, innerWidth, innerHeight);
  const s = $('#seal');
  if (s) size(s, s.clientWidth, s.clientWidth * 0.75);
  const sea = $('#sea');
  seaH = (D.list.length + 1) * STEP + innerHeight;
  sea.style.backgroundSize = '100% ' + seaH + 'px';
  if (still.matches) frame(1200);
}
function frame(ms) {
  const t = ms / 1000,
    to = order().indexOf(at) * STEP;
  vy = vy === null || still.matches ? to : Math.abs(to - vy) < 1 ? to : vy + (to - vy) * 0.075;
  $('#sea').style.backgroundPosition = '0 ' + (STEP - vy).toFixed(1) + 'px';
  $('#dep').textContent = Math.round(vy / 30) + ' m';
  if (at === 'top') top(t);
  else life(t);
  const s = $('#seal');
  if (s) {
    const r = s.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight && r.width) {
      c = s.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, s.width, s.height);
      const q = s.width / 470;
      c.scale(q, q);
      seal(t, 290, 212, 0.72);
    }
  }
}
const loop = (ms) => {
  frame(ms);
  if (!still.matches) requestAnimationFrame(loop);
};
if (spot() && spot() !== 'sua') at = spot();
tones();
render();
const sizes = new ResizeObserver(fit);
sizes.observe(cv);
sizes.observe($('#sea'));
requestAnimationFrame(loop);
const themes = new MutationObserver(() => {
  tones();
  fit();
});
themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => {
  tones();
  fit();
});
/* Back, forward and shared links such as #dennis; #sua is the owner's door */
addEventListener('popstate', () => {
  if (spot() === 'sua') keyForm();
  else open(spot() || 'top', null, null, true);
});
if (token)
  enter()
    .catch((e) => {
      if (e.status === 401) toast('Chìa khoá hết hạn rồi. Vào #sua để dán khoá mới nha.', 5000);
    })
    .then(() => spot() === 'sua' && keyForm());
else if (spot() === 'sua') keyForm();
