const translations = {
  "bn": {
    "skip": "মূল বিষয়বস্তুতে যান",
    "navVision": "মেনুর ঝলক",
    "navProgress": "চায়ের গল্প",
    "navCareers": "চাকরি",
    "languageLabel": "ভাষা",
    "eyebrow": "শিগগিরই আসছি · জ্যামাইকা, কুইন্স",
    "headline": "কুইন্সে আসছে<br><em>বাবল টি।</em>",
    "intro": "DM Plaza-য় দুধ চা, কফি আর মিষ্টির নতুন ঠিকানা।",
    "concept": "নমুনা ছবি",
    "planned": "স্বাদ পরীক্ষায়",
    "visionTitle": "যা তৈরি হচ্ছে",
    "visionIntro": "রেসিপি নিয়ে পরীক্ষা চলছে। চূড়ান্ত মেনু আর উদ্বোধনের তারিখ পরে জানাব।",
    "offer1": "বাবল টি",
    "offer2": "কফি",
    "offer3": "মিষ্টি",
    "before": "চায়ের গল্প  /  ০১",
    "progressTitle": "এক মাস ধরে, রোজ প্রথম চুমুক।",
    "progressBody": "এক মাস ধরে প্রতিদিন আমরা বাবল টির রেসিপি পরীক্ষা করেছি। প্রতিটি কাপের পর একটাই প্রশ্ন ছিল। কাল আবার এই চা খেতে আসব কি?",
    "emailLabel": "উদ্বোধনের খবর নিন",
    "emailUs": "আমাকে জানান",
    "notifyConsent": "আমাকে জানান নির্বাচন করে আপনি Pearl & Leaf খোলার খবর ইমেইলে পেতে সম্মতি দিচ্ছেন। যেকোনো সময় সদস্যতা বাতিল করতে পারবেন।",
    "visitFooter": "DM Plaza",
    "privacy": "গোপনীয়তা",
    "footerContact": "যোগাযোগ",
    "placeholder": "ইমেইল ঠিকানা",
    "back": "উদ্বোধনের খবর নিন ↑",
    "alt": "বরফ ও ট্যাপিওকা মুক্তাসহ দুধ চায়ের নমুনা ছবি",
    "privacyForm": "ইমেইল গোপনীয়তা"
  },
  "es": {
    "skip": "Ir al contenido",
    "navVision": "Avance del menú",
    "navProgress": "Laboratorio",
    "navCareers": "Empleos",
    "languageLabel": "Idioma",
    "eyebrow": "Próximamente · Jamaica, Queens",
    "headline": "Bubble tea<br><em>en Queens.</em>",
    "intro": "Un nuevo lugar para té con leche, café y algo dulce en DM Plaza.",
    "concept": "Foto ilustrativa",
    "planned": "En la mesa de pruebas",
    "visionTitle": "Lo que estamos preparando",
    "visionIntro": "Estamos probando recetas. Pronto compartiremos el menú final y la fecha de apertura.",
    "offer1": "Té de burbujas",
    "offer2": "Café",
    "offer3": "Dulces",
    "before": "Laboratorio  /  01",
    "progressTitle": "Un mes de primeros sorbos.",
    "progressBody": "Durante un mes probamos recetas de té de burbujas todos los días. Con cada vaso nos preguntamos lo mismo. ¿Volveríamos mañana por otro?",
    "emailLabel": "Recibe noticias de la apertura",
    "emailUs": "Avísame",
    "notifyConsent": "Al seleccionar Avísame, aceptas recibir correos sobre la apertura de Pearl & Leaf. Puedes darte de baja en cualquier momento.",
    "visitFooter": "DM Plaza",
    "privacy": "Privacidad",
    "footerContact": "Contacto",
    "placeholder": "Correo electrónico",
    "back": "Noticias de la apertura ↑",
    "alt": "Imagen ilustrativa de té con leche, hielo y perlas de tapioca",
    "privacyForm": "Privacidad del correo"
  },
  "zh-CN": {
    "skip": "跳至主要内容",
    "navVision": "菜单预览",
    "navProgress": "茶饮实验室",
    "navCareers": "招聘",
    "languageLabel": "语言",
    "eyebrow": "即将开业 · 皇后区牙买加",
    "headline": "珍珠奶茶，<br><em>相约皇后区。</em>",
    "intro": "来 DM Plaza，享受奶茶、咖啡和甜点。",
    "concept": "示意图",
    "planned": "试味中",
    "visionTitle": "抢先品味",
    "visionIntro": "配方测试中，正式菜单和开业日期将另行公布。",
    "offer1": "珍珠奶茶",
    "offer2": "咖啡",
    "offer3": "甜点",
    "before": "茶饮实验室  /  01",
    "progressTitle": "一个月的第一口。",
    "progressBody": "整整一个月，我们每天试做珍珠奶茶。每尝一杯，都问自己一个问题。明天还想再来一杯吗？",
    "emailLabel": "订阅开业消息",
    "emailUs": "通知我",
    "notifyConsent": "点击“通知我”即表示你同意接收 Pearl & Leaf 的开业邮件。你可以随时取消订阅。",
    "visitFooter": "DM Plaza",
    "privacy": "隐私",
    "footerContact": "联系",
    "placeholder": "电子邮箱",
    "back": "订阅开业消息 ↑",
    "alt": "冰珍珠奶茶示意图",
    "privacyForm": "邮件隐私"
  }
};
const selector = document.getElementById('language');
const supported = ['en', 'bn', 'es', 'zh-CN'];
const notifyMessages = {
  en: {sending: 'Sending…', success: 'Thanks! You are on the opening updates list.', error: 'We could not confirm your signup. Please try again later.'},
  bn: {sending: 'পাঠানো হচ্ছে…', success: 'ধন্যবাদ! আপনি খোলার খবরের তালিকায় আছেন।', error: 'আপনার নিবন্ধন নিশ্চিত করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।'},
  es: {sending: 'Enviando…', success: '¡Gracias! Ya estás en la lista de novedades de apertura.', error: 'No pudimos confirmar tu suscripción. Inténtalo de nuevo más tarde.'},
  'zh-CN': {sending: '正在发送…', success: '谢谢！你已加入开业消息订阅名单。', error: '无法确认你的订阅，请稍后重试。'}
};
const notifyForm = document.getElementById('notify-form');
const notifyStatus = document.getElementById('notify-status');
const notifyButton = notifyForm.querySelector('button[type="submit"]');
let notifyState = '';
function showNotifyState(state) {
  notifyState = state;
  notifyStatus.textContent = state ? notifyMessages[selector.value][state] : '';
}
const params = new URLSearchParams(location.search);
let saved;
try { saved = localStorage.getItem('pearl-leaf-language'); } catch {}
const initial = supported.includes(params.get('lang')) ? params.get('lang') : supported.includes(saved) ? saved : 'en';

