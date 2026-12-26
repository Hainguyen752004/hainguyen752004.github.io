import { K, HAT, tint, pet } from './creatures.js';

const $ = (s) => document.querySelector(s),
  esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => '&#' + m.charCodeAt() + ';');

/* ---- Where the diary lives: data.json in this repository ---- */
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
    $('#root').textContent = 'Biển đang động, chưa tải được trang. Tải lại trang giúp mình nha.';
    throw new Error('data.json');
  });
let D = JSON.parse(SRC),
  own = false,
  at = 'top';

/* ---- Page ---- */
$('#root').innerHTML = `<nav id="nav" aria-label="Các tầng biển"></nav>
<header class="hero" id="p-top"><canvas id="top" role="img" aria-label="Chí Hải ngồi trên lưng cá voi giữa biển, sau lưng là bé hải cẩu đội mũ ngủ đang ngủ"></canvas><div id="hello"></div><p id="zz" class="say" role="status"></p></header>
<canvas id="life" aria-hidden="true"></canvas>
<main class="sea" id="sea"><div id="pane" role="tabpanel"></div><div class="gap" id="gap" hidden></div></main>
<footer class="floor" id="p-floor" hidden><svg class="reef" viewBox="0 0 1200 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div class="in" id="end"></div></footer>
<div id="bar" role="status"><span>Chưa lưu</span><button class="b pale" data-a="undo">Bỏ</button><button class="b hot" data-a="save">Lưu lên biển</button></div><div id="toast" role="status" aria-live="polite"></div><dialog id="dlg"></dialog><dialog id="big" aria-label="Xem ảnh"></dialog>`;
$('.reef').innerHTML = (() => {
  const k = (x, h, c, w = 17) =>
      `<path class="wag" style="transform-origin:50% 100%;animation-duration:${2.4 + (x % 5) * 0.3}s" d="M${x} 262c-${h * 0.16}-${h * 0.3} ${h * 0.16}-${h * 0.5} 0-${h * 0.75}s${h * 0.1}-${h * 0.2} 0-${h * 0.25}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
    cr = (x, y, s, c) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0v-90M0-34c-34-4-46-22-46-56M0-52c30-4 42-20 42-48M-46-66c-16-2-24-12-24-30M42-74c14-2 22-10 22-26M0-90c-12-8-16-18-14-32M0-90c12-6 16-14 16-26" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="M0 214C140 170 300 176 430 214s260 50 400 14 250-52 370-18v80H0z" fill="var(--sand2)"/>${k(70, 210, '#1f9e86') + k(104, 160, '#35bd9c') + k(1120, 220, '#1f9e86') + k(1086, 170, '#35bd9c') + k(1158, 140, '#35bd9c') + k(560, 110, '#1f9e86', 13) + k(584, 80, '#35bd9c', 13)}${cr(230, 244, 1.25, '#ff7d6e') + cr(330, 262, 0.72, '#ffb35c') + cr(930, 250, 1.1, '#e85a9c') + cr(1010, 266, 0.66, '#ff7d6e')}<path d="M0 252C200 214 380 236 560 256s420 30 640-14v52H0z" fill="var(--sand)"/><g transform="translate(700 248)"><path d="M-58 0c0-34 18-52 58-52s58 18 58 52z" fill="#a8602c" stroke="#5f3013" stroke-width="7" stroke-linejoin="round"/><path d="M-62-2h124v34H-62z" fill="#c2763a" stroke="#5f3013" stroke-width="7" stroke-linejoin="round"/><path d="M-28-46V30M28-46V30" stroke="#5f3013" stroke-width="7"/><rect x="-13" y="-12" width="26" height="26" rx="6" fill="#ffce40" stroke="#5f3013" stroke-width="6"/></g><path transform="translate(440 262) rotate(14)" d="M0-28l8 18 20 2-15 13 5 20L0 14l-18 11 5-20-15-13 20-2z" fill="#ff9b6a" stroke="#c4562c" stroke-width="5" stroke-linejoin="round"/>`;
})();

