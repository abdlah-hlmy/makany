var selectedProjectStatus = 'الكل';

function showProjects() {
  var grid = document.getElementById('projects-grid');
  if (!grid) return;

  var list = getProjects().filter(function (p) {
    return selectedProjectStatus === 'الكل' || p.status === selectedProjectStatus;
  });

  if (!list.length) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1 / -1;">لا توجد مشاريع مطابقة لهذا التصنيف حاليًا.</div>';
    return;
  }

  grid.innerHTML = list.map(function (proj) {
    var statusClass = proj.status === 'مكتمل' ? 'completed' : 'under-construction';
    return (
      '<article class="project-card reveal">' +
      '  <div class="property-media">' +
      '    <img src="' + escapeHtml(proj.image) + '" alt="' + escapeHtml(proj.title) + '" loading="lazy" onerror="imgFallback(this)">' +
      '  </div>' +
      '  <div class="property-body">' +
      '    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">' +
      '      <span class="property-meta-line">' + escapeHtml(proj.city) + '</span>' +
      '      <span class="project-status ' + statusClass + '">' + escapeHtml(proj.status) + '</span>' +
      '    </div>' +
      '    <h2 class="property-title">' + escapeHtml(proj.title) + '</h2>' +
      '    <p style="color:var(--text-secondary); font-size:0.95rem;">' + escapeHtml(proj.description) + '</p>' +
      '    <div class="property-specs tabular-nums">' +
      '      <span>' + escapeHtml(proj.unitsCount) + ' وحدة سكنية وتجارية</span>' +
      '      <span>التسليم: ' + escapeHtml(proj.completionYear) + '</span>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }).join('');

  initReveal();
}

document.addEventListener('DOMContentLoaded', function () {
  var tabs = document.getElementById('project-filter-tabs');
  if (tabs) {
    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-status]');
      if (!btn) return;
      selectedProjectStatus = btn.getAttribute('data-status');
      tabs.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      showProjects();
    });
  }
  showProjects();
});
