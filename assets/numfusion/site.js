// NumFusion 官網的互動：放一張牌看連鎖、看得到才播動畫、提醒換成自己的語言
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 上面那一條：離開最上面才有底色
  const bar = $('.bar');
  if (bar) {
    const paint = () => bar.classList.toggle('on', scrollY > 24);
    addEventListener('scroll', paint, { passive: true });
    paint();
  }

  // 桌上只剩一個位子。規則跟遊戲一樣：旁邊有一樣的就吸進來，數字加一，再看新的數字旁邊有沒有
  const demo = $('.demo');
  if (demo) {
    const cells = $$('.cell', demo), middle = cells[4], place = $('.place', demo), hand = $('.hand', demo);
    const ask = $('.ask', demo), again = $('.again', demo), first = ask.textContent;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const art = (n) => hand.dataset.art.replace('#', n);
    const around = [1, 5, 7, 3];
    new Image().src = art(8);
    let busy = false;

    const play = async () => {
      if (busy) return;
      busy = true;
      demo.dataset.state = 'playing';
      const from = $('img', hand).getBoundingClientRect(), to = middle.getBoundingClientRect();
      const card = new Image();
      card.src = art(4); card.alt = '4'; card.className = 'fly';
      middle.append(card);
      place.hidden = hand.hidden = true;
      const dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
      if (!still) {
        await card.animate([{ transform: `translate(${dx}px,${dy}px) rotate(-7deg)` }, { transform: 'translate(0,-12px) scale(1.07)', offset: 0.78 }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.3,.7,.3,1)' }).finished;
        await wait(140);
      }
      let value = 4, combo = null;
      for (const at of around) {
        const near = $('img', cells[at]);
        if (!still) {
          const a = cells[at].getBoundingClientRect(), b = middle.getBoundingClientRect();
          cells[at].style.zIndex = 5;
          await near.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(b.left - a.left) * 0.86}px,${(b.top - a.top) * 0.86}px) scale(.94)`, opacity: 0.35 }], { duration: 300, easing: 'cubic-bezier(.5,0,.8,.5)' }).finished;
          cells[at].style.zIndex = '';
        }
        near.hidden = true;
        value += 1;
        card.src = art(value); card.alt = String(value);
        if (value > 5) {
          combo?.remove();
          combo = document.createElement('span');
          combo.className = 'combo'; combo.textContent = `Combo ${value - 4}`; combo.setAttribute('aria-hidden', 'true');
          middle.append(combo);
          if (!still) combo.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: 0.6 }, { transform: 'none' }], { duration: 240 });
        }
        if (!still) {
          card.animate([{ transform: 'scale(1.16)' }, { transform: 'scale(.97)', offset: 0.6 }, { transform: 'none' }], { duration: 280, easing: 'ease-out' });
          await wait(430);
        }
      }
      around.forEach((at) => cells[at].classList.add('open'));
      ask.textContent = demo.dataset.done;
      again.hidden = false;
      demo.dataset.state = 'done';
      if (document.activeElement === document.body) again.focus({ preventScroll: true });
      busy = false;
    };

    const reset = () => {
      if (busy) return;
      $$('.fly,.combo', middle).forEach((e) => e.remove());
      around.forEach((at) => { cells[at].classList.remove('open'); $('img', cells[at]).hidden = false; });
      place.hidden = hand.hidden = false;
      again.hidden = true;
      ask.textContent = first;
      demo.dataset.state = 'ready';
      place.focus({ preventScroll: true });
    };
    place.addEventListener('click', play);
    hand.addEventListener('click', play);
    again.addEventListener('click', reset);
  }

  // 動畫捲到了才載、看得到才播
  const clips = $$('video[data-src]');
  if (clips.length && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      // 省電模式不准自動播才給播放鍵；捲太快被中斷的不算
      if (still) v.controls = true; else v.play().catch((why) => { if (why.name === 'NotAllowedError') v.controls = true; });
    }), { rootMargin: '160px 80px' });
    clips.forEach((v) => seen.observe(v));
  }

  // 語言選單：點旁邊或按 Esc 就收起來
  const menu = $('.lang');
  if (menu) {
    addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  }

  // App 分享出去的都是中文這一頁，看不懂中文的人給他自己的語言。不自動轉走，搜尋引擎才讀得到每一頁
  const hint = $('.hint');
  if (hint) {
    const want = nfLang(); // 頁面開頭那一小段，每種頁共用
    let closed = false;
    try { closed = localStorage.getItem('nf-lang-hint') === 'off'; } catch { /* 無痕模式存不了就每次都問 */ }
    const link = $(`a[data-lang="${want}"]`, hint);
    // 提醒裡沒有這一頁自己的語言，找得到連結就代表開錯語言了
    if (link && !closed) {
      link.hidden = false;
      hint.hidden = false;
      $$('button', hint).forEach((b) => { b.hidden = b.dataset.lang !== want; });
    }
    // 自己選過語言，或按了關閉，就不再問
    const chosen = () => { try { localStorage.setItem('nf-lang-hint', 'off'); } catch { /* 同上 */ } };
    $$('.lang a, .hint a').forEach((a) => a.addEventListener('click', chosen));
    $$('button', hint).forEach((b) => b.addEventListener('click', () => { chosen(); hint.hidden = true; }));
  }
})();
