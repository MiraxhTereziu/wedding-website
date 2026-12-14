function addToCalendarAuto() {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isIOS) {
    if (window.location.protocol === 'file:') {
      const blob = new Blob([buildWeddingIcs()], { type: 'text/calendar;charset=utf-8' });
      window.location.href = URL.createObjectURL(blob);
    } else {
      window.location.href = 'matrimonio-maria-miraxh.ics';
    }
  } else {
    const googleUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Matrimonio+Maria+e+Miraxh&dates=20270501T091500Z/20270501T213000Z&location=Chiesa+di+San+Francesco%2C+Piazza+Nicol%C3%B2+Mauruzi%2C+Tolentino+(MC)&details=11%3A15+-+Celebrazione+del+matrimonio%0AChiesa+di+San+Francesco%2C+Piazza+Nicol%C3%B2+Mauruzi%2C+Tolentino+(MC)%0A%0A13%3A00+-+Inizio+ricevimento%0ACasolare+dei+segreti%2C+Contrada+San+Lorenzo%2C+28%2C+Treia+(MC)';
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
    'DTSTART:20270501T091500Z',
    'DTEND:20270501T213000Z',
    'SUMMARY:Matrimonio Maria e Miraxh',
    'DESCRIPTION:11:15 - Celebrazione del matrimonio\\nChiesa di San Francesco\\, Piazza Nicolò Mauruzi\\, Tolentino (MC)\\n\\n13:00 - Inizio ricevimento\\nCasolare dei segreti\\, Contrada San Lorenzo\\, 28\\, Treia (MC)',
    'LOCATION:Chiesa di San Francesco\\, Piazza Nicolò Mauruzi\\, Tolentino (MC)',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

function copyIBAN() {
  const ibanText = document.getElementById('iban-text').innerText.trim();
  navigator.clipboard.writeText(ibanText).then(() => {
    const feedback = document.getElementById('copy-feedback');
    const copyText = document.getElementById('copy-text');

    copyText.innerText = 'Copiato!';
    feedback.classList.remove('opacity-0');

    setTimeout(() => {
      copyText.innerText = 'Copia Iban';
      feedback.classList.add('opacity-0');
    }, 2500);
  }).catch(() => {
    alert('IBAN: ' + ibanText);
  });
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
    name: 'Casolare dei segreti',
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
    mapsUrl: 'https://maps.google.com/?q=Interno+Marche+Viale+Cesare+Battisti+15+Tolentino+MC',
    bookingUrl: 'https://www.booking.com/hotel/it/interno-marche-design-experience.it.html'
  }
];

let mapInstance = null;
let initialBounds = null;
const accommodationMarkers = [];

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

  if (item.bookingUrl) {
    links.push(`
      <a href="${item.bookingUrl}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center bg-[#445332] hover:bg-[#354127] !text-white border border-[#445332] font-sans font-medium tracking-wide rounded-full transition flex items-center justify-center whitespace-nowrap ${sizeClass}">
        <span class="text-white">Booking</span>
      </a>
    `);
  }

  if (item.mapsUrl) {
    links.push(`
      <a href="${item.mapsUrl}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center bg-[#FFFFFF] hover:bg-[#F9F8F4] !text-[#87442C] border border-[#87442C]/25 font-sans font-medium tracking-wide rounded-full transition flex items-center justify-center whitespace-nowrap ${sizeClass}">
        <span class="text-[#87442C]">Google Maps</span>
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
          <span class="text-[15px] font-medium text-[#445332] border border-[#445332]/30 rounded-md px-2.5 py-0.5 inline-block">${item.type}</span>
        </div>
        <h3 class="font-serif text-xl text-[#445332] font-medium leading-snug mb-1.5">${item.name}</h3>
        <p class="text-[15px] text-gray-600 font-light leading-snug mb-3">${item.address}</p>
        ${buildAccommodationActions(item, true)}
      </div>
    </div>
  `;
}

function buildVenuePopup(venue) {
  return `
    <div class="p-4 font-sans">
      <span class="text-[15px] font-medium text-[#C46630] border border-[#C46630]/30 rounded-md px-2.5 py-0.5 inline-block mb-2">${venue.subtitle}</span>
      <h3 class="font-serif text-xl text-[#445332] font-medium leading-snug mb-3">${venue.name}</h3>
      <a href="${venue.url}" target="_blank" rel="noopener noreferrer"
         class="w-full text-center bg-[#445332] hover:bg-[#354127] text-white border border-[#445332] font-sans font-medium tracking-wide rounded-lg text-sm py-2.5 sm:py-2 px-3 transition flex items-center justify-center space-x-1.5">
        <span class="text-white">Apri su Google Maps</span>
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
            <span class="text-[15px] font-medium text-[#445332] border border-[#445332]/30 rounded-md px-2.5 py-0.5 inline-block">${item.type}</span>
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
      btn.title = 'Centra mappa';
      btn.setAttribute('aria-label', 'Centra mappa');
      btn.innerHTML = `
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8a4 4 0 100 8 4 4 0 000-8zm0-5v3m0 12v3m9-9h-3M6 12H3"/>
        </svg>
        <span>Centra</span>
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
    L.marker([venue.lat, venue.lng], { icon: venueIcon, zIndexOffset: 500 })
      .bindPopup(buildVenuePopup(venue))
      .addTo(mapInstance);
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
    distance: '~250 m · 3 min a piedi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.207729,13.282709'
  },
  {
    name: 'Piazza San Vincenzo Maria Strambi',
    distance: '~260 m · 3 min a piedi',
    mapsUrl: 'https://goo.gl/maps/s9ReU6G2huKKxbPt5'
  },
  {
    name: 'Piazza dell\'Unità',
    distance: '~300 m · 4 min a piedi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.21164,13.28498'
  },
  {
    name: 'Parcheggio Multipiano Foro Boario',
    distance: '~450 m · 5 min a piedi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.207154,13.287396'
  },
  {
    name: 'Parcheggio Area "Formaggino" (Via Flaminia)',
    distance: '~500 m · 6 min a piedi',
    mapsUrl: 'https://maps.app.goo.gl/Pn5vHJq4SHDjPwD76'
  }
];

function renderParkingList() {
  const listEl = document.getElementById('parking-list');
  if (!listEl) return;

  listEl.innerHTML = churchParkings.map(parking => `
    <div class="bg-[#F9F8F4] border border-[#445332]/15 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h4 class="font-serif text-lg text-[#445332] font-medium leading-snug">${parking.name}</h4>
        <p class="text-[14px] text-gray-600 font-light mt-0.5">${parking.distance}</p>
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
  renderParkingList();
  initAccommodationsMap();
  initNavbarRsvpVisibility();
});
