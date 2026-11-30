/* Header Danova + ikon + mode render (?slide=N) + cek safe area (?safe=1).
   Pakai: <div data-hdr="L"></div> (slide putih) / data-hdr="D" (slide gelap). <svg><use href="#i-share"/></svg> */
(function(){
  const base = document.currentScript.src.replace(/assets\/js\/slides\.js.*$/, '');
  const icons = `<svg width="0" height="0" style="position:absolute">
  <symbol id="i-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5c-2.6-2.8-3.9-6-3.9-9.5s1.3-6.7 3.9-9.5z"/></symbol>
  <symbol id="i-web" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/><path d="M6 20h28M20 6c5 5 6 9 6 14s-1 9-6 14c-5-5-6-9-6-14s1-9 6-14z"/></symbol>
  <symbol id="i-share" viewBox="0 0 40 40"><path d="M34 6 17 23M34 6 24 34l-7-11-11-7z"/></symbol>
  <symbol id="i-save" viewBox="0 0 40 40"><path d="M10 6h20v28l-10-7-10 7z"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="i-target" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="7"/><circle cx="20" cy="20" r="1.5"/></symbol>
  <symbol id="i-key" viewBox="0 0 40 40"><circle cx="13" cy="20" r="7"/><path d="M20 20h15M30 20v6M35 20v4"/></symbol>
  <symbol id="i-shield" viewBox="0 0 40 40"><path d="M20 5 33 10v9c0 8-5.5 13.5-13 16-7.5-2.5-13-8-13-16v-9z"/><path d="M14 20l4.5 4.5L27 16"/></symbol>
  <symbol id="i-tool" viewBox="0 0 40 40"><path d="M25 7a8 8 0 0 0-9 11L7 27l6 6 9-9a8 8 0 0 0 11-9l-5 5-5-1-1-5z"/></symbol>
  <symbol id="i-clock" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/><path d="M20 12v8l5 4"/></symbol>
  <symbol id="i-wa" viewBox="0 0 40 40"><path d="M8 32l2-6a13 13 0 1 1 5 5z"/><path d="M15 15c0 6 4 10 10 10l2-3-4-2-2 2c-2-1-3-2-4-4l2-2-2-4z"/></symbol>
  <symbol id="i-grid" viewBox="0 0 40 40"><rect x="7" y="7" width="11" height="11" rx="2"/><rect x="22" y="7" width="11" height="11" rx="2"/><rect x="7" y="22" width="11" height="11" rx="2"/><rect x="22" y="22" width="11" height="11" rx="2"/></symbol>
  <symbol id="i-file" viewBox="0 0 40 40"><path d="M10 5h14l8 8v22H10z"/><path d="M24 5v8h8"/></symbol>
  <symbol id="i-pin" viewBox="0 0 40 40"><path d="M20 35s11-11 11-20a11 11 0 0 0-22 0c0 9 11 20 11 20z"/><circle cx="20" cy="15" r="4"/></symbol>
  <symbol id="i-tag" viewBox="0 0 40 40"><path d="M6 6h14l14 14-14 14L6 20z"/><circle cx="13" cy="13" r="2.5"/></symbol>
  <symbol id="i-users" viewBox="0 0 40 40"><circle cx="15" cy="14" r="6"/><path d="M4 33c1-7 6-10 11-10s10 3 11 10"/><path d="M26 8a6 6 0 0 1 0 12M30 23c4 1 6 5 6 10"/></symbol>
  <symbol id="i-lock" viewBox="0 0 40 40"><rect x="8" y="17" width="24" height="17" rx="3"/><path d="M13 17v-5a7 7 0 0 1 14 0v5"/></symbol>
  </svg>`;
  document.body.insertAdjacentHTML('afterbegin', icons);
  document.querySelectorAll('[data-hdr]').forEach(d=>{
    const logo = d.dataset.hdr === 'D' ? 'DanovaWhite.png' : 'DanovaBlue.png';
    d.outerHTML = `<header class="hdr"><img src="${base}assets/logo/${logo}" alt="Danova"><div class="web"><svg><use href="#i-globe"/></svg>www.danovadigital.com</div></header>`;
  });
  const u = new URLSearchParams(location.search);
  if (u.get('safe')) document.body.classList.add('safe');
  const q = u.get('slide');
  if (q){ document.body.classList.add('render'); const s = document.querySelectorAll('.slide')[+q-1]; if (s) s.classList.add('on'); }
})();
// ?check=1 : laporkan konten yang masuk zona header (<154px) / footer (>1110px dari atas stage-bawah) atau meluber
(function(){
  if (!new URLSearchParams(location.search).get('check')) return;
  window.addEventListener('load', () => setTimeout(() => {
    const out = [];
    document.querySelectorAll('.slide').forEach((sl, i) => {
      const st = sl.querySelector('.stage').getBoundingClientRect(); const k = st.height/1110;
      sl.querySelectorAll('.split *, .story-flow *, .stage > .ab').forEach(el => {
        const r = el.getBoundingClientRect(); if (!r.height) return;
        const top = (r.top - st.top)/k, bot = (r.bottom - st.top)/k;
        const H = st.height/k; if (top < 100 || bot > H - 70 || r.left < st.left - 2 || r.right > st.right + 2)
          out.push(`slide ${i+1}: <${el.tagName.toLowerCase()} ${el.className||''}> top=${top|0} bottom=${bot|0}`);
      });
      sl.querySelectorAll('.split').forEach(sp => { if (sp.scrollHeight > sp.clientHeight + 2) out.push(`slide ${i+1}: split meluber ${sp.scrollHeight - sp.clientHeight}px`); });
    });
    document.body.insertAdjacentHTML('beforeend', `<pre id="check">${out.join('\n') || 'OK'}</pre>`);
  }, 800));
})();
