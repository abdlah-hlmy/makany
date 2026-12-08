function fillSubjectFromUrl() {
  var query = window.location.search.replace(/^\?/, '');
  if (!query) return;
  query.split('&').forEach(function (pair) {
    var kv = pair.split('=');
    if (decodeURIComponent(kv[0]) === 'subject' && kv[1]) {
      var input = document.getElementById('contact-subject');
      if (input) input.value = decodeURIComponent(kv[1].replace(/\+/g, ' '));
    }
  });
}

function showError(id, msg) {
  var el = document.getElementById(id);
  if (el) el.textContent = msg || '';
}

document.addEventListener('DOMContentLoaded', function () {
  fillSubjectFromUrl();

  var form = document.getElementById('contact-form');
  var feedback = document.getElementById('contact-feedback');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    feedback.innerHTML = '';

    var name = document.getElementById('contact-name').value.trim();
    var phone = document.getElementById('contact-phone').value.trim();
    var email = document.getElementById('contact-email').value.trim();
    var subject = document.getElementById('contact-subject').value.trim();
    var message = document.getElementById('contact-message').value.trim();

    showError('err-name', '');
    showError('err-phone', '');
    showError('err-email', '');
    showError('err-subject', '');
    showError('err-message', '');

    var ok = true;
    if (name.length < 3) {
      showError('err-name', 'يُرجى إدخال الاسم الكامل (3 أحرف على الأقل).');
      ok = false;
    }
    if (!/^\+?\d{9,15}$/.test(phone.replace(/[\s\-()]/g, ''))) {
      showError('err-phone', 'يُرجى إدخال رقم موبايل صحيح مكون من 9 إلى 15 رقمًا.');
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('err-email', 'يُرجى إدخال بريد إلكتروني صحيح.');
      ok = false;
    }
    if (subject.length < 3) {
      showError('err-subject', 'يُرجى كتابة موضوع الرسالة.');
      ok = false;
    }
    if (message.length < 10) {
      showError('err-message', 'يُرجى كتابة تفاصيل رسالتك (10 أحرف على الأقل).');
      ok = false;
    }

    if (!ok) return;

    var res = addMessage({ name: name, phone: phone, email: email, subject: subject, message: message });
    if (!res.ok) {
      feedback.innerHTML = '<div class="alert alert-danger">' + escapeHtml(res.message) + '</div>';
      return;
    }

    form.reset();
    feedback.innerHTML = '<div class="alert alert-success">تم استلام رسالتك وحفظها بنجاح. سيتواصل معك مستشار مكاني في أقرب وقت.</div>';
  });
});
