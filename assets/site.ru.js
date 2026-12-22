{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const items = [
    ['07:12', 'Новостной сайт · 1 упоминание'],
    ['07:40', 'Telegram-канал · критично'],
    ['07:58', '6 источников объединены в одну историю'],
    ['08:00', 'Утренняя сводка отправлена'],
    ['08:05', 'YouTube · новое интервью'],
    ['09:20', 'Новостной сайт · позитивно'],
    ['11:24', 'Срочное уведомление · быстро распространяется']
  ];
  const row = items.map(([t, s]) => '<span><b>' + t + '</b>' + s + '</span>').join('');
  if (document.getElementById('belt')) document.getElementById('belt').innerHTML = row + row;

  const stories = [
    ['Новостной сайт', '<mark>Арменян</mark> встретился с главами общин Сюника', 'neu'],
    ['Telegram-канал', 'Эксперт поставил под сомнение цифры, которые привёл <mark>Арменян</mark>', 'neg'],
    ['Новостной сайт', 'Правительство одобрило доклад <mark>Армена Арменяна</mark>', 'pos'],
    ['YouTube', 'Прямой эфир: <mark>Арменян</mark> ответил на вопросы граждан', 'neu'],
    ['Telegram-канал', 'Ведомство <mark>Арменяна</mark> не ответило на запрос журналистов', 'neg'],
    ['Новостной сайт', '<mark>Армен Арменян</mark> принял участие в открытии новой школы', 'pos']
  ];
  const label = { pos: 'Позитивно', neg: 'Критично', neu: 'Нейтрально' };
  const tally = { neu: 4, pos: 3, neg: 2 };
  const feed = document.getElementById('feed');
  if (feed) {
  const kCount = document.getElementById('kCount');
  const kSrc = document.getElementById('kSrc');
  const tone = document.getElementById('tone').children;
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let n = 0, mins = 9 * 60 + 14, count = 9, src = 7;
  const pad = v => String(v).padStart(2, '0');

  const paintTone = () => {
    const total = tally.neu + tally.pos + tally.neg;
    tone[0].style.width = (tally.neu / total * 100) + '%';
    tone[1].style.width = (tally.pos / total * 100) + '%';
    tone[2].style.width = (tally.neg / total * 100) + '%';
  };

  const addStory = () => {
    const [s, text, kind] = stories[n % stories.length];
    n++;
    mins += 4 + (n * 7) % 9;
    const time = pad(Math.floor(mins / 60) % 24) + ':' + pad(mins % 60);
    const li = document.createElement('li');
    li.className = 'item new';
    li.innerHTML = '<div class="meta"><span>' + s + '</span><span>' + time + '</span></div><p>' + text + '</p><span class="sent s-' + kind + '">' + label[kind] + '</span>';
    feed.prepend(li);
    while (feed.children.length > 9) feed.lastElementChild.remove();
    count++; kCount.textContent = count;
    if (n % 2) { src++; kSrc.textContent = src; }
    tally[kind]++; paintTone();
    if (kind === 'neg') {
      toastText.textContent = s + '. критичный материал, быстро распространяется';
      toast.classList.add('on');
      setTimeout(() => toast.classList.remove('on'), 3800);
    }
  };
  if (!reduce) setInterval(addStory, 3200);
  }

  const countUp = el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const targets = document.querySelectorAll('.rv, #route, #bar');
  const showAll = () => targets.forEach(el => el.classList.add('in'));
  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
    setTimeout(showAll, 6000);
  }

  const bM = document.getElementById('bMonth'), bY = document.getElementById('bYear');
  if (bM) {
  const setPeriod = y => {
    bM.setAttribute('aria-pressed', !y); bY.setAttribute('aria-pressed', y);
    document.querySelectorAll('#plans [data-m]').forEach(el => {
      const v = y ? el.dataset.y : el.dataset.m;
      el.textContent = el.tagName === 'B' ? v + ' ֏' : el.classList.contains('reg') ? `С 26-го подписчика — ${v} ֏` : v;
    });
    // the plan buttons open the signup page with the chosen plan and payment period
    document.querySelectorAll('[data-plan]').forEach(a => { a.href = '/signup.html?plan=' + a.dataset.plan + (y ? '&period=year' : ''); });
  };
  // how many launch-price places are left (public count, no personal data)
  fetch('https://pjflnxpitqzwrtrnnsda.supabase.co/rest/v1/rpc/launch_spots_left', { method: 'POST',
    headers: { apikey: 'sb_publishable_JJqT2Ljvpxflm_4Qthc5Hw_6GJa8RMO', 'Content-Type': 'application/json' }, body: '{}' })
    .then(r => r.ok ? r.json() : null).then(n => {
      if (n === null) return;
      if (n > 0) document.getElementById('spots').textContent = `Осталось мест: ${n}.`;
      else {  // launch places are gone: show the regular prices only
        document.getElementById('launch').hidden = true;
        document.querySelectorAll('#plans .plan').forEach(p => {
          const r = p.querySelector('.reg'), b = p.querySelector('.price b');
          if (!r) return;
          b.dataset.m = r.dataset.m; b.dataset.y = r.dataset.y; r.remove();
        });
        document.querySelectorAll('#plans .save').forEach(e => { e.dataset.m = ''; e.dataset.y = ''; });
        setPeriod(bY.getAttribute('aria-pressed') === 'true');
      }
    }).catch(() => {});
  bM.addEventListener('click', () => setPeriod(false));
  bY.addEventListener('click', () => setPeriod(true));
  }


  // "Check your name" demo and live counters: public counts only (Supabase RPC, no article data)
  const rpc = (fn, body) => fetch('https://pjflnxpitqzwrtrnnsda.supabase.co/rest/v1/rpc/' + fn, { method: 'POST',
    headers: { apikey: 'sb_publishable_JJqT2Ljvpxflm_4Qthc5Hw_6GJa8RMO', 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
    .then(r => r.ok ? r.json() : null);
  const fmt = n => Number(n).toLocaleString('en-US');
  if (document.getElementById('statToday')) rpc('public_stats').then(d => {
    if (d && d.today > 0) { document.getElementById('statToday').textContent = fmt(d.today); document.getElementById('statTodayL').textContent = 'материалов проверено сегодня'; }
  }).catch(() => {});
  if (document.getElementById('statSrc') || document.getElementById('lSites')) fetch('https://raw.githubusercontent.com/MamulAi/engine/main/scripts/sources.json').then(r => r.ok ? r.json() : null).then(j => {
    if (!j) return;
    if (window.renderSources) window.renderSources(j);
    const a = (j.sites || []).length, t = (j.telegram || []).length, y = (j.youtube || []).length, f = (j.foreign || []).length;
    const el = document.getElementById('statSrc');
    if (!el) return;
    el.dataset.count = a + t + y + f; el.textContent = a + t + y + f;
    document.getElementById('statSrcL').textContent = `источников: ${a} армянских сайтов, ${f} российских и международных СМИ, ${t} Telegram- и ${y} YouTube-каналов`;
  }).catch(() => {});
  const cres = document.getElementById('cres');
  if (cres) {
  if (matchMedia('(max-width:480px)').matches) document.getElementById('cq').placeholder = 'Имя Фамилия';
  document.querySelectorAll('.chips button').forEach(c => c.addEventListener('click', () => {
    document.getElementById('cq').value = c.dataset.q;
    document.getElementById('cform').requestSubmit();
  }));
  document.getElementById('cform').addEventListener('submit', async e => {
    e.preventDefault();
    const q = document.getElementById('cq').value.trim().replace(/\s+/g, ' ');
    const esc = v => v.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const show = html => {
      cres.innerHTML = '<button type="button" class="back" id="cback">Закрыть</button>' + html;
      cres.hidden = false;
      document.getElementById('cback').addEventListener('click', () => { cres.hidden = true; document.getElementById('cq').focus(); });
      if (matchMedia('(max-width:940px)').matches) cres.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    if (q.length < 3) { show('<p class="hint">Введите не менее 3 букв.</p>'); return; }
    show('<p class="hint">Проверяем…</p>');
    const d = await rpc('name_check', { q }).catch(() => null);
    if (!d || d.error) { show('<p class="hint">Не удалось проверить. Попробуйте чуть позже или введите короче.</p>'); return; }
    if (!d.articles) {
      show(`<div class="big">0</div><p class="sub">материалов с именем «${esc(q)}» за последние 7 дней</p>
        <p class="hint" style="margin-top:14px">Проверьте написание: пресса в основном на армянском, поэтому лучше вводить имя по-армянски или по-русски. Для подписчиков мы ищем также латинское и русское написание.</p>`);
      return;
    }
    const tot = d.sites + d.telegram + d.youtube;
    const part = [['Сайты', d.sites, '#7da0ff'], ['Telegram', d.telegram, '#ffdf2e'], ['YouTube', d.youtube, '#ff6b60']].filter(p => p[1]);
    show(`<div class="big">${fmt(d.articles)}</div>
      <p class="sub">материалов с именем «${esc(q)}» за последние 7 дней, в ${fmt(d.sources)} разных источниках</p>
      <div class="split">${part.map(p => `<i style="flex:${p[1] / tot};background:${p[2]}"></i>`).join('')}</div>
      <div class="leg">${part.map(p => `<span style="--c:${p[2]}">${p[0]} <b>${fmt(p[1])}</b></span>`).join('')}</div>
      <a class="btn yellow go" href="/ru/signup.html?name=${encodeURIComponent(q)}" id="cgo">Получать каждое утро — 7 дней бесплатно</a>`);
  });
  }

  // Requests are stored in Supabase; the site can only insert them, not read (RLS).
  const SB_URL = 'https://pjflnxpitqzwrtrnnsda.supabase.co';
  const SB_KEY = 'sb_publishable_JJqT2Ljvpxflm_4Qthc5Hw_6GJa8RMO';
  const form = document.getElementById('f');
  if (form) {
  const msg = document.getElementById('msg');
  const nlist = document.getElementById('nlist');
  const orgf = document.getElementById('orgf');
  const LIMIT = { individual: 1, team: 5, org: 15 };
  const PLAN_NAME = { individual: 'Индивидуальный', team: 'Команда', org: 'Организация' };
  const addBtn = document.getElementById('addName');
  const ncount = document.getElementById('ncount');
  const maxN = () => LIMIT[form.fplan.value] || 1;
  const filled = () => [...nlist.children].filter(r => r.querySelector('.nname').value.trim()).length;
  // the "add" button and the counter follow the chosen plan
  const syncPlan = () => {
    const max = maxN(), n = nlist.children.length;
    // switching to a smaller plan drops empty extra rows; filled ones stay and block sending until removed
    [...nlist.children].reverse().forEach(r => { if (nlist.children.length > max && !r.querySelector('.nname').value.trim()) r.remove(); });
    addBtn.hidden = nlist.children.length >= max;
    ncount.textContent = max === 1 ? '(1 имя)' : `(${nlist.children.length} / ${max})`;
    if (filled() > max) msg.textContent = `В тарифе «${PLAN_NAME[form.fplan.value]}» максимум ${max} имён. Удалите лишние или выберите тариф побольше.`;
    else if (msg.textContent.includes('максимум')) msg.textContent = '';
    nlist.querySelectorAll('.del').forEach(b => b.hidden = nlist.children.length < 2);
  };
  let nid = 0;
  const addRow = () => {
    if (nlist.children.length >= maxN()) { syncPlan(); return; }
    nid++;
    const row = document.createElement('div');
    row.className = 'nrow';
    row.innerHTML = '<select id="nt' + nid + '" aria-label="Тип"><option value="person">Человек</option><option value="org">Организация</option></select>' +
      '<input id="nn' + nid + '" class="nname" aria-label="Имя или название" placeholder="Имя, фамилия">' +
      '<input id="nd' + nid + '" class="ndet" aria-label="Должность или сфера" placeholder="Должность, место работы">' +
      '<button type="button" class="del" aria-label="Удалить"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>';
    const sel = row.querySelector('select'), nn = row.querySelector('.nname'), nd = row.querySelector('.ndet');
    sel.addEventListener('change', () => {
      const org = sel.value === 'org';
      nn.placeholder = org ? 'Название, напр. Ameriabank' : 'Имя, фамилия';
      nd.placeholder = org ? 'Сфера, напр. банк' : 'Должность, место работы';
    });
    row.querySelector('.del').addEventListener('click', () => { if (nlist.children.length > 1) { row.remove(); syncPlan(); } });
    nlist.appendChild(row);
    syncPlan();
  };
  addRow();
  document.getElementById('addName').addEventListener('click', addRow);
  form.querySelectorAll('input[name=ftype]').forEach(r => r.addEventListener('change', () => { orgf.hidden = form.ftype.value !== 'org'; }));
  form.querySelectorAll('input[name=fplan]').forEach(r => r.addEventListener('change', syncPlan));
  // plan, period and name can arrive from the pricing page or the name check: /signup.html?plan=team&period=year&name=...
  const qs = new URLSearchParams(location.search);
  const qp = qs.get('plan');
  if (LIMIT[qp]) {
    form.querySelector(`input[name=fplan][value="${qp}"]`).checked = true;
    if (qp === 'org') { form.querySelector('input[name=ftype][value="org"]').checked = true; orgf.hidden = false; }
    syncPlan();
  }
  if (qs.get('period') === 'year') form.querySelector('input[name=fperiod][value="year"]').checked = true;
  if (qs.get('name')) nlist.querySelector('.nname').value = qs.get('name').slice(0, 80);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const need = ['fuser', 'fphone', 'femail'];
    if (form.ftype.value === 'org') need.push('forgname', 'ftin');
    const empty = need.find(id => !document.getElementById(id).value.trim());
    if (empty) { msg.textContent = 'Заполните все обязательные поля.'; document.getElementById(empty).focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(document.getElementById('femail').value.trim())) { msg.textContent = 'Неверный адрес email.'; return; }
    if (form.ftype.value === 'org' && !/^\d{8}$/.test(document.getElementById('ftin').value.trim())) { msg.textContent = 'ИНН (ՀՎՀՀ) должен состоять из 8 цифр.'; return; }
    const names = [...nlist.children].map(r => ({ type: r.querySelector('select').value, name: r.querySelector('.nname').value.trim(), details: r.querySelector('.ndet').value.trim() })).filter(n => n.name);
    if (!names.length) { msg.textContent = 'Укажите хотя бы одно имя, которое хотите отслеживать.'; nlist.querySelector('.nname').focus(); return; }
    if (names.length > maxN()) { syncPlan(); return; }
    const isOrg = form.ftype.value === 'org';
    const code = Array.from(crypto.getRandomValues(new Uint8Array(9)), x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('');
    const data = { link_code: code, username: form.fuser.value.trim(), phone: form.fphone.value.trim(), email: form.femail.value.trim(), subscriber_type: form.ftype.value, plan: form.fplan.value, period: form.fperiod.value, org_name: isOrg ? form.forgname.value.trim() : null, tin: isOrg ? form.ftin.value.trim() : null, names };
    const btn = form.querySelector('button[type=submit]');
    if (document.getElementById('fsite').value) { msg.textContent = 'Заявка принята.'; return; }  // honeypot filled: a bot
    btn.disabled = true; msg.textContent = 'Отправляется…';
    try {
      const r = await fetch(SB_URL + '/rest/v1/signups', { method: 'POST', headers: { 'apikey': SB_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' }, body: JSON.stringify(data) });
      if (!r.ok) {
        const t = await r.text().catch(() => '');
        if (t.includes('duplicate_signup')) { msg.textContent = 'Заявку с этим email мы уже получили и скоро подтвердим. С вопросами пишите на info@mamulai.am.'; return; }
        if (t.includes('too_many_signups')) { msg.textContent = 'Сейчас слишком много заявок. Попробуйте через несколько минут или напишите на info@mamulai.am.'; return; }
        throw new Error();
      }
      form.reset(); nlist.innerHTML = ''; addRow(); orgf.hidden = true; syncPlan();
      msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      msg.textContent = 'Заявка принята. Последний шаг: подключите Telegram, чтобы получать сводки там. ';
      const a = document.createElement('a');
      a.href = 'https://t.me/MamulAI_bot?start=' + code; a.textContent = 'Открыть @MamulAI_bot'; a.style.color = 'inherit'; a.style.fontWeight = '800';
      msg.appendChild(a);
    } catch { msg.textContent = 'Не удалось отправить. Проверьте поля и попробуйте снова.'; }
    finally { btn.disabled = false; }
  });
  }
}

{
  const els = [...document.querySelectorAll('[data-d3]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const st = new Map(els.map(el => [el, { pose: el.dataset.d3.split(',').map(Number), px: 0, py: 0, k: 1 }]));
  const narrow = () => innerWidth < 780;
  const draw = el => {
    const s = st.get(el), m = narrow() ? .45 : 1;
    const [ry, rx, rz] = s.pose.map(v => v * s.k * m);
    el.style.transform = `perspective(1600px) rotateX(${rx - s.py * 7}deg) rotateY(${ry + s.px * 9}deg) rotateZ(${rz}deg)`;
  };
  const onScroll = () => {
    const vh = innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const d = Math.min(1, Math.abs(r.top + r.height / 2 - vh / 2) / vh);
      st.get(el).k = still ? 1 : .4 + .6 * d;   // flattest when centred in the screen
      draw(el);
    });
  };
  let raf = 0;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  if (fine && !still) els.forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), s = st.get(el);
      s.px = (e.clientX - r.left) / r.width * 2 - 1; s.py = (e.clientY - r.top) / r.height * 2 - 1;
      el.classList.add('d3-live'); draw(el);
    });
    el.addEventListener('pointerleave', () => { const s = st.get(el); s.px = s.py = 0; el.classList.remove('d3-live'); draw(el); });
  });
}


