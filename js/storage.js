var STORAGE_KEYS = {
  properties: 'makani_properties_v2',
  projects: 'makani_projects_v2',
  messages: 'makani_messages_v2',
  seeded: 'makani_seeded_v2'
};

var defaultProperties = [
  {
    id: 'prop-101',
    title: 'فيلا مستقلة فاخرة بالتجمع الخامس — الجولدن سكوير',
    type: 'فيلا',
    purpose: 'بيع',
    price: 28500000,
    city: 'القاهرة الجديدة',
    district: 'التجمع الخامس',
    area: 540,
    rooms: 5,
    bathrooms: 6,
    description: 'فيلا مستقلة بتصميم معماري معاصر في قلب الجولدن سكوير بالتجمع الخامس، تتميز بواجهات من الحجر الجيري والزجاج المزدوج العازل، مع حديقة خاصة ومسبح وغرفة مربية وسائق وتجهيزات منزل ذكي متكاملة.',
    features: ['مسبح خاص', 'نظام منزل ذكي', 'غرفة سائق ومربية', 'جراج مغطى لسيارتين', 'أمن وحراسة 24 ساعة', 'تكييف مركزي'],
    images: ['images/prop-villa.jpg', 'images/hero-residence.jpg'],
    createdAt: '2026-11-28T10:00:00.000Z'
  },
  {
    id: 'prop-102',
    title: 'شقة بإطلالة مباشرة على النيل في الزمالك',
    type: 'شقة',
    purpose: 'إيجار',
    price: 145000,
    city: 'القاهرة',
    district: 'الزمالك',
    area: 260,
    rooms: 3,
    bathrooms: 3,
    description: 'شقة فاخرة بإطلالة بانورامية ساحرة على نهر النيل وأفق القاهرة، مؤثثة بتفاصيل راقية تجمع بين الأرضيات الخشبية والرخام الطبيعي، مع استقبال واسع وتراس مطل على النيل.',
    features: ['إطلالة مباشرة على النيل', 'أمن وحراسة خاصة', 'مطبخ أوروبي مجهز', 'موقف سيارة مخصص', 'مصعد حديث'],
    images: ['images/prop-nile.jpg', 'images/prop-apartment.jpg'],
    createdAt: '2026-11-26T14:30:00.000Z'
  },
  {
    id: 'prop-103',
    title: 'بنتهاوس بانورامي بتراس خاص في الشيخ زايد',
    type: 'بنتهاوس',
    purpose: 'بيع',
    price: 19200000,
    city: 'الجيزة',
    district: 'الشيخ زايد',
    area: 350,
    rooms: 4,
    bathrooms: 4,
    description: 'وحدة بنتهاوس مميزة في أرقى كمبوندات الشيخ زايد قرب وصلة دهشور، تضم روف وتراس مفتوح للاستقبال العائلي مع تشطيبات رخامية فاخرة وإطلالة على المساحات الخضراء.',
    features: ['تراس روف خاص', 'كلوب هاوس ونادي صحي', 'جراج تحت الأرض', 'تشطيب الترا سوبر لوكس', 'بوابات إلكترونية'],
    images: ['images/prop-penthouse.jpg', 'images/prop-apartment.jpg'],
    createdAt: '2026-11-24T09:15:00.000Z'
  },
  {
    id: 'prop-104',
    title: 'مقر إداري تنفيذي في حي المال والأعمال — العاصمة الإدارية',
    type: 'تجاري',
    purpose: 'إيجار',
    price: 280000,
    city: 'العاصمة الإدارية الجديدة',
    district: 'حي المال والأعمال',
    area: 420,
    rooms: 7,
    bathrooms: 4,
    description: 'طابق إداري متكامل جاهز للشركات الكبرى والمكاتب الاستشارية في أبراج بوابة الأعمال، يضم قاعات اجتماعات مجهزة وبنية ألياف بصرية فائقة السرعة وإطلالة على البرج الأيقوني.',
    features: ['قاعتان للاجتماعات', 'أنظمة ألياف بصرية', 'استقبال مركزي للمبنى', 'مواقف مخصصة للزوار', 'أنظمة إطفاء ومراقبة ذكية'],
    images: ['images/prop-commercial.jpg', 'images/project-towers.jpg'],
    createdAt: '2026-11-20T11:45:00.000Z'
  },
  {
    id: 'prop-105',
    title: 'توين هاوس / دوبلكس بحديقة خاصة في مدينتي',
    type: 'دوبلكس',
    purpose: 'بيع',
    price: 14800000,
    city: 'القاهرة الجديدة',
    district: 'مدينتي',
    area: 310,
    rooms: 4,
    bathrooms: 4,
    description: 'دوبلكس عصري بحديقة أمامية منسقة وتراسات واسعة، يتميز بتوزيع ذكي للمساحات الداخلية ونوافذ عازلة للصوت والحرارة، وعلى مقربة من الممشى والخدمات اليومية.',
    features: ['حديقة خاصة منسقة', 'تراسات واسعة', 'عزل حراري وصوتي', 'قرب المدارس الدولية', 'صيانة دورية للمجمع'],
    images: ['images/prop-duplex.jpg', 'images/prop-villa.jpg'],
    createdAt: '2026-11-18T16:20:00.000Z'
  },
  {
    id: 'prop-106',
    title: 'فيلا شاطئية صف أول على البحر في رأس الحكمة',
    type: 'فيلا',
    purpose: 'بيع',
    price: 34000000,
    city: 'الساحل الشمالي',
    district: 'رأس الحكمة',
    area: 480,
    rooms: 5,
    bathrooms: 6,
    description: 'فيلا ساحلية فاخرة بإطلالة مفتوحة مباشرة على مياه البحر المتوسط الفيروزية، مزودة بمسبح لا متناهي وتراس شاطئي متكامل وتصميم حجري أبيض يقاوم الرطوبة الساحلية.',
    features: ['إطلالة بحر مباشرة', 'مسبح لا متناهي', 'شاطئ خاص للقرية', 'خدمات فندقية', 'منطقة شواء خارجية'],
    images: ['images/project-coast.jpg', 'images/hero-residence.jpg'],
    createdAt: '2026-11-15T12:00:00.000Z'
  },
  {
    id: 'prop-107',
    title: 'تاون هاوس عائلي في كمبوند غرب سوميد — 6 أكتوبر',
    type: 'تاون هاوس',
    purpose: 'بيع',
    price: 11400000,
    city: 'الجيزة',
    district: 'السادس من أكتوبر',
    area: 270,
    rooms: 4,
    bathrooms: 4,
    description: 'تاون هاوس كورنر داخل مجمع سكني هادئ ومخدوم في غرب سوميد، يوفر مساحات معيشة مفتوحة وحديقة جانبية وخصوصية تامة للعائلة.',
    features: ['وحدة ناصية', 'مجمع سكني مسوّر', 'تأسيس تكييف مركزي', 'مواقف خاصة', 'بحيرات ومناطق ألعاب'],
    images: ['images/project-masterplan.jpg', 'images/prop-duplex.jpg'],
    createdAt: '2026-11-12T08:40:00.000Z'
  },
  {
    id: 'prop-108',
    title: 'شقة مودرن مؤثثة بالكامل في كفر عبده',
    type: 'شقة',
    purpose: 'إيجار',
    price: 48000,
    city: 'الإسكندرية',
    district: 'كفر عبده',
    area: 185,
    rooms: 3,
    bathrooms: 2,
    description: 'شقة راقية مفروشة بأثاث عصري في قلب حي كفر عبده الهادئ بالإسكندرية، على بعد دقائق من الكورنيش والمراكز التجارية والمقاهي الراقية.',
    features: ['مفروشة بالكامل', 'إنترنت فائق السرعة', 'أمن وحراسة', 'تشطيب حديث', 'قريبة من الكورنيش'],
    images: ['images/prop-apartment.jpg', 'images/prop-nile.jpg'],
    createdAt: '2026-11-08T15:10:00.000Z'
  }
];

