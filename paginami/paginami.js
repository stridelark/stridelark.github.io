// Paginami — strona aplikacji. Dwie rzeczy: wybór języka (PL dla polskich przeglądarek,
// EN dla pozostałych; wybór jest zapamiętywany) i suwak „przed / po”. Bez zależności.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('paginami-lang'); } catch (e) {}
  var nav = (navigator.language || 'en').toLowerCase();
  var lang = saved || (nav.indexOf('pl') === 0 ? 'pl' : 'en');

  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var title = root.getAttribute('data-title-' + l);
    if (title) document.title = title;
    var buttons = document.querySelectorAll('.lang button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].dataset.set === l ? 'true' : 'false');
    }
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var buttons = document.querySelectorAll('.lang button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        lang = this.dataset.set;
        try { localStorage.setItem('paginami-lang', lang); } catch (e) {}
        apply(lang);
      });
    }

    var demo = document.querySelector('.fold-demo');
    var range = demo && demo.querySelector('input[type="range"]');
    if (range) {
      var update = function () { demo.style.setProperty('--cut', range.value + '%'); };
      range.addEventListener('input', update);
      update();
    }
  });
})();