{
  // mobile menu
  const nav = document.querySelector('.nav'), mb = document.querySelector('.menu');
  if (nav && mb) mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  // old one-page links (mamulai.am/#plans) now live on their own pages
  const OLD = { '#how': '/how.html', '#digest': '/how.html#digest', '#weekly': '/how.html#weekly', '#cabinet': '/how.html#cabinet', '#plans': '/pricing.html', '#faq': '/faq.html', '#join': '/signup.html' };
  if ((location.pathname === '/' || location.pathname === '/index.html') && OLD[location.hash]) location.replace(OLD[location.hash]);
}

(() => {
  // site assistant: round button bottom-right, answers questions about MamulAI (Supabase Edge Function "ask")
  if (!document.querySelector('.sitefoot')) return;
  const URL_ = 'https://pjflnxpitqzwrtrnnsda.supabase.co/functions/v1/ask';
  const KEY = 'sb_publishable_JJqT2Ljvpxflm_4Qthc5Hw_6GJa8RMO';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+|mamulai\.am\/[a-z0-9._#-]+|info@mamulai\.am|@MamulAI_bot)/gi, m => {
    if (m === 'info@mamulai.am') return '<a href="mailto:info@mamulai.am">info@mamulai.am</a>';
    if (m.toLowerCase() === '@mamulai_bot') return '<a href="https://t.me/MamulAI_bot" target="_blank" rel="noopener">@MamulAI_bot</a>';
    const href = m.startsWith('http') ? m : 'https://' + m;
    return /^https:\/\/(www\.)?mamulai\.am(\/|$)/i.test(href) ? `<a href="${href.replace(/^https:\/\/(www\.)?mamulai\.am/i, '')}">${m}</a>` : m;
  }).replace(/\n/g, '<br>');
  const box = document.createElement('div');
  box.className = 'ask';
  box.innerHTML = `
    <button class="ask-fab" type="button" aria-expanded="false" aria-controls="askPanel" aria-label="Задайте вопрос помощнику MamulAI"><span class="ask-tag">AI</span><span class="ask-cta">Есть вопрос?</span><i class="ask-dot" aria-hidden="true"></i></button>
    <section class="ask-panel" id="askPanel" role="dialog" aria-label="Помощник MamulAI" hidden>
      <header><div class="ask-mast"><span class="ask-logo" aria-hidden="true"><span class="lm"><span>Մամուլ</span></span><b>AI</b></span><span class="ask-live"><i></i>Помощник онлайн</span></div>
        <button class="ask-x" type="button" aria-label="Закрыть"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></header>
      <div class="ask-log" aria-live="polite">
        <div class="ask-hero"><p class="ask-kick">Здравствуйте</p><h2 class="ask-h">Что бы вы хотели <span class="hl">узнать</span>?</h2>
          <p>Цены, источники, пробный период. Отвечаю на армянском, русском и английском.</p></div>
      </div>
      <div class="ask-chips"><button type="button">Сколько стоит</button><button type="button">Какие источники вы проверяете</button><button type="button">Как работает пробный период</button><button type="button">Как оплатить</button></div>
      <a class="ask-trial" href="/ru/signup.html" hidden><b>Попробовать 7 дней бесплатно</b><span>без карты</span></a>
      <form class="ask-form"><label class="sr" for="askQ">Ваш вопрос</label><input id="askQ" maxlength="500" autocomplete="off" placeholder="Напишите ваш вопрос">
        <button type="submit" aria-label="Отправить"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>
      <p class="ask-note">Ответы даёт ИИ, и в них возможны неточности. Для точной информации: <a href="mailto:info@mamulai.am">info@mamulai.am</a></p>
    </section>`;
  document.body.appendChild(box);
  const fab = box.querySelector('.ask-fab'), panel = box.querySelector('.ask-panel'), log = box.querySelector('.ask-log'),
    form = box.querySelector('.ask-form'), input = box.querySelector('#askQ'), chips = box.querySelector('.ask-chips');
  const history = [];
  const mob = () => window.matchMedia('(max-width:520px)').matches;
  const vv = window.visualViewport;
  /* phone: fit the panel to the visible area above the keyboard */
  const fit = () => {
    if (panel.hidden || !mob() || !vv) { panel.style.top = panel.style.height = ''; box.classList.remove('kb'); return; }
    const kb = vv.height < window.innerHeight * 0.8;
    box.classList.toggle('kb', kb);
    const h = kb ? vv.height - 12 : Math.min(vv.height * 0.86, 640);
    panel.style.height = h + 'px';
    panel.style.top = (vv.offsetTop + vv.height - h - 6) + 'px';
    log.scrollTop = log.scrollHeight;
  };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', fit);
  const open = o => { panel.hidden = !o; fab.setAttribute('aria-expanded', o); box.classList.toggle('on', o);
    document.documentElement.classList.toggle('ask-lock', o && mob()); fit();
    if (o && !mob()) setTimeout(() => input.focus(), 50); };
  fab.addEventListener('click', () => open(panel.hidden));
  box.querySelector('.ask-x').addEventListener('click', () => { open(false); fab.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); fab.focus(); } });
  const hm = () => new Date().toLocaleTimeString('hy-AM', { hour: '2-digit', minute: '2-digit', hour12: false });
  const add = (cls, html) => {
    const p = document.createElement('div'); p.className = 'm ' + cls;
    p.innerHTML = (cls.startsWith('u') ? '<span class="by">Вы · ' + hm() + '</span>' : cls.includes('wait') ? '' : '<span class="by">MamulAI · ' + hm() + '</span>') + '<div class="tx">' + html + '</div>';
    log.appendChild(p); log.scrollTop = log.scrollHeight; return p;
  };
  const ERR = { not_configured: 'Помощник ещё настраивается. Пока напишите на info@mamulai.am.',
    too_many: 'Слишком много вопросов за короткое время. Попробуйте через час или напишите на info@mamulai.am.',
    busy: 'Сегодня помощник очень занят. Напишите на info@mamulai.am, мы ответим.' };
  let busy = false;
  const ask = async q => {
    q = q.trim(); if (!q || busy) return;
    busy = true; chips.hidden = true; box.querySelector('.ask-hero')?.classList.add('small'); add('u', esc(q)); input.value = '';
    const wait = add('a wait', '<span class="wt">MamulAI печатает</span><i></i><i></i><i></i>');
    try {
      const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ q, history: history.slice(-6) }) });
      const d = await r.json().catch(() => ({}));
      wait.remove();
      if (r.ok && d.answer) { add('a', linkify(d.answer)); if (!/signup/.test(location.pathname)) box.querySelector('.ask-trial').hidden = false; history.push({ role: 'user', content: q }, { role: 'assistant', content: d.answer }); }
      else add('a err', linkify(ERR[d.error] || 'Не удалось ответить. Попробуйте чуть позже или напишите на info@mamulai.am.'));
    } catch (e) { wait.remove(); add('a err', linkify('Нет связи. Проверьте интернет и попробуйте снова.')); }
    busy = false; if (!mob()) input.focus(); else input.blur();
  };
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  chips.querySelectorAll('button').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
})();

