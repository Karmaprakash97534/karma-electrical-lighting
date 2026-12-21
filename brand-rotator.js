(function () {
  function startBrandRotator() {
    var node = document.getElementById('brandRotator');
    if (!node || node.dataset.rotatorReady === 'true') return;
    node.dataset.rotatorReady = 'true';
    var brands = [
      ['POLYCAB','polycab'], ['HAVELLS','havells'], ['ABB','abb'],
      ['Schneider Electric','schneider'], ['SIEMENS','siemens'],
      ['L&T','lt'], ['PHILIPS','philips'], ['D-Link','dlink'], ['CP PLUS','cpplus']
    ];
    var index = 0;
    window.setInterval(function () {
      node.classList.remove('brand-rotator-in');
      node.classList.add('brand-rotator-out');
      window.setTimeout(function () {
        index = (index + 1) % brands.length;
        node.textContent = brands[index][0];
        node.className = 'brand-word brand-rotator ' + brands[index][1] + ' brand-rotator-in';
        node.setAttribute('aria-label', brands[index][0]);
      }, 360);
    }, 2100);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startBrandRotator);
  } else {
    startBrandRotator();
  }
})();