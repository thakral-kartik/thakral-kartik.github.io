// Menu overflow and the phone "Follow" button.
(function () {
  var nav = document.getElementById('site-nav');
  var visible = nav.querySelector('.visible-links');
  var hidden = nav.querySelector('.hidden-links');
  var toggle = nav.querySelector('.greedy-nav__toggle');

  function fit() {
    while (hidden.firstChild) visible.appendChild(hidden.firstChild);
    hidden.classList.add('hidden');
    toggle.style.display = 'none';
    if (visible.scrollWidth <= nav.clientWidth) return;
    toggle.style.display = 'block';
    var room = nav.clientWidth - toggle.offsetWidth;
    while (visible.children.length > 1 && visible.scrollWidth > room) {
      hidden.insertBefore(visible.lastElementChild, hidden.firstChild);
    }
  }
  toggle.setAttribute('aria-label', 'Menu');
  toggle.addEventListener('click', function () { hidden.classList.toggle('hidden'); });
  window.addEventListener('resize', fit);
  fit();

  var follow = document.querySelector('.author__urls-wrapper button');
  var links = document.querySelector('.author__urls');
  if (follow && links) {
    follow.addEventListener('click', function () { links.classList.toggle('is-open'); });
  }
})();
