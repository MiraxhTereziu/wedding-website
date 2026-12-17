const SUPPORTED_LANGS = ['it', 'en', 'sq', 'de'];

function detectPreferredLanguage() {
  const saved = localStorage.getItem('wedding_lang');
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

  const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ''];

  for (const raw of browserLangs) {
    const base = String(raw).toLowerCase().split(/[-_]/)[0];
    if (SUPPORTED_LANGS.includes(base)) return base;
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Europe/Tirane') return 'sq';
    if (['Europe/Berlin', 'Europe/Vienna', 'Europe/Zurich', 'Europe/Vaduz', 'Europe/Luxembourg'].includes(tz)) return 'de';
    if (['Europe/Rome', 'Europe/Vatican', 'Europe/San_Marino'].includes(tz)) return 'it';
    if (tz.startsWith('America/') || tz.startsWith('Australia/') || ['Europe/London', 'Europe/Dublin', 'Pacific/Auckland'].includes(tz)) return 'en';
  } catch (_) {}

  return 'it';
}

let currentLang = detectPreferredLanguage();

const translations = {
  it: {
    pageTitle: 'Maria & Miraxh — 01 Maggio 2027',
    navGifts: 'Regalo',
    navStays: 'Alloggi',
    navRsvp: 'Conferma presenza',
    heroSubtitle: 'Siamo felici di invitarvi al nostro matrimonio',
    heroDate: '01 Maggio 2027',
    heroDayTime: 'Sabato \u00a0·\u00a0 Ore 11:15',
    heroRsvpCta: 'Conferma presenza',
    heroCalendarCta: 'Aggiungi al calendario',
    heroProgrammeScroll: 'Programma',
    ceremonyTitle: 'Celebrazione del matrimonio',
    directions: 'Indicazioni',
    parkings: 'Parcheggi',
    receptionTitle: 'Inizio ricevimento',
    heroRsvpScroll: 'Conferma presenza',
    heroDiscoverMore: 'Scopri di più',
    rsvpTitle: 'Conferma presenza',
    rsvpDesc: 'Compila il modulo qui sotto e facci sapere se sarai dei nostri',
    rsvpContactIntro: 'Oppure chiamaci o mandaci un messaggio',
    giftsTitleHtml: 'Una piccola nota <span class="whitespace-nowrap">sui regali</span>',
    giftsLead1: 'Il regalo migliore che potete farci è senza dubbio condividere con noi questa giornata speciale.',
    giftsLead2: 'Se avete il desiderio di donarci qualcosa, ecco un paio di idee che nascono da nostri bisogni concreti.',
    giftHomeTitle: 'L\'inizio della nostra vita\u00a0insieme',
    giftHomeSubtitle: 'Casa e spese',
    giftHomeDescHtml: 'Dopo le nozze ci sposteremo nella bella <strong>Torino</strong>. Le spese saranno tante e qualsiasi aiuto sarà accolto con immensa gratitudine! ❤️',
    fieldOwner: 'Intestatario',
    fieldIban: 'Iban',
    giftVietnamTitle: 'Il Vietnam ci aspetta!',
    giftVietnamSubtitle: 'Luna di miele',
    giftVietnamDesc: 'Se siete appassionati di viaggi come noi e vorreste contribuire alla nostra magica luna di miele in Vietnam, potete effettuare un bonifico a vostro nome direttamente all\'agenzia!',
    fieldPhone: 'Telefono / Contatto',
    fieldReference: 'Causale',
    giftVietnamReference: 'Miraxh e Maria [Il vostro nome]',
    staysTitle: 'Dove alloggiare',
    scrollLeftAria: 'Scorri a sinistra',
    scrollRightAria: 'Scorri a destra',
    footerCouple: 'Maria e Miraxh',
    footerMeta: '01 Maggio 2027 · Tolentino (MC)',
    footerNote: 'Non vediamo l\'ora di festeggiare con voi!',
    parkingTitle: 'Dove parcheggiare',
    parkingSubtitle: 'Nei pressi della Chiesa di San Francesco (Piazza Nicolò Mauruzi)',
    parkingCloseAria: 'Chiudi',
    parkingNoteHtml: '<strong class="font-medium">Nota:</strong> il 1° maggio è festivo, quindi i parcheggi (incluse le strisce blu) non si pagano!',
    mapOpenMaps: 'Apri su Google Maps',
    website: 'Sito web',
    mapRecenter: 'Centra',
    mapRecenterAria: 'Centra mappa',
    calTitle: 'Matrimonio Maria e Miraxh',
    types: {
      'Casa vacanze': 'Casa vacanze',
      'Agriturismo': 'Agriturismo',
      'B&B': 'B&B',
      'Hotel': 'Hotel',
      'Ostello': 'Ostello'
    },
    parkingDistances: [
      'Davanti alla chiesa (~50 m · 1 min a piedi)',
      '~140 m · 2 min a piedi',
      '~170 m · 2 min a piedi',
      '~250 m · 3 min a piedi · Ascensore diretto fino in prossimità della chiesa · Molto probabile trovare posto',
      '~300 m · 4 min a piedi'
    ]
  },
  en: {
    pageTitle: 'Maria & Miraxh — May 1, 2027',
    navGifts: 'Gifts',
    navStays: 'Accommodations',
    navRsvp: 'RSVP',
    heroSubtitle: 'We are delighted to invite you to our wedding',
    heroDate: 'May 1, 2027',
    heroDayTime: 'Saturday \u00a0·\u00a0 11:15 AM',
    heroRsvpCta: 'RSVP',
    heroCalendarCta: 'Add to calendar',
    heroProgrammeScroll: 'Schedule',
    ceremonyTitle: 'Wedding ceremony',
    directions: 'Directions',
    parkings: 'Parking',
    receptionTitle: 'Reception begins',
    heroRsvpScroll: 'RSVP',
    heroDiscoverMore: 'Discover more',
    rsvpTitle: 'RSVP',
    rsvpDesc: 'Kindly fill out the form below to let us know if you will join us and help us organize every detail.',
    rsvpContactIntro: 'Or you can reach out by calling or messaging us here:',
    giftsTitleHtml: 'A little note <span class="whitespace-nowrap">on gifts</span>',
    giftsLead1: 'The best gift you can give us is undoubtedly sharing this special day with us.',
    giftsLead2: 'If you wish to gift us something, here are a couple of ideas born from our practical needs.',
    giftHomeTitle: 'The start of our life\u00a0together',
    giftHomeSubtitle: 'Home & living',
    giftHomeDescHtml: 'After the wedding we will move to lovely <strong>Turin</strong>. Expenses will be many and any help will be received with immense gratitude! ❤️',
    fieldOwner: 'Account holder',
    fieldIban: 'IBAN',
    giftVietnamTitle: 'Vietnam awaits us!',
    giftVietnamSubtitle: 'Honeymoon',
    giftVietnamDesc: 'If you love travelling as much as we do and would like to contribute to our magical honeymoon in Vietnam, you can send a bank transfer in your name directly to the travel agency!',
    fieldPhone: 'Phone / Contact',
    fieldReference: 'Payment reference',
    giftVietnamReference: 'Miraxh e Maria [Your name]',
    staysTitle: 'Where to stay',
    scrollLeftAria: 'Scroll left',
    scrollRightAria: 'Scroll right',
    footerCouple: 'Maria & Miraxh',
    footerMeta: 'May 1, 2027 · Tolentino (MC)',
    footerNote: 'We can\'t wait to celebrate with you!',
    parkingTitle: 'Where to park',
    parkingSubtitle: 'Near Chiesa di San Francesco (Piazza Nicolò Mauruzi)',
    parkingCloseAria: 'Close',
    parkingNoteHtml: '<strong class="font-medium">Note:</strong> May 1st is a public holiday in Italy, so street parking (including blue zones) is free!',
    mapOpenMaps: 'Open in Google Maps',
    website: 'Website',
    mapRecenter: 'Center',
    mapRecenterAria: 'Center map',
    calTitle: 'Maria & Miraxh Wedding',
    types: {
      'Casa vacanze': 'Holiday home',
      'Agriturismo': 'Farm stay',
      'B&B': 'B&B',
      'Hotel': 'Hotel',
      'Ostello': 'Hostel'
    },
    parkingDistances: [
      'In front of the church (~50 m · 1 min walk)',
      '~140 m · 2 min walk',
      '~170 m · 2 min walk',
      '~250 m · 3 min walk · Elevator available up to near the church · Very likely to find a spot',
      '~300 m · 4 min walk'
    ]
  },
  sq: {
    pageTitle: 'Maria & Miraxh — 01 Maj 2027',
    navGifts: 'Dhuratat',
    navStays: 'Akomodimi',
    navRsvp: 'Konfirmo pjesëmarrjen',
    heroSubtitle: 'Jemi të lumtur t\'ju ftojmë në dasmën tonë',
    heroDate: '01 Maj 2027',
    heroDayTime: 'E shtunë \u00a0·\u00a0 Ora 11:15',
    heroRsvpCta: 'Konfirmo pjesëmarrjen',
    heroCalendarCta: 'Shto në kalendar',
    heroProgrammeScroll: 'Programi',
    ceremonyTitle: 'Ceremonia e martesës',
    directions: 'Udhëzime',
    parkings: 'Parkimet',
    receptionTitle: 'Fillimi i pritjes',
    heroRsvpScroll: 'Konfirmo pjesëmarrjen',
    heroDiscoverMore: 'Zbulo më shumë',
    rsvpTitle: 'Konfirmo pjesëmarrjen',
    rsvpDesc: 'Ju lutemi të plotësoni formularin më poshtë për të na njoftuar nëse do të jeni me ne dhe për të na ndihmuar të organizojmë sa më mirë çdo detaj.',
    rsvpContactIntro: 'Ose mund të na kontaktoni duke na telefonuar apo shkruar këtu:',
    giftsTitleHtml: 'Një shënim i vogël <span class="whitespace-nowrap">për dhuratat</span>',
    giftsLead1: 'Dhurata më e mirë që mund të na bëni është pa dyshim të ndani me ne këtë ditë të veçantë.',
    giftsLead2: 'Nëse dëshironi të na dhuroni diçka, ja dy ide që lindin nga nevojat tona konkrete.',
    giftHomeTitle: 'Fillimi i jetës sonë\u00a0së bashku',
    giftHomeSubtitle: 'Shtëpia dhe shpenzimet',
    giftHomeDescHtml: 'Pas dasmës do të zhvendosemi në qytetin e bukur të <strong>Torinos</strong>. Shpenzimet do të jenë të shumta dhe çdo ndihmë do të pritet me mirënjohje të pafund! ❤️',
    fieldOwner: 'Mbajtësi i llogarisë',
    fieldIban: 'IBAN',
    giftVietnamTitle: 'Vietnami na pret!',
    giftVietnamSubtitle: 'Muaji i mjaltit',
    giftVietnamDesc: 'Nëse jeni të apasionuar pas udhëtimeve si ne dhe dëshironi të kontribuoni për muajin tonë magjik të mjaltit në Vietnam, mund të bëni një transfertë bankare në emrin tuaj direkt në agjenci!',
    fieldPhone: 'Telefoni / Kontakti',
    fieldReference: 'Përshkrimi',
    giftVietnamReference: 'Miraxh e Maria [Emri juaj]',
    staysTitle: 'Ku të akomodoheni',
    scrollLeftAria: 'Lëviz majtas',
    scrollRightAria: 'Lëviz djathtas',
    footerCouple: 'Maria dhe Miraxh',
    footerMeta: '01 Maj 2027 · Tolentino (MC)',
    footerNote: 'Mezi presim të festojmë me ju!',
    parkingTitle: 'Ku të parkoni',
    parkingSubtitle: 'Pranë Chiesa di San Francesco (Piazza Nicolò Mauruzi)',
    parkingCloseAria: 'Mbyll',
    parkingNoteHtml: '<strong class="font-medium">Shënim:</strong> 1 Maji është ditë feste zyrtare, ndaj parkimet (përfshirë vijat blu) janë falas!',
    mapOpenMaps: 'Hap në Google Maps',
    website: 'Faqja zyrtare',
    mapRecenter: 'Qendërzo',
    mapRecenterAria: 'Qendërzo hartën',
    calTitle: 'Dasma e Maria dhe Miraxh',
    types: {
      'Casa vacanze': 'Shtëpi pushimi',
      'Agriturismo': 'Agroturizëm',
      'B&B': 'B&B',
      'Hotel': 'Hotel',
      'Ostello': 'Hostel'
    },
    parkingDistances: [
      'Përballë kishës (~50 m · 1 min në këmbë)',
      '~140 m · 2 min në këmbë',
      '~170 m · 2 min në këmbë',
      '~250 m · 3 min në këmbë · Ka ashensor direkt pranë kishës · Shumë e mundshme të gjeni vend',
      '~300 m · 4 min në këmbë'
    ]
  },
  de: {
    pageTitle: 'Maria & Miraxh — 01. Mai 2027',
    navGifts: 'Geschenke',
    navStays: 'Unterkünfte',
    navRsvp: 'Zusage',
    heroSubtitle: 'Wir freuen uns sehr, euch zu unserer Hochzeit einzuladen',
    heroDate: '01. Mai 2027',
    heroDayTime: 'Samstag \u00a0·\u00a0 11:15 Uhr',
    heroRsvpCta: 'Zusage senden',
    heroCalendarCta: 'Zum Kalender hinzufügen',
    heroProgrammeScroll: 'Programm',
    ceremonyTitle: 'Trauung',
    directions: 'Route',
    parkings: 'Parkplätze',
    receptionTitle: 'Beginn des Empfangs',
    heroRsvpScroll: 'Zusage senden',
    heroDiscoverMore: 'Mehr entdecken',
    rsvpTitle: 'Zusage senden',
    rsvpDesc: 'Bitte füllt das untenstehende Formular aus, damit wir wissen, ob ihr dabei seid und jedes Detail bestmöglich planen können.',
    rsvpContactIntro: 'Oder ihr könnt uns auch hier anrufen oder eine Nachricht schreiben:',
    giftsTitleHtml: 'Eine kleine Notiz <span class="whitespace-nowrap">zu Geschenken</span>',
    giftsLead1: 'Das schönste Geschenk, das ihr uns machen könnt, ist zweifellos, diesen besonderen Tag mit uns zu teilen.',
    giftsLead2: 'Wenn ihr uns dennoch etwas schenken möchtet, findet ihr hier zwei Ideen für unsere nächsten Schritte.',
    giftHomeTitle: 'Der Beginn unseres gemeinsamen\u00a0Lebens',
    giftHomeSubtitle: 'Zuhause & Alltag',
    giftHomeDescHtml: 'Nach der Hochzeit ziehen wir ins schöne <strong>Turin</strong>. Die Ausgaben werden groß sein und jede Unterstützung wird mit unendlicher Dankbarkeit angenommen! ❤️',
    fieldOwner: 'Kontoinhaber',
    fieldIban: 'IBAN',
    giftVietnamTitle: 'Vietnam wartet auf uns!',
    giftVietnamSubtitle: 'Flitterwochen',
    giftVietnamDesc: 'Wenn ihr genauso reiselustig seid wie wir und zu unserer magischen Hochzeitsreise nach Vietnam beitragen möchtet, könnt ihr eine Überweisung in eurem Namen direkt an das Reisebüro senden!',
    fieldPhone: 'Telefon / Kontakt',
    fieldReference: 'Verwendungszweck',
    giftVietnamReference: 'Miraxh e Maria [Ihr Name]',
    staysTitle: 'Übernachtungsmöglichkeiten',
    scrollLeftAria: 'Nach links scrollen',
    scrollRightAria: 'Nach rechts scrollen',
    footerCouple: 'Maria & Miraxh',
    footerMeta: '01. Mai 2027 · Tolentino (MC)',
    footerNote: 'Wir können es kaum erwarten, mit euch zu feiern!',
    parkingTitle: 'Parkmöglichkeiten',
    parkingSubtitle: 'In der Nähe der Chiesa di San Francesco (Piazza Nicolò Mauruzi)',
    parkingCloseAria: 'Schließen',
    parkingNoteHtml: '<strong class="font-medium">Hinweis:</strong> Der 1. Mai ist in Italien ein Feiertag, daher ist das Parken (auch in den blauen Zonen) kostenlos!',
    mapOpenMaps: 'In Google Maps öffnen',
    website: 'Website',
    mapRecenter: 'Zentrieren',
    mapRecenterAria: 'Karte zentrieren',
    calTitle: 'Hochzeit von Maria & Miraxh',
    types: {
      'Casa vacanze': 'Ferienhaus',
      'Agriturismo': 'Bauernhof',
      'B&B': 'B&B',
      'Hotel': 'Hotel',
      'Ostello': 'Hostel'
    },
    parkingDistances: [
      'Direkt vor der Kirche (~50 m · 1 Min. zu Fuß)',
      '~140 m · 2 Min. zu Fuß',
      '~170 m · 2 Min. zu Fuß',
      '~250 m · 3 Min. zu Fuß · Aufzug direkt bis in die Nähe der Kirche · Sehr gute Chancen auf einen freien Platz',
      '~300 m · 4 Min. zu Fuß'
    ]
  }
};

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.it[key] || key;
}

