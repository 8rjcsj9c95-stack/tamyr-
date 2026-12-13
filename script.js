const CATS = ['Тарих', 'Салт-дәстүр', 'Көне сөз', 'Ұлттық өнер', 'Тіл қазынасы', 'Тұлғалар', 'Ұлттық таным'];
const KEY = 'tamyr-articles';

/* Бастапқы мақалалар: [санат №, тақырып, сипаттама, мәтін] */
const SEED = [
  [0, 'Қазақ хандығының құрылу тарихы', 'Дербес мемлекеттіліктің бастауы.', 'XV ғасырдың ортасында Керей мен Жәнібек сұлтандар Әбілхайыр хандығынан бөлініп, Жетісудың батысына қоныс аударды. 1465 жыл шамасында Қазақ хандығының негізі қаланды.\n\nБұл оқиғаны тарихшы Мұхаммед Хайдар Дулати «Тарих-и Рашиди» еңбегінде жазып қалдырған. Кейін Қасым хан тұсында хандық күшейіп, аумағы кеңейді.'],
  [0, 'Қазақ тарихындағы маңызды оқиғалар', 'Есте сақтауға тиіс белестер.', 'Шамамен 1465 жылы Қазақ хандығы құрылды. 1729–1730 жылдар шамасындағы Аңырақай шайқасы жоңғар шапқыншылығына тойтарыс берудегі үлкен белес болды.\n\n1991 жылғы 16 желтоқсанда Қазақстанның мемлекеттік тәуелсіздігі жарияланды. Әр белес ел бірлігінің маңызын еске салады.'],
  [1, 'Сыбаға беру дәстүрі', 'Құрмет пен сағыныштың дәмі.', 'Сыбаға — сыйлы адамға арнап сақталатын дәмді ас. Көбіне қысқы соғымнан ата-анаға, құдаларға, алыстан келетін ағайынға арналады.\n\nБұл дәстүр балаларды үлкенді ұмытпауға, бөлісуге және туыстық байланысты үзбеуге үйретеді.'],
  [1, 'Бесікке салу рәсімінің мәні', 'Өмірдің алғашқы тойларының бірі.', 'Сәбиді бесікке алғаш саларда көпті көрген, өнегелі әже не ана шақырылады. Ол бесікті аластап, сәбиге амандық пен жақсы мінез тілейді.\n\nРәсімнің тәрбиелік мәні — баланы жылы тілекпен, ұрпақтар сабақтастығымен қарсы алу.'],
  [2, 'Қазақтың ұмытылып бара жатқан 10 сөзі', 'Тұрмыстан шықса да, тілде қалуы тиіс атаулар.', '1. Кебеже — азық сақтайтын сандық.\n2. Абдыра — үлкен сандық.\n3. Асадал — ыдыс-аяқ шкафы.\n4. Торсық — сусын құятын былғары ыдыс.\n5. Күбі — қымыз не айран пісетін ыдыс.\n6. Ожау — сапты үлкен қасық.\n7. Тегене — кең, таяз ыдыс.\n8. Саптаяқ — сабы бар аяқ.\n9. Шанаш — теріден тігілген қап.\n10. Жүкаяқ — жүк жиятын тұғыр.'],
  [2, '«Кебеже», «абдыра», «асадал» сөздерінің мағынасы', 'Киіз үйдегі үш сақтау орны.', 'Кебеже — ет, құрт, май сияқты азық-түлік сақтайтын ағаш сандық.\n\nАбдыра — киім-кешек пен бағалы бұйым салатын үлкен сандық.\n\nАсадал — ыдыс-аяқ пен тағам қоятын есікшелі шкаф. Бұл атаулар тұрмыстағы тәртіп пен ұқыптылықты көрсетеді.'],
  [3, 'Домбыраның тарихы мен рухани маңызы', 'Екі ішекке сыйған ұлт үні.', 'Домбыра — қазақтың екі ішекті шертпелі аспабы. Онымен күй тартылып, ән мен жыр сүйемелденген.\n\nКүй — сөзсіз баяндалатын тарих. 2014 жылы қазақтың домбырамен күй тарту өнері ЮНЕСКО-ның Адамзаттың материалдық емес мәдени мұрасы тізіміне енді.'],
  [3, 'Қазақ зергерлігіндегі күмістің орны', 'Сәндік пен сенім тоғысқан өнер.', 'Қазақ зергерлері білезік, сырға, жүзік, шолпы сияқты бұйымдарды көбіне күмістен соққан. Халық түсінігінде күміс тазалықпен байланыстырылған.\n\nШебердің өрнегі бұйымға тек сән емес, ізгі тілек те дарытады деп саналған.'],
  [4, 'Қазақ мақал-мәтелдерінің тәрбиелік мәні', 'Бір сөйлемге сыйған өмір тәжірибесі.', 'Мақал-мәтел — халықтың ықшам тәрбие мектебі. «Отан — оттан да ыстық» туған жерді сүюге, «Еңбек етсең ерінбей, тояды қарның тіленбей» еңбекқорлыққа үндейді.\n\nҰзақ ақылдан гөрі орнымен айтылған бір мақал есте жақсы қалады.'],
  [4, 'Шешендік сөздердің тарихы', 'Дауды сөзбен шешкен өнер.', 'Дала қоғамында билер мен шешендер дау-дамайды тапқыр, дәлелді сөзбен шешкен.\n\nТөле би, Қазыбек би, Әйтеке би есімдері әділдік пен шешендіктің үлгісі ретінде аталады. Олардың сөздері ел аузында сақталып жеткен.'],
  [5, 'Абай Құнанбайұлының қара сөздері', 'Өзіңе үңілуге шақыратын 45 сөз.', 'Абай (1845–1904) қара сөздерінде білім, еңбек, адамгершілік пен қоғам мінезі туралы ой толғайды. Жалпы саны — 45.\n\nАқын оқырманды өзгені емес, алдымен өзін сынауға шақырады. Сондықтан бұл еңбек бүгін де өзекті.'],
  [5, 'Ахмет Байтұрсынұлы — ұлт ұстазы', 'Әліпби мен тіл білімінің негізін салушылардың бірі.', 'Ахмет Байтұрсынұлы (1872–1937) — ағартушы, ақын, тілші ғалым. Ол араб графикасын қазақ тілінің дыбыстық ерекшелігіне бейімдеп, төте жазуды қалыптастырды.\n\nГрамматика терминдерінің көбін енгізді. 1937 жылы саяси қуғын-сүргін құрбаны болды.'],
  [6, '«Обал» мен «сауап» ұғымдары', 'Қазақы этиканың екі таразысы.', '«Обал болады» деген сөз нанды шашпауға, малды қинамауға, табиғатты бүлдірмеуге үйреткен.\n\n«Сауап болады» деген сөз мұқтажға көмектесуге, жақсылық жасауға ынталандырған. Екеуі бірге жауапкершілікке тәрбиелейді.'],
  [6, 'Үлкенге құрмет, кішіге ізет', 'Отбасынан басталатын әдеп.', 'Үлкеннің алдын кесіп өтпеу, сөзін бөлмеу, төрден орын беру — қазақы әдептің белгілері.\n\nҮлкен де кішіге қамқор болып, батасын береді. Құрмет екі жаққа бірдей жылулық сыйлайды.'],
  [5, 'Шоқан Уәлихановтың ғылыми мұрасы', 'Қысқа ғұмырда қалған мол еңбек.', 'Шоқан Уәлиханов (1835–1865) — ғалым, этнограф, саяхатшы. 1856 жылы «Манас» жырының бір бөлігін хатқа түсірді.\n\n1858–1859 жылдардағы Қашғар сапары өңірдің тарихы мен халқы туралы құнды мәлімет берді.']
];

