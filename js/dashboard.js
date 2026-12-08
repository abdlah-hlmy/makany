var editPropertyId = null;
var uploadedImages = [];
var modalAction = null;

function showNotice(type, text) {
  var box = document.getElementById('dashboard-notice');
  if (!box) return;
  box.innerHTML = '<div class="alert alert-' + type + '">' + escapeHtml(text) + '</div>';
}

function updateStats() {
  var props = getProperties();
  var msgs = getMessages();

  document.getElementById('kpi-total-props').textContent = props.length;
  document.getElementById('kpi-sale-props').textContent = props.filter(function (p) { return p.purpose === 'بيع'; }).length;
  document.getElementById('kpi-rent-props').textContent = props.filter(function (p) { return p.purpose === 'إيجار'; }).length;
  document.getElementById('kpi-messages').textContent = msgs.length;

  var usageEl = document.getElementById('storage-usage-text');
  if (usageEl) {
    usageEl.textContent = 'المساحة المستخدمة حاليًا في المتصفح: ' + getStorageKB() + ' كيلوبايت من أصل ~5,000 كيلوبايت متاحة.';
  }
}

function openTab(tabName) {
  document.querySelectorAll('.dashboard-tabs .tab-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(function (panel) {
    panel.style.display = panel.getAttribute('data-panel') === tabName ? 'block' : 'none';
  });
}

function showPreviews() {
  var wrap = document.getElementById('image-preview-list');
  if (!wrap) return;
  wrap.innerHTML = uploadedImages.map(function (src, i) {
    return (
      '<div class="preview-item">' +
      '  <img src="' + escapeHtml(src) + '" alt="معاينة" onerror="imgFallback(this)">' +
      '  <button type="button" class="preview-remove" data-idx="' + i + '">×</button>' +
      '</div>'
    );
  }).join('');
}

function clearForm() {
  editPropertyId = null;
  uploadedImages = [];
  document.getElementById('property-form').reset();
  document.getElementById('form-heading').textContent = 'إضافة عقار جديد';
  document.getElementById('submit-prop-btn').textContent = 'حفظ ونشر العقار';
  document.getElementById('cancel-edit-btn').style.display = 'none';
  showPreviews();
  syncSelects();
}

