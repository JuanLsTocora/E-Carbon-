/**
 * E+Carbón Presentation App - Core Controller
 * Handles mockup switching, device simulation, interactive widgets, and WhatsApp generators
 */

// Phone numbers
const PHONE_MAIN = '573187655512';
const PHONE_SECONDARY = '573228972181';

// State
let currentMockup = 'opt1'; // 'opt1' | 'opt2' | 'opt3'
let currentDevice = 'desktop'; // 'desktop' | 'laptop' | 'tablet' | 'mobile'

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initMockupSwitcher();
  initDeviceSwitcher();
  initPitchModal();
  initMockup1Calculator();
  initMockup2Interactions();
  initMockup3Simulator();
  checkUrlHash();
});

/* ==========================================================
   1. MOCKUP SWITCHER & PERSISTENCE
   ========================================================== */
function initMockupSwitcher() {
  const pills = document.querySelectorAll('.mockup-pill-btn');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const target = pill.getAttribute('data-mockup');
      switchMockup(target);
    });
  });
}

function switchMockup(mockupId) {
  currentMockup = mockupId;

  // Update pills UI
  document.querySelectorAll('.mockup-pill-btn').forEach(btn => {
    if (btn.getAttribute('data-mockup') === mockupId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Switch container display with smooth animation
  const containers = document.querySelectorAll('.mockup-container');
  containers.forEach(cont => {
    if (cont.id === `mockup-${mockupId}`) {
      cont.classList.add('active-mockup');
    } else {
      cont.classList.remove('active-mockup');
    }
  });

  // Update URL hash
  const hashMap = {
    'opt1': 'eco-organico',
    'opt2': 'maestro-parrillero',
    'opt3': 'corporativo-b2b'
  };
  window.location.hash = hashMap[mockupId] || 'eco-organico';

  // Update Floating WhatsApp button
  updateFloatingWhatsApp(mockupId);

  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkUrlHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'maestro-parrillero' || hash === 'opt2') {
    switchMockup('opt2');
  } else if (hash === 'corporativo-b2b' || hash === 'opt3') {
    switchMockup('opt3');
  } else {
    switchMockup('opt1');
  }
}

function updateFloatingWhatsApp(mockupId) {
  const trigger = document.getElementById('floatingWhatsAppTrigger');
  if (!trigger) return;

  let text = 'Pedir por WhatsApp';
  let message = 'Hola E+Carbón, quiero más información sobre sus briquetas ecológicas de cascarilla de arroz.';

  if (mockupId === 'opt1') {
    text = 'Pedir Asado en Casa (+57 318 765 5512)';
    message = 'Hola E+Carbón, vi la propuesta Eco-Hogares y quiero pedir carbón ecológico de cascarilla de arroz para mi asado familiar.';
  } else if (mockupId === 'opt2') {
    text = 'Cotizar Parrillero / Restaurante';
    message = 'Hola E+Carbón, soy parrillero / restaurante en Villavicencio y quiero cotizar briquetas de alto rendimiento térmico.';
  } else if (mockupId === 'opt3') {
    text = 'Contacto Distribución B2B (318 765 5512)';
    message = 'Hola Gerencia Comercial E+Carbón, tengo un supermercado / negocio en el Meta y deseo información para ser distribuidor autorizado con exhibidor.';
  }

  trigger.querySelector('.wa-label').textContent = text;
  trigger.href = `https://wa.me/${PHONE_MAIN}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================
   2. DEVICE VIEWPORT SIMULATOR
   ========================================================== */
function initDeviceSwitcher() {
  const deviceBtns = document.querySelectorAll('.device-btn');
  const wrapper = document.getElementById('viewportWrapper');

  deviceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-device');
      currentDevice = mode;

      deviceBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      wrapper.className = `viewport-wrapper mode-${mode}`;
    });
  });
}

/* ==========================================================
   3. PITCH MODAL FOR BUSINESS OWNER
   ========================================================== */
function initPitchModal() {
  const openBtn = document.getElementById('openPitchBtn');
  const closeBtn = document.getElementById('closePitchBtn');
  const modal = document.getElementById('pitchModal');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('open');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }
}

/* ==========================================================
   4. MOCKUP 1: ASADO SOSTENIBLE CALCULATOR
   ========================================================== */
function initMockup1Calculator() {
  const peopleRange = document.getElementById('m1PeopleRange');
  const hoursRange = document.getElementById('m1HoursRange');
  const peopleVal = document.getElementById('m1PeopleVal');
  const hoursVal = document.getElementById('m1HoursVal');
  const bagsResult = document.getElementById('m1BagsResult');
  const treesSaved = document.getElementById('m1TreesSaved');
  const smokeReduced = document.getElementById('m1SmokeReduced');
  const calcOrderBtn = document.getElementById('m1CalcOrderBtn');

  if (!peopleRange || !hoursRange) return;

  function updateCalc() {
    const people = parseInt(peopleRange.value, 10);
    const hours = parseFloat(hoursRange.value);

    peopleVal.textContent = `${people} personas`;
    hoursVal.textContent = `${hours} horas`;

    // Formula: 1 bolsa rinde aprox 8 personas para 3 horas
    const factor = (people / 8) * (hours / 3);
    const bags = Math.max(1, Math.ceil(factor));

    bagsResult.textContent = `${bags} ${bags === 1 ? 'Bolsa' : 'Bolsas'}`;
    treesSaved.textContent = `${(bags * 6.5).toFixed(1)} kg leña`;
    smokeReduced.textContent = `${bags * 3.5} horas sin humo`;

    if (calcOrderBtn) {
      const msg = `Hola E+Carbón, calculé mi asado para ${people} personas (${hours}h) y necesito ${bags} bolsa(s) kraft de carbón ecológico en Villavicencio.`;
      calcOrderBtn.href = `https://wa.me/${PHONE_MAIN}?text=${encodeURIComponent(msg)}`;
    }
  }

  peopleRange.addEventListener('input', updateCalc);
  hoursRange.addEventListener('input', updateCalc);
  updateCalc();
}