const WORDS = [['Асадал', 'Ыдыс-аяқ пен тағам сақтайтын есікшелі шкаф.'], ['Кебеже', 'Азық-түлік сақтайтын ағаш сандық.'], ['Шанаш', 'Теріден тұтас тігілген қап.'], ['Саптаяқ', 'Ағаштан жасалған сабы бар аяқ.'], ['Күбі', 'Қымыз не айран пісетін биік ыдыс.']];
const FACTS = ['Киіз үйдің шаңырағы отбасы мен елдің берекесінің символы саналады.', 'Қазақстанның Мемлекеттік Туындағы өрнек «қошқар мүйіз» үлгісіне негізделген.', 'Домбырамен күй тарту өнері 2014 жылы ЮНЕСКО тізіміне енді.', 'Абайдың қара сөздерінің саны — 45.'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const seeded = SEED.map(([c, title, desc, body], i) => ({
  id: 'seed' + i, cat: CATS[c], title, desc, body, author: 'Арай', image: '', views: 0, fav: false,
  date: new Date(2026, 10, 28 - i).getTime()
}));

let articles = seeded;
try { articles = JSON.parse(localStorage.getItem(KEY)) || seeded; } catch (e) { /* зақымдалған дерек */ }

let filter = '';      // '' — барлығы, 'fav' — таңдаулы, әйтпесе санат атауы
let query = '';
let editId = null;
let factIndex = 0;

function save(next) {
  try { localStorage.setItem(KEY, JSON.stringify(next)); }
  catch (e) { toast('Сақталмады: жад толы. Кішірек сурет таңдаңыз.'); return false; }
  articles = next;
  return true;
}
function toast(text) {
  // Диалог ашық тұрса, хабарлама соның ішінде көрінуі керек
  (document.querySelector('dialog[open]') || document.body).append($('#toast'));
  $('#toast').textContent = text;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 3000);
}
const byDate = () => [...articles].sort((a, b) => b.date - a.date);
const meta = a => `${esc(a.cat)}, ${new Date(a.date).toLocaleDateString('ru-RU')}, ${Math.max(1, Math.ceil(a.body.split(/\s+/).length / 150))} мин оқу, ${a.views} қаралым`;
const cover = a => a.image
  ? `<img class="cover" src="${a.image}" alt="${esc(a.title)}">`
  : `<div class="cover" aria-hidden="true">❖<br>${esc(a.cat)}</div>`;