var defaultProjects = [
  {
    id: 'proj-01',
    title: 'كمبوند واحة النخيل السكني',
    city: 'القاهرة الجديدة — التجمع الخامس',
    status: 'مكتمل',
    unitsCount: 64,
    completionYear: '2025',
    description: 'مجتمع سكني متكامل يضم فلل وتوين هاوس بتصاميم عصرية وممرات مشاة مظللة وبحيرات صناعية ونادٍ اجتماعي خاص بالسكان.',
    image: 'images/project-masterplan.jpg'
  },
  {
    id: 'proj-02',
    title: 'أبراج بوابة الأعمال',
    city: 'العاصمة الإدارية الجديدة — حي المال والأعمال',
    status: 'قيد الإنشاء',
    unitsCount: 86,
    completionYear: '2027',
    description: 'مشروع مكتبي وتجاري من برجين متصلين بساحة نافورة مفتوحة، مصمم وفق معايير المباني الخضراء ليحتضن مقار الشركات والمؤسسات.',
    image: 'images/project-towers.jpg'
  },
  {
    id: 'proj-03',
    title: 'منتجع إطلالة المتوسط',
    city: 'الساحل الشمالي — خليج رأس الحكمة',
    status: 'قيد الإنشاء',
    unitsCount: 42,
    completionYear: '2026',
    description: 'مجموعة منتقاة من الفلل والشاليهات الشاطئية على مصاطب متدرجة تضمن رؤية البحر من كافة الوحدات مع مرافق ترفيهية متكاملة.',
    image: 'images/project-coast.jpg'
  }
];

