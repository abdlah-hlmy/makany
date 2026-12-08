var WHATSAPP_LINK = 'https://wa.me/201000000000?text=' + encodeURIComponent('مرحبًا فريق مكاني مصر، أرغب في الاستفسار عن الوحدات والمشاريع المتاحة.');

var navLinks = [
  { id: 'home', label: 'الرئيسية', href: 'index.html' },
  { id: 'properties', label: 'العقارات', href: 'properties.html' },
  { id: 'projects', label: 'المشاريع', href: 'projects.html' },
  { id: 'about', label: 'من نحن', href: 'about.html' },
  { id: 'contact', label: 'تواصل معنا', href: 'contact.html' }
];

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatNumber(num) {
  return (Number(num) || 0).toLocaleString('en-US');
}

function formatPrice(price, purpose) {
  var text = formatNumber(price) + ' ج.م';
  return purpose === 'إيجار' ? text + ' <small>/ شهريًا</small>' : text;
}

function imgFallback(img) {
  if (!img || img.dataset.done === '1') return;
  img.dataset.done = '1';
  var title = img.alt || 'صورة عقار';
  var box = document.createElement('div');
  box.className = 'img-fallback-box';
  box.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' +
    '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>' +
    '<span>' + escapeHtml(title) + '</span>';
  if (img.parentNode) img.parentNode.replaceChild(box, img);
}

function getBrandLogo(extraClass) {
  return (
    '<span class="brand-logo' + (extraClass ? ' ' + extraClass : '') + '">' +
    '  <svg class="brand-logo-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
    '    <path d="M5 30V14L14 7V30" stroke="#cca96a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '    <path d="M14 15L24 8L31 14V30" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '    <path d="M20 30V22C20 20.3 21.3 19 23 19C24.7 19 26 20.3 26 22V30" stroke="#cca96a" stroke-width="2" stroke-linecap="round"/>' +
    '    <path d="M3 30H33" stroke="#cca96a" stroke-width="2.2" stroke-linecap="round"/>' +
    '  </svg>' +
    '  <span class="brand-logo-name">مكاني</span>' +
    '</span>'
  );
}

function initHeader() {
  var root = document.getElementById('site-header');
  if (!root) return;

  var page = document.body.getAttribute('data-page') || 'home';
  var desktopNav = navLinks.map(function (item) {
    var active = item.id === page ? ' active' : '';
    return '<li><a class="nav-link' + active + '" href="' + item.href + '">' + item.label + '</a></li>';
  }).join('');

  var mobileNav = navLinks.map(function (item) {
    var active = item.id === page ? ' active' : '';
    return '<li><a class="mobile-nav-link' + active + '" href="' + item.href + '">' + item.label + '</a></li>';
  }).join('');

  root.innerHTML =
    '<header class="site-header">' +
    '  <div class="container header-inner">' +
    '    <a href="index.html" aria-label="شركة مكاني العقارية">' + getBrandLogo('') + '</a>' +
    '    <nav><ul class="nav-links">' + desktopNav + '</ul></nav>' +
    '    <div class="header-actions">' +
    '      <a href="' + WHATSAPP_LINK + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-header btn-sm header-desktop-cta">تواصل واتساب</a>' +
    '      <button type="button" class="mobile-menu-btn" id="open-menu-btn" aria-label="فتح القائمة">' +
    '        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
    '          <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>' +
    '        </svg>' +
    '      </button>' +
    '    </div>' +
    '  </div>' +
    '</header>' +
    '<div class="mobile-drawer-backdrop" id="menu-backdrop"></div>' +
    '<aside class="mobile-drawer" id="mobile-drawer">' +
    '  <div class="mobile-drawer-header">' +
    '    <a href="index.html">' + getBrandLogo('') + '</a>' +
    '    <button type="button" class="mobile-menu-btn" id="close-menu-btn" style="display:inline-flex" aria-label="إغلاق القائمة">' +
    '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
    '        <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>' +
    '      </svg>' +
    '    </button>' +
    '  </div>' +
    '  <ul class="mobile-nav-list">' + mobileNav + '</ul>' +
    '  <a href="' + WHATSAPP_LINK + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-header" style="margin-top:auto">تواصل واتساب</a>' +
    '</aside>';

  var openBtn = document.getElementById('open-menu-btn');
  var closeBtn = document.getElementById('close-menu-btn');
  var backdrop = document.getElementById('menu-backdrop');
  var drawer = document.getElementById('mobile-drawer');

  function toggleMenu(show) {
    drawer.classList.toggle('open', show);
    backdrop.classList.toggle('open', show);
    document.body.style.overflow = show ? 'hidden' : '';
  }

  openBtn.addEventListener('click', function () { toggleMenu(true); });
  closeBtn.addEventListener('click', function () { toggleMenu(false); });
  backdrop.addEventListener('click', function () { toggleMenu(false); });
}