const LANG_FLAGS = {
  it: '<img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f1ee-1f1f9.svg" alt="🇮🇹" class="w-5 h-5 shrink-0">',
  en: '<img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f1ec-1f1e7.svg" alt="🇬🇧" class="w-5 h-5 shrink-0">',
  sq: '<img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f1e6-1f1f1.svg" alt="🇦🇱" class="w-5 h-5 shrink-0">',
  de: '<img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f1e9-1f1ea.svg" alt="🇩🇪" class="w-5 h-5 shrink-0">'
};

function toggleLangMenu(btn, event) {
  if (event) event.stopPropagation();
  const switcher = btn.closest('.lang-switcher');
  if (!switcher) return;
  const menu = switcher.querySelector('.lang-menu');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  closeLangMenu();
  if (isHidden) {
    menu.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function closeLangMenu() {
  document.querySelectorAll('.lang-menu').forEach(menu => menu.classList.add('hidden'));
  document.querySelectorAll('.lang-btn').forEach(btn => btn.setAttribute('aria-expanded', 'false'));
}

const RSVP_FORMS = {
  it: 'https://docs.google.com/forms/d/e/1FAIpQLSeaUB37FKRu5Th42TmaEe10EbRonU7JoNh-Xzq5zdwxK5GIBA/viewform?embedded=true',
  en: 'https://docs.google.com/forms/d/e/1FAIpQLSdFuMUrbO81ing3eFU1fnLnhdjZb8bAXnWRW5c6AjQ7JJw0gQ/viewform?embedded=true',
  sq: 'https://docs.google.com/forms/d/e/1FAIpQLSft58vf_eYIXl-o_hrLUo2VuOqU3A1MXvhjVAVSUMmUTbzoug/viewform?embedded=true',
  de: 'https://docs.google.com/forms/d/e/1FAIpQLSeWsUl7yxZx2xOqbbWA84Yxqm-8orHlzVRcIyRFdaiwTprjDQ/viewform?embedded=true'
};

function preventOrphansInString(text) {
  const trimmed = text.replace(/\s+$/, '');
  const trailing = text.slice(trimmed.length);
  const words = trimmed.split(/ +/);
  if (words.length < 3) return text;
  const lastTwo = words[words.length - 2] + ' ' + words[words.length - 1];
  if (lastTwo.length > 24) return text;
  words[words.length - 2] = words[words.length - 2] + '\u00A0' + words.pop();
  return words.join(' ') + trailing;
}

function applyNoOrphans(root = document) {
  const selectors = 'h1, h2, h3, h4, p, [data-i18n], [data-i18n-html]';
  const elements = root === document
    ? document.querySelectorAll(selectors)
    : (root.matches && root.matches(selectors) ? [root] : []);

  elements.forEach(el => {
    if (el.closest('nav, button, a.whitespace-nowrap, .leaflet-control')) return;
    if (el.matches('h1, .font-moontime, .whitespace-nowrap') || el.querySelector('.whitespace-nowrap')) return;

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let lastTextNode = null;
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        lastTextNode = node;
      }
    }
    if (!lastTextNode) return;

    // Normalize any previously added NBSP at the final boundary before re-applying
    const normalized = lastTextNode.nodeValue.replace(/\u00A0([^\s\u00A0]+)$/, ' $1');
    // For multi-node elements, check total visible word count of the element
    const totalWords = (el.textContent || '').trim().split(/\s+/).length;
    if (totalWords < 3) return;

    const idx = normalized.lastIndexOf(' ');
    if (idx > 0) {
      const lastWord = normalized.slice(idx + 1).trim();
      const before = normalized.slice(0, idx);
      const prevSpace = before.lastIndexOf(' ');
      const prevWord = prevSpace >= 0 ? before.slice(prevSpace + 1) : before.trim();
      if ((prevWord.length + 1 + lastWord.length) <= 24) {
        lastTextNode.nodeValue = before + '\u00A0' + normalized.slice(idx + 1);
      }
    }
  });
}