function seedDatabase() {
  try {
    if (!localStorage.getItem(STORAGE_KEYS.seeded)) {
      localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(defaultProperties));
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(defaultProjects));
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.seeded, '1');
    }
  } catch (e) {}
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
      return {
        ok: false,
        message: 'مساحة التخزين المحلية ممتلئة. يُرجى تقليل عدد الصور أو حذف بعض العقارات القديمة.'
      };
    }
    return { ok: false, message: 'تعذر حفظ البيانات في المتصفح.' };
  }
}

function getProperties() {
  seedDatabase();
  try {
    var data = JSON.parse(localStorage.getItem(STORAGE_KEYS.properties));
    return Array.isArray(data) ? data : defaultProperties.slice();
  } catch (e) {
    return defaultProperties.slice();
  }
}

function getProperty(id) {
  var list = getProperties();
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) return list[i];
  }
  return null;
}

function addProperty(data) {
  var list = getProperties();
  var item = {
    id: 'prop-' + Date.now(),
    title: data.title.trim(),
    type: data.type,
    purpose: data.purpose,
    price: Number(data.price) || 0,
    city: data.city.trim(),
    district: data.district.trim(),
    area: Number(data.area) || 0,
    rooms: Number(data.rooms) || 0,
    bathrooms: Number(data.bathrooms) || 0,
    description: data.description.trim(),
    features: data.features || [],
    images: data.images && data.images.length ? data.images : ['images/prop-apartment.jpg'],
    createdAt: new Date().toISOString()
  };
  list.unshift(item);
  return saveToStorage(STORAGE_KEYS.properties, list);
}

