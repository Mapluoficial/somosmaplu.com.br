// Cotações ao vivo (AwesomeAPI, gratuita). Atualiza a cada 60 s.
(function () {
  var fmt = function (v, k) {
    var n = parseFloat(v);
    return k === 'BTCBRL'
      ? 'R$ ' + Math.round(n / 1000).toLocaleString('pt-BR') + ' mil'
      : 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  function atualiza() {
    fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        document.querySelectorAll('.tk').forEach(function (el) {
          var k = el.getAttribute('data-k'), q = j[k];
          if (!q) return;
          var p = parseFloat(q.pctChange);
          el.querySelector('b').textContent = fmt(q.bid, k);
          var i = el.querySelector('i') || el.appendChild(document.createElement('i'));
          i.className = p >= 0 ? 'up' : 'dn';
          i.textContent = (p >= 0 ? '▲' : '▼') + Math.abs(p).toFixed(2).replace('.', ',') + '%';
        });
      })
      .catch(function () {});
  }
  atualiza();
  setInterval(atualiza, 60000);
})();

/* Google Analytics 4 + aviso de cookies (LGPD). O GA so carrega depois do "Aceitar". */
(function () {
  var GA_ID = 'G-CH2R6TKEFP', CHAVE = 'maplu_cookies';
  function le() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function grava(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  function carregaGA() {
    if (window.__mapluGA) return; window.__mapluGA = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
  }
  function aviso() {
    var b = document.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:640px;margin:0 auto;background:#16141f;color:#fff;border-radius:12px;padding:14px 16px;font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3);display:flex;flex-wrap:wrap;gap:10px;align-items:center';
    b.innerHTML = '<span style="flex:1 1 280px">Usamos cookies de medição (Google Analytics) para entender quais matérias são mais lidas. Saiba mais na nossa <a href="/privacidade.html" style="color:#c4b5fd">política de privacidade</a>.</span>' +
      '<button type="button" data-c="nao" style="background:transparent;color:#fff;border:1px solid #5d5870;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit">Recusar</button>' +
      '<button type="button" data-c="sim" style="background:#6d28d9;color:#fff;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit;font-weight:600">Aceitar</button>';
    b.addEventListener('click', function (ev) {
      var c = ev.target.getAttribute && ev.target.getAttribute('data-c');
      if (!c) return;
      grava(c); b.remove(); if (c === 'sim') carregaGA();
    });
    document.body.appendChild(b);
  }
  var v = le();
  if (v === 'sim') carregaGA();
  else if (v !== 'nao') {
    if (document.body) aviso(); else document.addEventListener('DOMContentLoaded', aviso);
  }
  window.mapluCookies = function () { try { localStorage.removeItem(CHAVE); } catch (e) {} location.reload(); };
})();