function setLanguage(lang, persist = true) {
  if (!translations[lang]) return;
  currentLang = lang;
  if (persist) localStorage.setItem('wedding_lang', lang);
  document.documentElement.lang = lang;
  document.title = t('pageTitle');

  const rsvpIframe = document.getElementById('rsvp-form-iframe');
  if (rsvpIframe) {
    const formUrl = RSVP_FORMS[lang] || RSVP_FORMS.en;
    if (rsvpIframe.getAttribute('src') !== formUrl) {
      rsvpIframe.setAttribute('src', formUrl);
    }
  }

  document.querySelectorAll('.lang-current-flag').forEach(el => {
    el.innerHTML = LANG_FLAGS[lang] || LANG_FLAGS.it;
  });
  document.querySelectorAll('.lang-current-code').forEach(el => {
    el.textContent = lang.toUpperCase();
  });

  document.querySelectorAll('[data-lang-option]').forEach(opt => {
    const active = opt.getAttribute('data-lang-option') === lang;
    opt.classList.toggle('font-semibold', active);
    opt.classList.toggle('text-[#445332]', active);
    opt.classList.toggle('bg-[#445332]/10', active);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });

  applyNoOrphans(document);
  renderCarousel();
  renderParkingList();
  refreshMapTranslations();
  closeLangMenu();
}

