/* One translations object. EN is captured from the markup (default), ET lives here. */
(function () {
  var ET = {
    'skip': 'Liigu sisu juurde', 'menu': 'Menüü', 'bookTable': 'Broneeri laud',
    'nav.occ': 'Üritused', 'nav.rooms': 'Privaatruumid', 'nav.gallery': 'Galerii', 'nav.book': 'Broneeri', 'nav.faq': 'KKK', 'nav.loc': 'Asukoht',
    'addr': 'Vana-Viru 14, Tallinn',
    'hero.eyebrow': 'Lounge · Afterparty · VIP saunad', 'hero.l1': 'Kui linn magab,', 'hero.l2': 'algab <em>Bonbon.</em>',
    'hero.sub': 'Avatud iga päev kuni 06:00', 'hero.rooms': 'Vaata privaatruume',
    'marq': 'AVATUD KUNI 06:00 · VIP SAUNAD · PRIVAATRUUMID · AFTERPARTY · VANA-VIRU 14 ·',
    'intro.label': 'Meist',
    'intro.a': 'Kui teised klubid sulguvad,', 'intro.b': 'algab Bonbonis afterparty.',
    'intro.c': 'Diskreetne lounge, kaks privaatsauna ja ruum', 'intro.d': '<em>sinu</em> õhtuks, täpselt nii nagu sa seda plaanid.',
    'intro.p': 'Bonbon Lounge on lounge ja ööklubi Tallinna südalinnas – koht, kus õhtu jätkub siis, kui teised uksed juba sulguvad.',
    'stat.1': 'sulgeme', 'stat.2': 'privaatsauna', 'stat.3': 'külalist meie suurimas ruumis',
    'occ.label': 'Üritused', 'occ.t': 'Üks õhtu, <em>viis põhjust</em> tulla',
    'occ.p': 'Privaatruumid, baar ja VIP saunad ühes majas. Räägi meile, mida tähistad.',
    'occ.1': 'Poissmeesteõhtu', 'occ.1d': 'Privaatruumid, baar ja VIP-saun ühes kohas.',
    'occ.2': 'Sünnipäev', 'occ.2d': 'Privaatne, luksuslik ja täpselt sinu seltskonna järgi.',
    'occ.3': 'Firmapidu', 'occ.3d': 'Privaatruumid, baar ja meelelahutus Tallinna vanalinnas. Ettevõtetele tasumine arve alusel.',
    'occ.4': 'Romantiline õhtu', 'occ.4d': 'Privaatne õhtu kahele – diskreetne atmosfäär.',
    'occ.5': 'Rendi VIP saun', 'occ.5d': 'Kaks privaatsauna oma seltskonnale – broneeri terve ruum endale.',
    'rooms.label': 'Privaatruumid', 'rooms.t': 'Vali oma <em>elamus</em>', 'rooms.p': 'Kaks saunaruumi, kumbki ainult sinu seltskonnale.',
    'chip30': 'Kuni 30 inimest', 'chip8': 'Kuni 8 inimest', 'bookSauna': 'Broneeri saun',
    'vip1.t': 'VIP I Saun', 'vip1.lead': 'Stiilne, eksklusiivne ja erilise atmosfääriga VIP-saun. Kuni 30 inimest.',
    'vip1.f1': 'VIP saun, mis mahutab kuni 30 inimest', 'vip1.f2': 'Lounge koos baariala, muusika ja suitsuruumiga',
    'vip1.f3': 'Valgustatud interjöör ja moodne helisüsteem', 'vip1.f4': 'Saab rentida koos baariga (oma baari ala)',
    'vip1.price': 'alates €100 / h',
    'vip2.t': 'VIP II Saun', 'vip2.lead': 'Väike, stiilne, eksklusiivne ja erilise atmosfääriga saun. Kuni 8 inimest.',
    'vip2.f1': 'Kuni 8 inimest', 'vip2.f2': 'Ideaalne sünnipäevaks', 'vip2.f3': 'Firmapeoks', 'vip2.f4': 'Privaatseks saunaõhtuks',
    'vip2.price': 'alates €70 / h · demohind',
    'gal.label': 'Atmosfäär', 'gal.t': 'Tunnid <em>pärast</em> südaööd', 'gal.p': 'Lohista, pühi või kasuta nooli. Vajuta pildile, et seda suuremalt vaadata.',
    'g.group': 'Privaatne lounge', 'g.p2': 'Tõstame klaasi', 'g.p1': 'Samettdiivan', 'g.party': 'Afterparty', 'g.bar': 'Baaris', 'g.sauna': 'Privaatsaun', 'g.mirrors': 'Peeglid', 'g.band': 'Istekohad', 'g.lounge': 'Lounge',
    'book.label': 'Broneeri', 'book.t': 'Broneeri oma <em>õhtu</em>',
    'book.p': 'Vali kuupäev ja kellaaeg, lisa oma andmed. Kinnitame broneeringu sinuga ühendust võttes.',
    'step.1': 'Kuupäev ja aeg', 'step.2': 'Andmed', 'step.3': 'Kinnita',
    'f.room': 'Ruum', 'r.table': 'Laud lounge\'is', 'r.vip1': 'VIP I Saun (kuni 30)', 'r.vip2': 'VIP II Saun (kuni 8)',
    'f.dur': 'Kestus', 'f.time': 'Alguskellaaeg', 'f.open': 'Avatud 11:00–06:00', 'next': 'Jätka', 'back': 'Tagasi',
    'f.name': 'Nimi', 'f.phone': 'Telefon', 'f.email': 'E-post', 'f.guests': 'Külaliste arv', 'f.occ': 'Sündmus',
    'o.none': 'Määramata', 'f.msg': 'Sõnum', 'f.opt': '(valikuline)', 'f.age': 'Kinnitan, et kõik külalised on vähemalt 18-aastased.',
    'c.lead': 'Vaata päring üle. Selles demos ei ole online-makset. Broneeringu kinnitame telefoni või e-posti teel ja maksmise kohta anname teada siis.',
    'send': 'Saada päring', 'ok.t': 'Aitäh,', 'ok.p': 'Demo: andmeid ei saadeta kuhugi. Päris lehel jõuab päring Bonboni tiimini.', 'again': 'Tee uus reserveering',
    's.t': 'Sinu õhtu', 's.date': 'Kuupäev', 's.total': 'Hinnanguline summa', 's.note': 'Demohinnad. Praegusest lehest on võetud ainult 1 h hind €100.', 's.q': 'Küsimuste korral helista', 's.free': 'Tasuta broneering',
    'faq.label': 'Bonbon Lounge eeskiri', 'faq.t': 'Korduma <em>kippuvad</em> küsimused', 'faq.p': 'Ei leidnud vastust? Helista',
    'q1': 'Kes võib klubi külastada?', 'a1': 'Klubi on mõeldud täiskasvanutele. Sissepääsul võidakse küsida isikut tõendavat dokumenti, vanusepiir on 18+.',
    'q2': 'Kas ma tohin klubisse tuua oma alkoholi?', 'a2': 'Üldjuhul mitte, jooke pakume kohapeal baaris. Erandite kohta küsi enne broneerimist telefonil.',
    'q3': 'Kas klubis võib pildistada või filmida?', 'a3': 'Teiste külaliste privaatsuse huvides palume mitte pildistada ega filmida. Erandi saab kokku leppida administraatoriga.',
    'q4': 'Kas oma broneeringut saab tühistada?', 'a4': 'Jah. Tühistamiseks või muutmiseks helista numbril +372 642 0444 või kirjuta info@bonbonlounge.ee, võimalikult vara.',
    'q5': 'Kas klubi vastutab minu isiklike asjade eest?', 'a5': 'Klubi ei vastuta külaliste isiklike asjade eest. Palume hoida väärtasju enda juures ja mitte jätta asju järelevalveta.',
    'loc.label': 'Leia meid', 'loc.h': 'Lahtiolekuajad', 'loc.hv': 'Iga päev 11:00 kuni 06:00', 'loc.t': 'Telefon', 'loc.e': 'E-post', 'loc.map': 'Ava Google Mapsis',
    'ft.t': 'Broneeri oma <em>õhtu</em>', 'ft.addr': 'Aadress', 'ft.hv': 'Iga päev 11:00–06:00', 'ft.age': '18+ · Täiskasvanutele',
    'call': 'Helista', 'book': 'Broneeri',
    'e.date': 'Vali kuupäev.', 'e.time': 'Vali alguskellaaeg.', 'e.name': 'Sisesta oma nimi.', 'e.phone': 'Sisesta telefoninumber.', 'e.email': 'Sisesta korrektne e-posti aadress.', 'e.guests': 'Külaliste arv on selle ruumi jaoks liiga suur.', 'e.age': 'Kinnita, et kõik külalised on vähemalt 18-aastased.',
    'unit.h': 'h', 'title': 'Bonbon Lounge Tallinn · Lounge, afterparty ja VIP saunad'
  };
  var EN_EXTRA = {
    's.free': 'Free booking', 'unit.h': 'h',
    'e.date': 'Please choose a date.', 'e.time': 'Please choose a start time.', 'e.name': 'Please enter your name.',
    'e.phone': 'Please enter a phone number.', 'e.email': 'Please enter a valid e-mail address.',
    'e.guests': 'That is more guests than this room holds.', 'e.age': 'Please confirm that all guests are 18 or older.',
    'title': 'Bonbon Lounge Tallinn · Lounge, afterparty and VIP saunas'
  };
  var MONTHS = {
    en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    et: ['jaanuar','veebruar','märts','aprill','mai','juuni','juuli','august','september','oktoober','november','detsember']
  };
  var WD = { en: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], et: ['E','T','K','N','R','L','P'] };
  var EN = {}, lang = 'en', listeners = [];

  function nodes() { return document.querySelectorAll('[data-i18n],[data-i18n-html]'); }
  function capture() {
    nodes().forEach(function (el) {
      var k = el.dataset.i18n || el.dataset.i18nHtml;
      EN[k] = el.dataset.i18nHtml ? el.innerHTML.trim() : el.textContent.trim();
    });
    for (var k in EN_EXTRA) if (!(k in EN)) EN[k] = EN_EXTRA[k];
    document.querySelectorAll('img[data-alt-et]').forEach(function (i) { i.dataset.altEn = i.getAttribute('alt'); });
  }
  function t(k) { return (lang === 'et' && ET[k]) || EN[k] || k; }
  function apply(l) {
    lang = l; document.documentElement.lang = l;
    nodes().forEach(function (el) {
      var h = el.dataset.i18nHtml, k = h || el.dataset.i18n;
      if (h) el.innerHTML = t(k); else el.textContent = t(k);
    });
    document.querySelectorAll('img[data-alt-et]').forEach(function (i) {
      i.alt = l === 'et' ? i.dataset.altEt : i.dataset.altEn;
    });
    document.title = t('title');
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    try { localStorage.setItem('bb-lang', l); } catch (e) {}
    listeners.forEach(function (f) { f(l); });
  }
  window.I18N = {
    t: t, months: function () { return MONTHS[lang]; }, weekdays: function () { return WD[lang]; },
    get lang() { return lang; }, on: function (f) { listeners.push(f); }, set: apply,
    init: function () {
      capture();
      var saved = null; try { saved = localStorage.getItem('bb-lang'); } catch (e) {}
      document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.lang); }); });
      if (saved === 'et') apply('et');
    }
  };
})();
