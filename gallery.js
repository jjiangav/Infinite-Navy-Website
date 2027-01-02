// Gallery: opens a picture full size with previous and next. Without JavaScript the links open the picture itself.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  var box = document.createElement('dialog');
  if (!links.length || !box.showModal) return;
  box.className = 'viewer';
  box.setAttribute('aria-label', 'Picture viewer');
  box.innerHTML = '<img alt=""><div class="bar">' +
    '<button class="btn small ghost" type="button" data-step="-1">Previous</button>' +
    '<button class="btn small ghost" type="button" data-step="1">Next</button>' +
    '<button class="btn small" type="button" data-close>Close</button></div>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), at = 0;
  function show(i) {
    at = (i + links.length) % links.length;
    img.src = links[at].href;
    img.alt = links[at].querySelector('img').alt;
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      box.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.step) show(at + Number(b.dataset.step)); else box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  box.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    links[at].focus();
  });
})();
