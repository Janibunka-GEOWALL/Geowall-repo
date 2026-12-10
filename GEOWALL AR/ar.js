// AR page helper: shows the sticky AR button on phones that support AR,
// and a "scan to open on your phone" QR code on desktop.
(function () {
  var mv = document.getElementById('mv');
  var qrBox = document.getElementById('qrBox');
  if (!mv) return;

  function showQR() {
    if (!qrBox || qrBox.classList.contains('show')) return;
    if (!/^https?:/.test(location.protocol) || typeof qrcode === 'undefined') return;
    var q = qrcode(0, 'M');
    q.addData(location.href.split('#')[0]);
    q.make();
    document.getElementById('qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0 });
    var svg = document.querySelector('#qr svg');
    if (svg) { svg.setAttribute('width', '132'); svg.setAttribute('height', '132'); }
    qrBox.classList.add('show');
  }

  function check() {
    if (mv.canActivateAR) {
      document.body.classList.add('has-ar');
    } else {
      document.body.classList.remove('has-ar');
      showQR();
    }
  }

  customElements.whenDefined('model-viewer').then(function () {
    mv.addEventListener('load', check);
    setTimeout(check, 1200);
  });

  mv.addEventListener('ar-status', function (e) {
    if (e.detail.status === 'failed') {
      var hint = document.querySelector('.viewer .hint');
      if (hint) hint.textContent = 'AR could not start here. Try Safari (iPhone) or Chrome (Android).';
    }
  });
})();
