/* BUENAGUA MOVIL - Sistema de Gestión de Botellones por InnovaTech */

const ICONS = {
  dropLogo: `
    <svg width="28" height="30" viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 2C16 2 4 15.2 4 23.2C4 29.7 9.4 34.5 16 34.5C22.6 34.5 28 29.7 28 23.2C28 15.2 16 2 16 2Z" fill="#009FE3"/>
      <path d="M16 2C16 2 28 15.2 28 23.2C28 29.7 22.6 34.5 16 34.5V2Z" fill="#026AA7"/>
      <path d="M11 26L16 14L21 26M12.8 22.5H19.2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  calendar: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>`,
  search: `
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
      <circle cx="11" cy="11" r="7"/>
      <line x1="20" y1="20" x2="16.5" y2="16.5"/>
    </svg>`,
  pin: `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>`,
  warningAmber: `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#D97706">
      <path d="M12 2L1 21h22L12 2zm-1 7h2v5h-2V9zm0 7h2v2h-2v-2z"/>
    </svg>`,
  bottleYellow: `
    <svg width="14" height="16" viewBox="0 0 20 24" fill="none" stroke="#B45309" stroke-width="2">
      <rect x="7" y="1" width="6" height="3" rx="1"/>
      <path d="M6 6h8l2 4v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10l2-4z"/>
      <line x1="6" y1="13" x2="14" y2="13"/>
    </svg>`,
  coinsWatermark: `
    <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="10" cy="7" rx="6" ry="2.5"/>
      <path d="M4 7v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/>
      <path d="M4 11v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/>
      <circle cx="17" cy="15" r="4.5"/>
    </svg>`,
  bottleWatermark: `
    <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">
      <rect x="9" y="2" width="6" height="2.5" rx="1"/>
      <path d="M8 5.5h8l2 3.5v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9l2-3.5z"/>
    </svg>`,
  peopleWatermark: `
    <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="9" cy="8" r="3.5"/>
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5H3z"/>
      <circle cx="16.5" cy="9.5" r="2.5"/>
      <path d="M15.5 14.5c2.8.3 4.5 1.8 4.5 4.5h-3.5"/>
    </svg>`,
  alertWatermark: `
    <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 21h22L12 2zm-1 7h2v5h-2V9zm0 7h2v2h-2v-2z"/>
    </svg>`,
  mail: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#022F56" stroke-width="2">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <polyline points="3 7 12 13 21 7"/>
    </svg>`,
  phone: `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#022F56" stroke-width="2">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z"/>
    </svg>`,
  navHome: (active) => active
    ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L3 10.5V21h6v-6h6v6h6V10.5L12 3z"/></svg>`
    : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3V10.5z"/></svg>`,
  navOrders: (active) => active
    ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h2v2H8V8zm4 0h4v2h-4V8zm-4 4h2v2H8v-2zm4 0h4v2h-4v-2zm-4 4h2v2H8v-2zm4 0h4v2h-4v-2z" fill="#FFFFFF"/></svg>`
    : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="10" y2="8"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="10" y2="12"/><line x1="12" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="10" y2="16"/><line x1="12" y1="16" x2="16" y2="16"/></svg>`,
  navInv: (active) => active
    ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3" width="14" height="18" rx="2"/><rect x="7.5" y="15.5" width="9" height="2.5" rx="1" fill="#FFFFFF"/></svg>`
    : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><line x1="6" y1="16" x2="18" y2="16"/></svg>`,
  navMore: () => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
  moreClientes: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3" width="15" height="18" rx="2"/><circle cx="12.5" cy="9.5" r="2.2" fill="#FFFFFF"/><path d="M8.5 16c0-2 1.8-3.2 4-3.2s4 1.2 4 3.2H8.5z" fill="#FFFFFF"/><line x1="3" y1="7" x2="5" y2="7" stroke="currentColor" stroke-width="2"/><line x1="3" y1="12" x2="5" y2="12" stroke="currentColor" stroke-width="2"/><line x1="3" y1="17" x2="5" y2="17" stroke="currentColor" stroke-width="2"/></svg>`,
  moreReposicion: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4-4h10l4 4v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8zm3.5-2L5 7.5h14L17.5 6h-11zM9 11v2h6v-2H9z"/></svg>`,
  moreStats: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 10 9 5 14 9 20 3"/><line x1="5" y1="20" x2="5" y2="15"/><line x1="10" y1="20" x2="10" y2="13"/><line x1="15" y1="20" x2="15" y2="15"/><line x1="20" y1="20" x2="20" y2="10"/></svg>`,
  moreConfig: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.4-2.5 1a7.4 7.4 0 0 0-1.7-1l-.4-2.6h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.4L4.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.4 2.5-1a7.4 7.4 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.4L19.4 13zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>`,
  pdfIcon: `<svg width="20" height="22" viewBox="0 0 24 26" fill="none"><path d="M4 2h10l6 6v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#FFFFFF"/><path d="M14 2v6h6" fill="#CBD5E1"/><text x="4" y="21" font-size="7" font-weight="900" fill="#022F56">PDF</text></svg>`,
  logoutIcon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
};

function createDefaultState() {
  return {
    currentUser: null,
    todayDate: '07/12/2026',
    invDate: '09/12/2026',
    settings: {
      min20L: 20,
      minVacios: 30,
      topePrestamo: 15,
      ivaRate: 0.15
    },
    users: [
      {
        id: 'u1',
        username: 'Fabian',
        displayName: 'Fabián',
        shortRole: 'Admin',
        role: 'Administrador',
        roleFull: 'Administrador Principal',
        status: 'Activo',
        password: '******',
        email: 'fabian@buenagua.com',
        phone: '0991234567',
        plant: 'Planta Principal - Quito',
        permissions: [
          'Ventas y Facturación',
          'Inventario y Conteos',
          'Clientes y Reposición',
          'Tarifas y Reportes',
          'Ver Estadísticas'
        ]
      },
      {
        id: 'u2',
        username: 'Diego',
        displayName: 'Diego',
        shortRole: 'Planta',
        role: 'Trabajador Planta',
        roleFull: 'Trabajador de Planta',
        status: 'Activo',
        password: '******',
        email: 'diego@buenagua.com',
        phone: '0997654321',
        plant: 'Planta Principal - Quito',
        permissions: [
          'Ventas y Pedidos',
          'Inventario y Conteos',
          'Recepción de Reposición'
        ]
      }
    ],
    products: [
      {
        id: 'alcalina20',
        name: 'Botellón 20L\nAgua Alcalina',
        flatName: 'Botellón 20L Agua Alcalina',
        shortName: 'Botellones Alcalina',
        publicPrice: 3.00,
        distPrice: 2.20,
        envasePrice: 6.00,
        hasEnvaseCheck: true,
        is20L: true,
        location: 'Bodega Principal',
        stockSystem: 140,
        physicalCount: 140
      },
      {
        id: 'purificada20',
        name: 'Botellón 20L\nAgua Purificada',
        flatName: 'Botellón 20L Agua Purificada',
        shortName: 'Botellones Purificada',
        publicPrice: 2.50,
        distPrice: 1.75,
        envasePrice: 6.00,
        hasEnvaseCheck: true,
        is20L: true,
        location: 'Bodega Principal',
        stockSystem: 15,
        physicalCount: 15
      },
      {
        id: 'litro1',
        name: 'Presentación 1 Litro',
        flatName: 'Presentación 1 Litro',
        shortName: 'Presentación 1 Litro',
        publicPrice: 1.00,
        distPrice: 0.75,
        envasePrice: 0,
        hasEnvaseCheck: false,
        is20L: false,
        location: 'Bodega Principal',
        stockSystem: 320,
        physicalCount: 315
      },
      {
        id: 'galon1',
        name: 'Presentación 1 Galón',
        flatName: 'Presentación 1 Galón',
        shortName: 'Presentación 1 Galón',
        publicPrice: 3.00,
        distPrice: 2.25,
        envasePrice: 0,
        hasEnvaseCheck: false,
        is20L: false,
        location: 'Bodega Principal',
        stockSystem: 95,
        physicalCount: 97
      }
    ],
    sectors: [
      { id: 's1', name: 'Bodega Principal', stockSystem: 180, physicalCount: 175 },
      { id: 's2', name: 'Zona de Lavado', stockSystem: 320, physicalCount: 315 },
      { id: 's3', name: 'Punto de Carga', stockSystem: 280, physicalCount: 280 },
      { id: 's4', name: 'Ruta de Reparto', stockSystem: 60, physicalCount: 62 }
    ],
    clients: [
      {
        id: 'c1',
        name: 'Andrés Gómez (Dist. Norte)',
        type: 'Distribuidor',
        ruc: '0923456781001',
        phone: '0991234567',
        address: 'Av. Principal y Calle 5, Buena Fe',
        lent: 35,
        histOrders: 48,
        histAmount: 3450.00,
        histBottles: 1150
      },
      {
        id: 'c2',
        name: 'Marta Silva (Dist. Sur)',
        type: 'Distribuidor',
        ruc: '0923456782001',
        phone: '0991234568',
        address: 'Sector Sur, Vía Quevedo Km 2',
        lent: 42,
        histOrders: 42,
        histAmount: 2940.00,
        histBottles: 980
      },
      {
        id: 'c3',
        name: 'Hotel Central (Sonia M.)',
        type: 'Cliente Final',
        ruc: '1723456789001',
        phone: '022345678',
        address: 'Centro Histórico, Calle Bolívar 214',
        lent: 15,
        histOrders: 12,
        histAmount: 420.00,
        histBottles: 140
      },
      {
        id: 'c4',
        name: 'Juan Pérez',
        type: 'Cliente Final',
        ruc: '0918273645',
        phone: '0984512369',
        address: 'Urb. Los Ceibos Mz 4',
        lent: 2,
        histOrders: 5,
        histAmount: 115.00,
        histBottles: 35
      },
      {
        id: 'c5',
        name: 'Distribuidora Agua',
        type: 'Distribuidor',
        ruc: '0992345671001',
        phone: '0993344556',
        address: 'Av. 6 de Diciembre y Patria',
        lent: 18,
        histOrders: 24,
        histAmount: 1620.00,
        histBottles: 540
      },
      {
        id: 'c6',
        name: 'María Gómez',
        type: 'Cliente Final',
        ruc: '1719283746',
        phone: '0981122334',
        address: 'Sector La Carolina',
        lent: 1,
        histOrders: 3,
        histAmount: 45.00,
        histBottles: 15
      }
    ],
    seedTodayBaseline: {
      revenue: 235.00,
      bottles: 73,
      clientsCount: 15
    },
    sales: [
      {
        id: 'FAC-001044',
        clientId: 'c6',
        clientName: 'María Gómez',
        clientRuc: '1719283746',
        clientType: 'Cliente Final',
        time: '01:00 PM',
        date: '07/12/2026',
        year: '2026',
        month: '12',
        summary: '2 Botellones Alcalina',
        units: 2,
        alcalinaUnits: 2,
        purificadaUnits: 0,
        litroUnits: 0,
        galonUnits: 0,
        subtotal: 8.70,
        iva: 1.30,
        total: 10.00,
        paymentMethod: 'Efectivo',
        invoice: true,
        items: [
          { id: 'alcalina20', name: 'Botellón 20L Agua Alcalina', shortName: 'Botellones Alcalina', qty: 2, price: 3.00, subtotal: 6.00, returnedEmpty: true }
        ]
      },
      {
        id: 'FAC-001043',
        clientId: 'c5',
        clientName: 'Distribuidora Agua',
        clientRuc: '0992345671001',
        clientType: 'Distribuidor',
        time: '10:15 AM',
        date: '07/12/2026',
        year: '2026',
        month: '12',
        summary: '40 Botellones Purificada',
        units: 40,
        alcalinaUnits: 0,
        purificadaUnits: 40,
        litroUnits: 0,
        galonUnits: 0,
        subtotal: 156.52,
        iva: 23.48,
        total: 180.00,
        paymentMethod: 'Transferencia',
        invoice: true,
        items: [
          { id: 'purificada20', name: 'Botellón 20L Agua Purificada', shortName: 'Botellones Purificada', qty: 40, price: 1.75, subtotal: 70.00, returnedEmpty: true }
        ]
      },
      {
        id: 'FAC-001042',
        clientId: 'c4',
        clientName: 'Juan Pérez',
        clientRuc: '0918273645',
        clientType: 'Cliente Final',
        time: '09:30 AM',
        date: '07/12/2026',
        year: '2026',
        month: '12',
        summary: '5 Botellones Alcalina',
        units: 5,
        alcalinaUnits: 5,
        purificadaUnits: 0,
        litroUnits: 0,
        galonUnits: 0,
        subtotal: 21.74,
        iva: 3.26,
        total: 25.00,
        paymentMethod: 'Efectivo',
        invoice: true,
        items: [
          { id: 'alcalina20', name: 'Botellón 20L Agua Alcalina', shortName: 'Botellones Alcalina', qty: 5, price: 3.00, subtotal: 15.00, returnedEmpty: true }
        ]
      }
    ],
    statsBaseline: {
      purificadaUnits: 520,
      alcalinaUnits: 300,
      galonUnits: 110,
      litroUnits: 70
    },
    reposicionLogs: []
  };
}

let state = loadAppState();

const ui = {
  screen: state.currentUser ? 'inicio' : 'login',
  history: [],
  moreOpen: false,
  skeletonLoading: false,
  loginUser: 'Fabián',
  loginPass: '123456',
  showLoginPass: false,
  showCurPass: false,
  showNewPass: false,

  order: {
    priceTier: 'Cliente Final',
    quantities: { alcalina20: 2, purificada20: 0, litro1: 5, galon1: 0 },
    returnedEmpty: { alcalina20: true, purificada20: false },
    clientSearch: '',
    selectedClient: { id: 'consumidor', name: 'Consumidor Final', ruc: '9999999999', type: 'Cliente Final' },
    paymentMethod: 'Efectivo',
    generateInvoice: true
  },

  clientSearch: '',
  clientFilter: 'Todos',
  clientShowAll: false,
  editingClientId: null,
  clientReturnToOrder: false,
  clientForm: {
    type: 'Cliente Final',
    name: '',
    ruc: '',
    phone: '',
    address: ''
  },

  invTab: 'Por Producto',
  invSearch: '',

  repo: {
    provider: 'Plásticos del Litoral S.A.',
    containerType: 'Botellón 20L Nuevo',
    qty: 100,
    cost: 450.00,
    allocations: [
      { label: 'Bodega Principal (Planta)', qty: 40 },
      { label: 'Distribuidor Norte (Andrés)', qty: 35 },
      { label: 'Distribuidor Sur (Marta)', qty: 25 }
    ]
  },

  statsYear: '2026',
  statsMonth: 'Todos los Meses',
  statsSector: 'Todos los Sectores'
};

function loadAppState() {
  try {
    let raw = '';
    if (window.BuenaguaNative && typeof window.BuenaguaNative.loadState === 'function') {
      raw = window.BuenaguaNative.loadState();
    }
    if (!raw) {
      raw = localStorage.getItem('buenagua_state_v2') || '';
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.clients) && parsed.statsBaseline) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error loading state:', e);
  }
  return createDefaultState();
}

function saveAppState() {
  try {
    const json = JSON.stringify(state);
    localStorage.setItem('buenagua_state_v2', json);
    if (window.BuenaguaNative && typeof window.BuenaguaNative.saveState === 'function') {
      window.BuenaguaNative.saveState(json);
    }
  } catch (e) {
    console.warn('Error saving state:', e);
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2700);
}

function fmtMoney(n) {
  return '$' + Number(n || 0).toFixed(2);
}

function fmtMoneyComma(n) {
  const parts = Number(n || 0).toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return '$' + parts.join('.');
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getInitials(name) {
  const clean = String(name || '').replace(/\(.*?\)/g, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getCurrentTimeStr() {
  const d = new Date();
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${String(h).padStart(2, '0')}:${m} ${ampm}`;
}

