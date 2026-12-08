function loadSearchOptions() {
  var citySelect = document.getElementById('hero-city');
  var typeSelect = document.getElementById('hero-type');
  if (!citySelect || !typeSelect) return;

  var list = getProperties();
  var cities = {};
  var types = {};

  list.forEach(function (item) {
    if (item.city) cities[item.city] = true;
    if (item.type) types[item.type] = true;
  });

  Object.keys(cities).forEach(function (city) {
    var opt = document.createElement('option');
    opt.value = city;
    opt.textContent = city;
    citySelect.appendChild(opt);
  });

  Object.keys(types).forEach(function (type) {
    var opt = document.createElement('option');
    opt.value = type;
    opt.textContent = type;
    typeSelect.appendChild(opt);
  });

  syncSelects();
}

function setupSearchForm() {
  var form = document.getElementById('hero-search-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var city = document.getElementById('hero-city').value;
    var type = document.getElementById('hero-type').value;
    var purpose = document.getElementById('hero-purpose').value;

    var params = [];
    if (city) params.push('city=' + encodeURIComponent(city));
    if (type) params.push('type=' + encodeURIComponent(type));
    if (purpose) params.push('purpose=' + encodeURIComponent(purpose));

    window.location.href = 'properties.html' + (params.length ? '?' + params.join('&') : '');
  });
}

function showLatestProperties() {
  var grid = document.getElementById('latest-properties-grid');
  if (!grid) return;

  var list = getProperties().slice(0, 6);
  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">لا توجد عقارات مضافة حاليًا.</div>';
    return;
  }

  grid.innerHTML = list.map(renderCard).join('');
  initReveal();
}

function startCounters() {
  var counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function run(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';

    var target = Number(el.getAttribute('data-counter')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / 1000, 1);
      var current = Math.round(progress * target);
      el.textContent = current.toLocaleString('en-US') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(run);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        run(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  counters.forEach(function (c) { observer.observe(c); });
}

document.addEventListener('DOMContentLoaded', function () {
  loadSearchOptions();
  setupSearchForm();
  showLatestProperties();
  startCounters();
});

window.addEventListener('storage', showLatestProperties);