function initFooter() {
  var root = document.getElementById('site-footer');
  if (!root) return;

  root.innerHTML =
    '<footer class="site-footer">' +
    '  <div class="container">' +
    '    <div class="footer-grid">' +
    '      <div>' +
    '        <a href="index.html" aria-label="شركة مكاني العقارية">' + getBrandLogo('brand-logo-footer') + '</a>' +
    '        <p>شركة تطوير واستشارات عقارية متخصصة في الوحدات السكنية الراقية والمقار الإدارية الحديثة في القاهرة الجديدة، الشيخ زايد، الإسكندرية والساحل الشمالي.</p>' +
    '      </div>' +
    '      <div>' +
    '        <h3 class="footer-heading">روابط سريعة</h3>' +
    '        <ul class="footer-list">' +
    '          <li><a href="index.html">الرئيسية</a></li>' +
    '          <li><a href="properties.html">جميع العقارات</a></li>' +
    '          <li><a href="projects.html">مشاريع الشركة</a></li>' +
    '          <li><a href="about.html">من نحن</a></li>' +
    '        </ul>' +
    '      </div>' +
    '      <div>' +
    '        <h3 class="footer-heading">خدماتنا</h3>' +
    '        <ul class="footer-list">' +
    '          <li><a href="properties.html?purpose=بيع">عقارات للبيع</a></li>' +
    '          <li><a href="properties.html?purpose=إيجار">عقارات للإيجار</a></li>' +
    '          <li><a href="contact.html">حجز موعد معاينة</a></li>' +
    '          <li><a href="' + WHATSAPP_LINK + '" target="_blank" rel="noopener noreferrer">استشارة عبر واتساب</a></li>' +
    '        </ul>' +
    '      </div>' +
    '      <div>' +
    '        <h3 class="footer-heading">بيانات التواصل</h3>' +
    '        <ul class="footer-list">' +
    '          <li>القاهرة الجديدة، التجمع الخامس، شارع التسعين الشمالي</li>' +
    '          <li class="tabular-nums" dir="ltr" style="text-align:right">+20 2 2750 8400</li>' +
    '          <li>info@makani-egypt.com</li>' +
    '          <li>الأحد – الخميس: 10 صباحًا – 7 مساءً</li>' +
    '        </ul>' +
    '      </div>' +
    '    </div>' +
    '    <div class="footer-bottom">' +
    '      <p>© ' + new Date().getFullYear() + ' شركة مكاني للتطوير العقاري — مصر. جميع الحقوق محفوظة.</p>' +
    '      <p>سجل تجاري: 184920 — القاهرة</p>' +
    '    </div>' +
    '  </div>' +
    '</footer>';
}