const card = a => `<article class="card" tabindex="0" data-id="${a.id}">${cover(a)}
  <h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p><p class="meta">${meta(a)}</p></article>`;

function render() {
  const all = byDate();
  const atHome = !filter && !query;
  $('#home').hidden = !atHome;

  let list = all.filter(a =>
    (!filter || (filter === 'fav' ? a.fav : a.cat === filter)) &&
    a.title.toLowerCase().includes(query));
  $('#listTitle').textContent = query ? `Іздеу нәтижесі: ${list.length}` : filter === 'fav' ? 'Таңдаулылар' : filter || 'Соңғы жарияланымдар';
  if (atHome) list = list.slice(0, 6);
  $('#list').innerHTML = list.map(card).join('') || '<p>Мақала табылмады. Басқа сөз не бөлім таңдаңыз.</p>';

  const main = all[0];
  $('#hero').innerHTML = main ? `<article tabindex="0" data-id="${main.id}">${cover(main)}<div class="text">
    <p>Басты мақала</p><h1>${esc(main.title)}</h1><p>${esc(main.desc)}</p><p class="meta">${meta(main)}</p></div></article>` : '';
  $('#popular').innerHTML = [...all].sort((a, b) => b.views - a.views).slice(0, 3).map(card).join('');

  const link = (value, text) => `<button data-cat="${value}" class="${filter === value ? 'on' : ''}">${text}</button>`;
  $('#nav').innerHTML = link('', 'Басты бет') + CATS.map(c => link(c, c)).join('') + link('fav', 'Таңдаулылар');
  $('#cats').innerHTML = CATS.map(c => `<button data-cat="${c}">${c} (${all.filter(a => a.cat === c).length})</button>`).join('');
}

function openArticle(id, count = true) {
  if (count) save(articles.map(a => a.id === id ? { ...a, views: a.views + 1 } : a));
  const a = articles.find(x => x.id === id);
  document.body.append($('#toast'));
  $('#reader').innerHTML = `${cover(a)}<h1>${esc(a.title)}</h1>
    <p class="meta">${esc(a.author)}, ${meta(a)}</p><div class="body">${esc(a.body)}</div>
    <div class="actions" data-target="${a.id}">
      <button data-act="fav">${a.fav ? '★ Таңдаулыда' : '☆ Таңдаулыға сақтау'}</button>
      <button data-act="share">Бөлісу</button><button data-act="edit">Өңдеу</button>
      <button data-act="delete">Өшіру</button><button class="gold" data-close>Жабу</button></div>`;
  if (!$('#reader').open) $('#reader').showModal();
  render();
}