function updateProperty(id, data) {
  var list = getProperties();
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      list[i] = {
        id: id,
        title: data.title.trim(),
        type: data.type,
        purpose: data.purpose,
        price: Number(data.price) || 0,
        city: data.city.trim(),
        district: data.district.trim(),
        area: Number(data.area) || 0,
        rooms: Number(data.rooms) || 0,
        bathrooms: Number(data.bathrooms) || 0,
        description: data.description.trim(),
        features: data.features || [],
        images: data.images && data.images.length ? data.images : list[i].images,
        createdAt: list[i].createdAt
      };
      return saveToStorage(STORAGE_KEYS.properties, list);
    }
  }
  return { ok: false, message: 'العقار غير موجود.' };
}

function deleteProperty(id) {
  var list = getProperties().filter(function (p) {
    return p.id !== id;
  });
  return saveToStorage(STORAGE_KEYS.properties, list);
}

function getProjects() {
  seedDatabase();
  try {
    var data = JSON.parse(localStorage.getItem(STORAGE_KEYS.projects));
    return Array.isArray(data) ? data : defaultProjects.slice();
  } catch (e) {
    return defaultProjects.slice();
  }
}

function getMessages() {
  seedDatabase();
  try {
    var data = JSON.parse(localStorage.getItem(STORAGE_KEYS.messages));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function addMessage(msg) {
  var list = getMessages();
  list.unshift({
    id: 'msg-' + Date.now(),
    name: msg.name.trim(),
    phone: msg.phone.trim(),
    email: msg.email.trim(),
    subject: msg.subject.trim(),
    message: msg.message.trim(),
    createdAt: new Date().toISOString()
  });
  return saveToStorage(STORAGE_KEYS.messages, list);
}

function deleteMessage(id) {
  var list = getMessages().filter(function (m) {
    return m.id !== id;
  });
  return saveToStorage(STORAGE_KEYS.messages, list);
}

function compressImage(file) {
  return new Promise(function (resolve, reject) {
    if (!file || file.type.indexOf('image/') !== 0) {
      reject(new Error('الملف المختار ليس صورة صالحة.'));
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var maxW = 960;
        var w = img.width;
        var h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        var url = canvas.toDataURL('image/jpeg', 0.7);
        if (url.length > 280000) {
          url = canvas.toDataURL('image/jpeg', 0.55);
        }
        resolve(url);
      };
      img.onerror = function () { reject(new Error('تعذر تحميل الصورة.')); };
      img.src = e.target.result;
    };
    reader.onerror = function () { reject(new Error('تعذر قراءة الملف.')); };
    reader.readAsDataURL(file);
  });
}

function exportJson() {
  return JSON.stringify({
    app: 'makani',
    exportedAt: new Date().toISOString(),
    properties: getProperties(),
    projects: getProjects(),
    messages: getMessages()
  }, null, 2);
}

function importJson(text) {
  var data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return { ok: false, message: 'ملف JSON غير صالح.' };
  }
  if (!data || !Array.isArray(data.properties)) {
    return { ok: false, message: 'صيغة الملف غير صحيحة.' };
  }
  var r1 = saveToStorage(STORAGE_KEYS.properties, data.properties);
  if (!r1.ok) return r1;
  if (Array.isArray(data.projects)) {
    var r2 = saveToStorage(STORAGE_KEYS.projects, data.projects);
    if (!r2.ok) return r2;
  }
  if (Array.isArray(data.messages)) {
    var r3 = saveToStorage(STORAGE_KEYS.messages, data.messages);
    if (!r3.ok) return r3;
  }
  return { ok: true, count: data.properties.length };
}

function resetData() {
  var r1 = saveToStorage(STORAGE_KEYS.properties, defaultProperties);
  if (!r1.ok) return r1;
  var r2 = saveToStorage(STORAGE_KEYS.projects, defaultProjects);
  if (!r2.ok) return r2;
  return saveToStorage(STORAGE_KEYS.messages, []);
}

function getStorageKB() {
  var len = 0;
  for (var k in STORAGE_KEYS) {
    var val = localStorage.getItem(STORAGE_KEYS[k]);
    if (val) len += val.length;
  }
  return Math.round((len * 2) / 1024);
}

seedDatabase();