/* Seasonal snow in the hero: Dec 15 – Jan 14 only */
(function(){
  var d=new Date(),m=d.getMonth(),day=d.getDate();
  if(!((m===11&&day>=15)||(m===0&&day<=14)))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var hero=document.querySelector('.hero');if(!hero)return;
  var c=document.createElement('canvas');c.className='snow';c.setAttribute('aria-hidden','true');
  hero.insertBefore(c,hero.firstChild);
  var x=c.getContext('2d'),W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),flakes=[],run=true,vis=true,raf=0;
  /* six-armed crystal sprites, drawn once */
  function crystal(R,variant){var s=document.createElement('canvas'),p=Math.ceil(R*2+4);s.width=s.height=p*dpr;
    var g=s.getContext('2d');g.scale(dpr,dpr);g.translate(p/2,p/2);g.strokeStyle='#fff';g.lineCap='round';
    g.lineWidth=Math.max(1,R/7);g.shadowColor='rgba(255,255,255,.6)';g.shadowBlur=R/3;
    for(var k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-R);
      var b1=R*.42,b2=R*.7,l1=R*(variant?.34:.28),l2=R*(variant?.2:.24);
      g.moveTo(0,-b1);g.lineTo(-l1,-b1-l1*.85);g.moveTo(0,-b1);g.lineTo(l1,-b1-l1*.85);
      g.moveTo(0,-b2);g.lineTo(-l2,-b2-l2*.85);g.moveTo(0,-b2);g.lineTo(l2,-b2-l2*.85);
      g.stroke();g.restore();}
    g.beginPath();g.arc(0,0,Math.max(1,R/6),0,6.283);g.fillStyle='#fff';g.fill();return s;}
  var sprites=[crystal(5,0),crystal(7,1),crystal(9,0),crystal(12,1)];
  var boxes=[];
  function measure(){var hr=hero.getBoundingClientRect();boxes=[].map.call(hero.querySelectorAll('h1, .lead, .hcta, .hero p, .console'),function(el){var r=el.getBoundingClientRect();return [r.left-hr.left-12,r.top-hr.top-12,r.right-hr.left+12,r.bottom-hr.top+12];});}
  function overText(x,y){for(var i=0;i<boxes.length;i++){var b=boxes[i];if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])return true;}return false;}
  function size(){W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(34,Math.max(14,W/40)));
    while(flakes.length<n)flakes.push(mk(true));flakes.length=n;measure();}
  function mk(any){var t=Math.random(),i=t<.4?0:t<.7?1:t<.9?2:3;
    return{x:Math.random()*W,y:any?Math.random()*H:-20,i:i,s:.3+i*.12+Math.random()*.35,w:Math.random()*6.28,
      rot:Math.random()*6.28,vr:(Math.random()-.5)*.012,a:.45+Math.random()*.45}}
  function tick(){x.clearRect(0,0,W,H);
    for(var k=0;k<flakes.length;k++){var f=flakes[k];f.y+=f.s;f.w+=.01;f.x+=Math.sin(f.w)*.4;f.rot+=f.vr;
      var sp=sprites[f.i],sz=sp.width/dpr;
      if(f.y>H+sz){flakes[k]=mk(false);continue}
      x.globalAlpha=overText(f.x,f.y)?f.a*0.12:f.a;x.save();x.translate(f.x,f.y);x.rotate(f.rot);x.drawImage(sp,-sz/2,-sz/2,sz,sz);x.restore();}
    x.globalAlpha=1;raf=(run&&vis)?requestAnimationFrame(tick):0;}
  function go(){if(!raf&&run&&vis)raf=requestAnimationFrame(tick)}
  size();addEventListener('resize',size);setTimeout(measure,1500);if(document.fonts)document.fonts.ready.then(measure);
  document.addEventListener('visibilitychange',function(){vis=!document.hidden;go()});
  if('IntersectionObserver'in window)new IntersectionObserver(function(e){run=e[0].isIntersecting;go()}).observe(hero);
  go();
})();