function openEditor(a) {
  editId = a ? a.id : null;
  $('#form').reset();
  if (a) ['title', 'desc', 'body', 'cat', 'author'].forEach(k => $('#form').elements[k].value = a[k]);
  $('#formTitle').textContent = a ? 'Мақаланы өңдеу' : 'Жаңа мақала';
  $('#editor').showModal();
}

// Суретті кішірейтіп, LocalStorage-ке сыятын мәтінге айналдыру
async function readImage(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width * scale;
  canvas.height = bitmap.height * scale;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  for (const k of ['title', 'desc', 'body', 'author']) {
    data[k] = data[k].trim();
    if (!data[k]) return toast('Барлық өрісті толтырыңыз.');
  }
  const old = articles.find(a => a.id === editId);
  let image = old ? old.image : '';
  try { if (data.file.size) image = await readImage(data.file); }
  catch (err) { return toast('Сурет оқылмады. JPG не PNG таңдаңыз.'); }
  delete data.file;
  const item = { id: String(Date.now()), date: Date.now(), views: 0, fav: false, ...old, ...data, image };
  if (!save(old ? articles.map(a => a.id === item.id ? item : a) : [item, ...articles])) return;
  $('#editor').close();
  filter = query = '';
  $('#search').value = '';
  render();
  toast(old ? 'Өзгерістер сақталды' : 'Мақала жарияланды');
  scrollTo(0, 0);
});

document.addEventListener('click', async e => {
  const t = e.target;
  if (t.closest('[data-close]')) return t.closest('dialog').close();

  const cat = t.closest('[data-cat]');
  if (cat) {
    e.preventDefault();
    filter = cat.dataset.cat;
    query = $('#search').value = '';
    render();
    if (filter) $('#listing').scrollIntoView(); else scrollTo(0, 0);
    return;
  }

  const item = t.closest('[data-id]');
  if (item) return openArticle(item.dataset.id);

  const act = t.dataset.act;
  if (act === 'fact') $('#factText').textContent = FACTS[++factIndex % FACTS.length];
  const box = t.closest('[data-target]');
  if (!box) return;
  const a = articles.find(x => x.id === box.dataset.target);
  if (act === 'fav') {
    save(articles.map(x => x === a ? { ...a, fav: !a.fav } : x));
    openArticle(a.id, false);
  }
  if (act === 'edit') { $('#reader').close(); openEditor(a); }
  if (act === 'delete' && confirm('Мақаланы өшіру керек пе?')) {
    if (save(articles.filter(x => x !== a))) { $('#reader').close(); render(); toast('Мақала өшірілді'); }
  }
  if (act === 'share') {
    const text = `${a.title} — ${a.desc} («ТАМЫР»)`;
    try {
      if (navigator.share) await navigator.share({ title: a.title, text });
      else { await navigator.clipboard.writeText(text); toast('Мәтін көшірілді'); }
    } catch (err) {
      if (err.name !== 'AbortError') prompt('Мәтінді көшіріп алыңыз:', text);
    }
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-id]')) { e.preventDefault(); openArticle(e.target.dataset.id); }
});
$('#search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); filter = ''; render(); });
$('#searchBtn').addEventListener('click', () => $('#listing').scrollIntoView());
$('#addBtn').addEventListener('click', () => openEditor());

$('#form').elements.cat.innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
const [word, meaning] = WORDS[new Date().getDate() % WORDS.length];
$('#word').innerHTML = `<h2>Күннің көне сөзі</h2><b>${word}</b><p>${meaning}</p>`;
$('#fact').innerHTML = `<h2>Сіз білесіз бе?</h2><p id="factText">${FACTS[0]}</p><button data-act="fact">Келесі дерек</button>`;
render();
