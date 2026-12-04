/* Wallet connection status for every .connect-btn on the page.
   Read-only handshake: asks the injected provider for accounts, shows the short
   address, stores it for this browser session only. No signature, no funds moved. */
(function () {
  var btns = Array.prototype.slice.call(document.querySelectorAll('.connect-btn'));
  if (!btns.length) return;
  var KEY = 'sentinel.wallet';

  function short(a) { return a.slice(0, 6) + '…' + a.slice(-4); }

  function paint(addr) {
    btns.forEach(function (b) {
      var label = b.querySelector('[data-wallet-label]') || b;
      if (addr) {
        label.textContent = short(addr);
        b.classList.add('is-connected');
        b.setAttribute('aria-label', 'Wallet connected: ' + addr + '. Disconnect');
      } else {
        label.textContent = b.getAttribute('data-wallet-idle') || 'Connect Wallet';
        b.classList.remove('is-connected');
        b.setAttribute('aria-label', 'Connect Web3 wallet');
      }
    });
  }

  function note(text) {
    var n = document.querySelector('.wallet-note');
    if (!n) {
      n = document.createElement('p');
      n.className = 'wallet-note';
      var host = document.querySelector('.hero-actions') || document.querySelector('main') || document.body;
      host.appendChild(n);
    }
    n.textContent = text;
  }

  function saved() {
    try { return sessionStorage.getItem(KEY); } catch (e) { return null; }
  }

  function store(a) {
    try { a ? sessionStorage.setItem(KEY, a) : sessionStorage.removeItem(KEY); } catch (e) {}
  }

  btns.forEach(function (b) { b.setAttribute('data-wallet-idle', b.textContent.trim()); });

  var pre = saved();
  if (pre) paint(pre);

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var eth = window.ethereum;
      if (!eth) {
        note('No Web3 provider detected. Install a wallet extension, or open this page inside the wallet browser.');
        return;
      }
      if (btn.classList.contains('is-connected')) {
        paint(null); store(null);
        note('Disconnected in this browser. The wallet itself still holds your keys.');
        return;
      }
      if (btn.classList.contains('is-busy')) return;
      btns.forEach(function (b) { b.classList.add('is-busy'); b.setAttribute('aria-disabled', 'true'); });
      eth.request({ method: 'eth_requestAccounts' }).then(function (accs) {
        var a = accs && accs[0];
        if (!a) throw new Error('no account');
        paint(a); store(a);
        note('Connected. Session-only, no signature requested.');
      }).catch(function (err) {
        paint(null); store(null);
        note((err && err.code === 4001) ? 'Connection declined in the wallet.' : 'Could not connect: ' + ((err && err.message) || 'unknown error'));
      }).then(function () {
        btns.forEach(function (b) { b.classList.remove('is-busy'); b.removeAttribute('aria-disabled'); });
      });
    });
  });

  if (window.ethereum && window.ethereum.on) {
    window.ethereum.on('accountsChanged', function (accs) {
      var a = accs && accs[0];
      paint(a || null); store(a || null);
      if (!a) note('Wallet disconnected.');
    });
  }
})();