/* ---- What a tab can hold. In data.json a line is "big | small | more" ---- */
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

const local = (p) => (/^img\/[\w.-]+$/.test(p || '') ? p : '');
const each = (a, f) => some(a).map(cut).map(f).join('');
/* "Hơn 1 năm" counts as a little more than 1 */
const num = (t) => +(/\d+/.exec(t) || [0])[0] + (/hơn/i.test(t) ? 0.3 : 0);
const PAGE = `<svg viewBox="0 0 26 32" aria-hidden="true"><path d="M3 3h13l7 7v19H3z" fill="#fff" stroke="#c41478" stroke-width="3" stroke-linejoin="round"/><path d="M8 15h10M8 20h10M8 25h6" stroke="#c41478" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  FLASK = `<svg viewBox="0 0 26 32" aria-hidden="true"><path d="M9 3h8M10 3v9L3 26c-1 2 0 3 2 3h16c2 0 3-1 2-3l-7-14V3" fill="#fff" stroke="#1277b4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 21h12l3 6H4z" fill="#3fc1d8"/></svg>`,
  COIN = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#ffce40" stroke="#a8691a" stroke-width="5"/><circle cx="32" cy="32" r="20" fill="none" stroke="#e2a51f" stroke-width="3"/><path d="M32 17l4.600 9.600 10.400 1.300-7.700 7.200 2 10.400L32 40.400l-9.300 5.100 2-10.400-7.700-7.200 10.400-1.300z" fill="#a8691a"/></svg>`;