function refreshMapTranslations() {
  if (typeof venueMarkers !== 'undefined') {
    venueMarkers.forEach(({ marker, venue }) => {
      marker.setPopupContent(buildVenuePopup(venue));
    });
  }
  if (typeof accommodationMarkers !== 'undefined') {
    accommodationMarkers.forEach((marker, idx) => {
      if (accommodations[idx]) {
        marker.setPopupContent(buildAccommodationPopup(accommodations[idx]));
      }
    });
  }
  const recenterBtn = document.querySelector('.leaflet-recenter-btn');
  if (recenterBtn) {
    recenterBtn.title = t('mapRecenterAria');
    recenterBtn.setAttribute('aria-label', t('mapRecenterAria'));
    const labelSpan = recenterBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = t('mapRecenter');
  }
}

document.addEventListener('click', event => {
  if (!event.target.closest('.lang-switcher')) {
    closeLangMenu();
  }
});

const ICS_FILES = {
  it: 'matrimonio-maria-miraxh.ics',
  en: 'wedding-maria-miraxh-en.ics',
  sq: 'dasma-maria-miraxh-sq.ics',
  de: 'hochzeit-maria-miraxh-de.ics'
};

function addToCalendarAuto() {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isIOS) {
    if (window.location.protocol === 'file:') {
      const blob = new Blob([buildWeddingIcs()], { type: 'text/calendar;charset=utf-8' });
      window.location.href = URL.createObjectURL(blob);
    } else {
      window.location.href = ICS_FILES[currentLang] || ICS_FILES.it;
    }
  } else {
    const title = encodeURIComponent(t('calTitle'));
    const details = encodeURIComponent(
      `11:15 - ${t('ceremonyTitle')}\nChiesa di San Francesco, Piazza Nicolò Mauruzi, Tolentino (MC)\n\n13:30 - ${t('receptionTitle')}\nCasolare dei Segreti, Contrada San Lorenzo, 28, Treia (MC)`
    );
    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270501/20270502&location=Chiesa+di+San+Francesco%2C+Piazza+Nicol%C3%B2+Mauruzi%2C+Tolentino+(MC)&details=${details}`;
    window.open(googleUrl, '_blank', 'noopener,noreferrer');
  }
}

function buildWeddingIcs() {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Maria e Miraxh//Matrimonio 2027//IT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:matrimonio-maria-miraxh-20270501@wedding',
    'DTSTAMP:20261204T100000Z',
    'DTSTART;VALUE=DATE:20270501',
    'DTEND;VALUE=DATE:20270502',
    `SUMMARY:${t('calTitle')}`,
    `DESCRIPTION:11:15 - ${t('ceremonyTitle')}\\nChiesa di San Francesco\\, Piazza Nicolò Mauruzi\\, Tolentino (MC)\\n\\n13:30 - ${t('receptionTitle')}\\nCasolare dei Segreti\\, Contrada San Lorenzo\\, 28\\, Treia (MC)`,
    'LOCATION:Chiesa di San Francesco\\, Piazza Nicolò Mauruzi\\, Tolentino (MC)',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

function copyField(btn, value) {
  const onSuccess = () => {
    const copyIcon = btn.querySelector('.copy-icon');
    const copiedIcon = btn.querySelector('.copied-icon');
    if (copyIcon) copyIcon.classList.add('hidden');
    if (copiedIcon) copiedIcon.classList.remove('hidden');
    btn.classList.add('border-[#445332]', 'bg-[#FCF4E1]');

    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      if (copyIcon) copyIcon.classList.remove('hidden');
      if (copiedIcon) copiedIcon.classList.add('hidden');
      btn.classList.remove('border-[#445332]', 'bg-[#FCF4E1]');
    }, 2000);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(value).then(onSuccess).catch(() => fallbackCopy(value, onSuccess));
  } else {
    fallbackCopy(value, onSuccess);
  }
}

function fallbackCopy(value, onSuccess) {
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    onSuccess();
  } catch (_) {
    alert(value);
  } finally {
    document.body.removeChild(ta);
  }
}

const weddingVenues = [
  {
    name: 'Chiesa di San Francesco',
    subtitle: 'Cerimonia · Ore 11:15',
    lat: 43.20926,
    lng: 13.28414,
    url: 'https://maps.google.com/?q=Chiesa+di+San+Francesco+Piazza+Nicolo+Mauruzi+Tolentino+MC'
  },
  {
    name: 'Casolare dei Segreti',
    subtitle: 'Ricevimento · Ore 13:00',
    lat: 43.31558,
    lng: 13.25377,
    url: 'https://maps.google.com/?q=Casolare+dei+Segreti+Contrada+San+Lorenzo+28+Treia+MC'
  }
];

const accommodations = [
  {
    name: 'Casa Polly - DH Villas',
    type: 'Hotel 4 stelle',
    address: 'Contrada Morazzano, 72 — Pollenza (MC)',
    category: 'ricevimento',
    categoryLabel: 'Ricevimento',
    lat: 43.26777,
    lng: 13.34779,
    image: 'images/alloggi/casa-polly.jpg',
    mapsUrl: 'https://maps.google.com/?q=Casa+Polly+Contrada+Morazzano+72+Pollenza+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/casa-polly-6.it.html'
  },
  {
    name: 'Agriturismo Pascucci',
    type: 'Hotel 4 stelle',
    address: 'Contrada Pianibianchi, 54/A — Tolentino (MC)',
    category: 'chiesa',
    categoryLabel: 'Chiesa',
    lat: 43.19146,
    lng: 13.27949,
    image: 'images/alloggi/pascucci.jpg',
    websiteUrl: 'https://www.agriturismopascucci.it/',
    mapsUrl: 'https://maps.google.com/?q=Agriturismo+Pascucci+Contrada+Pianibianchi+54%2FA+Tolentino+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/agriturismo-pascucci.it.html'
  },
  {
    name: 'Oltremodo B&B',
    type: 'Bed & breakfast',
    address: 'Contrada Pianibianchi, 11 — Tolentino (MC)',
    category: 'chiesa',
    categoryLabel: 'Chiesa',
    lat: 43.20500,
    lng: 13.28250,
    image: 'images/alloggi/oltremodo.jpg',
    websiteUrl: 'https://www.stayoltremodo.it/',
    mapsUrl: 'https://maps.google.com/?q=Oltremodo+B%26B+Contrada+Pianibianchi+11+Tolentino+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/oltremodo-bed-and-breakfast.it.html'
  },
  {
    name: 'Angelina Urban Lodge',
    type: 'Hotel 3 stelle',
    address: 'Via della Pace, 36 — Tolentino (MC)',
    category: 'chiesa',
    categoryLabel: 'Chiesa',
    lat: 43.21014,
    lng: 13.28480,
    image: 'images/alloggi/angelina.jpg',
    websiteUrl: 'https://www.angelina.it/',
    mapsUrl: 'https://maps.google.com/?q=Angelina+Urban+Lodge+Via+della+Pace+36+Tolentino+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/angelina-urban-lodge.it.html'
  },
  {
    name: 'Il Roccolo Di Valcerasa',
    type: 'Hotel 4 stelle',
    address: 'Contrada Valcerasa, 60 — Treia (MC)',
    category: 'ricevimento',
    categoryLabel: 'Ricevimento',
    lat: 43.29188,
    lng: 13.31215,
    image: 'images/alloggi/roccolo.jpg',
    websiteUrl: 'https://www.roccolocasale.it/',
    mapsUrl: 'https://maps.google.com/?q=Il+Roccolo+Di+Valcerasa+Contrada+Valcerasa+60+Treia+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/il-roccolo-di-valcerasa.it.html'
  },
  {
    name: 'B&B Ardea',
    type: 'Bed & breakfast',
    address: 'Via Antonio Gramsci, 53 — Tolentino (MC)',
    category: 'chiesa',
    categoryLabel: 'Chiesa',
    lat: 43.21146,
    lng: 13.28096,
    image: 'images/alloggi/ardea.jpg',
    mapsUrl: 'https://maps.app.goo.gl/vxFQ6WvY64TZwNjP8',
    bookingUrl: 'https://www.booking.com/hotel/it/ardea-bed-amp-breakfast.it.html'
  },
  {
    name: 'Il Villino',
    type: 'Country house',
    address: 'Contrada San Carlo, 29 — Treia (MC)',
    category: 'ricevimento',
    categoryLabel: 'Ricevimento',
    lat: 43.31704,
    lng: 13.28254,
    image: 'images/alloggi/villino.jpg',
    websiteUrl: 'https://www.ilvillinoristorante.it/',
    mapsUrl: 'https://maps.google.com/?q=Il+Villino+Contrada+San+Carlo+29+Treia+MC'
  },
  {
    name: 'OH! Hostel San Lorenzo',
    type: 'Hostel',
    address: 'Contrada San Lorenzo, 13 — Treia (MC)',
    category: 'ricevimento',
    categoryLabel: 'Ricevimento',
    lat: 43.31625,
    lng: 13.24490,
    image: 'images/alloggi/oh-hostel.jpg',
    websiteUrl: 'https://ohsanlorenzo.it/',
    mapsUrl: 'https://maps.app.goo.gl/a34h2AY92APjH2988',
    bookingUrl: 'https://www.booking.com/hotel/it/oh-outdoor-hostel-san-lorenzo.it.html'
  },
  {
    name: 'Interno Marche',
    type: 'Hotel 4 stelle',
    address: 'Viale Cesare Battisti, 15 — Tolentino (MC)',
    category: 'chiesa',
    categoryLabel: 'Chiesa',
    lat: 43.21108,
    lng: 13.28653,
    image: 'images/alloggi/interno-marche.jpg',
    websiteUrl: 'https://internomarche.it/',
    mapsUrl: 'https://maps.google.com/?q=Interno+Marche+Viale+Cesare+Battisti+15+Tolentino+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/interno-marche-design-experience.it.html'
  }
];

let mapInstance = null;
let initialBounds = null;
const accommodationMarkers = [];
const venueMarkers = [];

function createPinIcon(isVenue) {
  const color = isVenue ? '#C46630' : '#445332';
  const size = isVenue ? [34, 44] : [28, 36];
  const anchor = isVenue ? [17, 44] : [14, 36];
  const innerCircle = isVenue
    ? '<circle cx="12" cy="11" r="4" fill="#FFFFFF"/>'
    : '<circle cx="12" cy="11" r="3.5" fill="#F9F8F4"/>';

  return L.divIcon({
    className: 'custom-map-pin',
    iconSize: size,
    iconAnchor: anchor,
    popupAnchor: [0, -size[1] + 4],
    html: `<svg width="${size[0]}" height="${size[1]}" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">
      <path d="M12 0C5.373 0 0 5.373 0 12C0 20.25 12 32 12 32C12 32 24 20.25 24 12C24 5.373 18.627 0 12 0Z" fill="${color}"/>
      ${innerCircle}
    </svg>`
  });
}

function buildAccommodationActions(item, isPopup) {
  const sizeClass = isPopup ? 'text-[13px] py-2.5 sm:py-2 px-2.5' : 'text-sm py-3.5 sm:py-2.5 px-3';
  const links = [];
  const primaryUrl = item.websiteUrl || item.bookingUrl;
  const primaryLabel = item.websiteUrl ? t('website') : 'Booking';

  if (primaryUrl) {
    links.push(`
      <a href="${primaryUrl}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center bg-[#445332] hover:bg-[#354127] !text-white border border-[#445332] font-sans font-medium tracking-wide rounded-full transition flex items-center justify-center whitespace-nowrap ${sizeClass}">
        <span class="text-white">${primaryLabel}</span>
      </a>
    `);
  }

  if (item.mapsUrl) {
    const isOnlyMaps = !primaryUrl;
    const mapsClasses = isOnlyMaps
      ? 'bg-[#445332] hover:bg-[#354127] !text-white border-[#445332]'
      : 'bg-[#FFFFFF] hover:bg-[#F9F8F4] !text-[#87442C] border-[#87442C]/25';
    const mapsTextClass = isOnlyMaps ? 'text-white' : 'text-[#87442C]';
    links.push(`
      <a href="${item.mapsUrl}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center ${mapsClasses} border font-sans font-medium tracking-wide rounded-full transition flex items-center justify-center whitespace-nowrap ${sizeClass}">
        <span class="${mapsTextClass}">Google Maps</span>
      </a>
    `);
  }

  const gridCols = links.length > 1 ? 'grid-cols-2' : 'grid-cols-1';
  const gapClass = isPopup ? 'gap-2' : 'gap-2.5';
  return `<div class="grid ${gridCols} ${gapClass}">${links.join('')}</div>`;
}

function buildAccommodationPopup(item) {
  return `
    <div class="font-sans">
      <div class="w-full h-36 overflow-hidden bg-[#445332]/10">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" loading="lazy">
      </div>
      <div class="p-4">
        <div class="mb-2.5">
          <span class="text-[15px] font-medium text-[#445332] border border-[#445332]/30 rounded-md px-2.5 py-0.5 inline-block">${t('types')[item.type] || item.type}</span>
        </div>
        <h3 class="font-serif text-xl text-[#445332] font-medium leading-snug mb-1.5">${item.name}</h3>
        <p class="text-[15px] text-gray-600 font-light leading-snug mb-3">${item.address}</p>
        ${buildAccommodationActions(item, true)}
      </div>
    </div>
  `;
}

function buildVenuePopup(venue) {
  const subtitle = venue.subtitle.includes('Celebrazione') ? t('ceremonyTitle') : t('receptionTitle');
  return `
    <div class="p-4 font-sans">
      <span class="text-[15px] font-medium text-[#C46630] border border-[#C46630]/30 rounded-md px-2.5 py-0.5 inline-block mb-2">${subtitle}</span>
      <h3 class="font-serif text-xl text-[#445332] font-medium leading-snug mb-3">${venue.name}</h3>
      <a href="${venue.url}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center bg-[#445332] hover:bg-[#354127] text-white border border-[#445332] font-sans font-medium tracking-wide rounded-lg text-sm py-2.5 sm:py-2 px-3 transition flex items-center justify-center space-x-1.5">
        <span class="text-white">${t('mapOpenMaps')}</span>
      </a>
    </div>
  `;
}

function renderCarousel() {
  const carousel = document.getElementById('alloggi-carousel');
  if (!carousel) return;

  carousel.innerHTML = accommodations.map((item, idx) => `
    <div onclick="focusAccommodation(${idx}, event)" class="snap-start shrink-0 w-[290px] sm:w-[320px] bg-[#F9F8F4] border border-[#445332]/15 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#445332] hover:shadow-md transition cursor-pointer group">
      <div>
        <div class="w-full h-44 overflow-hidden bg-[#445332]/10">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" loading="lazy">
        </div>
        <div class="p-5 pb-0">
          <div class="mb-3">
            <span class="text-[15px] font-medium text-[#445332] border border-[#445332]/30 rounded-md px-2.5 py-0.5 inline-block">${t('types')[item.type] || item.type}</span>
          </div>
          <h3 class="font-serif text-2xl text-[#445332] font-medium mb-1.5 group-hover:text-gold-dark transition">${item.name}</h3>
          <p class="text-[15px] text-gray-600 font-light leading-snug mb-4">${item.address}</p>
        </div>
      </div>
      <div class="p-5 pt-0">
        ${buildAccommodationActions(item, false)}
      </div>
    </div>
  `).join('');
}

function focusAccommodation(index, event) {
  if (event && event.target.closest('a')) return;
  const marker = accommodationMarkers[index];
  const item = accommodations[index];
  if (!mapInstance || !marker || !item) return;

  mapInstance.setView([item.lat, item.lng], 14, { animate: true });
  marker.openPopup();
}

function scrollCarousel(direction) {
  const carousel = document.getElementById('alloggi-carousel');
  if (!carousel) return;
  carousel.scrollBy({ left: direction * 340, behavior: 'smooth' });
}

function resetMapView() {
  if (!mapInstance || !initialBounds) return;
  mapInstance.closePopup();
  mapInstance.fitBounds(initialBounds, { padding: [50, 50], maxZoom: 13, animate: true });
}

function addRecenterControl() {
  const RecenterControl = L.Control.extend({
    options: { position: 'bottomright' },
    onAdd: function () {
      const btn = L.DomUtil.create('button', 'leaflet-recenter-btn');
      btn.type = 'button';
      btn.title = t('mapRecenterAria');
      btn.setAttribute('aria-label', t('mapRecenterAria'));
      btn.innerHTML = `
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8a4 4 0 100 8 4 4 0 000-8zm0-5v3m0 12v3m9-9h-3M6 12H3"/>
        </svg>
        <span>${t('mapRecenter')}</span>
      `;
      L.DomEvent.disableClickPropagation(btn);
      L.DomEvent.on(btn, 'click', resetMapView);
      return btn;
    }
  });
  mapInstance.addControl(new RecenterControl());
}

function initAccommodationsMap() {
  renderCarousel();

  const mapEl = document.getElementById('alloggi-map');
  if (!mapEl || typeof L === 'undefined') return;

  mapInstance = L.map('alloggi-map', {
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=cb1_5ip0_1_afac55e382769422b5a92837', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(mapInstance);

  const bounds = [];

  // Church & venue pins (distinct terracotta pin)
  const venueIcon = createPinIcon(true);
  weddingVenues.forEach(venue => {
    const marker = L.marker([venue.lat, venue.lng], { icon: venueIcon, zIndexOffset: 500 })
      .bindPopup(buildVenuePopup(venue))
      .addTo(mapInstance);
    venueMarkers.push({ marker, venue });
    bounds.push([venue.lat, venue.lng]);
  });

  // Accommodation pins (uniform forest green pin)
  const stayIcon = createPinIcon(false);
  accommodations.forEach(item => {
    const marker = L.marker([item.lat, item.lng], { icon: stayIcon })
      .bindPopup(buildAccommodationPopup(item), { maxWidth: 290 })
      .addTo(mapInstance);
    accommodationMarkers.push(marker);
    bounds.push([item.lat, item.lng]);
  });

  if (bounds.length > 0) {
    initialBounds = bounds;
    mapInstance.fitBounds(initialBounds, { padding: [50, 50], maxZoom: 13 });
  }

  addRecenterControl();
}

function initNavbarRsvpVisibility() {
  const heroCta = document.getElementById('hero-rsvp-cta');
  const navCta = document.getElementById('nav-rsvp-cta');
  const navPill = document.getElementById('navbar-pill');
  if (!heroCta || !navCta || !navPill) return;

  const updateNavCta = () => {
    const isDesktop = window.innerWidth >= 768;
    const passed = isDesktop || heroCta.getBoundingClientRect().bottom <= 72;
    if (passed) {
      navPill.classList.remove('gap-0');
      navPill.classList.add('gap-4', 'md:gap-8');
      navCta.classList.remove('max-w-0', 'px-0', 'border-0', 'overflow-hidden', 'opacity-0', 'pointer-events-none');
      navCta.classList.add('max-w-[240px]', 'px-5', 'border', 'border-[#445332]', 'opacity-100', 'pointer-events-auto');
    } else {
      navPill.classList.add('gap-0');
      navPill.classList.remove('gap-4', 'md:gap-8');
      navCta.classList.add('max-w-0', 'px-0', 'border-0', 'overflow-hidden', 'opacity-0', 'pointer-events-none');
      navCta.classList.remove('max-w-[240px]', 'px-5', 'border', 'border-[#445332]', 'opacity-100', 'pointer-events-auto');
    }
  };

  window.addEventListener('scroll', updateNavCta, { passive: true });
  window.addEventListener('resize', updateNavCta, { passive: true });
  updateNavCta();
}

const churchParkings = [
  {
    name: 'Piazza Nicolò Mauruzi',
    distance: 'Davanti alla chiesa (~50 m · 1 min a piedi)',
    mapsUrl: 'https://maps.google.com/?q=Piazza+Nicolo+Mauruzi+Tolentino+MC'
  },
  {
    name: 'Piazza Martiri di Montalto',
    distance: '~140 m · 2 min a piedi',
    mapsUrl: 'https://maps.google.com/?q=Piazza+Martiri+di+Montalto+Tolentino+MC'
  },
  {
    name: 'Piazze Marcorelli – Mazzini',
    distance: '~170 m · 2 min a piedi',
    mapsUrl: 'https://maps.google.com/?q=Piazza+Giuseppe+Mazzini+Tolentino+MC'
  },
  {
    name: 'Parcheggio Viale Fabio Filzi',
    distance: '~250 m · 3 min a piedi · Ascensore diretto fino in prossimità della chiesa · Molto probabile trovare posto',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.207729,13.282709'
  },
  {
    name: 'Piazza dell\'Unità',
    distance: '~300 m · 4 min a piedi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.21164,13.28498'
  }
];

function renderParkingList() {
  const listEl = document.getElementById('parking-list');
  if (!listEl) return;

  listEl.innerHTML = churchParkings.map((parking, idx) => `
    <div class="bg-[#F9F8F4] border border-[#445332]/15 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h4 class="font-serif text-lg text-[#445332] font-medium leading-snug">${parking.name}</h4>
        <p class="text-[14px] text-gray-600 font-light mt-0.5">${(t('parkingDistances') && t('parkingDistances')[idx]) || parking.distance}</p>
      </div>
      <a href="${parking.mapsUrl}" target="_blank" rel="noopener noreferrer"
         class="inline-flex items-center justify-center bg-[#FFFFFF] hover:bg-[#F9F8F4] text-[#87442C] border border-[#87442C]/25 font-sans text-[13px] font-medium tracking-wide rounded-full px-4 py-3 sm:py-2 whitespace-nowrap transition shrink-0">
        Google Maps
      </a>
    </div>
  `).join('');
}

function openParkingModal() {
  const modal = document.getElementById('parking-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeParkingModal() {
  const modal = document.getElementById('parking-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function handleParkingBackdropClick(event) {
  if (event.target && event.target.id === 'parking-modal') {
    closeParkingModal();
  }
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeParkingModal();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initAccommodationsMap();
  initNavbarRsvpVisibility();
  setLanguage(currentLang, false);
});
