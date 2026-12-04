(() => {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('site-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const langBtns = Array.from(document.querySelectorAll('[data-lang]'));
  let siteLinks = {};

  const i18n = {
    id: {
      'skip': 'Langsung ke konten',
      'nav.products': 'Produk',
      'nav.features': 'Keunggulan',
      'nav.contact': 'Kontak',
      'nav.aria': 'Navigasi utama',
      'menu.open': 'Buka menu',
      'menu.close': 'Tutup menu',
      'lang.aria': 'Pilih bahasa',
      'hero.kicker': 'AKSESORIS MOTOR',
      'hero.title1': 'SIAP BERKENDARA.',
      'hero.title2': 'SIAP ADVENTURE.',
      'hero.lead': 'Perlengkapan motor fungsional untuk harian, touring, sampai adventure. Desain tangguh, material tahan cuaca, siap menemani setiap perjalanan.',
      'hero.trust1': 'Produk di katalog',
      'hero.trust2val': 'Siap',
      'hero.trust2': 'Harian, touring & adventure',
      'hero.trust3': 'Respon WhatsApp',
      'hero.alt': 'Pengendara BMW GS adventure di jalan pegunungan',
      'cta.whatsapp': 'Chat WhatsApp',
      'cta.shopee': 'Beli di Shopee',
      'cta.tokopedia': 'Beli di Tokopedia',
      'cta.order': 'Pesan',
      'cta.ask': 'Tanya',
      'price.ask': 'Hubungi Admin',
      'products.kicker': 'PRODUK UNGGULAN',
      'products.title': 'Pilih gear<br>untuk perjalananmu.',
      'products.desc': 'Perlengkapan pilihan yang siap dipakai harian, touring, maupun adventure. Harga tertera, tinggal pilih dan pesan.',
      'products.tabAll': 'Semua',
      'products.tabLights': 'Lampu',
      'products.tabPannier': 'Pannier',
      'products.tabAccessories': 'Aksesoris',
      'products.catalog': 'Lihat katalog lengkap di marketplace',
      'om.dx.top': 'Top box aluminium 2mm, waterproof, quick release 5 detik, Uni-Key. Tersedia 30L/40L/50L. Free backrest & internal LED light.',
      'om.dx.side': 'Side box aluminium 2mm, waterproof, quick release 5 detik, Anti Collision System, Uni-Key. 35L, free internal LED light.',
      'om.dp.top': 'Top box aluminium 2mm, waterproof, quick release 5 detik, Uni-Key. Tersedia 30L/40L. Free backrest & internal LED light.',
      'om.ex2': 'Box 6061 aluminium 2mm, double waterproof sealed, ACS, MOLLE panel, Uni-Key. Top box 38L & side box cutoff 40L.',
      'om.fog5': 'Low 80W / High 160W, DRL 10W, 6000K, 10-60V DC, IP67, aluminium alloy. Termasuk dimmer, harness, switch, cover.',
      'om.r70': '70W, 7 LED Osram USA, 10.000+ lumen/lampu, diameter 110mm, body CNC. Wiring OM007, adjustable bracket OMB02.',
      'om.pivot': 'Full APE Billet T5 6061 Aluminium, full adjustable maju mundur, plug n play 22/28/31,8mm handlebar.',
      'om.jack': 'Alat angkat roda belakang motor besar untuk perawatan, seperti chainlube atau tambal ban. Ada pelindung karet.',
      'om.straps': 'Panjang 22 inch (57.6 cm), all-purpose utility strap, quick+secure locking, strong aluminum buckle, strap cap.',
      'om.dx.cutoff': 'Side box cutoff aluminium 2mm, waterproof, quick release 5 detik, Uni-Key, anti collision system. Tersedia 35L/42L.',
      'om.dp.side': 'Side box aluminium 2mm, waterproof, quick release 5 detik, Uni-Key, anti collision system. Kapasitas 35L.',
      'om.dp.cutoff': 'Side box cutoff aluminium 2mm, waterproof, quick release 5 detik, Uni-Key, anti collision system. Kapasitas 35L.',
      'om.fog7': 'TIR projector lens, beam hingga 450m, lebar 30m, DRL, housing 6063 aluminium, IP68, lifespan 50.000 jam.',
      'om.fog8': 'Low 80W / High 160W, DRL 10W, 6000K, 10-60V DC, IP67, aluminium alloy. Termasuk dimmer, harness, switch, cover.',
      'om.r30': '30W (rata-rata 27W), 3 LED Osram USA, diameter 60mm, body CNC, 12V. Wiring OM002 standby/flashing.',
      'om.r60': '60W, 6000+ lumen/lampu, diameter 90mm, body die-cast. OM007 dimmer/strobo/pass beam/horn, bracket OMB02.',
      'om.x40': '40W (rata-rata 38W), 4 LED Osram USA, 4500+ lumen/lampu, body CNC. Dimmer/strobo/pass beam/horn, 12-15V.',
      'om.x70': '70W (rata-rata 68W), 7 LED Osram USA, 7500+ lumen/lampu, diameter 110mm, body CNC. OM007, bracket OMB02.',
      'om.pivot1': 'Full APE Billet T5 6061 Aluminium, adjustable maju mundur, plug n play 22/28/31,8mm. Warna Black/Silver/Blue/Yellow/Red/Green.',
      'om.canbus': 'Kabel set relay untuk BMW, plug and play, kontrol lampu via switch motor. Support BMW 750/850/1200/1250.',
      'om.bracket': 'Bracket lampu clamp crashbar untuk motor gede, tanpa modifikasi permanen. Material logam kokoh, finishing presisi.',
      'g1.desc': 'Lampu pod motor 160W (80W/lampu), 17.600 lumen, IP68, aluminium 6053-T5. Mode RLC4-2: lampu jauh kuning/putih. Garansi 1 tahun.',
      'g2.desc': 'Lampu pod motor 84W (42W/lampu), 8.820 lumen, IP68, aluminium 6053-T5. Mode RLC3: kecerahan 5–100%, mode bergantian/strobo. Garansi 1 tahun.',
      'g3.desc': 'Lampu pod motor 76W (38W/lampu), 7.980 lumen, IP68, aluminium 6053-T5. Mode RLC4: 20/60/100%, tombol lewat 100%. Garansi 1 tahun.',
      'g4.desc': 'Lampu pod motor 110W (55W/lampu), 11.550 lumen, IP68, aluminium 6053-T5. Mode RLC4: 20/60/100%, tombol lewat 100%. Garansi 1 tahun.',
      'g5.desc': 'Lampu pod motor 150W (75W/lampu), 15.750 lumen, IP68, aluminium CNC 6063. Mode RLC3: kecerahan 5–100%, bergantian/strobo. Garansi 1 tahun.',
      'g6.desc': 'Lampu pod motor 100W (50W/lampu), 11.000 lumen, IP68, aluminum alloy. Mode RLC3: kecerahan 5–100%, bergantian/strobo. Garansi 1 tahun.',
      'g7.desc': 'Lampu tembak 170W (85W/lampu), 17.850 lumen, IP68, aluminium CNC 6063. Mode RLC4: passing 100%, mode 20/60/100%. Garansi 1 tahun.',
      'g8.desc': 'Lampu tembak 140W, 14.700 lumen, IP68, aluminum alloy. Mode RLC4: passing 100%, mode 20/60/100%. Garansi 1 tahun.',
      'slider.prev': 'Foto sebelumnya',
      'slider.next': 'Foto berikutnya',
      'features.kicker': 'KENAPA YOGAS BIKERSHOP',
      'features.title': 'Untuk rider<br>sejati.',
      'f1.title': 'Tahan Cuaca',
      'f1.desc': 'Material dipilih untuk menghadapi panas, hujan, dan pemakaian harian. Perlengkapan tetap siap saat kondisi berubah.',
      'f2.title': 'Desain Fungsional',
      'f2.desc': 'Setiap detail dibuat untuk memudahkan pengendara: akses cepat, pemasangan praktis, dan bentuk yang tidak mengganggu.',
      'f3.title': 'Harian, Touring & Adventure',
      'f3.desc': 'Cocok untuk komuter kota, perjalanan jauh, sampai adventure. Satu gear, banyak kebutuhan, tetap nyaman dipakai.',
      'contact.kicker': 'ORDER & KONTAK',
      'contact.title': 'Siap upgrade<br>perlengkapan motor?',
      'contact.lead': 'Tanya stok, detail produk, atau langsung order lewat channel yang paling nyaman buat kamu.',
      'contact.response': 'Respons',
      'contact.responseVal': 'Chat cepat via WhatsApp',
      'footer.tagline': 'Aksesoris motor harian, touring & adventure.',
      'meta.title': 'YOGAS BIKERSHOP - Aksesoris Motor Touring & Harian',
      'meta.desc': 'Yogas Bikershop menyediakan aksesoris motor touring dan harian. Tas, holder, dan perlengkapan fungsional. Pesan via WhatsApp, Shopee, atau Tokopedia.',
      'wa.general': 'Halo Yogas Bikershop, saya ingin tanya produk.',
      'wa.omdxtop': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura X Top Box (30L/40L/50L).',
      'wa.omdxside': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Dura X Side Box.',
      'wa.omdptop': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura Pro Top Box (30L/40L).',
      'wa.omex2': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Enduro Xplore II (Top Box 38L / Side Box Cutoff 40L).',
      'wa.omfog5': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Fogmaster 5 LEDs.',
      'wa.omr70': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Spotlight R70.',
      'wa.ompivot': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Pivot Riser V2.',
      'wa.omjack': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Pocket Jack Stand (V1/V2).',
      'wa.omstrap': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Utility Strap.',
      'wa.omdxcut': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura X Side Box Cutoff (35L/40L).',
      'wa.omdpside': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Dura Pro Side Box.',
      'wa.omdpcut': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Dura Pro Side Box Cutoff.',
      'wa.omfog7': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Fogmaster 7 LEDs.',
      'wa.omfog8': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Fogmaster II 8 LEDs.',
      'wa.omr30': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Spotlight R30.',
      'wa.omr60': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Spotlight R60.',
      'wa.omx40': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Spotlight X40.',
      'wa.omx70': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Spotlight X70.',
      'wa.ompivot1': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Pivot Riser.',
      'wa.omcanbus': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Can Bus BMW.',
      'wa.ombracket': 'Halo Yogas Bikershop, saya ingin tanya Omegamoto Bracket Lampu Clamp Crashbar.',
      'wa.g1': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-G1.',
      'wa.g2': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-X1-2.',
      'wa.g3': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-X3.',
      'wa.g4': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-X4 Combo.',
      'wa.g5': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-X5 PRO Combo.',
      'wa.g6': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-X7 PRO Combo.',
      'wa.g7': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-F5.',
      'wa.g8': 'Halo Yogas Bikershop, saya ingin tanya produk Gold Runway GR-F7.'
    },
    en: {
      'skip': 'Skip to content',
      'nav.products': 'Products',
      'nav.features': 'Why Us',
      'nav.contact': 'Contact',
      'nav.aria': 'Main navigation',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'lang.aria': 'Language switch',
      'hero.kicker': 'MOTORCYCLE GEAR',
      'hero.title1': 'READY TO RIDE.',
      'hero.title2': 'READY FOR ADVENTURE.',
      'hero.lead': 'Functional motorcycle gear for daily rides, touring, and adventure. Tough design, weather-ready materials, built for every journey.',
      'hero.trust1': 'Products in catalog',
      'hero.trust2val': 'Ready',
      'hero.trust2': 'Daily, touring & adventure',
      'hero.trust3': 'WhatsApp response',
      'hero.alt': 'Rider on a BMW GS adventure bike on a mountain road',
      'cta.whatsapp': 'Chat on WhatsApp',
      'cta.shopee': 'Shop on Shopee',
      'cta.tokopedia': 'Shop on Tokopedia',
      'cta.order': 'Order',
      'cta.ask': 'Ask',
      'price.ask': 'Contact Admin',
      'products.kicker': 'FEATURED PRODUCTS',
      'products.title': 'Pick the gear<br>for your ride.',
      'products.desc': 'Selected gear ready for daily commuting, touring, or adventure. Prices are shown, just pick and order.',
      'products.tabAll': 'All',
      'products.tabLights': 'Lights',
      'products.tabPannier': 'Pannier',
      'products.tabAccessories': 'Accessories',
      'products.catalog': 'Browse the full catalog on marketplace',
      'om.dx.top': '2mm aluminum top box, waterproof, 5-second quick release, Uni-Key. Available in 30L/40L/50L. Free backrest & internal LED light.',
      'om.dx.side': '2mm aluminum side box, waterproof, 5-second quick release, Anti Collision System, Uni-Key. 35L, free internal LED light.',
      'om.dp.top': '2mm aluminum top box, waterproof, 5-second quick release, Uni-Key. Available in 30L/40L. Free backrest & internal LED light.',
      'om.ex2': '6061 2mm aluminum box, double waterproof sealed, ACS, MOLLE panel, Uni-Key. 38L top box & 40L cutoff side box.',
      'om.fog5': 'Low 80W / High 160W, DRL 10W, 6000K, 10-60V DC, IP67, aluminum alloy. Includes dimmer, harness, switch, covers.',
      'om.r70': '70W, 7 Osram USA LEDs, 10,000+ lumens/light, 110mm diameter, CNC body. OM007 wiring, OMB02 adjustable bracket.',
      'om.pivot': 'Full APE Billet T5 6061 aluminum, fully adjustable forward/back, plug n play 22/28/31.8mm handlebars.',
      'om.jack': 'Rear wheel lift tool for big bikes for maintenance like chain lube or tire patching. Includes rubber pad.',
      'om.straps': '22 inch (57.6 cm) all-purpose utility strap, quick+secure locking, strong aluminum buckle, strap cap.',
      'om.dx.cutoff': '2mm aluminum cutoff side box, waterproof, 5-second quick release, Uni-Key, anti collision system. Available in 35L/42L.',
      'om.dp.side': '2mm aluminum side box, waterproof, 5-second quick release, Uni-Key, anti collision system. 35L capacity.',
      'om.dp.cutoff': '2mm aluminum cutoff side box, waterproof, 5-second quick release, Uni-Key, anti collision system. 35L capacity.',
      'om.fog7': 'TIR projector lens, beam up to 450m, 30m width, DRL, 6063 aluminum housing, IP68, 50,000-hour lifespan.',
      'om.fog8': 'Low 80W / High 160W, DRL 10W, 6000K, 10-60V DC, IP67, aluminum alloy. Includes dimmer, harness, switch, covers.',
      'om.r30': '30W (avg 27W), 3 Osram USA LEDs, 60mm diameter, CNC body, 12V. OM002 standby/flashing wiring.',
      'om.r60': '60W, 6,000+ lumens/light, 90mm diameter, die-cast body. OM007 dimmer/strobe/pass beam/horn, OMB02 bracket.',
      'om.x40': '40W (avg 38W), 4 Osram USA LEDs, 4,500+ lumens/light, CNC body. Dimmer/strobe/pass beam/horn, 12-15V.',
      'om.x70': '70W (avg 68W), 7 Osram USA LEDs, 7,500+ lumens/light, 110mm diameter, CNC body. OM007, OMB02 bracket.',
      'om.pivot1': 'Full APE Billet T5 6061 aluminum, adjustable forward/back, plug n play 22/28/31.8mm. Colors: Black/Silver/Blue/Yellow/Red/Green.',
      'om.canbus': 'Relay cable set for BMW, plug and play, control lights via bike switch. Supports BMW 750/850/1200/1250.',
      'om.bracket': 'Clamp crashbar lamp bracket for big bikes, no permanent modification. Solid metal, precision finish.',
      'g1.desc': '160W motorcycle pod light (80W/light), 17,600 lumens, IP68, 6053-T5 aluminum. RLC4-2 modes: yellow/white high beam. 1-year warranty.',
      'g2.desc': '84W motorcycle pod light (42W/light), 8,820 lumens, IP68, 6053-T5 aluminum. RLC3 modes: 5–100% dimming, alternating/strobe. 1-year warranty.',
      'g3.desc': '76W motorcycle pod light (38W/light), 7,980 lumens, IP68, 6053-T5 aluminum. RLC4 modes: 20/60/100%, pass 100%. 1-year warranty.',
      'g4.desc': '110W motorcycle pod light (55W/light), 11,550 lumens, IP68, 6053-T5 aluminum. RLC4 modes: 20/60/100%, pass 100%. 1-year warranty.',
      'g5.desc': '150W motorcycle pod light (75W/light), 15,750 lumens, IP68, CNC 6063 aluminum. RLC3 modes: 5–100% dimming, alternating/strobe. 1-year warranty.',
      'g6.desc': '100W motorcycle pod light (50W/light), 11,000 lumens, IP68, aluminum alloy. RLC3 modes: 5–100% dimming, alternating/strobe. 1-year warranty.',
      'g7.desc': '170W auxiliary light (85W/light), 17,850 lumens, IP68, CNC 6063 aluminum. RLC4: passing 100%, modes 20/60/100%. 1-year warranty.',
      'g8.desc': '140W auxiliary light, 14,700 lumens, IP68, aluminum alloy. RLC4: passing 100%, modes 20/60/100%. 1-year warranty.',
      'slider.prev': 'Previous photo',
      'slider.next': 'Next photo',
      'features.kicker': 'WHY YOGAS BIKERSHOP',
      'features.title': 'Built for<br>real riders.',
      'f1.title': 'Weather Ready',
      'f1.desc': 'Materials chosen to handle heat, rain, and daily use. Your gear stays ready when conditions change.',
      'f2.title': 'Functional Design',
      'f2.desc': 'Every detail is made for riders: quick access, practical mounting, and a shape that stays out of the way.',
      'f3.title': 'Daily, Touring & Adventure',
      'f3.desc': 'From city commutes to long-distance rides and adventure. One gear setup, many needs, comfortable to use.',
      'contact.kicker': 'ORDER & CONTACT',
      'contact.title': 'Ready to upgrade<br>your ride gear?',
      'contact.lead': 'Ask about stock, product details, or order directly through the channel that works best for you.',
      'contact.response': 'Response',
      'contact.responseVal': 'Fast replies via WhatsApp',
      'footer.tagline': 'Motorcycle gear for daily, touring & adventure.',
      'meta.title': 'YOGAS BIKERSHOP - Motorcycle Gear for Daily & Touring',
      'meta.desc': 'Yogas Bikershop provides functional motorcycle gear for daily rides and touring. Bags, holders, and essentials. Order via WhatsApp, Shopee, or Tokopedia.',
      'wa.general': 'Hi Yogas Bikershop, I would like to ask about your products.',
      'wa.omdxtop': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura X Top Box.',
      'wa.omdxside': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura X Side Box.',
      'wa.omdptop': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura Pro Top Box.',
      'wa.omex2': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Enduro Xplore II.',
      'wa.omfog5': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Fogmaster 5 LEDs.',
      'wa.omr70': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Spotlight R70.',
      'wa.ompivot': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Pivot Riser V2.',
      'wa.omjack': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Pocket Jack Stand.',
      'wa.omstrap': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Utility Strap.',
      'wa.omdxcut': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura X Side Box Cutoff.',
      'wa.omdpside': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura Pro Side Box.',
      'wa.omdpcut': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Dura Pro Side Box Cutoff.',
      'wa.omfog7': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Fogmaster 7 LEDs.',
      'wa.omfog8': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Fogmaster II 8 LEDs.',
      'wa.omr30': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Spotlight R30.',
      'wa.omr60': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Spotlight R60.',
      'wa.omx40': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Spotlight X40.',
      'wa.omx70': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Spotlight X70.',
      'wa.ompivot1': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Pivot Riser.',
      'wa.omcanbus': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Can Bus BMW.',
      'wa.ombracket': 'Hi Yogas Bikershop, I would like to ask about the Omegamoto Clamp Crashbar Lamp Bracket.',
      'wa.g1': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-G1.',
      'wa.g2': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-X1-2.',
      'wa.g3': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-X3.',
      'wa.g4': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-X4 Combo.',
      'wa.g5': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-X5 PRO Combo.',
      'wa.g6': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-X7 PRO Combo.',
      'wa.g7': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-F5.',
      'wa.g8': 'Hi Yogas Bikershop, I would like to ask about the Gold Runway GR-F7.'
    }
  };

  const getInitialLang = () => {
    try {
      const saved = localStorage.getItem('yogasbikershop-lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {}
    return (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'id';
  };

  let currentLang = getInitialLang();

  const t = (key) => (i18n[currentLang] && i18n[currentLang][key]) || i18n.id[key] || '';

  const updateWhatsAppLinks = () => {
    const base = siteLinks.whatsapp || 'https://wa.me/6285777999060';
    const match = base.match(/(\d{8,})/);
    const number = match ? match[1] : '6285777999060';
    const baseUrl = `https://wa.me/${number}`;
    document.querySelectorAll('[data-wa]').forEach((a) => {
      const key = `wa.${a.getAttribute('data-wa')}`;
      const msg = t(key);
      a.setAttribute('href', msg ? `${baseUrl}?text=${encodeURIComponent(msg)}` : baseUrl);
    });
  };

  const fetchJson = async (url) => {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${url} returned ${response.status}`);
    return response.json();
  };

  const setText = (el, value) => {
    if (el && value != null) el.textContent = value;
  };

  const applySiteLinks = () => {
    document.querySelectorAll('[data-site-link]').forEach((anchor) => {
      if (anchor.hasAttribute('data-wa')) return;
      const url = siteLinks[anchor.getAttribute('data-site-link')];
      if (url) anchor.setAttribute('href', url);
    });
    document.querySelectorAll('[data-site-link-text]').forEach((el) => {
      const value = siteLinks[el.getAttribute('data-site-link-text')];
      if (value) el.textContent = value;
    });
  };

  const applyHero = (hero) => {
    if (!hero) return;
    const pairs = [
      ['hero.kicker', 'kicker'],
      ['hero.title1', 'title1'],
      ['hero.title2', 'title2'],
      ['hero.lead', 'lead'],
      ['hero.alt', 'alt'],
    ];
    pairs.forEach(([key, field]) => {
      i18n.id[key] = hero[`${field}_id`] || i18n.id[key];
      i18n.en[key] = hero[`${field}_en`] || i18n.en[key];
    });
    const img = document.querySelector('.hero-image-wrap img');
    if (img && hero.image) img.setAttribute('src', hero.image);
  };

  const productMessage = (product, lang) => {
    const saved = lang === 'en' ? product.waMessage_en : product.waMessage_id;
    if (saved) return saved;
    const variants = (product.priceRows || []).map((row) => row.label).filter(Boolean);
    const suffix = variants.length ? ` (${variants.join(' / ')})` : '';
    return lang === 'en'
      ? `Hi Yogas Bikershop, I would like to ask about the ${product.name}${suffix}.`
      : `Halo Yogas Bikershop, saya ingin tanya produk ${product.name}${suffix}.`;
  };

  const renderProduct = (card, product) => {
    card.setAttribute('data-product', product.id);
    card.setAttribute('data-category', product.category);
    setText(card.querySelector('.product-tag'), product.badge);
    setText(card.querySelector('.product-cat'), product.categoryLabel);
    setText(card.querySelector('h3'), product.name);

    const desc = card.querySelector('.product-desc');
    if (desc) {
      const key = desc.getAttribute('data-i18n') || `cms.${product.id}.desc`;
      desc.setAttribute('data-i18n', key);
      i18n.id[key] = product.description_id || '';
      i18n.en[key] = product.description_en || '';
      desc.textContent = i18n[currentLang][key] || i18n.id[key] || '';
    }

    const specs = card.querySelector('.product-specs');
    if (specs) {
      specs.textContent = '';
      (product.specs || []).forEach((spec) => {
        const span = document.createElement('span');
        span.textContent = spec;
        specs.appendChild(span);
      });
    }

    const track = card.querySelector('.slider-track');
    if (track) {
      track.textContent = '';
      (product.images || []).forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = 'slider-slide' + (index === 0 ? ' is-active' : '');
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt || product.name;
        if (image.width) img.width = image.width;
        if (image.height) img.height = image.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        slide.appendChild(img);
        track.appendChild(slide);
      });
      const dots = card.querySelector('.slider-dots');
      if (dots) {
        dots.textContent = '';
        (product.images || []).forEach((_, index) => {
          const dot = document.createElement('span');
          dot.className = 'slider-dot' + (index === 0 ? ' is-active' : '');
          dots.appendChild(dot);
        });
      }
    }

    const bottom = card.querySelector('.product-bottom');
    if (bottom) {
      const oldPrice = bottom.querySelector('.price');
      const oldList = bottom.querySelector('.price-list');
      if (product.priceRows && product.priceRows.length) {
        if (oldPrice) oldPrice.remove();
        let list = oldList;
        if (!list) {
          list = document.createElement('div');
          list.className = 'price-list';
          bottom.insertBefore(list, bottom.firstChild);
        }
        list.textContent = '';
        product.priceRows.forEach((row) => {
          const rowEl = document.createElement('div');
          rowEl.className = 'price-row';
          const label = document.createElement('span');
          label.className = 'price-label';
          label.textContent = row.label;
          const value = document.createElement('span');
          value.className = 'price-value';
          value.textContent = row.value;
          rowEl.append(label, value);
          list.appendChild(rowEl);
        });
        bottom.classList.add('has-price-list');
      } else {
        if (oldList) oldList.remove();
        let price = oldPrice;
        if (!price) {
          price = document.createElement('span');
          price.className = 'price';
          bottom.insertBefore(price, bottom.firstChild);
        }
        price.textContent = product.price || t('price.ask');
        bottom.classList.remove('has-price-list');
      }
    }

    const wa = card.querySelector('[data-wa]');
    if (wa) {
      const waKey = product.waKey || product.id;
      wa.setAttribute('data-wa', waKey);
      i18n.id[`wa.${waKey}`] = productMessage(product, 'id');
      i18n.en[`wa.${waKey}`] = productMessage(product, 'en');
    }
    card.hidden = false;
  };

  const loadContent = async () => {
    const [site, productsData] = await Promise.all([
      fetchJson('content/site.json').catch(() => null),
      fetchJson('content/products.json').catch(() => null),
    ]);

    if (site) {
      siteLinks = site.links || {};
      applyHero(site.hero);
      if (site.brand) {
        i18n.id['footer.tagline'] = site.brand.footerTagline_id || i18n.id['footer.tagline'];
        i18n.en['footer.tagline'] = site.brand.footerTagline_en || i18n.en['footer.tagline'];
      }
      applySiteLinks();
    }

    if (productsData) {
      const items = (productsData.items || [])
        .filter((product) => product.visible !== false)
        .sort((a, b) => (Number(a.order) || 9999) - (Number(b.order) || 9999));
      const grid = document.querySelector('.product-grid');
      const template = document.querySelector('.product-card');
      const existing = new Map(
        Array.from(document.querySelectorAll('.product-card[data-product]'))
          .map((card) => [card.getAttribute('data-product'), card]),
      );

      items.forEach((product) => {
        let card = existing.get(product.id);
        if (!card && template) {
          card = template.cloneNode(true);
          card.className = 'product-card reveal';
          card.removeAttribute('data-product');
        }
        if (!card || !grid) return;
        renderProduct(card, product);
        grid.appendChild(card);
      });

      const keep = new Set(items.map((product) => product.id));
      document.querySelectorAll('.product-card[data-product]').forEach((card) => {
        if (!keep.has(card.getAttribute('data-product'))) card.remove();
      });

      const count = document.getElementById('product-count');
      if (count) count.textContent = String(items.length);
    }
  };

  const applyLang = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      const val = t(key);
      if (val) el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (val) el.setAttribute('aria-label', val);
    });

    if (nav) nav.setAttribute('aria-label', t('nav.aria'));
    const langSwitch = document.querySelector('.lang-switch');
    if (langSwitch) langSwitch.setAttribute('aria-label', t('lang.aria'));

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (menuBtn) {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', open ? t('menu.close') : t('menu.open'));
    }

    updateWhatsAppLinks();
    try { localStorage.setItem('yogasbikershop-lang', currentLang); } catch (_) {}
  };

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  const start = () => {
  // Product tabs
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn[data-filter]'));
  const productCards = Array.from(document.querySelectorAll('.product-card[data-category]'));
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      productCards.forEach((card) => {
        const show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !show;
      });
    });
  });

  // Product image sliders
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll('.slider-slide'));
    const dots = Array.from(slider.querySelectorAll('.slider-dot'));
    const prev = slider.querySelector('.slider-prev');
    const next = slider.querySelector('.slider-next');
    if (slides.length < 2) return;
    let index = 0;
    const render = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, si) => s.classList.toggle('is-active', si === index));
      dots.forEach((d, di) => d.classList.toggle('is-active', di === index));
    };
    prev && prev.addEventListener('click', (e) => { e.preventDefault(); render(index - 1); });
    next && next.addEventListener('click', (e) => { e.preventDefault(); render(index + 1); });
    dots.forEach((d, di) => d.addEventListener('click', () => render(di)));
  });

  // Header scroll
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav
  const closeNav = () => {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', t('menu.open'));
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? t('menu.open') : t('menu.close'));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target) && !e.target.closest('.lang-switch')) closeNav();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 860) closeNav(); });
  }

  // Reveal
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Year
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(currentLang);
  };

  loadContent().finally(start);
})();