// ===== INPUT MASKS & VALIDATORS (PDF Mobile UX Rules) =====
function formatPhoneMask(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return digits.slice(0, 3) + '-' + digits.slice(3);
  return digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6);
}

function validatePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return { state: 'empty', msg: 'Ejemplo: 099-123-4567' };
  if (digits.length === 9 || digits.length === 10) return { state: 'ok', msg: 'Teléfono válido' };
  return { state: 'err', msg: `Faltan dígitos (${digits.length}/10)` };
}

function validateRuc(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return { state: 'empty', msg: '10 dígitos (Cédula) o 13 dígitos (RUC)' };
  if (digits.length === 10) return { state: 'ok', msg: 'Cédula válida (10 dígitos)' };
  if (digits.length === 13) return { state: 'ok', msg: 'RUC válido (13 dígitos)' };
  return { state: 'err', msg: `Debe tener 10 o 13 dígitos (actual: ${digits.length})` };
}

function validateEmail(raw) {
  const val = String(raw || '').trim();
  if (!val) return { state: 'empty', msg: 'Ingrese un correo electrónico' };
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  return ok
    ? { state: 'ok', msg: 'Correo válido' }
    : { state: 'err', msg: 'Formato inválido (ejemplo: nombre@dominio.com)' };
}

function getTodayMetrics() {
  const todaySales = state.sales.filter(s => s.date === state.todayDate);
  let revenue = state.seedTodayBaseline.revenue;
  let bottles = state.seedTodayBaseline.bottles;

  todaySales.forEach(s => {
    revenue += Number(s.total || 0);
    bottles += Number(s.units || 0);
  });

  const p20 = state.products.filter(p => p.is20L);
  let criticalProd = p20[0];
  p20.forEach(p => {
    if (p.stockSystem < criticalProd.stockSystem) criticalProd = p;
  });

  const sectorDiscrepancies = state.sectors.filter(s => s.physicalCount !== s.stockSystem);
  const prodDiscrepancies = state.products.filter(p => p.physicalCount !== p.stockSystem);

  return {
    revenue,
    bottles,
    clientsCount: state.seedTodayBaseline.clientsCount + todaySales.length,
    criticalProd,
    sectorDiscrepancies,
    prodDiscrepancies,
    todaySales
  };
}

// ===== NAVIGATION & SKELETON TRANSITION =====
function navigateTo(screen, pushHistory = true, withSkeleton = false) {
  if (pushHistory && ui.screen && ui.screen !== screen && ui.screen !== 'login') {
    ui.history.push(ui.screen);
  }
  ui.screen = screen;
  ui.moreOpen = false;
  document.getElementById('more-overlay').classList.add('hidden');

  if (withSkeleton) {
    ui.skeletonLoading = true;
    render();
    setTimeout(() => {
      ui.skeletonLoading = false;
      render();
    }, 170);
  } else {
    ui.skeletonLoading = false;
    render();
  }

  const root = document.getElementById('screen-root');
  if (root) root.scrollTop = 0;
}

function navigateTab(tab) {
  ui.moreOpen = false;
  document.getElementById('more-overlay').classList.add('hidden');
  ui.history = [];
  if (tab === 'inicio') navigateTo('inicio', false);
  else if (tab === 'pedidos') navigateTo('pedido_step1', false);
  else if (tab === 'inventario') navigateTo('inventario', false);
}

function goBack() {
  if (ui.screen === 'pedido_step2') {
    navigateTo('pedido_step1', false);
    return;
  }
  if (ui.screen === 'cliente_form' && ui.clientReturnToOrder) {
    ui.clientReturnToOrder = false;
    navigateTo('pedido_step2', false);
    return;
  }
  if (ui.history.length > 0) {
    const prev = ui.history.pop();
    navigateTo(prev, false);
  } else {
    navigateTo('inicio', false);
  }
}

function toggleMoreMenu() {
  ui.moreOpen = !ui.moreOpen;
  const overlay = document.getElementById('more-overlay');
  if (ui.moreOpen) {
    overlay.classList.remove('hidden');
    updateBottomNavActive('mas');
  } else {
    overlay.classList.add('hidden');
    updateBottomNavActive();
  }
}

function closeMoreMenu() {
  ui.moreOpen = false;
  document.getElementById('more-overlay').classList.add('hidden');
  updateBottomNavActive();
}

function openFromMore(target) {
  closeMoreMenu();
  navigateTo(target, true, target === 'estadisticas');
}

window.handleAndroidBack = function () {
  const modal = document.getElementById('modal-overlay');
  if (!modal.classList.contains('hidden')) {
    closeModal();
    return 'handled';
  }
  if (ui.moreOpen) {
    closeMoreMenu();
    return 'handled';
  }
  if (ui.screen === 'login' || ui.screen === 'inicio') {
    return 'exit';
  }
  goBack();
  return 'handled';
};

function updateBottomNavActive(forceTab = null) {
  const nav = document.getElementById('bottom-nav');
  if (ui.screen === 'login') {
    nav.classList.add('hidden');
    return;
  }
  nav.classList.remove('hidden');

  let activeTab = forceTab;
  if (!activeTab) {
    if (ui.screen === 'inicio') activeTab = 'inicio';
    else if (ui.screen === 'pedido_step1' || ui.screen === 'pedido_step2') activeTab = 'pedidos';
    else if (ui.screen === 'inventario') activeTab = 'inventario';
    else activeTab = 'mas';
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    const tab = btn.getAttribute('data-tab');
    btn.classList.toggle('active', tab === activeTab);
  });

  document.getElementById('nav-icon-inicio').innerHTML = ICONS.navHome(activeTab === 'inicio');
  document.getElementById('nav-icon-pedidos').innerHTML = ICONS.navOrders(activeTab === 'pedidos');
  document.getElementById('nav-icon-inventario').innerHTML = ICONS.navInv(activeTab === 'inventario');
  document.getElementById('nav-icon-mas').innerHTML = ICONS.navMore();
}

// ===== SHARED HEADERS =====
function renderMainHeader() {
  const u = state.currentUser || state.users[0];
  return `
    <header class="topbar">
      <div class="topbar-brand" onclick="navigateTab('inicio')">
        <span class="topbar-drop-logo">${ICONS.dropLogo}</span>
        <span class="topbar-brand-text">BUEN<span>AGUA</span></span>
      </div>
      <button class="topbar-user" onclick="navigateTo('perfil')" aria-label="Abrir perfil de usuario">
        <span class="topbar-avatar">${esc(getInitials(u.displayName).slice(0, 1))}</span>
        <span class="topbar-user-label">${esc(u.displayName)} (${esc(u.shortRole)})</span>
      </button>
    </header>
  `;
}

function renderBackHeader(title, subtitle = '') {
  return `
    <header class="topbar-back">
      <button class="back-btn" onclick="goBack()" aria-label="Volver">&lsaquo;</button>
      <div class="topbar-back-title-wrap">
        <div class="topbar-back-title">${esc(title)}</div>
        ${subtitle ? `<div class="topbar-back-sub">${esc(subtitle)}</div>` : ''}
      </div>
    </header>
  `;
}

function renderSkeletonScreen() {
  return `
    ${renderMainHeader()}
    <div class="skeleton-wrap">
      <div class="skeleton-box" style="height:30px;width:62%;"></div>
      <div class="skeleton-box" style="height:18px;width:44%;margin-bottom:18px;"></div>
      <div class="skeleton-box" style="height:44px;width:100%;"></div>
      <div class="skeleton-box" style="height:180px;width:100%;"></div>
      <div class="skeleton-box" style="height:140px;width:100%;"></div>
    </div>
  `;
}

// ===== SCREEN 1: LOGIN (Figma 1:6) =====
function renderLogin() {
  return `
    <div class="login-page">
      <div class="login-hero">
        <img class="login-logo-img" src="assets/buenagua-logo.png" alt="BuenAgua Logo" />
        <div class="login-illustration">
          <img class="login-ill-checklist" src="assets/icon-checklist.svg" alt="" />
          <img class="login-ill-gallon" src="assets/icon-gallon.svg" alt="" />
        </div>
        <div class="login-tagline">Sistema de Gestión de Botellones por</div>
        <img class="innovatech-logo-img" src="assets/innovatech-logo.png" alt="InnovaTech" />
        <hr class="login-divider" />
      </div>

      <h1 class="login-heading">Iniciar Sesión</h1>

      <div class="field-group">
        <label class="field-label" for="login-user">Usuario</label>
        <div class="input-icon-wrap">
          <span class="input-left-icon"><img src="assets/icon-user.svg" alt="" /></span>
          <input id="login-user" class="input-box with-left-icon" type="text"
                 value="${esc(ui.loginUser)}" oninput="ui.loginUser = this.value"
                 placeholder="Ej. Fabián" autocomplete="username" />
        </div>
      </div>

      <div class="field-group">
        <label class="field-label" for="login-pass">Contraseña</label>
        <div class="input-icon-wrap">
          <span class="input-left-icon"><img src="assets/icon-lock.svg" alt="" /></span>
          <input id="login-pass" class="input-box with-left-icon with-right-icon"
                 type="${ui.showLoginPass ? 'text' : 'password'}"
                 value="${esc(ui.loginPass)}" oninput="ui.loginPass = this.value"
                 placeholder="Ingrese su contraseña" autocomplete="current-password" />
          <button type="button" class="input-right-btn" onclick="toggleLoginPass()" aria-label="Mostrar u ocultar contraseña">
            <img src="assets/icon-eye.svg" alt="" style="opacity:${ui.showLoginPass ? 1 : 0.6};" />
          </button>
        </div>
      </div>

      <button class="btn btn-primary" style="margin-top: 6px;" onclick="handleLogin()">Ingresar</button>

      <div style="text-align:center;margin-top:8px;">
        <button class="btn-link" style="font-size:13px;" onclick="handleSocialLogin('Acceso Demo')">
          Entrar rápido sin registro (Modo Demo)
        </button>
      </div>

      <div class="social-divider">O continúa con</div>
      <div class="social-row">
        <button class="social-btn" onclick="handleSocialLogin('Google')" aria-label="Continuar con Google">
          <img src="assets/google-icon.png" alt="Google" />
        </button>
        <button class="social-btn" onclick="handleSocialLogin('Facebook')" aria-label="Continuar con Facebook">
          <img src="assets/facebook-icon.png" alt="Facebook" />
        </button>
      </div>
    </div>
  `;
}

function toggleLoginPass() {
  ui.showLoginPass = !ui.showLoginPass;
  render();
}