function renderCard(prop) {
  var img = prop.images && prop.images.length ? prop.images[0] : 'images/prop-apartment.jpg';
  var rentClass = prop.purpose === 'إيجار' ? ' rent' : '';
  var link = 'property.html?id=' + encodeURIComponent(prop.id);

  return (
    '<article class="property-card reveal">' +
    '  <a href="' + link + '" class="property-media">' +
    '    <img src="' + escapeHtml(img) + '" alt="' + escapeHtml(prop.title) + '" loading="lazy" onerror="imgFallback(this)">' +
    '    <span class="property-purpose-tag' + rentClass + '">' + escapeHtml(prop.purpose) + '</span>' +
    '  </a>' +
    '  <div class="property-body">' +
    '    <div class="property-meta-line">' +
    '      <span>' + escapeHtml(prop.city) + '</span>' +
    '      <span>·</span>' +
    '      <span>' + escapeHtml(prop.district) + '</span>' +
    '      <span>·</span>' +
    '      <span>' + escapeHtml(prop.type) + '</span>' +
    '    </div>' +
    '    <h3 class="property-title"><a href="' + link + '">' + escapeHtml(prop.title) + '</a></h3>' +
    '    <div class="property-card-footer">' +
    '      <div class="property-price tabular-nums">' + formatPrice(prop.price, prop.purpose) + '</div>' +
    '      <a href="' + link + '" class="property-more-link">التفاصيل ←</a>' +
    '    </div>' +
    '    <div class="property-specs tabular-nums">' +
    '      <span>' + escapeHtml(prop.area) + ' م²</span>' +
    '      <span>' + escapeHtml(prop.rooms) + ' غرف</span>' +
    '      <span>' + escapeHtml(prop.bathrooms) + ' حمامات</span>' +
    '    </div>' +
    '  </div>' +
    '</article>'
  );
}

function closeSelects(except) {
  var all = document.querySelectorAll('.custom-select.open');
  for (var i = 0; i < all.length; i++) {
    if (all[i] !== except) all[i].classList.remove('open');
  }
}

function updateCustomSelect(select) {
  var box = select.closest('.custom-select');
  if (!box) return;
  var label = box.querySelector('.custom-select-label');
  var list = box.querySelector('.custom-select-list');
  var current = select.options[select.selectedIndex] || select.options[0];
  label.textContent = current ? current.textContent : '';

  list.innerHTML = '';
  for (var i = 0; i < select.options.length; i++) {
    (function (opt) {
      var li = document.createElement('li');
      li.className = 'custom-select-item' + (opt.selected ? ' selected' : '');
      li.innerHTML = '<span>' + escapeHtml(opt.textContent) + '</span>' + (opt.selected ? '<span>✓</span>' : '');
      li.addEventListener('click', function (e) {
        e.stopPropagation();
        select.value = opt.value;
        updateCustomSelect(select);
        closeSelects(null);
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      list.appendChild(li);
    })(select.options[i]);
  }
}

function initSelects() {
  var selects = document.querySelectorAll('select');
  for (var i = 0; i < selects.length; i++) {
    var select = selects[i];
    if (select.dataset.ready === '1') continue;
    select.dataset.ready = '1';

    var box = document.createElement('div');
    box.className = 'custom-select';
    if (select.style.minWidth) box.style.minWidth = select.style.minWidth;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'custom-select-btn';
    btn.innerHTML =
      '<span class="custom-select-label"></span>' +
      '<svg class="custom-select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';

    var list = document.createElement('ul');
    list.className = 'custom-select-list';

    select.parentNode.insertBefore(box, select);
    box.appendChild(select);
    box.appendChild(btn);
    box.appendChild(list);
    select.style.display = 'none';

    updateCustomSelect(select);

    (function (bx, b, s) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = bx.classList.contains('open');
        closeSelects(bx);
        bx.classList.toggle('open', !isOpen);
      });
      s.addEventListener('change', function () {
        updateCustomSelect(s);
      });
    })(box, btn, select);
  }
}

function syncSelects() {
  var selects = document.querySelectorAll('select[data-ready="1"]');
  for (var i = 0; i < selects.length; i++) {
    updateCustomSelect(selects[i]);
  }
}

function initReveal() {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  for (var j = 0; j < items.length; j++) observer.observe(items[j]);
}

document.addEventListener('click', function () {
  closeSelects(null);
});

document.addEventListener('DOMContentLoaded', function () {
  initHeader();
  initFooter();
  initSelects();
  initReveal();
});