const dots = (a, b) => {
  const n = num(a),
    i = /đề tài/i.test(a + b) ? FLASK : /bài/i.test(a + b) ? PAGE : '';
  return i && n < 13 ? `<span class="dots">${i.repeat(n)}</span>` : '';
};
const btns = (a) =>
  each(a, ([t, u]) =>
    web(u) ? `<a class="b" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : '',
  );
const card = (f) => {
  const most = Math.max(1, ...some(f.years).map((l) => num(cut(l)[1]))),
    [src, alt] = cut(f.logo || ''),
    B = [
      local(src)
        ? `<div class="top"><img src="${esc(src)}" alt="Logo ${esc(alt)}">${f.head ? `<div><h3>${esc(f.head)}</h3><p>${esc(f.text)}</p></div>` : ''}</div>`
        : `${f.head ? `<h3>${esc(f.head)}</h3>` : ''}${f.text ? `<p>${esc(f.text)}</p>` : ''}`,
      some(f.facts).length &&
        `<dl class="big">${each(f.facts, ([a, b]) => `<div><dt>${esc(b)}${f.look === 'navy' ? dots(a, b) : ''}</dt><dd>${esc(a)}</dd></div>`)}</dl>`,
      some(f.years).length &&
        `<ul class="xp">${each(f.years, ([a, y, c]) => `<li><b>${esc(a)}</b><strong>${esc(y)}</strong><i><u style="width:${(num(y) / most) * 100}%"></u></i><span>${esc(c)}</span></li>`)}</ul>`,
      some(f.info).length &&
        `<dl class="info">${each(f.info, ([a, b, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}${c ? `<small>${esc(c)}</small>` : ''}</dd></div>`)}</dl>`,
      some(f.streak).length &&
        `<div class="streak"><b>${esc(f.streakHead)}</b><ol>${each(f.streak, ([a]) => `<li>${COIN}${esc(a)}</li>`)}</ol></div>`,
      some(f.tags).length && `<ul class="tags">${each(f.tags, ([a]) => `<li>${esc(a)}</li>`)}</ul>`,
      some(f.awards).length &&
        `<ul class="win">${each(f.awards, ([a, b]) => `<li>${medal(a)}<div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`)}</ul>`,
      some(f.works).length &&
        `<ul class="made">${each(f.works, ([a, b, u]) => `<li>${web(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">` : '<div>'}<b>${esc(a)}</b>${esc(b)}${web(u) ? '</a>' : '</div>'}</li>`)}</ul>`,
      f.note && `<p class="note">${esc(f.note)}</p>`,
      some(f.links).length && `<div class="row">${btns(f.links)}</div>`,
    ];
  return `<div class="card ${/^(gold|foam|navy)$/.test(f.look) ? f.look : 'foam'}">${B.filter(Boolean).join('')}</div>`;
};
const F = (id) => D.tabs.find((f) => f.id === id),
  order = () => ['top', ...D.tabs.map((f) => f.id), 'day'],
  name = (id) => (id === 'top' ? 'Mặt biển' : id === 'day' ? 'Liên hệ' : F(id).tab),
  nth = {};
const beast = (f) =>
  `<button class="pet ${local(f.photo) ? 'duo' : ''}" data-a="poke" data-f="${esc(f.id)}" aria-label="Chọc con vật ở ${esc(f.tab || 'đáy biển')}">${local(f.photo) ? `<img class="me" src="${esc(f.photo)}" alt="">` : ''}${f.kind === 'haicau' ? '<canvas id="seal"></canvas>' : pet(f)}<span class="say" role="status"></span></button>`;
/* Photos sit in front of the animal; the first one shows, a click opens them all */
const shots = (f) =>
  some(f.photos)
    .map(cut)
    .filter((p) => local(p[0]));
const album = (f) => {
  const S = shots(f);
  return S.length
    ? `<div class="snaps">${S.slice(0, 2)
        .map(
          ([p, t], i) =>
            `<button class="shot" data-a="zoom" data-f="${esc(f.id)}" data-i="${i}" aria-label="Xem ảnh: ${esc(t)}"><img src="${esc(p)}" alt="${esc(t)}"><span>${esc(t)}</span></button>`,
        )
        .reverse()
        .join('')}${beast(f)}</div>`
    : beast(f);
};
const zoom = (f, i) => {
  const S = shots(f),
    n = S.length,
    [p, t] = S[(i + n) % n],
    big = $('#big');
  big.innerHTML = `<img src="${esc(p)}" alt="${esc(t)}"><div class="row"><b>${esc(t)}</b>${n > 1 ? `<button class="b pale" data-a="zoom" data-f="${esc(f.id)}" data-i="${(i + 1) % n}">Ảnh khác</button>` : ''}<button class="b hot" data-a="shut">Đóng</button></div>`;
  if (!big.open) big.showModal();
};
function render() {
  const T = order();
  if (!T.includes(at)) at = 'top';
  const i = T.indexOf(at),
    f = F(at),
    nx = T[i + 1],
    next = (c) =>
      `<button class="b ghost ${c}" data-a="go" data-f="${esc(nx)}">Lặn tiếp: ${esc(name(nx))}</button>`;
  $('#nav').innerHTML =
    `<b id="dep"></b><div role="tablist">${T.map((id) => `<button role="tab" id="t-${esc(id)}" aria-selected="${id === at}" aria-controls="${id === 'top' ? 'p-top' : id === 'day' ? 'p-floor' : 'pane'}" tabindex="${id === at ? 0 : -1}" data-a="go" data-f="${esc(id)}">${esc(name(id))}</button>`).join('')}</div>`;
  const on = $('#t-' + at),
    nv = $('#nav');
  nv.scrollLeft = on.offsetLeft - nv.clientWidth / 2 + on.offsetWidth / 2;
  $('#p-top').hidden = at !== 'top';
  $('#p-floor').hidden = $('#gap').hidden = at !== 'day';
  $('#sea').hidden = at === 'top';
  $('#pane').hidden = !f;
  $('#hello').innerHTML =
    `<h1>${esc(D.name)}</h1><p>${esc(D.hello)}</p><div class="row"><button class="b hot" data-a="dive">Lặn xuống</button><button class="b" data-a="wake">Gọi Zin dậy</button>${own ? '<button class="b" data-a="edit" data-f="top">Sửa</button>' : ''}</div>`;
  $('#end').innerHTML =
    `<div><h2>${esc(D.end.title)}</h2><p>${esc(D.end.text)}</p><div class="row"><button class="b hot" data-a="copy">Chép Discord: ${esc(D.end.discord)}</button>${btns(D.end.links)}${own ? '<button class="b pale" data-a="edit" data-f="day">Sửa</button>' : ''}</div></div><div class="last">${beast({ ...D.end, id: 'day' })}</div>`;
  $('#pane').innerHTML = f
    ? `<section class="band ${i % 2 ? '' : 'flip'}" aria-label="${esc(f.tab)}"><div class="in"><div class="who">${album(f)}<h2>${esc(f.title)}</h2><p>${esc(f.line)}</p><div class="row">${own ? `<button class="b hot" data-a="edit" data-f="${esc(f.id)}">Sửa mục này</button>` : ''}${next('nx1')}</div></div><div>${card(f)}${next('nx2')}</div></div></section>`
    : '';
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
const open = (id, quiet) => {
  const T = order(),
    a = T.indexOf(at),
    b = T.indexOf(id);
  if (b < 0 || a === b) return;
  at = id;
  render();
  if (!quiet) history.pushState(null, '', link(id));
  scrollTo(0, 0);
  for (const e of [$('#pane'), $('#p-floor')]) {
    e.classList.remove('in-up', 'in-down');
    void e.offsetWidth;
    e.classList.add(b < a ? 'in-up' : 'in-down');
  }
};

/* ---- Editing: only the owner gets here ---- */
const KEY = 'bien-nhap',
  dlg = $('#dlg');
let ed = null;
const dirty = () => JSON.stringify(D) !== JSON.stringify(JSON.parse(SRC));
const changed = () => {
  render();
  $('#bar').classList.toggle('on', dirty());
  try {
    localStorage.setItem(KEY, JSON.stringify({ b: SRC, D }));
  } catch {}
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
/* key, label, hint, kind: 0 one line, 1 a list with one item per line, 2 a paragraph */
const FIELDS = [
  ['name', 'Tên', '', 0],
  ['hello', 'Lời chào', '', 2],
  ['title', 'Tiêu đề', '', 0],
  ['line', 'Câu bên dưới', '', 0],
  ['photos', 'Ảnh', 'Mỗi dòng: img/ten-anh.webp | chú thích', 1],
  ['head', 'Tên bảng', '', 0],
  ['text', 'Đoạn chữ', '', 2],
  ['facts', 'Con số to', 'Mỗi dòng: 5 bài | báo hội nghị', 1],
  ['years', 'Kinh nghiệm', 'Mỗi dòng: AI Engineer | 2 năm | mô tả', 1],
  ['info', 'Thông tin', 'Mỗi dòng: Ngành | Công nghệ Thông tin', 1],
  ['streakHead', 'Tên chuỗi thành tích', '', 0],
  ['streak', 'Từng năm', 'Mỗi dòng một đồng vàng', 1],
  ['tags', 'Đồ nghề', 'Mỗi dòng một món', 1],
  ['awards', 'Giải thưởng', 'Mỗi dòng: Giải Ba | tên cuộc thi', 1],
  ['works', 'Dự án', 'Mỗi dòng: tên | mô tả | link https', 1],
  ['note', 'Ghi chú', '', 0],
  ['discord', 'Tên Discord', '', 0],
  ['links', 'Nút link', 'Mỗi dòng: GitHub | link https', 1],
  ['say', 'Bấm vào con vật thì nó nói gì?', 'Mỗi dòng một câu', 1],
];
const part = (id) => (id === 'top' ? D : id === 'day' ? D.end : F(id));
function editForm(id) {
  ed = id;
  const f = part(id),
    r = (n, k, x) => `<input type="radio" name="${n}" value="${k}" ${f[n] === k ? 'checked' : ''}>${x}`;
  dlg.innerHTML = `<div class="f"><h2>Sửa ${esc(name(id))}</h2>${FIELDS.filter(([k]) => k in f)
    .map(
      ([k, t, h, m]) =>
        `<div><label for="g-${k}">${t}${h ? ` <small>${h}</small>` : ''}</label>${m ? `<textarea id="g-${k}" class="s" rows="${m === 1 ? Math.min(8, some(f[k]).length + 1) : 3}">${esc(m === 1 ? some(f[k]).join('\n') : f[k])}</textarea>` : `<input id="g-${k}" value="${esc(f[k])}">`}</div>`,
    )
    .join('')}${
    f.kind && f.kind !== 'haicau'
      ? `<fieldset><legend>Con vật</legend><div class="pick">${Object.keys(K)
          .map((k) => `<label>${r('kind', k, pet({ kind: k, color: f.color }))}${K[k].n}</label>`)
          .join(
            '',
          )}</div></fieldset><fieldset><legend>Màu</legend><div class="pick c">${COL.map((c) => `<label style="--c:${c}" aria-label="Màu ${c}">${r('color', c, '')}</label>`).join('')}</div></fieldset><fieldset><legend>Đội gì trên đầu?</legend><div class="pick">${Object.keys(
          HAT,
        )
          .map((k) => `<label>${r('hat', k, '')}${HAT[k]}</label>`)
          .join('')}</div></fieldset>`
      : ''
  }<div class="row end"><button class="b pale" data-a="x">Đóng</button><button class="b hot" data-a="ok">Xong</button></div></div>`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
dlg.addEventListener('change', (e) => {
  if (e.target.name === 'color')
    dlg.querySelectorAll('.pick svg').forEach((s) => (s.style.cssText = tint(e.target.value)));
});
function done() {
  const f = part(ed);
  for (const [k, , , m] of FIELDS) {
    const e = $('#g-' + k);
    if (!e) continue;
    const v = e.value.trim();
    f[k] =
      m === 1
        ? v
            .split('\n')
            .map((x) => x.trim())
            .filter(Boolean)
        : v;
  }
  for (const n of ['kind', 'color', 'hat']) {
    const e = dlg.querySelector(`[name=${n}]:checked`);
    if (e) f[n] = e.value;
  }
  dlg.close();
  changed();
}
/* One save is one commit of data.json, refused if the file changed since it was read */
async function commit() {
  const head = (await gh('/git/ref/heads/main')).object.sha,
    base = (await gh('/git/commits/' + head)).tree.sha;
  if ((await gh('/contents/data.json?ref=' + head, { raw: 1 })).trim() !== SRC.trim()) throw { status: 409 };
  const content = JSON.stringify(D, null, 2) + '\n',
    tree = await gh('/git/trees', {
      method: 'POST',
      body: { base_tree: base, tree: [{ path: 'data.json', mode: '100644', type: 'blob', content }] },
    }),
    c = await gh('/git/commits', {
      method: 'POST',
      body: { message: 'Cập nhật trang', tree: tree.sha, parents: [head] },
    });
  await gh('/git/refs/heads/main', { method: 'PATCH', body: { sha: c.sha } });
  SRC = content;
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
          ? 'Chìa khoá này không có quyền ghi vào kho này.'
          : c === 409 || c === 422
            ? 'Trang vừa được sửa ở máy khác. Chép lại chỗ đang viết rồi tải lại trang nha.'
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
  dlg.innerHTML = `<div class="f"><h2>Chủ biển vào đây</h2><p>Trang này nằm trên GitHub, muốn sửa thì cần một chìa khoá. Làm một lần, trình duyệt này nhớ luôn.</p><ol><li><a href="${NEWKEY}" target="_blank" rel="noopener">Mở trang tạo khoá trên GitHub</a>, mọi thứ đã điền sẵn.</li><li>Ở <b>Repository access</b>, chọn <b>Only select repositories</b> rồi chọn <b>hainguyen752004.github.io</b>.</li><li>Bấm <b>Generate token</b>, chép khoá rồi dán vào ô dưới.</li></ol><div><label for="key">Chìa khoá <small>Chỉ lưu ở trình duyệt này, đừng gửi cho ai</small></label><input id="key" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></div><div class="row end">${token ? '<button class="b pale del" data-a="forget">Xoá khoá khỏi máy này</button>' : ''}<button class="b pale" data-a="x">Đóng</button><button class="b hot" data-a="key">Vào sửa</button></div></div>`;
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
    toast('Mở khoá rồi, giờ bấm Sửa ở từng mục là đổi được.');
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
$('#big').addEventListener('click', (e) => e.target.id === 'big' && e.target.close());
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a,
    id = b.dataset.f;
  if (a === 'dive') open(order()[1]);
  else if (a === 'go') open(id);
  else if (a === 'wake') speak($('#zz'), D.tabs[0]);
  else if (a === 'poke') {
    speak(b.querySelector('.say'), id === 'day' ? { ...D.end, id } : F(id));
    b.classList.remove('hi');
    void b.offsetWidth;
    b.classList.add('hi');
    setTimeout(() => b.classList.remove('hi'), 820);
    puff(b);
  } else if (a === 'copy') {
    let ok = 1;
    try {
      await navigator.clipboard.writeText(D.end.discord);
    } catch {
      ok = 0;
    }
    toast(ok ? 'Đã chép ' + D.end.discord : 'Tên Discord nè: ' + D.end.discord, ok ? 2600 : 7000);
  } else if (a === 'zoom') zoom(F(id), +b.dataset.i);
  else if (a === 'shut') $('#big').close();
  else if (a === 'x') dlg.close();
  else if (a === 'key') useKey(b);
  else if (a === 'forget') {
    try {
      localStorage.removeItem(BOX);
      localStorage.removeItem(KEY);
    } catch {}
    token = '';
    own = false;
    D = JSON.parse(SRC);
    dlg.close();
    $('#bar').classList.remove('on');
    render();
    toast('Đã xoá khoá khỏi máy này.');
  } else if (!own) return;
  else if (a === 'edit') editForm(id);
  else if (a === 'ok') done();
  else if (a === 'save') save(b);
  else if (a === 'undo') {
    D = JSON.parse(SRC);
    changed();
    toast('Đã bỏ thay đổi');
  }
});
document.addEventListener('keydown', (e) => {
  const t = e.target.closest?.('[role=tab]'),
    d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!t || !d) return;
  const L = [...t.parentElement.children],
    n = L[(L.indexOf(t) + d + L.length) % L.length];
  e.preventDefault();
  n.click();
  $('#t-' + n.dataset.f)?.focus();
});

/* ---- Living water ---- */
const ME = new Image();
ME.onload = () => fit();
if (local(D.photo)) ME.src = D.photo;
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
  if (ME.complete && ME.naturalWidth) {
    const H = 172 * k,
      W = (H * ME.naturalWidth) / ME.naturalHeight;
    c.save();
    c.translate(cx + 46 * k + 9 * sin(t * 0.4), wl + 9 * k + 2 * k * sin(t * 0.8 + 1));
    c.rotate(0.02 * sin(t * 0.8));
    c.drawImage(ME, -W / 2, -H, W, H);
    c.restore();
  }
  whale(t, cx - 14 * k + 9 * sin(t * 0.4), wl + 26 * k, k * 1.12);
  const ride = ME.complete && ME.naturalWidth,
    zx = cx + (ride ? -96 : 26) * k + 9 * sin(t * 0.4),
    zy = wl - (ride ? 54 : 62) * k;
  seal(t, zx, zy, k * (ride ? 0.38 : 0.44));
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
  seaH = (D.tabs.length + 1) * STEP + innerHeight;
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
/* Back, forward and shared links such as #di-lam; #sua is the owner's door */
addEventListener('popstate', () => {
  if (spot() === 'sua') keyForm();
  else open(spot() || 'top', true);
});
if (token)
  enter()
    .catch((e) => {
      if (e.status === 401) toast('Chìa khoá hết hạn rồi. Vào #sua để dán khoá mới nha.', 5000);
    })
    .then(() => spot() === 'sua' && keyForm());
else if (spot() === 'sua') keyForm();