function setLanguage(language) {
  if (!supported.includes(language)) return;
  document.documentElement.lang = language;
  selector.value = language;
  const txt=translations[language] || {placeholder:"Email address",alt:"Illustrative iced milk tea with tapioca pearls"};
  const field=document.getElementById('pl-email');
  field.setAttribute('aria-label',txt.placeholder);
  field.placeholder=txt.placeholder;
  document.querySelector("figure img").alt=txt.alt;
  if (language !== 'en') {
    const copy = translations[language];
    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = copy[element.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      element.innerHTML = copy[element.dataset.i18nHtml];
    });
  } else if (setLanguage.english) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = setLanguage.english[element.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      element.innerHTML = setLanguage.english[element.dataset.i18nHtml];
    });
  }
  try { localStorage.setItem('pearl-leaf-language', language); } catch {}
  if (notifyState) showNotifyState(notifyState);
}

setLanguage.english = Object.fromEntries(
  [...document.querySelectorAll('[data-i18n], [data-i18n-html]')].map(element => [
    element.dataset.i18n || element.dataset.i18nHtml,
    element.dataset.i18nHtml ? element.innerHTML : element.textContent
  ])
);
setLanguage(initial);
selector.addEventListener('change', () => {
  setLanguage(selector.value);
  const url = new URL(location.href);
  if (selector.value === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', selector.value);
  history.replaceState(null, '', url);
});

notifyForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (notifyButton.disabled || !notifyForm.reportValidity()) return;
  notifyButton.disabled = true;
  notifyButton.textContent = notifyMessages[selector.value].sending;
  showNotifyState('');
  const delivery = new AbortController();
  // Give the relay's 10-second webhook deadline time to return to the browser.
  const timeout = setTimeout(() => delivery.abort(), 15000);
  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({...Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>[k,new URLSearchParams(location.search).get(k)||'']).filter(([,v])=>/^[a-zA-Z0-9_-]{1,64}$/.test(v))),email: document.getElementById('pl-email').value.trim()}),
      signal: delivery.signal
    });
    if (!response.ok) throw new Error('DELIVERY_FAILED');
    notifyForm.reset();
    showNotifyState('success');
  } catch {
    showNotifyState('error');
  } finally {
    clearTimeout(timeout);
    notifyButton.disabled = false;
    notifyButton.textContent = selector.value === 'en' ? setLanguage.english.emailUs : translations[selector.value].emailUs;
  }
});
