function readUrlParams() {
  var params = {};
  var query = window.location.search.replace(/^\?/, '');
  if (!query) return params;
  query.split('&').forEach(function (pair) {
    var parts = pair.split('=');
    if (parts[0]) {
      params[decodeURIComponent(parts[0])] = decodeURIComponent((parts[1] || '').replace(/\+/g, ' '));
    }
  });
  return params;
}

function fillFilterLists() {
  var list = getProperties();
  var citySelect = document.getElementById('filter-city');
  var typeSelect = document.getElementById('filter-type');
  if (!citySelect || !typeSelect) return;

  var cities = {};
  var types = {};

  list.forEach(function (p) {
    if (p.city) cities[p.city] = true;
    if (p.type) types[p.type] = true;
  });

  citySelect.innerHTML = '<option value="">جميع المدن</option>';
  Object.keys(cities).forEach(function (c) {
    var opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    citySelect.appendChild(opt);
  });

  typeSelect.innerHTML = '<option value="">جميع الأنواع</option>';
  Object.keys(types).forEach(function (t) {
    var opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    typeSelect.appendChild(opt);
  });

  syncSelects();
}

function applyUrlFilters() {
  var q = readUrlParams();
  if (q.city) document.getElementById('filter-city').value = q.city;
  if (q.type) document.getElementById('filter-type').value = q.type;
  if (q.purpose) document.getElementById('filter-purpose').value = q.purpose;
  syncSelects();
}

function showFilteredProperties() {
  var city = document.getElementById('filter-city').value;
  var type = document.getElementById('filter-type').value;
  var purpose = document.getElementById('filter-purpose').value;
  var maxPrice = Number(document.getElementById('filter-max-price').value) || Infinity;
  var minRooms = Number(document.getElementById('filter-rooms').value) || 0;
  var sortBy = document.getElementById('sort-by').value;

  var result = getProperties().filter(function (p) {
    if (city && p.city !== city) return false;
    if (type && p.type !== type) return false;
    if (purpose && p.purpose !== purpose) return false;
    if (Number(p.price) > maxPrice) return false;
    if (Number(p.rooms) < minRooms) return false;
    return true;
  });

  result.sort(function (a, b) {
    if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
    if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });

  document.getElementById('results-count').textContent = 'عدد العقارات المطابقة: ' + result.length;

  var grid = document.getElementById('properties-grid');
  if (!result.length) {
    grid.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1;">' +
      '  <p style="margin-bottom:14px;">لا توجد عقارات تطابق معايير البحث الحالية.</p>' +
      '  <button type="button" class="btn btn-outline btn-sm" id="empty-reset-btn">إعادة ضبط الفلاتر</button>' +
      '</div>';
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);
    return;
  }

  grid.innerHTML = result.map(renderCard).join('');
  initReveal();
}

function resetAllFilters() {
  document.getElementById('filter-city').value = '';
  document.getElementById('filter-type').value = '';
  document.getElementById('filter-purpose').value = '';
  document.getElementById('filter-max-price').value = '';
  document.getElementById('filter-rooms').value = '';
  document.getElementById('sort-by').value = 'newest';
  syncSelects();
  showFilteredProperties();
}

document.addEventListener('DOMContentLoaded', function () {
  fillFilterLists();
  applyUrlFilters();
  showFilteredProperties();

  ['filter-city', 'filter-type', 'filter-purpose', 'filter-max-price', 'filter-rooms', 'sort-by'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', showFilteredProperties);
      el.addEventListener('input', showFilteredProperties);
    }
  });

  document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
});

window.addEventListener('storage', function () {
  fillFilterLists();
  showFilteredProperties();
});