function editProperty(id) {
  var prop = getProperty(id);
  if (!prop) return;

  editPropertyId = prop.id;
  document.getElementById('prop-title').value = prop.title || '';
  document.getElementById('prop-type').value = prop.type || 'شقة';
  document.getElementById('prop-purpose').value = prop.purpose || 'بيع';
  document.getElementById('prop-price').value = prop.price || '';
  document.getElementById('prop-city').value = prop.city || '';
  document.getElementById('prop-district').value = prop.district || '';
  document.getElementById('prop-area').value = prop.area || '';
  document.getElementById('prop-rooms').value = prop.rooms || '';
  document.getElementById('prop-bathrooms').value = prop.bathrooms || '';
  document.getElementById('prop-description').value = prop.description || '';
  document.getElementById('prop-features').value = (prop.features || []).join('، ');

  uploadedImages = prop.images ? prop.images.slice() : [];
  showPreviews();

  document.getElementById('form-heading').textContent = 'تعديل بيانات العقار';
  document.getElementById('submit-prop-btn').textContent = 'تحديث بيانات العقار';
  document.getElementById('cancel-edit-btn').style.display = 'inline-flex';
  syncSelects();
  openTab('form');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showTable() {
  var tbody = document.getElementById('properties-table-body');
  if (!tbody) return;
  var props = getProperties();

  if (!props.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:32px;">لا توجد عقارات مسجلة حاليًا.</td></tr>';
    return;
  }

  tbody.innerHTML = props.map(function (p) {
    return (
      '<tr>' +
      '  <td><strong>' + escapeHtml(p.title) + '</strong><br><small style="color:var(--text-muted);">' + escapeHtml(p.district) + '</small></td>' +
      '  <td>' + escapeHtml(p.type) + '</td>' +
      '  <td>' + escapeHtml(p.purpose) + '</td>' +
      '  <td>' + escapeHtml(p.city) + '</td>' +
      '  <td class="tabular-nums">' + formatNumber(p.price) + ' ج.م</td>' +
      '  <td>' +
      '    <div style="display:flex; gap:8px;">' +
      '      <a href="property.html?id=' + encodeURIComponent(p.id) + '" class="btn btn-outline btn-sm">معاينة</a>' +
      '      <button type="button" class="btn btn-outline btn-sm" data-edit="' + escapeHtml(p.id) + '">تعديل</button>' +
      '      <button type="button" class="btn btn-danger btn-sm" data-del="' + escapeHtml(p.id) + '">حذف</button>' +
      '    </div>' +
      '  </td>' +
      '</tr>'
    );
  }).join('');
}

function showMessages() {
  var box = document.getElementById('messages-list-container');
  if (!box) return;
  var msgs = getMessages();

  if (!msgs.length) {
    box.innerHTML = '<div class="empty-state">لا توجد رسائل تواصل واردة حتى الآن.</div>';
    return;
  }

  box.innerHTML = msgs.map(function (m) {
    var date = m.createdAt ? new Date(m.createdAt).toLocaleDateString('ar-EG') : '';
    return (
      '<article class="card-panel" style="margin-bottom:16px;">' +
      '  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:10px;">' +
      '    <div>' +
      '      <h3 style="font-size:1.08rem;">' + escapeHtml(m.subject) + '</h3>' +
      '      <p style="font-size:0.88rem; color:var(--text-muted);">' + escapeHtml(m.name) + ' · ' + escapeHtml(m.phone) + ' · ' + escapeHtml(m.email) + '</p>' +
      '    </div>' +
      '    <div style="display:flex; align-items:center; gap:10px;">' +
      '      <span style="font-size:0.84rem; color:var(--text-muted);">' + escapeHtml(date) + '</span>' +
      '      <button type="button" class="btn btn-danger btn-sm" data-del-msg="' + escapeHtml(m.id) + '">حذف</button>' +
      '    </div>' +
      '  </div>' +
      '  <p style="color:var(--text-secondary); line-height:1.7;">' + escapeHtml(m.message) + '</p>' +
      '</article>'
    );
  }).join('');
}

function askConfirm(title, text, onYes) {
  document.getElementById('confirm-modal-title').textContent = title;
  document.getElementById('confirm-modal-desc').textContent = text;
  modalAction = onYes;
  document.getElementById('confirm-modal').classList.add('open');
}

function closeConfirm() {
  document.getElementById('confirm-modal').classList.remove('open');
  modalAction = null;
}

document.addEventListener('DOMContentLoaded', function () {
  updateStats();
  showTable();
  showMessages();

  document.querySelector('.dashboard-tabs').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-tab]');
    if (btn) openTab(btn.getAttribute('data-tab'));
  });

  document.getElementById('property-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var title = document.getElementById('prop-title').value.trim();
    var city = document.getElementById('prop-city').value.trim();
    var district = document.getElementById('prop-district').value.trim();
    var price = Number(document.getElementById('prop-price').value);
    var area = Number(document.getElementById('prop-area').value);

    if (!title || !city || !district || price <= 0 || area <= 0) {
      showNotice('danger', 'يُرجى تعبئة الحقول الأساسية والتأكد من أن السعر والمساحة أكبر من صفر.');
      return;
    }

    var featuresText = document.getElementById('prop-features').value.trim();
    var payload = {
      title: title,
      type: document.getElementById('prop-type').value,
      purpose: document.getElementById('prop-purpose').value,
      price: price,
      city: city,
      district: district,
      area: area,
      rooms: Number(document.getElementById('prop-rooms').value),
      bathrooms: Number(document.getElementById('prop-bathrooms').value),
      description: document.getElementById('prop-description').value.trim(),
      features: featuresText ? featuresText.split(/[,،]/).map(function (s) { return s.trim(); }).filter(Boolean) : [],
      images: uploadedImages.length ? uploadedImages.slice() : ['images/prop-apartment.jpg']
    };

    var res = editPropertyId ? updateProperty(editPropertyId, payload) : addProperty(payload);
    if (!res.ok) {
      showNotice('danger', res.message || 'تعذر حفظ العقار.');
      return;
    }

    var wasEdit = Boolean(editPropertyId);
    clearForm();
    updateStats();
    showTable();
    showNotice('success', wasEdit ? 'تم تحديث بيانات العقار بنجاح.' : 'تمت إضافة العقار ونشره في الموقع فورًا.');
  });

  document.getElementById('cancel-edit-btn').addEventListener('click', clearForm);

  document.getElementById('prop-images-input').addEventListener('change', function (e) {
    var files = e.target.files;
    if (!files || !files.length) return;
    var status = document.getElementById('upload-status');
    status.textContent = 'جاري تصغير وضغط الصور...';

    Promise.all(Array.prototype.slice.call(files).map(compressImage))
      .then(function (urls) {
        uploadedImages = uploadedImages.concat(urls);
        showPreviews();
        status.textContent = 'تم تجهيز ' + urls.length + ' صورة.';
      })
      .catch(function (err) {
        status.textContent = '';
        showNotice('danger', err.message || 'تعذر معالجة الصور.');
      });
    e.target.value = '';
  });

  document.getElementById('image-preview-list').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-idx]');
    if (!btn) return;
    uploadedImages.splice(Number(btn.getAttribute('data-idx')), 1);
    showPreviews();
  });

  document.getElementById('properties-table-body').addEventListener('click', function (e) {
    var editBtn = e.target.closest('[data-edit]');
    if (editBtn) {
      editProperty(editBtn.getAttribute('data-edit'));
      return;
    }
    var delBtn = e.target.closest('[data-del]');
    if (delBtn) {
      var id = delBtn.getAttribute('data-del');
      askConfirm('تأكيد حذف العقار', 'هل أنت متأكد من حذف هذا العقار نهائيًا؟', function () {
        deleteProperty(id);
        updateStats();
        showTable();
        showNotice('success', 'تم حذف العقار بنجاح.');
      });
    }
  });

  document.getElementById('messages-list-container').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-del-msg]');
    if (!btn) return;
    var id = btn.getAttribute('data-del-msg');
    askConfirm('حذف الرسالة', 'هل تريد حذف هذه الرسالة؟', function () {
      deleteMessage(id);
      updateStats();
      showMessages();
      showNotice('success', 'تم حذف الرسالة.');
    });
  });

  document.getElementById('export-json-btn').addEventListener('click', function () {
    var blob = new Blob([exportJson()], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'makani-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
    showNotice('success', 'تم تصدير النسخة الاحتياطية بنجاح.');
  });

  document.getElementById('import-json-input').addEventListener('change', function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var res = importJson(ev.target.result);
      if (!res.ok) {
        showNotice('danger', res.message);
        return;
      }
      updateStats();
      showTable();
      showMessages();
      showNotice('success', 'تم استيراد ' + res.count + ' عقارًا بنجاح.');
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('reset-demo-btn').addEventListener('click', function () {
    askConfirm('استعادة البيانات التجريبية', 'سيتم استرجاع البيانات الافتراضية وحذف الإضافات الحالية. هل تريد المتابعة؟', function () {
      var res = resetData();
      if (!res.ok) {
        showNotice('danger', res.message);
        return;
      }
      clearForm();
      updateStats();
      showTable();
      showMessages();
      showNotice('success', 'تمت استعادة البيانات التجريبية بنجاح.');
    });
  });

  document.getElementById('confirm-modal-cancel').addEventListener('click', closeConfirm);
  document.getElementById('confirm-modal-proceed').addEventListener('click', function () {
    if (modalAction) modalAction();
    closeConfirm();
  });
});