/* ==========================================================
   5. MOCKUP 2: MAESTRO PARRILLERO INTERACTIONS
   ========================================================== */
function initMockup2Interactions() {
  // Pack selection
  const packs = document.querySelectorAll('.m2-pack-card');
  const orderCta = document.getElementById('m2OrderCtaBtn');

  packs.forEach(pack => {
    pack.addEventListener('click', () => {
      packs.forEach(p => p.classList.remove('selected'));
      pack.classList.add('selected');

      const packName = pack.getAttribute('data-pack-name');
      const packQty = pack.getAttribute('data-pack-qty');

      if (orderCta) {
        const msg = `Hola E+Carbón, soy asador en Villavicencio y quiero pedir el pack: ${packName} (${packQty}) con envío directo.`;
        orderCta.href = `https://wa.me/${PHONE_MAIN}?text=${encodeURIComponent(msg)}`;
      }
    });
  });
}

/* ==========================================================
   6. MOCKUP 3: B2B DISTRIBUTOR SIMULATOR
   ========================================================== */
function initMockup3Simulator() {
  const storeType = document.getElementById('m3StoreType');
  const volumeRange = document.getElementById('m3VolumeRange');
  const volumeVal = document.getElementById('m3VolumeVal');
  const profitResult = document.getElementById('m3ProfitResult');
  const marginResult = document.getElementById('m3MarginResult');
  const b2bWhatsappBtn = document.getElementById('m3B2BWhatsappBtn');

  if (!volumeRange || !volumeVal) return;

  function updateB2BSimulator() {
    const bags = parseInt(volumeRange.value, 10);
    const type = storeType ? storeType.value : 'Supermercado';
    volumeVal.textContent = `${bags} bolsas / mes`;

    // Assumptions:
    // Retail price: ~COP 14,000 / bag
    // Wholesale price: ~COP 9,500 / bag
    // Profit per bag: ~COP 4,500 (~32% - 35% margin)
    const profitPerBag = 4500;
    const monthlyProfitCOP = bags * profitPerBag;

    if (profitResult) {
      profitResult.textContent = `$${monthlyProfitCOP.toLocaleString('es-CO')} COP`;
    }
    if (marginResult) {
      marginResult.textContent = `35.2% Margen Bruto`;
    }

    if (b2bWhatsappBtn) {
      const msg = `Hola Gerencia Comercial E+Carbón, represento a un canal (${type}) en el Meta y calculé una rotación de ${bags} bolsas/mes. Deseo recibir la propuesta con exhibidor propio.`;
      b2bWhatsappBtn.href = `https://wa.me/${PHONE_MAIN}?text=${encodeURIComponent(msg)}`;
    }
  }

  if (storeType) storeType.addEventListener('change', updateB2BSimulator);
  volumeRange.addEventListener('input', updateB2BSimulator);
  updateB2BSimulator();
}
