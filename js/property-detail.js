function getIdParam() {
  var query = window.location.search.replace(/^\?/, '');
  if (!query) return '';
  var pairs = query.split('&');
  for (var i = 0; i < pairs.length; i++) {
    var kv = pairs[i].split('=');
    if (decodeURIComponent(kv[0]) === 'id') {
      return decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
  }
  return '';
}

function showPropertyDetails() {
  var container = document.getElementById('property-detail-container');
  var similarSection = document.getElementById('similar-properties-section');
  var similarGrid = document.getElementById('similar-properties-grid');
  var breadcrumbTitle = document.getElementById('breadcrumb-title');
  if (!container) return;

  var prop = getProperty(getIdParam());
  if (!prop) {
    container.innerHTML =
      '<div class="empty-state">' +
      '  <h2 style="margin-bottom:10px;">العقار غير موجود</h2>' +
      '  <p style="margin-bottom:20px;">ربما تم حذف هذا العقار أو أن الرابط غير صحيح.</p>' +
      '  <a href="properties.html" class="btn btn-primary">تصفح جميع العقارات</a>' +
      '</div>';
    if (similarSection) similarSection.style.display = 'none';
    return;
  }

  document.title = prop.title + ' | مكاني';
  if (breadcrumbTitle) breadcrumbTitle.textContent = prop.title;

  var images = prop.images && prop.images.length ? prop.images : ['images/prop-apartment.jpg'];
  var thumbs = images.map(function (src, i) {
    return (
      '<button type="button" class="gallery-thumb-btn' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '">' +
      '  <img src="' + escapeHtml(src) + '" alt="' + escapeHtml(prop.title) + '" onerror="imgFallback(this)">' +
      '</button>'
    );
  }).join('');

  var features = (prop.features && prop.features.length)
    ? prop.features.map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('')
    : '<li>تصميم حديث وتشطيبات عالية الجودة</li>';

  var waMsg = 'مرحبًا فريق مكاني، أود الاستفسار عن العقار: ' + prop.title + ' (' + prop.city + ' - ' + prop.district + ')';
  var waUrl = 'https://wa.me/201000000000?text=' + encodeURIComponent(waMsg);

  container.innerHTML =
    '<div class="property-detail-layout">' +
    '  <div>' +
    '    <div class="gallery-main" id="gallery-main">' +
    '      <img src="' + escapeHtml(images[0]) + '" alt="' + escapeHtml(prop.title) + '" onerror="imgFallback(this)">' +
    '    </div>' +
    (images.length > 1 ? '<div class="gallery-thumbs" id="gallery-thumbs">' + thumbs + '</div>' : '') +
    '    <div style="margin-top:32px;">' +
    '      <div class="property-meta-line" style="margin-bottom:10px;">' +
    '        <span>' + escapeHtml(prop.purpose) + '</span><span>·</span>' +
    '        <span>' + escapeHtml(prop.type) + '</span><span>·</span>' +
    '        <span>' + escapeHtml(prop.city) + ' — ' + escapeHtml(prop.district) + '</span>' +
    '      </div>' +
    '      <h1 style="font-size:clamp(1.6rem, 2.8vw, 2.2rem); margin-bottom:18px;">' + escapeHtml(prop.title) + '</h1>' +
    '      <h2 style="font-size:1.2rem; margin-bottom:10px;">نظرة عامة على العقار</h2>' +
    '      <p style="color:var(--text-secondary); line-height:1.85; margin-bottom:28px;">' + escapeHtml(prop.description) + '</p>' +
    '      <h2 style="font-size:1.2rem; margin-bottom:14px;">المميزات والمرافق</h2>' +
    '      <ul class="features-checklist">' + features + '</ul>' +
    '    </div>' +
    '  </div>' +
    '  <aside class="detail-sidebar-card">' +
    '    <div>' +
    '      <span style="font-size:0.86rem; color:var(--text-muted); display:block; margin-bottom:4px;">السعر المطلوب</span>' +
    '      <div class="property-price tabular-nums" style="font-size:1.75rem;">' + formatPrice(prop.price, prop.purpose) + '</div>' +
    '    </div>' +
    '    <div class="detail-specs-grid tabular-nums">' +
    '      <div class="detail-spec-cell"><span>المساحة</span><strong>' + escapeHtml(prop.area) + ' م²</strong></div>' +
    '      <div class="detail-spec-cell"><span>الغرف</span><strong>' + escapeHtml(prop.rooms) + ' غرف</strong></div>' +
    '      <div class="detail-spec-cell"><span>الحمامات</span><strong>' + escapeHtml(prop.bathrooms) + ' حمامات</strong></div>' +
    '      <div class="detail-spec-cell"><span>نوع العرض</span><strong>' + escapeHtml(prop.purpose) + '</strong></div>' +
    '    </div>' +
    '    <a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">تواصل عبر واتساب</a>' +
    '    <a href="contact.html?subject=' + encodeURIComponent('استفسار عن: ' + prop.title) + '" class="btn btn-outline">احجز موعد معاينة</a>' +
    '  </aside>' +
    '</div>';

  var thumbsWrap = document.getElementById('gallery-thumbs');
  if (thumbsWrap) {
    thumbsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.gallery-thumb-btn');
      if (!btn) return;
      var src = images[Number(btn.getAttribute('data-idx'))];
      var mainWrap = document.getElementById('gallery-main');
      mainWrap.innerHTML = '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(prop.title) + '" onerror="imgFallback(this)">';
      thumbsWrap.querySelectorAll('.gallery-thumb-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  }

  var similar = getProperties().filter(function (p) {
    return p.id !== prop.id && (p.type === prop.type || p.city === prop.city);
  }).slice(0, 3);

  if (!similar.length) {
    similar = getProperties().filter(function (p) { return p.id !== prop.id; }).slice(0, 3);
  }

  if (!similar.length) {
    similarSection.style.display = 'none';
  } else {
    similarGrid.innerHTML = similar.map(renderCard).join('');
    initReveal();
  }
}

document.addEventListener('DOMContentLoaded', showPropertyDetails);
