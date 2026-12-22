/* Portfolio — rendering, filter, search, modal และ print view (Vanilla JS, ไม่มี dependency) */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  if (!D) {
    console.error('ไม่พบข้อมูล PORTFOLIO (assets/js/data.js)');
    return;
  }

  /* ───────────── helpers ───────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
  const safeUrl = (u) => (/^(https?:|mailto:|tel:)/i.test(String(u || '').trim()) ? String(u).trim() : '');

  const ICONS = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    check: '<path d="M21.8 10A10 10 0 1 1 17 3.34"/><path d="m9 11 3 3L22 4"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    spark: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>'
  };
  const icon = (name, cls = '') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  const CATEGORY = {
    web: { label: 'Web App', th: 'เว็บแอปพลิเคชัน', chip: 'chip-web' },
    desktop: { label: 'Desktop App', th: 'โปรแกรม Windows (.exe)', chip: 'chip-desktop' }
  };
  const STATUS = {
    online: { label: 'ออนไลน์', chip: 'chip-online' },
    internal: { label: 'ใช้งานภายในองค์กร', chip: 'chip-neutral' }
  };

  /* ───────────── data ───────────── */
  // featured ขึ้นก่อน ที่เหลือคงลำดับเดิมใน data.js (Array.sort เป็น stable sort)
  const projects = D.projects.slice().sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const counts = {
    all: projects.length,
    web: projects.filter((p) => p.category === 'web').length,
    desktop: projects.filter((p) => p.category === 'desktop').length
  };
  const techUsage = projects.reduce((map, p) => {
    p.stack.forEach((t) => map.set(t, (map.get(t) || 0) + 1));
    return map;
  }, new Map());

  const coverOf = (p) => p.image || `assets/placeholders/${p.id}.svg`;
  const haystack = Object.fromEntries(
    projects.map((p) => [
      p.id,
      [p.titleTh, p.titleEn, p.tagline, p.problem, p.org, ...p.features, ...p.stack, ...(p.facts || [])].join(' ').toLowerCase()
    ])
  );

  const state = { filter: 'all', query: '', current: null, printOnly: null, lastTrigger: null };

  const visibleProjects = () => {
    const q = state.query.trim().toLowerCase();
    return projects.filter(
      (p) => (state.filter === 'all' || p.category === state.filter) && (!q || haystack[p.id].includes(q))
    );
  };

  /* ───────────── profile / hero ───────────── */
  function renderProfile() {
    const p = D.profile;
    $$('[data-profile]').forEach((el) => {
      const v = p[el.dataset.profile];
      if (typeof v === 'string' && v) el.textContent = v;
    });
    if (Array.isArray(p.headline)) {
      $('#hero-headline').innerHTML = `${esc(p.headline[0])}<br><span class="text-gradient">${esc(p.headline[1] || '')}</span>`;
    }
    document.title = `${p.nameEn || p.name} · Portfolio — Web & Desktop Systems`;
    // รูปโปรไฟล์แสดงเป็นไอคอนเล็กข้างชื่อบนเมนู (ไม่มีรูป = แสดงตัวย่อชื่อ)
    if (p.photo) {
      const mark = $('#brand-mark');
      mark.classList.add('has-photo');
      mark.innerHTML = `<img src="${esc(p.photo)}" alt="${esc(p.nameEn || p.name)}" width="72" height="72">`;
    }
    $('#footer-year').textContent = new Date().getFullYear();
    if (p.email) {
      $('#footer-email').href = `mailto:${p.email}`;
      $('#footer-email').textContent = p.email;
    } else {
      $('#footer-email-wrap').remove();
    }
  }

  function renderStats() {
    const stats = [
      [counts.all, 'ระบบที่พัฒนา'],
      [counts.web, 'Web Application'],
      [counts.desktop, 'Windows Desktop (.exe)'],
      [techUsage.size, 'เทคโนโลยีที่ใช้จริง']
    ];
    $('#hero-stats').innerHTML = stats
      .map(([n, label]) => `<div class="stat"><dt>${esc(label)}</dt><dd>${n}</dd></div>`)
      .join('');

    const featured = projects.filter((p) => p.featured).length;
    const lines = [
      ['web_apps', `<span class="t-num">${counts.web}</span>`],
      ['desktop_apps', `<span class="t-num">${counts.desktop}</span>`],
      ['featured', `<span class="t-num">${featured}</span> systems`],
      ['databases', '<span class="t-str">"SQL Server"</span>, <span class="t-str">"MySQL"</span>'],
      ['integrations', '<span class="t-str">"HIS"</span>, <span class="t-str">"REST"</span>, <span class="t-str">"RADIUS"</span>'],
      ['realtime', '<span class="t-str">"Socket.IO"</span>'],
      ['deploy', '<span class="t-str">"IIS"</span>, <span class="t-str">"Windows"</span>'],
      ['status', '<span class="t-ok">●</span> in production']
    ];
    $('#terminal-body').innerHTML =
      `<div><span class="t-prompt">❯</span> portfolio --summary</div>` +
      lines.map(([k, v]) => `<div><span class="t-key">${k}</span><span class="t-val">${v}</span></div>`).join('') +
      `<div class="mt-1"><span class="t-prompt">❯</span> <span class="t-cursor" aria-hidden="true"></span></div>`;
  }

  function renderExpertise() {
    $('#expertise-grid').innerHTML = D.expertise
      .map(
        (x) => `
      <article class="x-card" style="--c:${esc(x.color)}">
        <div class="x-icon">${icon(x.icon, 'size-5')}</div>
        <h3>${esc(x.titleTh)}</h3>
        <p class="x-en">${esc(x.title)}</p>
        <p class="x-text">${esc(x.text)}</p>
        <ul class="x-tags">${x.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </article>`
      )
      .join('');
  }

  function renderStack() {
    $('#stack-groups').innerHTML = D.stackGroups
      .map(
        (g) => `
      <div class="stack-group">
        <h3>${esc(g.title)}</h3>
        <div class="mt-4 flex flex-wrap gap-2">
          ${g.items
            .filter((t) => techUsage.has(t))
            .map(
              (t) =>
                `<button type="button" class="tech-chip" data-tech="${esc(t)}" title="ดูโปรเจกต์ที่ใช้ ${esc(t)}">${esc(t)}<span>${techUsage.get(t)}</span></button>`
            )
            .join('')}
        </div>
      </div>`
      )
      .join('');
  }

  function renderContact() {
    const p = D.profile;
    const items = [
      p.email && { icon: 'mail', label: 'อีเมล', value: p.email, href: `mailto:${p.email}` },
      p.github && { icon: 'github', label: 'GitHub', value: p.github.replace(/^https?:\/\//, ''), href: p.github },
      p.line && { icon: 'chat', label: 'LINE', value: p.line, href: /^https?:/i.test(p.line) ? p.line : '' },
      p.phone && { icon: 'phone', label: 'โทรศัพท์', value: p.phone, href: `tel:${p.phone.replace(/[^\d+]/g, '')}` },
      p.location && { icon: 'pin', label: 'ที่อยู่', value: p.location, href: '' }
    ].filter(Boolean);

    $('#contact-list').innerHTML = items
      .map((it) => {
        const href = safeUrl(it.href);
        const inner = `<span class="contact-icon">${icon(it.icon, 'size-5')}</span><span><small>${esc(it.label)}</small><span>${esc(it.value)}</span></span>`;
        return href
          ? `<a class="contact-item" href="${esc(href)}"${/^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`
          : `<div class="contact-item">${inner}</div>`;
      })
      .join('');
  }

  /* ───────────── project grid ───────────── */
  function cardHTML(p, i) {
    const cat = CATEGORY[p.category];
    const shown = 3;
    const more = p.stack.length - shown;
    return `
    <article class="card" style="--accent:${esc(p.accent)};--i:${i}">
      <div class="card-cover">
        <img src="${esc(coverOf(p))}" alt="ภาพหน้าจอ ${esc(p.titleEn)}" loading="lazy" decoding="async" width="1600" height="1000">
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="chip ${cat.chip}">${cat.label}</span>
          ${p.featured ? '<span class="chip chip-featured">★ Featured</span>' : ''}
          ${p.status === 'online' ? '<span class="chip chip-online"><i></i>Online</span>' : ''}
        </div>
        <h3 class="card-title">${esc(p.titleTh)}</h3>
        <p class="card-en">${esc(p.titleEn)}</p>
        <p class="card-tagline">${esc(p.tagline)}</p>
        <ul class="card-features">${p.features.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <ul class="card-tags" aria-label="เทคโนโลยี">
          ${p.stack.slice(0, shown).map((t) => `<li class="tag">${esc(t)}</li>`).join('')}
          ${more > 0 ? `<li class="tag tag-more">+${more}</li>` : ''}
        </ul>
        <button type="button" class="card-link" data-open="${esc(p.id)}">ดูรายละเอียด <span aria-hidden="true">${icon('arrow', 'size-4')}</span></button>
      </div>
    </article>`;
  }

  function renderProjects() {
    const list = visibleProjects();
    $('#project-grid').innerHTML = list.map(cardHTML).join('');
    $('#empty-state').hidden = list.length > 0;

    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    const catText = state.filter === 'all' ? 'ทั้งหมด' : CATEGORY[state.filter].label;
    $('#result-info').textContent = state.query
      ? `พบ ${list.length} โปรเจกต์ (${catText}) ที่ตรงกับ “${state.query}”`
      : `แสดง ${list.length} โปรเจกต์ · ${catText}`;

    if (!state.printOnly) buildPrintView(list);
  }

  function renderFilterCounts() {
    $$('[data-count]').forEach((el) => (el.textContent = counts[el.dataset.count]));
  }

  /* ───────────── modal ───────────── */
  const dialog = $('#project-modal');
  const shell = $('#modal-shell');
  const body = $('#modal-body');

  function linksHTML(p) {
    const L = p.links || {};
    const gh = safeUrl(L.github);
    const demo = safeUrl(L.demo);
    const out = [];
    out.push(
      gh
        ? `<a class="btn-link" href="${esc(gh)}" target="_blank" rel="noopener"><span class="flex items-center gap-2">${icon('github', 'size-4')}Source code (GitHub)</span>${icon('external', 'size-4')}</a>`
        : `<span class="btn-link is-disabled" title="ระบบภายในองค์กร ไม่เปิดเผย source code"><span class="flex items-center gap-2">${icon('lock', 'size-4')}Source code: Private</span></span>`
    );
    out.push(
      demo
        ? `<a class="btn-link" href="${esc(demo)}" target="_blank" rel="noopener"><span class="flex items-center gap-2">${icon('link', 'size-4')}Live demo</span>${icon('external', 'size-4')}</a>`
        : `<span class="btn-link is-disabled" title="ไม่เปิด demo สู่สาธารณะ"><span class="flex items-center gap-2">${icon('lock', 'size-4')}Demo: ไม่เปิดสาธารณะ</span></span>`
    );
    return out.join('');
  }

  function shotsHTML(p) {
    const shots = (p.screenshots || []).map((s) => (typeof s === 'string' ? { src: s, caption: '' } : s));
    if (!shots.length) {
      return [1, 2, 3]
        .map(
          (n) => `<figure class="shot is-placeholder"><img src="${esc(`assets/placeholders/${p.id}.svg`)}" alt="" loading="lazy"><figcaption>Screenshot ${n}</figcaption></figure>`
        )
        .join('');
    }
    return shots
      .map(
        (s) => `<figure class="shot"><a href="${esc(s.src)}" target="_blank" rel="noopener" aria-label="เปิดภาพขนาดเต็ม${s.caption ? `: ${esc(s.caption)}` : ''}"><img src="${esc(s.src)}" alt="${esc(s.caption || `ภาพหน้าจอ ${p.titleEn}`)}" loading="lazy"></a>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}</figure>`
      )
      .join('');
  }

  function modalHTML(p) {
    const related = (p.related || []).map((id) => byId[id]).filter(Boolean);
    return `
      <div class="modal-hero">
        <p class="modal-org">${esc(p.org)}</p>
        <h2 id="modal-title" class="modal-title">${esc(p.titleTh)}</h2>
        <p class="modal-en">${esc(p.titleEn)}</p>
        <p class="modal-tagline">${esc(p.tagline)}</p>
      </div>
      <figure class="modal-cover"><img src="${esc(coverOf(p))}" alt="ภาพหน้าจอ ${esc(p.titleEn)}" width="1600" height="1000"></figure>
      <div class="modal-grid">
        <div>
          <section class="m-sec">
            <h3>ปัญหาที่ระบบนี้แก้</h3>
            <p class="m-problem">${esc(p.problem)}</p>
          </section>
          <section class="m-sec">
            <h3>ฟีเจอร์หลัก</h3>
            <ul class="feature-list">${p.features.map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
          </section>
          <section class="m-sec">
            <h3>Architecture</h3>
            <ol class="arch">${p.architecture
              .map(([layer, desc]) => `<li><span class="arch-layer">${esc(layer)}</span><p>${esc(desc)}</p></li>`)
              .join('')}</ol>
          </section>
        </div>
        <aside class="space-y-4">
          <section class="side-card">
            <h3 class="side-title">Tech Stack</h3>
            <ul class="flex flex-wrap gap-1.5">${p.stack.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
          </section>
          ${
            p.facts && p.facts.length
              ? `<section class="side-card"><h3 class="side-title">ไฮไลต์</h3><ul class="facts">${p.facts
                  .map((f) => `<li>${icon('spark', 'size-4')}<span>${esc(f)}</span></li>`)
                  .join('')}</ul></section>`
              : ''
          }
          <section class="side-card">
            <h3 class="side-title">ลิงก์</h3>
            ${linksHTML(p)}
          </section>
          ${
            related.length
              ? `<section class="side-card"><h3 class="side-title">ทำงานร่วมกับ</h3>${related
                  .map(
                    (r) => `<button type="button" class="related-btn" data-open="${esc(r.id)}" style="--accent:${esc(r.accent)}">
                      <span><small>${CATEGORY[r.category].label}</small>${esc(r.titleTh)}</span>${icon('right', 'size-4')}</button>`
                  )
                  .join('')}</section>`
              : ''
          }
        </aside>
      </div>
      <section class="m-sec mt-10">
        <h3>ภาพหน้าจอ</h3>
        <div class="shots">${shotsHTML(p)}</div>
      </section>`;
  }

  function navList() {
    const list = visibleProjects();
    return list.some((p) => p.id === state.current) ? list : projects;
  }

  function openProject(id) {
    const p = byId[id];
    if (!p) return;
    state.current = id;
    const cat = CATEGORY[p.category];
    const st = STATUS[p.status] || STATUS.internal;

    shell.style.setProperty('--accent', p.accent);
    $('#modal-badges').innerHTML =
      `<span class="chip ${cat.chip}">${cat.label}</span>` +
      (p.featured ? '<span class="chip chip-featured">★ Featured</span>' : '') +
      `<span class="chip ${st.chip}">${p.status === 'online' ? '<i></i>' : ''}${st.label}</span>`;
    body.innerHTML = modalHTML(p);
    body.scrollTop = 0;

    const list = navList();
    const idx = list.findIndex((x) => x.id === id);
    $('#modal-pos').textContent = `${idx + 1} / ${list.length}`;

    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
    }
    history.replaceState(null, '', `#project/${encodeURIComponent(id)}`);
  }

  function stepProject(dir) {
    const list = navList();
    if (!list.length) return;
    const idx = list.findIndex((x) => x.id === state.current);
    const next = list[(idx + dir + list.length) % list.length];
    openProject(next.id);
  }

  function onModalClosed() {
    document.documentElement.classList.remove('modal-open');
    state.current = null;
    history.replaceState(null, '', location.pathname + location.search);
    if (state.lastTrigger && document.contains(state.lastTrigger)) state.lastTrigger.focus({ preventScroll: true });
    state.lastTrigger = null;
  }

  /* ───────────── print view (A4) ───────────── */
  function buildPrintView(list, single = false) {
    const p = D.profile;
    const contact = [p.email, p.github && p.github.replace(/^https?:\/\//, ''), p.line && `LINE: ${p.line}`, p.phone, p.location]
      .filter(Boolean)
      .map(esc)
      .join('<br>');
    const groups = ['web', 'desktop']
      .map((cat) => ({ cat, items: list.filter((x) => x.category === cat) }))
      .filter((g) => g.items.length);

    const skills = D.stackGroups
      .map((g) => {
        const used = g.items.filter((t) => techUsage.has(t));
        return used.length ? `<p><b>${esc(g.title)}</b>${used.map(esc).join(' · ')}</p>` : '';
      })
      .join('');

    const project = (x) => `
      <article class="pv-project">
        ${x.image ? `<img class="pv-thumb" src="${esc(x.image)}" alt="">` : ''}
        <div class="pv-head">
          <h3>${esc(x.titleTh)}</h3>
          <span class="pv-badge">${CATEGORY[x.category].label}${x.status === 'online' ? ' · Online' : ''}</span>
        </div>
        <p class="pv-en">${esc(x.titleEn)} · ${esc(x.org)}</p>
        <p class="pv-problem">${esc(x.problem)}</p>
        <div class="pv-cols">
          <div>
            <p class="pv-label">ฟีเจอร์หลัก</p>
            <ul class="pv-features">${x.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          </div>
          <div>
            <p class="pv-label">Architecture</p>
            <dl class="pv-arch">${x.architecture.map(([l, d]) => `<dt>${esc(l)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>
          </div>
        </div>
        <p class="pv-stack"><b>Tech:</b> ${x.stack.map(esc).join(' · ')}</p>
      </article>`;

    $('#print-view').innerHTML = `
      <header class="pv-header">
        <div class="pv-id">
          ${p.photo ? `<img class="pv-photo" src="${esc(p.photo)}" alt="">` : ''}
          <div>
            <h1>${esc(p.name)}${p.nameEn && p.nameEn !== p.name ? ` <span>${esc(p.nameEn)}</span>` : ''}</h1>
            <p class="pv-role">${esc(p.role)} · ${esc(p.roleDetail)}</p>
          </div>
        </div>
        <p class="pv-contact">${contact}</p>
      </header>
      ${
        single
          ? ''
          : `<p class="pv-summary">${esc(p.summary)}</p>
        <div class="pv-stats">
          <div><b>${list.length}</b><span>ระบบในเอกสารนี้</span></div>
          <div><b>${list.filter((x) => x.category === 'web').length}</b><span>Web Application</span></div>
          <div><b>${list.filter((x) => x.category === 'desktop').length}</b><span>Windows Desktop</span></div>
          <div><b>${techUsage.size}</b><span>เทคโนโลยี</span></div>
        </div>
        <section class="pv-skills"><h2>Tech Stack</h2>${skills}</section>`
      }
      ${groups
        .map(
          (g) => `<section class="pv-group"><h2>${CATEGORY[g.cat].label} — ${CATEGORY[g.cat].th} (${g.items.length})</h2>${g.items
            .map(project)
            .join('')}</section>`
        )
        .join('')}
      <footer class="pv-footer">ชื่อองค์กร ข้อมูลภายใน และข้อมูลส่วนบุคคลถูกปิดไว้เพื่อรักษาความลับ${
        /^https?:/.test(location.href) ? ` · ${esc(location.origin + location.pathname)}` : ''
      }</footer>`;
  }

  function printProjects(list, single = false) {
    state.printOnly = list;
    buildPrintView(list, single);
    window.print();
  }

  window.addEventListener('afterprint', () => {
    if (state.printOnly) {
      state.printOnly = null;
      buildPrintView(visibleProjects());
    }
  });

  /* ───────────── events ───────────── */
  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) {
      if (!dialog.open) state.lastTrigger = open;
      openProject(open.dataset.open);
      return;
    }
    const filter = e.target.closest('[data-filter]');
    if (filter) {
      state.filter = filter.dataset.filter;
      renderProjects();
      return;
    }
    const tech = e.target.closest('[data-tech]');
    if (tech) {
      state.filter = 'all';
      state.query = tech.dataset.tech;
      $('#search').value = state.query;
      renderProjects();
      $('#projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (e.target.closest('[data-print]')) {
      printProjects(visibleProjects());
      return;
    }
    if (e.target.closest('[data-print-one]') && state.current) {
      printProjects([byId[state.current]], true);
      return;
    }
    if (e.target.closest('[data-nav]')) {
      stepProject(e.target.closest('[data-nav]').dataset.nav === 'next' ? 1 : -1);
      return;
    }
    if (e.target.closest('[data-close]')) {
      dialog.close();
      return;
    }
    if (e.target.closest('#clear-search')) {
      state.query = '';
      state.filter = 'all';
      $('#search').value = '';
      renderProjects();
      $('#search').focus();
    }
  });

  let searchTimer;
  $('#search').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value;
      renderProjects();
    }, 120);
  });

  // คลิกพื้นหลัง (::backdrop) เพื่อปิด
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', onModalClosed);
  dialog.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') stepProject(1);
    if (e.key === 'ArrowLeft') stepProject(-1);
  });

  function openFromHash() {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m && byId[decodeURIComponent(m[1])]) openProject(decodeURIComponent(m[1]));
  }
  window.addEventListener('hashchange', openFromHash);

  /* ───────────── init ───────────── */
  renderProfile();
  renderStats();
  renderExpertise();
  renderStack();
  renderContact();
  renderFilterCounts();
  renderProjects();
  openFromHash();
})();