function handleLogin() {
  const uname = (ui.loginUser || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pass = ui.loginPass || '';

  if (!uname) {
    showToast('Por favor escribe tu nombre de usuario (ej. Fabián)');
    return;
  }

  const found = state.users.find(u =>
    u.username.toLowerCase() === uname ||
    u.displayName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === uname
  );

  if (!found) {
    showToast(`No existe el usuario "${ui.loginUser}". Prueba con Fabián o Diego.`);
    return;
  }
  if (found.status !== 'Activo') {
    showToast('Esta cuenta está inactiva. Solicita activación al Administrador.');
    return;
  }
  if (pass !== found.password && !(found.password === '******' && (pass === '123456' || pass === '******'))) {
    showToast('Contraseña incorrecta. Verifica o usa el acceso rápido demo.');
    return;
  }

  state.currentUser = found;
  saveAppState();
  ui.history = [];
  navigateTo('inicio', false);
  showToast(`Bienvenido, ${found.displayName}`);
}

function handleSocialLogin(provider) {
  const admin = state.users[0];
  state.currentUser = admin;
  saveAppState();
  ui.history = [];
  navigateTo('inicio', false);
  showToast(`Sesión iniciada con ${provider} (${admin.displayName})`);
}

// ===== SCREEN 2: INICIO (Figma 11:3) =====
function renderInicio() {
  const m = getTodayMetrics();
  const min20 = Number(state.settings.min20L || 20);
  const lowProducts = state.products.filter(p => p.is20L && p.stockSystem < min20);
  const lavado = state.sectors.find(s => s.id === 's2');
  const lavadoDiff = lavado ? lavado.physicalCount - lavado.stockSystem : 0;

  const hasAlert = lowProducts.length > 0 || lavadoDiff !== 0;

  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Resumen de Hoy</h1>
      <div class="date-line">
        ${ICONS.calendar}
        <span>Hoy: ${esc(state.todayDate)}</span>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card green" onclick="openSalesHistoryModal()">
          <div class="kpi-title">Dinero Recaudado</div>
          <div class="kpi-value">${fmtMoney(m.revenue)}</div>
          <div class="kpi-sub">Ventas del día</div>
          <div class="kpi-watermark">${ICONS.coinsWatermark}</div>
        </div>

        <div class="kpi-card sky" onclick="navigateTo('estadisticas', true, true)">
          <div class="kpi-title">Botellones Vendidos</div>
          <div class="kpi-value">${m.bottles} u.</div>
          <div class="kpi-sub">Unidades entregadas</div>
          <div class="kpi-watermark">${ICONS.bottleWatermark}</div>
        </div>

        <div class="kpi-card sand" onclick="navigateTo('clientes')">
          <div class="kpi-title">Clientes Atendidos</div>
          <div class="kpi-value">${m.clientsCount}</div>
          <div class="kpi-sub">Clientes y distribuidor</div>
          <div class="kpi-watermark">${ICONS.peopleWatermark}</div>
        </div>

        <div class="kpi-card coral" onclick="navigateTo('reposicion')">
          <div class="kpi-title">Stock Crítico</div>
          <div class="kpi-value">${m.criticalProd.stockSystem} u.</div>
          <div class="kpi-sub">Mín: ${min20} / Reponer</div>
          <div class="kpi-watermark">${ICONS.alertWatermark}</div>
        </div>
      </div>

      ${hasAlert ? `
        <div class="alert-banner" onclick="navigateTo('inventario')" role="button">
          <div style="flex-shrink:0;margin-top:2px;">${ICONS.warningAmber}</div>
          <div style="min-width:0;">
            <div class="alert-banner-title">¡Alerta de Stock Bajo!</div>
            ${lowProducts.map(p => `
              <div class="alert-banner-text">
                ${esc(p.id === 'purificada20' ? 'Agua Purificada 20L' : p.flatName)}: <strong>${p.stockSystem} botellones</strong> en bodega (Mínimo: ${min20})
              </div>
            `).join('')}
            ${lavadoDiff !== 0 ? `
              <div class="alert-banner-text">
                Discrepancia en Conteo: <strong>${lavadoDiff} botellones</strong> vacíos sin registrar en Zona de Lavado
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}

      <div class="section-row">
        <div class="section-title">Últimas Ventas</div>
        <button class="see-all-btn" onclick="openSalesHistoryModal()">Ver Todas &rsaquo;</button>
      </div>

      ${m.todaySales.slice(0, 3).map(sale => `
        <div class="sale-pill-card" onclick="openSaleReceiptModal('${esc(sale.id)}')">
          <div style="min-width:0;">
            <div class="sale-pill-name">${esc(sale.clientName)}</div>
            <div class="sale-pill-sub">${esc(sale.time)} &bull; ${esc(sale.summary)}</div>
          </div>
          <div class="sale-pill-amount">${fmtMoney(sale.total)}</div>
        </div>
      `).join('')}
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="startNewOrder()">+ Registrar Pedido Rápido</button>
    </div>
  `;
}

// ===== SCREEN 4: NUEVO PEDIDO PASO 1 (Figma 20:214) =====
function getProductPrice(prod, tier) {
  return tier === 'Distribuidor' ? Number(prod.distPrice) : Number(prod.publicPrice);
}

function calcOrderStep1Totals() {
  let subtotal = 0;
  let totalUnits = 0;
  let productLines = 0;

  state.products.forEach(p => {
    const qty = Number(ui.order.quantities[p.id] || 0);
    if (qty > 0) {
      productLines += 1;
      totalUnits += qty;
      subtotal += qty * getProductPrice(p, ui.order.priceTier);
    }
  });
  return { subtotal, totalUnits, productLines };
}

function startNewOrder() {
  ui.order.priceTier = 'Cliente Final';
  ui.order.quantities = { alcalina20: 2, purificada20: 0, litro1: 5, galon1: 0 };
  ui.order.returnedEmpty = { alcalina20: true, purificada20: false };
  ui.order.clientSearch = '';
  ui.order.selectedClient = { id: 'consumidor', name: 'Consumidor Final', ruc: '9999999999', type: 'Cliente Final' };
  navigateTo('pedido_step1');
}

function renderPedidoStep1() {
  const { subtotal, totalUnits, productLines } = calcOrderStep1Totals();

  return `
    ${renderBackHeader('Nuevo Pedido')}
    <div class="step-bar">
      <div class="step-text"><strong>Paso 1 de 2:</strong> Productos</div>
      <div class="step-dots" aria-label="Paso 1 de 2">
        <span class="step-circle active">1</span>
        <span class="step-line"></span>
        <span class="step-circle">2</span>
      </div>
    </div>

    <div class="page-body">
      <div class="seg-group">
        <button class="seg-btn ${ui.order.priceTier === 'Cliente Final' ? 'active' : ''}"
                onclick="setOrderTier('Cliente Final')">Cliente Final</button>
        <button class="seg-btn ${ui.order.priceTier === 'Distribuidor' ? 'active' : ''}"
                onclick="setOrderTier('Distribuidor')">Distribuidor</button>
      </div>

      ${state.products.map(p => {
        const qty = Number(ui.order.quantities[p.id] || 0);
        const unitPrice = getProductPrice(p, ui.order.priceTier);
        const lineSub = qty * unitPrice;
        const tinted = qty === 0 ? 'tinted' : '';
        const lowWarn = qty > p.stockSystem;

        return `
          <div class="card-outline">
            <div class="product-row-top">
              <div class="product-info">
                <div class="product-name">${esc(p.name).replace(/\n/g, '<br/>')}</div>
                <div class="product-price">${fmtMoney(unitPrice)} c/u &bull; Disp: ${p.stockSystem} u.</div>
              </div>
              <div class="qty-control">
                <button class="qty-btn" onclick="changeOrderQty('${p.id}', -1)" aria-label="Restar ${esc(p.flatName)}">&minus;</button>
                <div class="qty-val ${tinted}">${qty}</div>
                <button class="qty-btn" onclick="changeOrderQty('${p.id}', 1)" aria-label="Sumar ${esc(p.flatName)}">+</button>
              </div>
            </div>
            ${lowWarn ? `
              <div class="field-hint err">&#9888; Supera el stock disponible en bodega (${p.stockSystem} u.)</div>
            ` : ''}
            <div class="product-row-bottom">
              ${p.hasEnvaseCheck ? `
                <label class="check-label">
                  <input type="checkbox" ${ui.order.returnedEmpty[p.id] ? 'checked' : ''}
                         onchange="toggleReturnedEmpty('${p.id}', this.checked)" />
                  <span>Entrega envase vacío</span>
                </label>
              ` : '<span style="font-size:12px;color:var(--text-muted);">Sin envase retornable</span>'}
              <div class="subtotal-txt">Subtotal: ${fmtMoney(lineSub)}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="sticky-action-bar">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
        <span style="font-size:13px;color:var(--text-muted);font-weight:600;">${productLines} líneas (${totalUnits} unid.)</span>
        <span style="font-size:19px;font-weight:900;color:var(--navy-deep);">Total: ${fmtMoney(subtotal)}</span>
      </div>
      <button class="btn btn-primary" onclick="goToOrderStep2()">Continuar a Cliente y Pago &rarr;</button>
    </div>
  `;
}

function setOrderTier(tier) {
  ui.order.priceTier = tier;
  render();
}

function changeOrderQty(prodId, delta) {
  const cur = Number(ui.order.quantities[prodId] || 0);
  ui.order.quantities[prodId] = Math.max(0, cur + delta);
  render();
}

function toggleReturnedEmpty(prodId, checked) {
  ui.order.returnedEmpty[prodId] = checked;
}

function goToOrderStep2() {
  const { totalUnits } = calcOrderStep1Totals();
  if (totalUnits <= 0) {
    showToast('Agrega al menos 1 producto para continuar');
    return;
  }
  navigateTo('pedido_step2', false);
}

// ===== SCREEN 5: NUEVO PEDIDO PASO 2 (Figma 28:1201) =====
function renderPedidoStep2() {
  const { subtotal } = calcOrderStep1Totals();
  const iva = ui.order.generateInvoice ? subtotal * Number(state.settings.ivaRate || 0.15) : 0;
  const grandTotal = subtotal + iva;

  const q = (ui.order.clientSearch || '').trim().toLowerCase();
  const matches = q
    ? state.clients.filter(c => c.name.toLowerCase().includes(q) || c.ruc.toLowerCase().includes(q))
    : [];

  return `
    ${renderBackHeader('Nuevo Pedido')}
    <div class="step-bar">
      <div class="step-text"><strong>Paso 2 de 2:</strong> Clientes y Cobro</div>
      <div class="step-dots" aria-label="Paso 2 de 2">
        <span class="step-circle done">&#10003;</span>
        <span class="step-line active"></span>
        <span class="step-circle active">2</span>
      </div>
    </div>

    <div class="page-body">
      <div class="blue-section-title">1. Cliente</div>
      <div class="search-wrap">
        <span class="search-icon">${ICONS.search}</span>
        <input class="search-input" type="search" placeholder="Buscar cliente o RUC..."
               value="${esc(ui.order.clientSearch)}"
               oninput="onOrderClientSearch(this.value)" />
      </div>

      ${matches.length > 0 ? `
        <div class="client-search-dropdown">
          ${matches.map(c => `
            <div class="client-search-item" onclick="selectOrderClient('${c.id}')">
              <strong>${esc(c.name)}</strong><br/>
              <span style="font-size:12px;color:var(--text-muted);">RUC: ${esc(c.ruc)} &bull; ${esc(c.type)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="filter-pills-row">
        <button class="filter-pill-btn ${ui.order.selectedClient.id === 'consumidor' ? 'active' : ''}"
                onclick="selectConsumidorFinal()">Consumidor Final</button>
        <button class="filter-pill-btn" onclick="openClientFormFromOrder()">+ Nuevo</button>
      </div>

      <div class="card-outline" style="background:var(--surface-ice);margin-bottom:14px;">
        <div style="font-size:14px;margin-bottom:3px;"><strong>Nombre:</strong> ${esc(ui.order.selectedClient.name)}</div>
        <div style="font-size:13.5px;color:var(--text-muted);"><strong>Cédula / RUC:</strong> ${esc(ui.order.selectedClient.ruc)}</div>
      </div>

      <div class="blue-section-title">2. Método de Pago</div>
      <div class="seg-group">
        ${['Efectivo', 'Transferencia', 'Crédito'].map(pm => `
          <button class="seg-btn ${ui.order.paymentMethod === pm ? 'active' : ''}"
                  onclick="setPaymentMethod('${pm}')">${ui.order.paymentMethod === pm ? '&#10003; ' : ''}${pm}</button>
        `).join('')}
      </div>

      <label class="check-label" style="margin:6px 0 14px;">
        <input type="checkbox" ${ui.order.generateInvoice ? 'checked' : ''}
               onchange="toggleInvoiceCheck(this.checked)" />
        <span>Generar Factura Electrónica (IVA 15%)</span>
      </label>

      <div class="card-blue-section">
        <div class="blue-section-title">3. Resumen de Cobro</div>
        <div class="summary-row">
          <span>Subtotal:</span>
          <span>${fmtMoney(subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>IVA (${Math.round((state.settings.ivaRate || 0.15) * 100)}%):</span>
          <span>${fmtMoney(iva)}</span>
        </div>
        <hr class="summary-divider" />
        <div class="summary-total">
          <span>Total a pagar:</span>
          <span>${fmtMoney(grandTotal)}</span>
        </div>
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="confirmAndPay()">&#10003; Confirmar y Cobrar (${fmtMoney(grandTotal)})</button>
      <div style="text-align:center;margin-top:4px;">
        <button class="btn-link" onclick="previewCurrentOrderTicket()">Imprimir Ticket / Factura</button>
      </div>
    </div>
  `;
}

function onOrderClientSearch(val) {
  ui.order.clientSearch = val;
  render();
  const inp = document.querySelector('.search-input');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(val.length, val.length);
  }
}

function selectOrderClient(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  ui.order.selectedClient = { id: c.id, name: c.name, ruc: c.ruc, type: c.type };
  ui.order.clientSearch = '';
  if (c.type === 'Distribuidor') ui.order.priceTier = 'Distribuidor';
  render();
}

function selectConsumidorFinal() {
  ui.order.selectedClient = { id: 'consumidor', name: 'Consumidor Final', ruc: '9999999999', type: 'Cliente Final' };
  ui.order.clientSearch = '';
  render();
}

function openClientFormFromOrder() {
  ui.editingClientId = null;
  ui.clientReturnToOrder = true;
  ui.clientForm = {
    type: ui.order.priceTier === 'Distribuidor' ? 'Distribuidor' : 'Cliente Final',
    name: '',
    ruc: '',
    phone: '',
    address: ''
  };
  navigateTo('cliente_form');
}

function setPaymentMethod(pm) {
  ui.order.paymentMethod = pm;
  render();
}

function toggleInvoiceCheck(checked) {
  ui.order.generateInvoice = checked;
  render();
}

function buildOrderObject() {
  const { subtotal } = calcOrderStep1Totals();
  const iva = ui.order.generateInvoice ? subtotal * Number(state.settings.ivaRate || 0.15) : 0;
  const total = subtotal + iva;

  const items = [];
  let totalUnits = 0;
  let alcalinaUnits = 0;
  let purificadaUnits = 0;
  let litroUnits = 0;
  let galonUnits = 0;
  let lentUnits = 0;

  state.products.forEach(p => {
    const qty = Number(ui.order.quantities[p.id] || 0);
    if (qty > 0) {
      const price = getProductPrice(p, ui.order.priceTier);
      items.push({
        id: p.id,
        name: p.flatName,
        shortName: p.shortName,
        qty,
        price,
        subtotal: qty * price,
        returnedEmpty: p.hasEnvaseCheck ? !!ui.order.returnedEmpty[p.id] : true
      });
      totalUnits += qty;
      if (p.id === 'alcalina20') alcalinaUnits += qty;
      if (p.id === 'purificada20') purificadaUnits += qty;
      if (p.id === 'litro1') litroUnits += qty;
      if (p.id === 'galon1') galonUnits += qty;
      if (p.hasEnvaseCheck && !ui.order.returnedEmpty[p.id]) lentUnits += qty;
    }
  });

  const mainItem = items[0];
  const summary = items.length === 1
    ? `${mainItem.qty} ${mainItem.shortName}`
    : `${totalUnits} prod. (${mainItem.shortName}...)`;

  const num = 1045 + state.sales.length;
  return {
    id: `FAC-00${num}`,
    clientId: ui.order.selectedClient.id,
    clientName: ui.order.selectedClient.name,
    clientRuc: ui.order.selectedClient.ruc,
    clientType: ui.order.priceTier,
    time: getCurrentTimeStr(),
    date: state.todayDate,
    year: '2026',
    month: '12',
    summary,
    units: totalUnits,
    alcalinaUnits,
    purificadaUnits,
    litroUnits,
    galonUnits,
    lentUnits,
    subtotal,
    iva,
    total,
    paymentMethod: ui.order.paymentMethod,
    invoice: ui.order.generateInvoice,
    items
  };
}

function confirmAndPay() {
  const order = buildOrderObject();
  if (order.units <= 0) {
    showToast('No hay productos seleccionados en el pedido');
    return;
  }

  order.items.forEach(item => {
    const prod = state.products.find(p => p.id === item.id);
    if (prod) {
      prod.stockSystem = Math.max(0, prod.stockSystem - item.qty);
      prod.physicalCount = Math.max(0, prod.physicalCount - item.qty);
    }
  });

  if (order.clientId !== 'consumidor') {
    const cl = state.clients.find(c => c.id === order.clientId);
    if (cl) {
      cl.lent = Number(cl.lent || 0) + order.lentUnits;
      cl.histOrders = Number(cl.histOrders || 0) + 1;
      cl.histAmount = Number(cl.histAmount || 0) + order.total;
      cl.histBottles = Number(cl.histBottles || 0) + order.alcalinaUnits + order.purificadaUnits;
    }
  }

  state.sales.unshift(order);
  saveAppState();

  ui.order.quantities = { alcalina20: 0, purificada20: 0, litro1: 0, galon1: 0 };
  showToast(`Pedido ${order.id} cobrado (${fmtMoney(order.total)})`);
  openSaleReceiptModal(order.id, true);
}

function previewCurrentOrderTicket() {
  const order = buildOrderObject();
  if (order.units <= 0) {
    showToast('Agrega al menos 1 producto para imprimir');
    return;
  }
  showTicketModalObj(order, false);
}

// ===== SCREEN 6: CLIENTES Y DISTRIBUIDORES (Figma 28:1315) =====
function renderClientes() {
  const q = (ui.clientSearch || '').trim().toLowerCase();
  const filtered = state.clients.filter(c => {
    const matchType = ui.clientFilter === 'Todos' ||
      (ui.clientFilter === 'Distribuidores' && c.type === 'Distribuidor') ||
      (ui.clientFilter === 'Cliente Final' && c.type === 'Cliente Final');
    const matchText = !q || c.name.toLowerCase().includes(q) || c.ruc.toLowerCase().includes(q);
    return matchType && matchText;
  });

  const visible = ui.clientShowAll ? filtered : filtered.slice(0, 3);
  const tope = Number(state.settings.topePrestamo || 15);

  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Clientes y Distribuidores</h1>
      <p class="page-subtitle">Control de envases prestados y contacto</p>

      <div class="search-wrap">
        <span class="search-icon">${ICONS.search}</span>
        <input class="search-input" type="search" placeholder="Buscar cliente o RUC..."
               value="${esc(ui.clientSearch)}"
               oninput="onClientSearch(this.value)" />
      </div>

      <div class="filter-pills-row">
        ${['Todos', 'Distribuidores', 'Cliente Final'].map(tab => `
          <button class="filter-pill-btn ${ui.clientFilter === tab ? 'active' : ''}"
                  onclick="setClientFilter('${tab}')">${tab}</button>
        `).join('')}
      </div>

      ${visible.length === 0 ? `
        <div class="card-outline" style="text-align:center;color:var(--text-muted);">
          No se encontraron clientes con "${esc(ui.clientSearch)}".
        </div>
      ` : visible.map(c => `
        <div class="card-outline">
          <div class="client-card-head">
            <div class="client-name">${esc(c.name)}</div>
            <span class="type-badge">${esc(c.type)}</span>
          </div>
          <div class="client-meta">RUC: ${esc(c.ruc)} &bull; Tel: ${esc(c.phone)}</div>
          <div class="client-card-foot">
            <span class="lent-pill" style="${c.lent > tope ? 'border:1.5px solid #D97706;' : ''}">
              ${ICONS.bottleYellow}
              <span>${c.lent} Botellones Prestados</span>
            </span>
            <div class="client-actions">
              <button class="btn btn-soft btn-sm" onclick="openClientHistoryModal('${c.id}')">Historial</button>
              <button class="btn btn-white btn-sm" onclick="openEditClient('${c.id}')">Editar</button>
            </div>
          </div>
        </div>
      `).join('')}

      <div style="text-align:center;font-size:13px;color:var(--text-muted);margin-top:8px;">
        Mostrando ${visible.length > 0 ? 1 : 0}-${visible.length} de ${filtered.length} registros
        ${filtered.length > 3 ? ` | <button class="btn-link" style="font-size:13px;padding:0;min-height:24px;" onclick="toggleClientShowAll()">${ui.clientShowAll ? 'Ver Menos' : 'Ver todos &rsaquo;'}</button>` : ''}
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="openNewClient()">+ Agregar Nuevo Cliente</button>
    </div>
  `;
}

function onClientSearch(val) {
  ui.clientSearch = val;
  render();
  const inp = document.querySelector('.search-input');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(val.length, val.length);
  }
}

function setClientFilter(tab) {
  ui.clientFilter = tab;
  render();
}

function toggleClientShowAll() {
  ui.clientShowAll = !ui.clientShowAll;
  render();
}

function openNewClient() {
  ui.editingClientId = null;
  ui.clientReturnToOrder = false;
  ui.clientForm = {
    type: 'Cliente Final',
    name: '',
    ruc: '',
    phone: '',
    address: ''
  };
  navigateTo('cliente_form');
}

function openEditClient(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  ui.editingClientId = c.id;
  ui.clientReturnToOrder = false;
  ui.clientForm = {
    type: c.type,
    name: c.name,
    ruc: c.ruc,
    phone: formatPhoneMask(c.phone),
    address: c.address || ''
  };
  navigateTo('cliente_form');
}

// ===== SCREEN 7: CREAR / EDITAR CLIENTE (Figma 54:744 + Live Validation + Masks) =====
function renderClienteForm() {
  const isEdit = !!ui.editingClientId;
  const rucCheck = validateRuc(ui.clientForm.ruc);
  const phoneCheck = validatePhone(ui.clientForm.phone);
  const nameValid = ui.clientForm.name.trim().length >= 3;

  return `
    ${renderBackHeader(isEdit ? 'Editar Cliente' : 'Agregar Nuevo Cliente', 'Registro rápido de cliente o distribuidor')}
    <div class="page-body">
      <div class="card-blue-section">
        <div class="blue-section-title">1. Tipo de Cliente</div>
        <div class="seg-group" style="margin-bottom:16px;">
          <button class="seg-btn ${ui.clientForm.type === 'Cliente Final' ? 'active' : ''}"
                  onclick="ui.clientForm.type='Cliente Final';render()">Cliente Final</button>
          <button class="seg-btn ${ui.clientForm.type === 'Distribuidor' ? 'active' : ''}"
                  onclick="ui.clientForm.type='Distribuidor';render()">Distribuidor</button>
        </div>

        <div class="field-group">
          <label class="field-label" for="cf-name">2. Nombre Completo / Razón Social</label>
          <div class="input-icon-wrap">
            <span class="input-left-icon"><img src="assets/icon-user.svg" alt="" /></span>
            <input id="cf-name" class="input-box with-left-icon ${ui.clientForm.name ? (nameValid ? 'valid' : 'invalid') : ''}"
                   type="text" placeholder="Ej. Andrés Gómez"
                   value="${esc(ui.clientForm.name)}"
                   oninput="onClientFieldInput('name', this.value)" />
          </div>
          <div id="cf-name-hint" class="field-hint ${ui.clientForm.name ? (nameValid ? 'ok' : 'err') : 'muted'}">
            ${ui.clientForm.name ? (nameValid ? '&#10003; Nombre válido' : '&#9888; Escribe al menos 3 caracteres') : 'Nombre del cliente o local'}
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="cf-ruc">3. RUC / Cédula</label>
          <input id="cf-ruc" class="input-box ${rucCheck.state === 'ok' ? 'valid' : (rucCheck.state === 'err' ? 'invalid' : '')}"
                 type="tel" inputmode="numeric" maxlength="13" placeholder="0923456781001"
                 value="${esc(ui.clientForm.ruc)}"
                 oninput="onClientFieldInput('ruc', this.value)" />
          <div id="cf-ruc-hint" class="field-hint ${rucCheck.state === 'empty' ? 'muted' : rucCheck.state}">
            ${rucCheck.state === 'ok' ? '&#10003; ' : (rucCheck.state === 'err' ? '&#9888; ' : '')}${esc(rucCheck.msg)}
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="cf-phone">4. Teléfono / Celular</label>
          <input id="cf-phone" class="input-box ${phoneCheck.state === 'ok' ? 'valid' : (phoneCheck.state === 'err' ? 'invalid' : '')}"
                 type="tel" inputmode="numeric" maxlength="12" placeholder="099-123-4567"
                 value="${esc(ui.clientForm.phone)}"
                 oninput="onClientPhoneMask(this)" />
          <div id="cf-phone-hint" class="field-hint ${phoneCheck.state === 'empty' ? 'muted' : phoneCheck.state}">
            ${phoneCheck.state === 'ok' ? '&#10003; ' : (phoneCheck.state === 'err' ? '&#9888; ' : '')}${esc(phoneCheck.msg)}
          </div>
        </div>

        <div class="field-group" style="margin-bottom:6px;">
          <label class="field-label" for="cf-addr">5. Dirección / Sector (Opcional)</label>
          <textarea id="cf-addr" class="input-box" rows="2" placeholder="Ej. Av. Principal y Calle 5"
                    oninput="ui.clientForm.address=this.value">${esc(ui.clientForm.address)}</textarea>
        </div>
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="saveClientForm()">Guardar Cliente</button>
      <div style="text-align:center;margin-top:4px;">
        <button class="btn-link" style="text-decoration:none;color:var(--text-muted);" onclick="goBack()">Cancelar</button>
      </div>
    </div>
  `;
}

function onClientFieldInput(field, val) {
  if (field === 'ruc') {
    const clean = val.replace(/\D/g, '').slice(0, 13);
    ui.clientForm.ruc = clean;
    const inp = document.getElementById('cf-ruc');
    if (inp && inp.value !== clean) inp.value = clean;
    const chk = validateRuc(clean);
    if (inp) {
      inp.classList.toggle('valid', chk.state === 'ok');
      inp.classList.toggle('invalid', chk.state === 'err');
    }
    const hint = document.getElementById('cf-ruc-hint');
    if (hint) {
      hint.className = `field-hint ${chk.state === 'empty' ? 'muted' : chk.state}`;
      hint.innerHTML = `${chk.state === 'ok' ? '&#10003; ' : (chk.state === 'err' ? '&#9888; ' : '')}${esc(chk.msg)}`;
    }
  } else if (field === 'name') {
    ui.clientForm.name = val;
    const ok = val.trim().length >= 3;
    const inp = document.getElementById('cf-name');
    const hint = document.getElementById('cf-name-hint');
    if (inp) {
      inp.classList.toggle('valid', !!val && ok);
      inp.classList.toggle('invalid', !!val && !ok);
    }
    if (hint) {
      hint.className = `field-hint ${val ? (ok ? 'ok' : 'err') : 'muted'}`;
      hint.innerHTML = val ? (ok ? '&#10003; Nombre válido' : '&#9888; Escribe al menos 3 caracteres') : 'Nombre del cliente o local';
    }
  }
}

function onClientPhoneMask(el) {
  const masked = formatPhoneMask(el.value);
  ui.clientForm.phone = masked;
  el.value = masked;
  const chk = validatePhone(masked);
  el.classList.toggle('valid', chk.state === 'ok');
  el.classList.toggle('invalid', chk.state === 'err');
  const hint = document.getElementById('cf-phone-hint');
  if (hint) {
    hint.className = `field-hint ${chk.state === 'empty' ? 'muted' : chk.state}`;
    hint.innerHTML = `${chk.state === 'ok' ? '&#10003; ' : (chk.state === 'err' ? '&#9888; ' : '')}${esc(chk.msg)}`;
  }
}

function saveClientForm() {
  const f = ui.clientForm;
  if (f.name.trim().length < 3) {
    showToast('Ingresa un nombre válido (mínimo 3 caracteres)');
    return;
  }
  const rucChk = validateRuc(f.ruc);
  if (rucChk.state !== 'ok') {
    showToast('La Cédula debe tener 10 dígitos o el RUC 13 dígitos');
    return;
  }

  let savedClient;
  const cleanPhone = f.phone.replace(/\D/g, '') || '0990000000';
  if (ui.editingClientId) {
    savedClient = state.clients.find(c => c.id === ui.editingClientId);
    if (savedClient) {
      savedClient.type = f.type;
      savedClient.name = f.name.trim();
      savedClient.ruc = f.ruc.trim();
      savedClient.phone = cleanPhone;
      savedClient.address = f.address.trim();
    }
    showToast('Cliente actualizado');
  } else {
    savedClient = {
      id: 'c_' + Date.now(),
      name: f.name.trim(),
      type: f.type,
      ruc: f.ruc.trim(),
      phone: cleanPhone,
      address: f.address.trim(),
      lent: 0,
      histOrders: 0,
      histAmount: 0,
      histBottles: 0
    };
    state.clients.unshift(savedClient);
    showToast('Cliente registrado correctamente');
  }

  saveAppState();

  if (ui.clientReturnToOrder && savedClient) {
    ui.order.selectedClient = {
      id: savedClient.id,
      name: savedClient.name,
      ruc: savedClient.ruc,
      type: savedClient.type
    };
    if (savedClient.type === 'Distribuidor') ui.order.priceTier = 'Distribuidor';
    ui.clientReturnToOrder = false;
    navigateTo('pedido_step2', false);
  } else {
    navigateTo('clientes', false);
  }
}

// ===== SCREENS 8 & 9: INVENTARIO Y CONTEOS (Figma 28:1258 & 46:434) =====
function renderInventario() {
  const q = (ui.invSearch || '').trim().toLowerCase();
  const isProduct = ui.invTab === 'Por Producto';

  const items = isProduct
    ? state.products.filter(p => !q || p.flatName.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
    : state.sectors.filter(s => !q || s.name.toLowerCase().includes(q));

  const discrepCount = isProduct
    ? state.products.filter(p => p.physicalCount !== p.stockSystem).length
    : state.sectors.filter(s => s.physicalCount !== s.stockSystem).length;

  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Inventario y Conteos</h1>
      <p class="page-subtitle">Control de existencias físicas y diferencias</p>

      <div class="seg-group">
        <button class="seg-btn ${isProduct ? 'active' : ''}" onclick="ui.invTab='Por Producto';render()">Por Producto</button>
        <button class="seg-btn ${!isProduct ? 'active' : ''}" onclick="ui.invTab='Por Sector';render()">Por Sector</button>
      </div>

      <button class="btn btn-soft" style="margin-bottom:10px;" onclick="navigateTo('reposicion')">
        + Solicitar Reposición
      </button>

      <div class="inv-search-date-row">
        <div class="search-wrap" style="flex:1 1 170px;margin-bottom:0;">
          <span class="search-icon">${ICONS.search}</span>
          <input class="search-input" type="search" placeholder="${isProduct ? 'Buscar producto...' : 'Buscar sector...'}"
                 value="${esc(ui.invSearch)}" oninput="onInvSearch(this.value)" />
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex:0 1 auto;">
          <span style="font-size:13px;font-weight:700;color:var(--navy-figma);">Fecha:</span>
          <input class="input-box" style="width:112px;padding:7px 8px;font-size:13px;text-align:center;font-weight:700;"
                 value="${esc(state.invDate)}" onchange="state.invDate=this.value;saveAppState();" />
        </div>
      </div>

      ${items.map(item => {
        const diff = item.physicalCount - item.stockSystem;
        const ok = diff === 0;
        const badgeClass = ok ? 'ok' : (diff < 0 ? 'err' : 'warn');
        const badgeText = ok
          ? '&#10003; Conforme'
          : (diff < 0 ? `&#9888; Faltan ${Math.abs(diff)}` : `&#9888; Sobran ${diff}`);
        const kind = isProduct ? 'prod' : 'sec';
        return `
          <div class="card-outline">
            <div class="inv-row-top">
              <div style="min-width:140px;flex:1;">
                <div class="product-name">${esc(isProduct ? item.flatName : item.name)}</div>
                <div class="inv-loc">${ICONS.pin}<span>${esc(isProduct ? item.location : 'Área de Planta')}</span></div>
              </div>
              <span class="status-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="inv-body-row">
              <div class="inv-stock-col">
                Stock Sistema
                <strong>${item.stockSystem} unids.</strong>
              </div>
              <div class="inv-count-col">
                <span style="font-size:12.5px;font-weight:700;color:var(--navy-figma);">Conteo Físico</span>
                <div class="qty-control">
                  <button class="qty-btn" onclick="changeInvPhysical('${kind}','${item.id}',-1)">&minus;</button>
                  <input class="qty-val" type="number" inputmode="numeric" value="${item.physicalCount}"
                         onchange="setInvPhysical('${kind}','${item.id}',this.value)" />
                  <button class="qty-btn" onclick="changeInvPhysical('${kind}','${item.id}',1)">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="sticky-action-bar">
      ${discrepCount > 0 ? `
        <div class="alert-banner" style="margin-bottom:8px;padding:8px 10px;">
          <div style="flex-shrink:0;">${ICONS.warningAmber}</div>
          <div class="alert-banner-text">
            Se detectaron discrepancias en <strong>${discrepCount} ${isProduct ? 'producto(s)' : 'sector(es)'}</strong>. Verifique antes de guardar.
          </div>
        </div>
      ` : ''}
      <button class="btn btn-primary" onclick="saveInventoryCount()">Guardar Conteo Inventario</button>
    </div>
  `;
}

function onInvSearch(val) {
  ui.invSearch = val;
  render();
  const inp = document.querySelector('.search-input');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(val.length, val.length);
  }
}

function changeInvPhysical(kind, id, delta) {
  const list = kind === 'prod' ? state.products : state.sectors;
  const item = list.find(x => x.id === id);
  if (!item) return;
  item.physicalCount = Math.max(0, Number(item.physicalCount) + delta);
  saveAppState();
  render();
}

function setInvPhysical(kind, id, val) {
  const list = kind === 'prod' ? state.products : state.sectors;
  const item = list.find(x => x.id === id);
  if (!item) return;
  item.physicalCount = Math.max(0, parseInt(val || '0', 10) || 0);
  saveAppState();
  render();
}

function saveInventoryCount() {
  const isProduct = ui.invTab === 'Por Producto';
  const list = isProduct ? state.products : state.sectors;
  const diffs = list.filter(x => x.physicalCount !== x.stockSystem);
  saveAppState();

  if (diffs.length === 0) {
    showToast('Conteo guardado sin discrepancias');
    return;
  }

  openModal('Confirmar Conteo Físico', `
    <p style="font-size:14px;margin-top:0;">Se registraron <strong>${diffs.length}</strong> discrepancia(s) en ${isProduct ? 'productos' : 'sectores'}:</p>
    <ul style="font-size:13px;padding-left:18px;margin-bottom:14px;">
      ${diffs.map(d => `<li><strong>${esc(d.flatName || d.name)}</strong>: Sistema ${d.stockSystem} vs Físico ${d.physicalCount} (${d.physicalCount - d.stockSystem > 0 ? '+' : ''}${d.physicalCount - d.stockSystem})</li>`).join('')}
    </ul>
    <button class="btn btn-primary" style="margin-bottom:8px;" onclick="syncSystemToPhysical('${isProduct ? 'prod' : 'sec'}')">
      Ajustar Stock del Sistema al Conteo Físico
    </button>
    <button class="btn btn-white" onclick="closeModal();showToast('Conteo guardado manteniendo alerta de discrepancia');">
      Mantener Alerta y Guardar Conteo
    </button>
  `);
}

function syncSystemToPhysical(kind) {
  const list = kind === 'prod' ? state.products : state.sectors;
  list.forEach(x => { x.stockSystem = x.physicalCount; });
  saveAppState();
  closeModal();
  render();
  showToast('Stock del sistema sincronizado');
}

// ===== SCREEN 10: GESTIÓN DE REPOSICIÓN (Figma 28:1372) =====
function renderReposicion() {
  const totalPlant = state.products.reduce((acc, p) => acc + Number(p.stockSystem || 0), 0);
  const min20 = Number(state.settings.min20L || 20);
  const deficit20 = state.products
    .filter(p => p.is20L && p.stockSystem < min20)
    .reduce((acc, p) => acc + (min20 - p.stockSystem), 0);
  const toReplenish = Math.max(deficit20, state.sectors.reduce((acc, s) => acc + Math.max(0, s.stockSystem - s.physicalCount), 0));

  const assigned = ui.repo.allocations.reduce((acc, a) => acc + Number(a.qty || 0), 0);

  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Gestión de Reposición</h1>
      <p class="page-subtitle">Compra de lotes nuevos y reparto inicial</p>

      <div class="kpi-grid">
        <div class="kpi-card ice">
          <div class="kpi-title">Stock Actual</div>
          <div class="kpi-value">${totalPlant} u.</div>
          <div class="kpi-sub">En planta</div>
        </div>
        <div class="kpi-card ${toReplenish > 0 ? 'coral' : 'green'}">
          <div class="kpi-title">Por Reponer</div>
          <div class="kpi-value">${toReplenish} u.</div>
          <div class="kpi-sub">${toReplenish > 0 ? 'Nivel Bajo' : 'Stock Óptimo'}</div>
          <div class="kpi-watermark">${ICONS.alertWatermark}</div>
        </div>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">1. Compra de Lote Nuevo</div>
        <div class="field-group">
          <label class="field-label">Proveedor</label>
          <select class="select-box" onchange="ui.repo.provider=this.value">
            ${['Plásticos del Litoral S.A.', 'Envases Andinos S.A.', 'AquaPack Ecuador'].map(pr => `
              <option value="${esc(pr)}" ${ui.repo.provider === pr ? 'selected' : ''}>${esc(pr)}</option>
            `).join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label">Tipo de Envase</label>
          <select class="select-box" onchange="ui.repo.containerType=this.value">
            ${['Botellón 20L Nuevo', 'Botellón 20L Agua Purificada', 'Botellón 20L Agua Alcalina', 'Envase 1 Galón', 'Envase 1 Litro'].map(t => `
              <option value="${esc(t)}" ${ui.repo.containerType === t ? 'selected' : ''}>${esc(t)}</option>
            `).join('')}
          </select>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">
          <div>
            <label class="field-label">Cantidad</label>
            <input class="input-box" type="number" inputmode="numeric" value="${ui.repo.qty}"
                   oninput="onRepoQtyInput(this.value)" />
          </div>
          <div>
            <label class="field-label">Costo Total ($)</label>
            <input class="input-box" type="number" inputmode="decimal" step="0.01" value="${ui.repo.cost}"
                   oninput="ui.repo.cost=parseFloat(this.value||'0')||0" />
          </div>
        </div>
      </div>

      <div class="card-blue-section">
        <div id="repo-alloc-title" class="blue-section-title" style="color:${assigned > ui.repo.qty ? 'var(--status-err-fg)' : 'var(--navy-figma)'};">
          2. Reparto Inicial (${assigned}/${ui.repo.qty} asignados)
        </div>

        ${ui.repo.allocations.map((al, idx) => `
          <div class="reparto-pill">
            <span style="font-size:13.5px;font-weight:700;flex:1;min-width:140px;">${esc(al.label)}</span>
            <div class="qty-control">
              <button class="qty-btn" onclick="changeRepoAlloc(${idx}, -5)">&minus;</button>
              <div class="qty-val">${al.qty}</div>
              <button class="qty-btn" onclick="changeRepoAlloc(${idx}, 5)">+</button>
            </div>
          </div>
        `).join('')}

        <div style="text-align:center;margin-top:6px;">
          <button class="btn-link" onclick="addRepoResponsable()">+ Agregar Responsable</button>
        </div>
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="saveReposicion()">Guardar Reposición y Stock</button>
    </div>
  `;
}

function onRepoQtyInput(val) {
  ui.repo.qty = Math.max(0, parseInt(val || '0', 10) || 0);
  const assigned = ui.repo.allocations.reduce((acc, a) => acc + Number(a.qty || 0), 0);
  const el = document.getElementById('repo-alloc-title');
  if (el) {
    el.textContent = `2. Reparto Inicial (${assigned}/${ui.repo.qty} asignados)`;
    el.style.color = assigned > ui.repo.qty ? 'var(--status-err-fg)' : 'var(--navy-figma)';
  }
}

function changeRepoAlloc(idx, delta) {
  const al = ui.repo.allocations[idx];
  if (!al) return;
  al.qty = Math.max(0, Number(al.qty) + delta);
  render();
}

function addRepoResponsable() {
  openModal('Agregar Responsable de Reparto', `
    <div class="field-group">
      <label class="field-label">Nombre / Sector / Distribuidor</label>
      <input id="new-resp-name" class="input-box" type="text" placeholder="Ej. Punto de Carga / Ruta Este" />
    </div>
    <div class="field-group">
      <label class="field-label">Cantidad inicial</label>
      <input id="new-resp-qty" class="input-box" type="number" inputmode="numeric" value="10" />
    </div>
    <button class="btn btn-primary" onclick="confirmAddRepoResp()">Agregar</button>
  `);
}

function confirmAddRepoResp() {
  const name = (document.getElementById('new-resp-name').value || '').trim();
  const qty = Math.max(0, parseInt(document.getElementById('new-resp-qty').value || '0', 10) || 0);
  if (!name) {
    showToast('Ingresa un nombre de responsable');
    return;
  }
  ui.repo.allocations.push({ label: name, qty });
  closeModal();
  render();
}

function saveReposicion() {
  const qty = Number(ui.repo.qty || 0);
  const assigned = ui.repo.allocations.reduce((a, b) => a + Number(b.qty || 0), 0);
  if (qty <= 0) {
    showToast('Ingresa una cantidad mayor a 0');
    return;
  }
  if (assigned > qty) {
    showToast(`El reparto (${assigned} u.) supera los ${qty} u. comprados`);
    return;
  }

  const bodegaQty = ui.repo.allocations[0] ? Number(ui.repo.allocations[0].qty) : qty;
  let targetProd = state.products.find(p => p.id === 'purificada20');
  if (ui.repo.containerType.includes('Alcalina')) targetProd = state.products.find(p => p.id === 'alcalina20');
  else if (ui.repo.containerType.includes('Galón')) targetProd = state.products.find(p => p.id === 'galon1');
  else if (ui.repo.containerType.includes('Litro')) targetProd = state.products.find(p => p.id === 'litro1');

  if (targetProd) {
    targetProd.stockSystem += bodegaQty;
    targetProd.physicalCount += bodegaQty;
  }
  const bodegaSec = state.sectors.find(s => s.id === 's1');
  if (bodegaSec) {
    bodegaSec.stockSystem += bodegaQty;
    bodegaSec.physicalCount += bodegaQty;
  }

  state.reposicionLogs.unshift({
    id: 'REP-' + Date.now(),
    date: state.todayDate,
    provider: ui.repo.provider,
    containerType: ui.repo.containerType,
    qty,
    cost: ui.repo.cost,
    allocations: JSON.parse(JSON.stringify(ui.repo.allocations))
  });

  saveAppState();
  render();
  showToast(`Reposición de ${qty} u. guardada (+${bodegaQty} en Bodega)`);
}

// ===== SCREEN 11: ESTADÍSTICAS Y REPORTES (Figma 28:1430) =====
function computeStatsData() {
  const filteredSales = state.sales.filter(s => {
    const mYear = ui.statsYear === 'Todos' || s.year === ui.statsYear;
    const mMonth = ui.statsMonth === 'Todos los Meses' || s.month === '12';
    const mSec = ui.statsSector === 'Todos los Sectores' ||
      (ui.statsSector === 'Distribuidores' && s.clientType === 'Distribuidor') ||
      (ui.statsSector === 'Cliente Final' && s.clientType === 'Cliente Final');
    return mYear && mMonth && mSec;
  });

  let pur = state.statsBaseline.purificadaUnits;
  let alc = state.statsBaseline.alcalinaUnits;
  let gal = state.statsBaseline.galonUnits;
  let lit = state.statsBaseline.litroUnits;

  filteredSales.forEach(s => {
    pur += Number(s.purificadaUnits || 0);
    alc += Number(s.alcalinaUnits || 0);
    gal += Number(s.galonUnits || 0);
    lit += Number(s.litroUnits || 0);
  });

  const total = Math.max(1, pur + alc + gal + lit);
  const purPct = Math.round((pur / total) * 100);
  const alcPct = Math.round((alc / total) * 100);
  const galPct = Math.round((gal / total) * 100);
  const litPct = Math.max(0, 100 - purPct - alcPct - galPct);

  const topClients = [...state.clients]
    .filter(c => ui.statsSector === 'Todos los Sectores' ||
      (ui.statsSector === 'Distribuidores' && c.type === 'Distribuidor') ||
      (ui.statsSector === 'Cliente Final' && c.type === 'Cliente Final'))
    .sort((a, b) => b.histAmount - a.histAmount);

  // Control de pérdidas dinámico
  const bodegaDiff = (state.sectors.find(s => s.id === 's1')?.physicalCount ?? 0) - (state.sectors.find(s => s.id === 's1')?.stockSystem ?? 0);
  const lavadoDiff = (state.sectors.find(s => s.id === 's2')?.physicalCount ?? 0) - (state.sectors.find(s => s.id === 's2')?.stockSystem ?? 0);
  const totalMissing = Math.abs(Math.min(0, bodegaDiff)) + Math.abs(Math.min(0, lavadoDiff));

  return { purPct, alcPct, galPct, litPct, topClients, filteredSales, bodegaDiff, lavadoDiff, totalMissing };
}

function renderEstadisticas() {
  const { purPct, alcPct, galPct, litPct, topClients, bodegaDiff, lavadoDiff, totalMissing } = computeStatsData();
  const r = 46;
  const circ = 2 * Math.PI * r;

  const segs = [
    { label: 'Agua Purificada 20L', pct: purPct, color: '#022F56' },
    { label: 'Agua Alcalina 20L', pct: alcPct, color: '#009FE3' },
    { label: 'Presentación 1 Galón', pct: galPct, color: '#60A5FA' },
    { label: 'Presentación 1 Litro', pct: litPct, color: '#CBD5E1' }
  ];

  let offsetDeg = -90;
  const circlesSvg = segs.map(s => {
    const len = (s.pct / 100) * circ;
    const rot = offsetDeg;
    offsetDeg += (s.pct / 100) * 360;
    return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${s.color}" stroke-width="20"
                    stroke-dasharray="${len} ${circ}" transform="rotate(${rot} 60 60)"/>`;
  }).join('');

  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Estadísticas y Reportes</h1>
      <p class="page-subtitle">Resumen mensual y rotación</p>

      <div class="stats-filters-grid">
        <select class="select-box" onchange="ui.statsYear=this.value;render()">
          <option ${ui.statsYear === '2026' ? 'selected' : ''}>2026</option>
          <option ${ui.statsYear === '2025' ? 'selected' : ''}>2025</option>
        </select>
        <select class="select-box" onchange="ui.statsMonth=this.value;render()">
          <option ${ui.statsMonth === 'Todos los Meses' ? 'selected' : ''}>Todos los Meses</option>
          <option ${ui.statsMonth === 'Diciembre' ? 'selected' : ''}>Diciembre</option>
        </select>
        <select class="select-box stats-filter-full" onchange="ui.statsSector=this.value;render()">
          <option ${ui.statsSector === 'Todos los Sectores' ? 'selected' : ''}>Todos los Sectores</option>
          <option ${ui.statsSector === 'Distribuidores' ? 'selected' : ''}>Distribuidores</option>
          <option ${ui.statsSector === 'Cliente Final' ? 'selected' : ''}>Cliente Final</option>
        </select>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">Producto Más Vendido</div>
        <div class="donut-layout">
          <svg width="142" height="142" viewBox="0 0 120 120" aria-label="Gráfico de ventas por producto">
            <circle cx="60" cy="60" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="20"/>
            ${circlesSvg}
          </svg>
          <div class="donut-legend-grid">
            ${segs.map(s => `
              <div class="legend-chip">
                <span class="legend-dot" style="background:${s.color};"></span>
                <span>${esc(s.label)}: <strong>${s.pct}%</strong></span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">Top Clientes (Mayor Volumen)</div>
        ${topClients.slice(0, 2).map(c => {
          const shortTitle = c.name.replace('Andrés Gómez (Dist. Norte)', 'Distribuidor Norte').replace('Marta Silva (Dist. Sur)', 'Distribuidor Sur');
          return `
            <div class="top-client-figma-row">
              <div class="initials-circle">${esc(getInitials(shortTitle))}</div>
              <div class="top-client-mid">
                <div class="top-client-name">${esc(shortTitle)}</div>
                <div class="top-client-sub2">${c.histBottles.toLocaleString('en-US')} botellones (${c.histOrders} pedidos)</div>
              </div>
              <div class="top-client-total">${fmtMoneyComma(c.histAmount)}</div>
            </div>
          `;
        }).join('')}
        <div style="text-align:right;margin-top:4px;">
          <button class="see-all-btn" onclick="openTopClientsModal()">Ver todos &rsaquo;</button>
        </div>
      </div>

      <div class="card-blue-section" style="border-color:${totalMissing > 0 ? '#D97706' : '#059669'};background:${totalMissing > 0 ? '#FFFBEB' : '#F0FDF4'};">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
          ${ICONS.warningAmber}
          <div class="blue-section-title" style="margin:0;color:${totalMissing > 0 ? 'var(--alert-fg)' : 'var(--status-ok-fg)'};">Control de Pérdidas</div>
        </div>
        <div style="font-size:15px;font-weight:800;color:var(--navy-deep);margin-bottom:4px;">
          ${totalMissing} Botellones Faltantes (${((totalMissing / 1000) * 100).toFixed(1)}%)
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);font-weight:600;">
          Bodega: ${bodegaDiff} u. &bull; Lavado: ${lavadoDiff} u.
        </div>
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="generatePdfReport()">
        ${ICONS.pdfIcon}
        <span>Generar Reporte PDF</span>
      </button>
    </div>
  `;
}

// ===== SCREEN 12: CONFIGURACIÓN GENERAL (Figma 28:1487) =====
function renderConfiguracion() {
  return `
    ${renderMainHeader()}
    <div class="page-body">
      <h1 class="page-title">Configuración General</h1>
      <p class="page-subtitle">Usuarios, tarifas y alertas de stock</p>

      <div class="card-blue-section">
        <div class="section-row">
          <div class="blue-section-title" style="margin:0;">Usuarios y Roles</div>
          <button class="btn btn-soft btn-sm" onclick="openUserModal(null)">+ Usuario</button>
        </div>

        ${state.users.map(u => `
          <div class="config-item-card">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <div class="initials-circle" style="width:38px;height:38px;font-size:14px;">${esc(getInitials(u.displayName).slice(0, 1))}</div>
              <div style="min-width:0;">
                <div class="sale-pill-name">${esc(u.displayName)}</div>
                <div class="sale-pill-sub">${esc(u.role)} &bull; ${esc(u.status)}</div>
              </div>
            </div>
            <button class="btn btn-white btn-sm" onclick="openUserModal('${u.id}')">Editar</button>
          </div>
        `).join('')}
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">Tarifas y Productos ($)</div>
        ${state.products.slice(0, 2).map(p => `
          <div class="config-item-card">
            <div style="min-width:0;">
              <div class="sale-pill-name">${esc(p.flatName)}</div>
              <div class="sale-pill-sub">Púb: ${fmtMoney(p.publicPrice)} | Dist: ${fmtMoney(p.distPrice)} | Env: ${fmtMoney(p.envasePrice)}</div>
            </div>
            <button class="btn btn-white btn-sm" onclick="openRateModal('${p.id}')">Editar</button>
          </div>
        `).join('')}
        <div style="text-align:right;">
          <button class="see-all-btn" onclick="openAllRatesModal()">
            Ver todas las presentaciones &rsaquo;
          </button>
        </div>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">Alertas de Stock Crítico</div>
        <div class="config-alerts-grid">
          <div class="config-alert-box">
            <span style="font-size:12.5px;font-weight:700;">Mín. 20L</span>
            <div class="qty-control">
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('min20L',-5)">&minus;</button>
              <div class="qty-val" style="width:38px;min-width:34px;height:36px;">${state.settings.min20L}</div>
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('min20L',5)">+</button>
            </div>
          </div>
          <div class="config-alert-box">
            <span style="font-size:12.5px;font-weight:700;">Mín. Vacíos</span>
            <div class="qty-control">
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('minVacios',-5)">&minus;</button>
              <div class="qty-val" style="width:38px;min-width:34px;height:36px;">${state.settings.minVacios}</div>
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('minVacios',5)">+</button>
            </div>
          </div>
          <div class="config-alert-box">
            <span style="font-size:12.5px;font-weight:700;">Tope Préstamo</span>
            <div class="qty-control">
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('topePrestamo',-1)">&minus;</button>
              <div class="qty-val" style="width:38px;min-width:34px;height:36px;">${state.settings.topePrestamo}</div>
              <button class="qty-btn" style="width:34px;height:36px;" onclick="changeSetting('topePrestamo',1)">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-primary" onclick="saveGeneralConfig()">Guardar Configuración</button>
    </div>
  `;
}

function changeSetting(key, delta) {
  state.settings[key] = Math.max(0, Number(state.settings[key] || 0) + delta);
  render();
}

function saveGeneralConfig() {
  saveAppState();
  showToast('Configuración general guardada');
}

// ===== SCREEN 13: MI PERFIL DE USUARIO (Figma 45:256) =====
function renderPerfil() {
  const u = state.currentUser || state.users[0];
  const emailCheck = validateEmail(u.email);
  const phoneCheck = validatePhone(u.phone);

  return `
    ${renderBackHeader('Mi Perfil de Usuario', 'Información de cuenta y credenciales')}
    <div class="page-body">
      <div class="card-blue-section">
        <div class="profile-header-card">
          <div class="profile-big-avatar">${esc(getInitials(u.displayName))}</div>
          <div style="min-width:0;flex:1;">
            <div style="font-size:20px;font-weight:900;color:var(--navy-deep);">${esc(u.displayName)}</div>
            <span class="role-pill">Rol: ${esc(u.roleFull)}</span>
            <div class="inv-loc">${ICONS.pin}<span>${esc(u.plant)}</span></div>
          </div>
        </div>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">1. Datos de Contacto</div>
        <div class="field-group">
          <label class="field-label" for="prof-email">Correo Electrónico</label>
          <div class="input-icon-wrap">
            <span class="input-left-icon">${ICONS.mail}</span>
            <input id="prof-email" class="input-box with-left-icon ${emailCheck.state === 'ok' ? 'valid' : 'invalid'}"
                   type="email" inputmode="email" value="${esc(u.email)}"
                   oninput="liveValidateProfileEmail(this)" />
          </div>
          <div id="prof-email-hint" class="field-hint ${emailCheck.state}">
            ${emailCheck.state === 'ok' ? '&#10003; ' : '&#9888; '}${esc(emailCheck.msg)}
          </div>
        </div>
        <div class="field-group">
          <label class="field-label" for="prof-phone">Teléfono de Contacto</label>
          <div class="input-icon-wrap">
            <span class="input-left-icon">${ICONS.phone}</span>
            <input id="prof-phone" class="input-box with-left-icon ${phoneCheck.state === 'ok' ? 'valid' : 'invalid'}"
                   type="tel" inputmode="numeric" maxlength="12" value="${esc(formatPhoneMask(u.phone))}"
                   oninput="liveValidateProfilePhone(this)" />
          </div>
          <div id="prof-phone-hint" class="field-hint ${phoneCheck.state}">
            ${phoneCheck.state === 'ok' ? '&#10003; ' : '&#9888; '}${esc(phoneCheck.msg)}
          </div>
        </div>
        <button class="btn btn-soft" onclick="updateProfileContact()">Actualizar Datos</button>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">2. Seguridad y Contraseña</div>
        <div class="field-group">
          <label class="field-label" for="prof-cur-pass">Contraseña Actual</label>
          <div class="input-icon-wrap">
            <input id="prof-cur-pass" class="input-box with-right-icon"
                   type="${ui.showCurPass ? 'text' : 'password'}" placeholder="*************" />
            <button type="button" class="input-right-btn" onclick="ui.showCurPass=!ui.showCurPass;render();">
              <img src="assets/icon-eye.svg" alt="" style="opacity:${ui.showCurPass ? 1 : 0.6};" />
            </button>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label" for="prof-new-pass">Nueva Contraseña</label>
          <div class="input-icon-wrap">
            <input id="prof-new-pass" class="input-box with-right-icon"
                   type="${ui.showNewPass ? 'text' : 'password'}" placeholder="Mínimo 4 caracteres" />
            <button type="button" class="input-right-btn" onclick="ui.showNewPass=!ui.showNewPass;render();">
              <img src="assets/icon-eye.svg" alt="" style="opacity:${ui.showNewPass ? 1 : 0.6};" />
            </button>
          </div>
        </div>
        <button class="btn btn-soft" onclick="changeProfilePassword()">Cambiar Contraseña</button>
      </div>

      <div class="card-blue-section">
        <div class="blue-section-title">3. Permisos de mi Rol (${esc(u.role)})</div>
        ${u.permissions.map(perm => `<div class="perm-item"><span style="color:var(--status-ok-fg);font-weight:900;">&#10003;</span><span>${esc(perm)}</span></div>`).join('')}
      </div>
    </div>

    <div class="sticky-action-bar">
      <button class="btn btn-danger" onclick="logoutUser()">
        ${ICONS.logoutIcon}
        <span>Cerrar Sesión</span>
      </button>
    </div>
  `;
}

function liveValidateProfileEmail(el) {
  const chk = validateEmail(el.value);
  el.classList.toggle('valid', chk.state === 'ok');
  el.classList.toggle('invalid', chk.state !== 'ok');
  const h = document.getElementById('prof-email-hint');
  if (h) {
    h.className = `field-hint ${chk.state === 'ok' ? 'ok' : 'err'}`;
    h.innerHTML = `${chk.state === 'ok' ? '&#10003; ' : '&#9888; '}${esc(chk.msg)}`;
  }
}

function liveValidateProfilePhone(el) {
  const masked = formatPhoneMask(el.value);
  el.value = masked;
  const chk = validatePhone(masked);
  el.classList.toggle('valid', chk.state === 'ok');
  el.classList.toggle('invalid', chk.state !== 'ok');
  const h = document.getElementById('prof-phone-hint');
  if (h) {
    h.className = `field-hint ${chk.state === 'ok' ? 'ok' : 'err'}`;
    h.innerHTML = `${chk.state === 'ok' ? '&#10003; ' : '&#9888; '}${esc(chk.msg)}`;
  }
}

function updateProfileContact() {
  const email = (document.getElementById('prof-email').value || '').trim();
  const phone = (document.getElementById('prof-phone').value || '').replace(/\D/g, '');
  if (validateEmail(email).state !== 'ok') {
    showToast('Corrige el correo electrónico antes de guardar');
    return;
  }
  if (validatePhone(phone).state !== 'ok') {
    showToast('Ingresa un teléfono válido de 9 o 10 dígitos');
    return;
  }
  const u = state.users.find(x => x.id === state.currentUser.id);
  if (u) {
    u.email = email;
    u.phone = phone;
    state.currentUser = u;
    saveAppState();
    showToast('Datos de contacto actualizados');
  }
}

function changeProfilePassword() {
  const cur = document.getElementById('prof-cur-pass').value || '';
  const nxt = document.getElementById('prof-new-pass').value || '';
  const u = state.users.find(x => x.id === state.currentUser.id);
  if (!u) return;

  const validCur = cur === u.password || (u.password === '******' && (cur === '123456' || cur === '******'));
  if (!validCur) {
    showToast('La contraseña actual no coincide');
    return;
  }
  if (nxt.length < 4) {
    showToast('La nueva contraseña debe tener al menos 4 caracteres');
    return;
  }
  u.password = nxt;
  state.currentUser = u;
  saveAppState();
  document.getElementById('prof-cur-pass').value = '';
  document.getElementById('prof-new-pass').value = '';
  showToast('Contraseña actualizada correctamente');
}

function logoutUser() {
  state.currentUser = null;
  ui.history = [];
  saveAppState();
  navigateTo('login', false);
}

// ===== MODALS & PRINT/PDF =====
function openModal(title, bodyHtml) {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  box.innerHTML = `
    <div class="modal-header">
      <h3 class="modal-title">${esc(title)}</h3>
      <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">&times;</button>
    </div>
    <div>${bodyHtml}</div>
  `;
  overlay.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function openSalesHistoryModal() {
  openModal('Historial de Ventas', `
    <p style="font-size:12.5px;color:var(--text-muted);margin-top:0;">Toque una venta para ver o imprimir el comprobante.</p>
    ${state.sales.map(s => `
      <div class="sale-pill-card" onclick="openSaleReceiptModal('${esc(s.id)}', false)">
        <div>
          <div class="sale-pill-name">${esc(s.clientName)}</div>
          <div class="sale-pill-sub">${esc(s.date)} ${esc(s.time)} &bull; ${esc(s.summary)}</div>
        </div>
        <div class="sale-pill-amount">${fmtMoney(s.total)}</div>
      </div>
    `).join('')}
  `);
}

function openSaleReceiptModal(saleId, backToInicioAfter = false) {
  const sale = state.sales.find(s => s.id === saleId);
  if (!sale) return;
  showTicketModalObj(sale, backToInicioAfter);
}

function showTicketModalObj(sale, backToInicioAfter) {
  const receiptText = `
    <div class="receipt-box">
      <div style="text-align:center;font-weight:bold;font-size:14px;">BUENAGUA - INNOVA TECH</div>
      <div style="text-align:center;margin-bottom:8px;">Planta Principal - Quito<br/>${sale.invoice ? 'FACTURA ELECTRÓNICA' : 'TICKET DE VENTA'}: ${esc(sale.id)}</div>
      <div>Fecha: ${esc(sale.date)} ${esc(sale.time)}</div>
      <div>Cliente: ${esc(sale.clientName)}</div>
      <div>RUC/CI: ${esc(sale.clientRuc)}</div>
      <div>Pago: ${esc(sale.paymentMethod)}</div>
      <hr style="border:none;border-top:1px dashed #666;margin:6px 0;" />
      ${sale.items.map(it => `
        <div style="display:flex;justify-content:space-between;">
          <span>${it.qty}x ${esc(it.shortName || it.name)}</span>
          <span>${fmtMoney(it.subtotal)}</span>
        </div>
      `).join('')}
      <hr style="border:none;border-top:1px dashed #666;margin:6px 0;" />
      <div style="display:flex;justify-content:space-between;"><span>Subtotal:</span><span>${fmtMoney(sale.subtotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span>IVA:</span><span>${fmtMoney(sale.iva)}</span></div>
      <div style="display:flex;justify-content:space-between;font-weight:bold;font-size:14px;margin-top:4px;">
        <span>TOTAL:</span><span>${fmtMoney(sale.total)}</span>
      </div>
    </div>
    <button class="btn btn-primary" style="margin-bottom:8px;" onclick='printReceipt("${esc(sale.id)}")'>
      Imprimir / Guardar PDF
    </button>
    <button class="btn btn-white" onclick="closeModal();${backToInicioAfter ? "navigateTab('inicio');" : ''}">
      Cerrar
    </button>
  `;
  openModal('Comprobante de Venta', receiptText);
}

function printReceipt(saleId) {
  const sale = state.sales.find(s => s.id === saleId) || buildOrderObject();
  const html = `
    <html><body style="font-family:monospace;padding:24px;">
      <h2 style="text-align:center;margin:0;color:#022F56;">BUENAGUA</h2>
      <p style="text-align:center;margin:4px 0 16px;">Sistema de Gestión de Botellones - InnovaTech<br/>${esc(sale.id)} | ${esc(sale.date)} ${esc(sale.time)}</p>
      <p><strong>Cliente:</strong> ${esc(sale.clientName)}<br/>
      <strong>RUC/Cédula:</strong> ${esc(sale.clientRuc)}<br/>
      <strong>Método de Pago:</strong> ${esc(sale.paymentMethod)}</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0;">
        <tr style="border-bottom:1px solid #000;"><th align="left">Producto</th><th align="right">Cant</th><th align="right">Subtotal</th></tr>
        ${sale.items.map(it => `<tr><td>${esc(it.name)}</td><td align="right">${it.qty}</td><td align="right">${fmtMoney(it.subtotal)}</td></tr>`).join('')}
      </table>
      <p style="text-align:right;">Subtotal: ${fmtMoney(sale.subtotal)}<br/>IVA: ${fmtMoney(sale.iva)}<br/><strong>TOTAL: ${fmtMoney(sale.total)}</strong></p>
    </body></html>
  `;
  if (window.BuenaguaNative && typeof window.BuenaguaNative.printHtml === 'function') {
    window.BuenaguaNative.printHtml(`Buenagua_${sale.id}`, html);
  } else {
    window.print();
  }
}

function openClientHistoryModal(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  const clientSales = state.sales.filter(s => s.clientId === c.id);

  openModal(`Historial - ${c.name}`, `
    <div class="card-outline" style="background:var(--pill-yellow);border-color:#F59E0B;">
      <strong>Envases Prestados Actuales:</strong> ${c.lent} botellones<br/>
      <span style="font-size:12.5px;color:var(--pill-yellow-fg);">Pedidos acumulados: ${c.histOrders} | Total: ${fmtMoney(c.histAmount)}</span>
    </div>
    ${c.lent > 0 ? `
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;">
        <input id="devolver-qty" class="input-box" type="number" inputmode="numeric" min="1" max="${c.lent}" value="1" style="width:76px;" />
        <button class="btn btn-primary btn-sm" style="flex:1;" onclick="returnLentBottles('${c.id}')">
          Devolver Envases
        </button>
      </div>
    ` : ''}
    <div style="font-weight:800;font-size:13.5px;margin-bottom:6px;">Pedidos Recientes</div>
    ${clientSales.length === 0
      ? '<p style="font-size:13px;color:var(--text-muted);">Sin nuevos pedidos registrados en esta sesión.</p>'
      : clientSales.map(s => `
        <div class="sale-pill-card" onclick="openSaleReceiptModal('${esc(s.id)}',false)">
          <div>
            <div class="sale-pill-name">${esc(s.id)}</div>
            <div class="sale-pill-sub">${esc(s.date)} &bull; ${esc(s.summary)}</div>
          </div>
          <div class="sale-pill-amount">${fmtMoney(s.total)}</div>
        </div>
      `).join('')}
  `);
}

function returnLentBottles(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  const qty = Math.max(1, parseInt(document.getElementById('devolver-qty').value || '1', 10) || 1);
  if (!c) return;
  const returned = Math.min(c.lent, qty);
  c.lent -= returned;
  const lavado = state.sectors.find(s => s.id === 's2');
  if (lavado) {
    lavado.physicalCount += returned;
    lavado.stockSystem += returned;
  }
  saveAppState();
  closeModal();
  render();
  showToast(`Se devolvieron ${returned} envase(s) a Zona de Lavado`);
}

function openTopClientsModal() {
  const { topClients } = computeStatsData();
  openModal('Todos los Clientes por Volumen', `
    ${topClients.map(c => `
      <div class="top-client-figma-row">
        <div class="initials-circle">${esc(getInitials(c.name))}</div>
        <div class="top-client-mid">
          <div class="top-client-name">${esc(c.name)}</div>
          <div class="top-client-sub2">${c.histBottles} botellones &bull; ${c.histOrders} ped. &bull; ${c.lent} prestados</div>
        </div>
        <div class="top-client-total">${fmtMoneyComma(c.histAmount)}</div>
      </div>
    `).join('')}
  `);
}

function generatePdfReport() {
  const m = getTodayMetrics();
  const { purPct, alcPct, galPct, litPct, topClients, totalMissing } = computeStatsData();

  const html = `
    <html><body style="font-family:Arial,sans-serif;padding:28px;color:#0F172A;">
      <div style="background:#022F56;color:#fff;padding:16px 18px;border-radius:8px;">
        <h1 style="margin:0;font-size:22px;">BUENAGUA - Reporte Ejecutivo</h1>
        <p style="margin:4px 0 0;font-size:13px;">InnovaTech | Fecha: ${esc(state.todayDate)} | ${esc(ui.statsYear)} / ${esc(ui.statsMonth)} / ${esc(ui.statsSector)}</p>
      </div>
      <h2>Resumen Operativo</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:8px;border:1px solid #ccc;"><strong>Dinero Recaudado Hoy</strong></td><td style="padding:8px;border:1px solid #ccc;">${fmtMoney(m.revenue)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ccc;"><strong>Botellones Vendidos Hoy</strong></td><td style="padding:8px;border:1px solid #ccc;">${m.bottles} u.</td></tr>
        <tr><td style="padding:8px;border:1px solid #ccc;"><strong>Rotación</strong></td><td style="padding:8px;border:1px solid #ccc;">Purificada ${purPct}% | Alcalina ${alcPct}% | Galón ${galPct}% | 1L ${litPct}%</td></tr>
        <tr><td style="padding:8px;border:1px solid #ccc;"><strong>Pérdidas Detectadas</strong></td><td style="padding:8px;border:1px solid #ccc;">${totalMissing} botellones faltantes</td></tr>
      </table>
      <h2>Top Clientes</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr style="background:#E5F0FA;"><th align="left" style="padding:8px;border:1px solid #ccc;">Cliente</th><th align="right" style="padding:8px;border:1px solid #ccc;">Pedidos</th><th align="right" style="padding:8px;border:1px solid #ccc;">Botellones</th><th align="right" style="padding:8px;border:1px solid #ccc;">Total</th></tr>
        ${topClients.map(c => `<tr><td style="padding:8px;border:1px solid #ccc;">${esc(c.name)}</td><td align="right" style="padding:8px;border:1px solid #ccc;">${c.histOrders}</td><td align="right" style="padding:8px;border:1px solid #ccc;">${c.histBottles}</td><td align="right" style="padding:8px;border:1px solid #ccc;">${fmtMoney(c.histAmount)}</td></tr>`).join('')}
      </table>
      <h2>Stock en Planta</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr style="background:#E5F0FA;"><th align="left" style="padding:8px;border:1px solid #ccc;">Producto</th><th align="right" style="padding:8px;border:1px solid #ccc;">Sistema</th><th align="right" style="padding:8px;border:1px solid #ccc;">Físico</th></tr>
        ${state.products.map(p => `<tr><td style="padding:8px;border:1px solid #ccc;">${esc(p.flatName)}</td><td align="right" style="padding:8px;border:1px solid #ccc;">${p.stockSystem}</td><td align="right" style="padding:8px;border:1px solid #ccc;">${p.physicalCount}</td></tr>`).join('')}
      </table>
    </body></html>
  `;

  if (window.BuenaguaNative && typeof window.BuenaguaNative.printHtml === 'function') {
    window.BuenaguaNative.printHtml(`Reporte_Buenagua_${ui.statsYear}`, html);
    showToast('Abriendo generador de PDF...');
  } else {
    openModal('Vista Previa de Reporte PDF', `
      <div style="font-size:13px;line-height:1.5;">
        <p><strong>Periodo:</strong> ${esc(ui.statsYear)} - ${esc(ui.statsMonth)}</p>
        <p><strong>Rotación:</strong> Purificada ${purPct}% | Alcalina ${alcPct}% | Galón ${galPct}% | 1L ${litPct}%</p>
        <p><strong>Recaudado Hoy:</strong> ${fmtMoney(m.revenue)} (${m.bottles} u.)</p>
      </div>
      <button class="btn btn-primary" onclick="window.print()">Imprimir / Guardar PDF</button>
    `);
  }
}

function openUserModal(userId) {
  const existing = userId ? state.users.find(u => u.id === userId) : null;
  openModal(existing ? `Editar Usuario: ${existing.displayName}` : 'Nuevo Usuario', `
    <div class="field-group">
      <label class="field-label">Nombre visible</label>
      <input id="usr-name" class="input-box" type="text" value="${esc(existing ? existing.displayName : '')}" placeholder="Ej. Carlos" />
    </div>
    <div class="field-group">
      <label class="field-label">Rol</label>
      <select id="usr-role" class="select-box">
        <option ${existing && existing.role === 'Administrador' ? 'selected' : ''}>Administrador</option>
        <option ${existing && existing.role === 'Trabajador Planta' ? 'selected' : ''}>Trabajador Planta</option>
      </select>
    </div>
    <div class="field-group">
      <label class="field-label">Estado</label>
      <select id="usr-status" class="select-box">
        <option ${!existing || existing.status === 'Activo' ? 'selected' : ''}>Activo</option>
        <option ${existing && existing.status === 'Inactivo' ? 'selected' : ''}>Inactivo</option>
      </select>
    </div>
    <div class="field-group">
      <label class="field-label">Contraseña</label>
      <input id="usr-pass" class="input-box" type="text" value="${esc(existing ? existing.password : '123456')}" />
    </div>
    <button class="btn btn-primary" onclick="saveUserModal('${userId || ''}')">Guardar Usuario</button>
  `);
}

function saveUserModal(userId) {
  const name = (document.getElementById('usr-name').value || '').trim();
  const role = document.getElementById('usr-role').value;
  const status = document.getElementById('usr-status').value;
  const pass = document.getElementById('usr-pass').value || '123456';
  if (!name) {
    showToast('Ingresa un nombre de usuario');
    return;
  }

  const isAdmin = role === 'Administrador';
  if (userId) {
    const u = state.users.find(x => x.id === userId);
    if (u) {
      u.displayName = name;
      u.username = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      u.role = role;
      u.roleFull = isAdmin ? 'Administrador Principal' : 'Trabajador de Planta';
      u.shortRole = isAdmin ? 'Admin' : 'Planta';
      u.status = status;
      u.password = pass;
      if (state.currentUser && state.currentUser.id === u.id) state.currentUser = u;
    }
  } else {
    state.users.push({
      id: 'u_' + Date.now(),
      username: name.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
      displayName: name,
      shortRole: isAdmin ? 'Admin' : 'Planta',
      role,
      roleFull: isAdmin ? 'Administrador Principal' : 'Trabajador de Planta',
      status,
      password: pass,
      email: name.toLowerCase() + '@buenagua.com',
      phone: '0990000000',
      plant: 'Planta Principal - Quito',
      permissions: isAdmin
        ? ['Ventas y Facturación', 'Inventario y Conteos', 'Clientes y Reposición', 'Tarifas y Reportes', 'Ver Estadísticas']
        : ['Ventas y Pedidos', 'Inventario y Conteos']
    });
  }
  saveAppState();
  closeModal();
  render();
  showToast('Usuario guardado');
}

function openRateModal(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  openModal(`Tarifa: ${p.flatName}`, `
    <div class="field-group">
      <label class="field-label">Precio Público ($)</label>
      <input id="rate-pub" class="input-box" type="number" inputmode="decimal" step="0.05" value="${p.publicPrice.toFixed(2)}" />
    </div>
    <div class="field-group">
      <label class="field-label">Precio Distribuidor ($)</label>
      <input id="rate-dist" class="input-box" type="number" inputmode="decimal" step="0.05" value="${p.distPrice.toFixed(2)}" />
    </div>
    <div class="field-group">
      <label class="field-label">Precio Envase Nuevo ($)</label>
      <input id="rate-env" class="input-box" type="number" inputmode="decimal" step="0.50" value="${p.envasePrice.toFixed(2)}" />
    </div>
    <button class="btn btn-primary" onclick="saveRateModal('${p.id}')">Guardar Tarifa</button>
  `);
}

function saveRateModal(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  p.publicPrice = Math.max(0, parseFloat(document.getElementById('rate-pub').value || '0') || 0);
  p.distPrice = Math.max(0, parseFloat(document.getElementById('rate-dist').value || '0') || 0);
  p.envasePrice = Math.max(0, parseFloat(document.getElementById('rate-env').value || '0') || 0);
  saveAppState();
  closeModal();
  render();
  showToast('Tarifa actualizada');
}

function openAllRatesModal() {
  openModal('Todas las Presentaciones', `
    ${state.products.map(p => `
      <div class="config-item-card">
        <div style="min-width:0;">
          <div class="sale-pill-name">${esc(p.flatName)}</div>
          <div class="sale-pill-sub">Púb: ${fmtMoney(p.publicPrice)} | Dist: ${fmtMoney(p.distPrice)} | Env: ${fmtMoney(p.envasePrice)}</div>
        </div>
        <button class="btn btn-white btn-sm" onclick="openRateModal('${p.id}')">Editar</button>
      </div>
    `).join('')}
  `);
}

// ===== RENDER DISPATCHER =====
function render() {
  const root = document.getElementById('screen-root');
  if (!root) return;

  if (ui.skeletonLoading) {
    root.innerHTML = renderSkeletonScreen();
    updateBottomNavActive();
    return;
  }

  switch (ui.screen) {
    case 'login':
      root.innerHTML = renderLogin();
      break;
    case 'inicio':
      root.innerHTML = renderInicio();
      break;
    case 'pedido_step1':
      root.innerHTML = renderPedidoStep1();
      break;
    case 'pedido_step2':
      root.innerHTML = renderPedidoStep2();
      break;
    case 'clientes':
      root.innerHTML = renderClientes();
      break;
    case 'cliente_form':
      root.innerHTML = renderClienteForm();
      break;
    case 'inventario':
      root.innerHTML = renderInventario();
      break;
    case 'reposicion':
      root.innerHTML = renderReposicion();
      break;
    case 'estadisticas':
      root.innerHTML = renderEstadisticas();
      break;
    case 'configuracion':
      root.innerHTML = renderConfiguracion();
      break;
    case 'perfil':
      root.innerHTML = renderPerfil();
      break;
    default:
      root.innerHTML = renderInicio();
  }

  updateBottomNavActive();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('more-icon-clientes').innerHTML = ICONS.moreClientes;
  document.getElementById('more-icon-reposicion').innerHTML = ICONS.moreReposicion;
  document.getElementById('more-icon-estadisticas').innerHTML = ICONS.moreStats;
  document.getElementById('more-icon-configuracion').innerHTML = ICONS.moreConfig;
  render();
});
