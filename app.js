// ==========================================
// Standard Tool Database with Limited Stock & Optional Notes
// ==========================================
const DEFAULT_TOOLS_DATABASE = [
  {
    "id": "hnd-001",
    "name": "Rubber Mallet",
    "barcode": "9900112233",
    "category": "Hand Tools",
    "icon": "🔨",
    "stock": 3,
    "description": "Non-marring solid rubber head mallet for gentle striking and assembly.",
    "specs": "16 oz Rubber Head, Fiberglass Handle",
    "notes": ""
  },
  {
    "id": "hnd-002",
    "name": "Long Nose",
    "barcode": "9900112244",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 1,
    "description": "Tapered long nose pliers for precision gripping, bending, and reaching tight spaces.",
    "specs": "8-inch length, Serrated jaws, Side cutter",
    "notes": ""
  },
  {
    "id": "hnd-003",
    "name": "Wire Stripper",
    "barcode": "9900112255",
    "category": "Hand Tools",
    "icon": "✂️",
    "stock": 1,
    "description": "Precision wire stripper and cutter for stranded and solid electrical wires.",
    "specs": "10-22 AWG capacity, Ergonomic cushioned grip",
    "notes": ""
  },
  {
    "id": "pwr-001",
    "name": "Power Torque",
    "barcode": "8800112233",
    "category": "Power Tools",
    "icon": "⚡",
    "stock": 1,
    "description": "High performance 20V Max cordless drill/driver. Keyless chuck.",
    "specs": "20V Max, 2-Speed, 1/2-inch Chuck",
    "notes": ""
  },
  {
    "id": "hnd-004",
    "name": "Allen Wrench",
    "barcode": "9900112266",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 10,
    "description": "L-shaped hex key wrench for hexagonal socket screws and bolts.",
    "specs": "Metric & SAE sizes, Heat-treated alloy steel",
    "notes": ""
  },
  {
    "id": "hnd-005",
    "name": "Combination Wrench",
    "barcode": "9900112277",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 1,
    "description": "Chrome-vanadium steel wrench with open-end and 12-point box-end.",
    "specs": "15° offset box end, Full polish chrome finish",
    "notes": ""
  },
  {
    "id": "hnd-006",
    "name": "Valve Lapping Grinding Sticks",
    "barcode": "9900112288",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 6,
    "description": "Dual-end suction cup lapping sticks for hand-grinding engine valves.",
    "specs": "Hardwood shaft, Oil & grease-resistant rubber cups",
    "notes": ""
  },
  {
    "id": "hnd-007",
    "name": "Oil Filter Wrench",
    "barcode": "9900112299",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 1,
    "description": "Heavy-duty strap/band wrench for removing stubborn spin-on oil filters.",
    "specs": "Adjustable 2-7/8\" to 3-7/8\" diameter, Swivel handle",
    "notes": ""
  },
  {
    "id": "hnd-008",
    "name": "Spark Plug Socket Wrench",
    "barcode": "9900112300",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 2,
    "description": "Deep-well socket with internal rubber insert to protect and hold spark plugs.",
    "specs": "3/8\" Drive, 5/8\" & 13/16\" sizes, Chrome vanadium",
    "notes": ""
  },
  {
    "id": "hnd-009",
    "name": "Extension",
    "barcode": "9900112311",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 1,
    "description": "Drive extension bar for reaching recessed fasteners and spark plugs.",
    "specs": "3/8\" Drive, 6-inch length, Knurled grip",
    "notes": ""
  },
  {
    "id": "hnd-010",
    "name": "Feeler Gauge",
    "barcode": "9900112322",
    "category": "Hand Tools",
    "icon": "📏",
    "stock": 1,
    "description": "Foldable multi-blade precision gauge for measuring valve and spark plug gaps.",
    "specs": "32 Tapered steel blades, 0.0015\" to 0.035\" (Metric/SAE)",
    "notes": ""
  },
  {
    "id": "hnd-011",
    "name": "Piston Ring Compressor",
    "barcode": "9900112333",
    "category": "Hand Tools",
    "icon": "🔧",
    "stock": 3,
    "description": "Ratcheting spring-steel band tool for safely installing pistons into cylinders.",
    "specs": "3-inch height, 2-1/8\" to 5\" capacity, Square drive key",
    "notes": ""
  },
  {
    "id": "mat-001",
    "name": "Alligator Clip",
    "barcode": "7700112233",
    "category": "Materials",
    "icon": "🔌",
    "stock": 50,
    "description": "Insulated spring-loaded metal clips for temporary electrical test connections.",
    "specs": "Red & Black PVC boots, Copper-plated steel jaws",
    "notes": ""
  },
  {
    "id": "mat-002",
    "name": "Cable Clamps",
    "barcode": "7700112244",
    "category": "Materials",
    "icon": "🔩",
    "stock": 1,
    "description": "Cushioned P-style mounting clamps for securing wires, hoses, and cables.",
    "specs": "Stainless steel with EPDM rubber cushion, Assorted sizes",
    "notes": ""
  },
  {
    "id": "hnd-012",
    "name": "Electrical Tester",
    "barcode": "9900112344",
    "category": "Hand Tools",
    "icon": "⚡",
    "stock": 2,
    "description": "Circuit test light and voltage tester for diagnosing automotive and home wiring.",
    "specs": "6V-24V DC range, Heavy-duty ground clip, Insulated probe",
    "notes": ""
  },
  {
    "id": "mat-003",
    "name": "Female Terminals",
    "barcode": "7700112255",
    "category": "Materials",
    "icon": "🔩",
    "stock": 100,
    "description": "Insulated female quick-disconnect crimp spade wire terminals.",
    "specs": "16-14 AWG (Blue), Tin-plated brass, Vinyl insulation",
    "notes": ""
  },
  {
    "id": "mat-004",
    "name": "Male Terminals",
    "barcode": "7700112266",
    "category": "Materials",
    "icon": "🔩",
    "stock": 100,
    "description": "Insulated male quick-disconnect crimp spade wire terminals.",
    "specs": "16-14 AWG (Blue), Tin-plated brass, Vinyl insulation",
    "notes": ""
  },
  {
    "id": "mat-005",
    "name": "Wire",
    "barcode": "7700112277",
    "category": "Materials",
    "icon": "〰️",
    "stock": 5,
    "description": "Stranded copper automotive and electrical hookup wire.",
    "specs": "16 AWG Stranded Copper, PVC Jacket",
    "notes": "Quantity measured in meters (5 meters max)"
  },
  {
    "id": "hnd-013",
    "name": "Steel Brush",
    "barcode": "9900112355",
    "category": "Hand Tools",
    "icon": "🧹",
    "stock": 1,
    "description": "Heavy-duty wire bristle brush for removing rust, paint, and carbon deposits.",
    "specs": "Carbon steel bristles, Ergonomic curved handle",
    "notes": ""
  },
  {
    "id": "hnd-014",
    "name": "Socket Set",
    "barcode": "9900112366",
    "category": "Hand Tools",
    "icon": "🧰",
    "stock": 3,
    "description": "Complete ratchet and metric/SAE socket assortment in molded carrying case.",
    "specs": "3/8\" & 1/4\" Drive, 40-Piece Set, Chrome Vanadium",
    "notes": ""
  },
  {
    "id": "mat-006",
    "name": "Relay Socket",
    "barcode": "7700112288",
    "category": "Materials",
    "icon": "🔌",
    "stock": 2,
    "description": "5-pin automotive relay harness socket with pre-wired color-coded leads.",
    "specs": "12V/24V 5-Pin Interlocking Base",
    "notes": ""
  },
  {
    "id": "mat-007",
    "name": "Piston Ring",
    "barcode": "7700112299",
    "category": "Materials",
    "icon": "⭕",
    "stock": 1,
    "description": "Engine piston compression and oil control ring set.",
    "specs": "Standard Bore, Cast Iron / Steel Alloy",
    "notes": ""
  },
  {
    "id": "mat-008",
    "name": "Relay",
    "barcode": "7700112300",
    "category": "Materials",
    "icon": "🎛️",
    "stock": 2,
    "description": "Standard 12V 30A/40A SPDT automotive switching relay.",
    "specs": "12V DC Coil, 4/5-Pin Plug-In",
    "notes": ""
  },
  {
    "id": "mat-009",
    "name": "Headlight Relay",
    "barcode": "7700112311",
    "category": "Materials",
    "icon": "💡",
    "stock": 2,
    "description": "High-current automotive headlight control relay assembly.",
    "specs": "12V DC, Dual-Circuit High/Low Beam Support",
    "notes": ""
  },
  {
    "id": "mat-010",
    "name": "Wiper",
    "barcode": "7700112322",
    "category": "Materials",
    "icon": "🚘",
    "stock": 2,
    "description": "All-weather replacement windshield wiper blade assembly.",
    "specs": "18-inch Universal Hook Mount, Graphite-Coated Rubber",
    "notes": ""
  }
];

const COURSE_OPTIONS = [
  "Diploma in Civil Engineering Technology (DCvET)",
  "Diploma in Computer Engineering Technology (DCET)",
  "Diploma in Electrical Engineering Technology (DEET)",
  "Diploma in Electronics Engineering Technology (DECET)",
  "Diploma in Information Communication Technology (DICT)",
  "Diploma in Mechanical Engineering Technology (DMET)",
  "Diploma in Office Management Technology (DOMT)",
  "Diploma in Railway Engineering Technology (DRET)"
];

// ==========================================
// App State Properties Initialization
// ==========================================
let tools = JSON.parse(localStorage.getItem('invent_tools_v3')) || JSON.parse(JSON.stringify(DEFAULT_TOOLS_DATABASE));
let transactions = JSON.parse(localStorage.getItem('invent_txns_v3')) || [];
let session = JSON.parse(localStorage.getItem('invent_session_v3')) || null;

let isSignUpMode = false;
let activeStudentTab = 'borrow';
let activeAdminTab = 'dashboard';
let cart = []; // [{ tool, quantity, note }]
let searchQuery = '';
let categoryFilter = 'all';
let lastTxn = null;

let isScannerOpen = false;
let scannerMode = 'borrow'; // 'borrow' | 'return'
let html5QrcodeScanner = null;

let editingTool = null;
let sheetSettings = {
  spreadsheetId: localStorage.getItem('invent_sheet_id') || '',
  tabName: localStorage.getItem('invent_sheet_tab') || 'Inventory',
  apiUrl: localStorage.getItem('invent_api_url') || 'https://script.google.com/macros/s/AKfycbzZVyBf-7ZKBgsERA-szrUTt_DsRc4uXa0GNc0OTVu9CHw_gG3MaPpfuA8CLSnrxIKB/exec'
};

// ==========================================
// DOM Elements Registry Cache Reference
// ==========================================
const stepAuth = document.getElementById('step-auth');
const stepProfileSetup = document.getElementById('step-profile-setup');
const stepMain = document.getElementById('step-main');
const stepReceipt = document.getElementById('step-receipt');

const studentWorkspace = document.getElementById('student-workspace');
const adminWorkspace = document.getElementById('admin-workspace');

const toastContainer = document.getElementById('toast-container');
const toastMessage = document.getElementById('toast-message');

// ==========================================
// Stock Availability Calculation Helper
// ==========================================
function getAvailableStock(toolId) {
  const tool = tools.find(t => t.id === toolId);
  if (!tool) return 0;
  const totalStock = Number.isFinite(Number(tool.stock)) ? Number(tool.stock) : 0;

  const activeBorrowedQty = transactions
    .filter(txn => txn.status === 'Active')
    .reduce((sum, txn) => {
      const match = txn.items.find(i => i.toolId === toolId);
      return sum + (match ? Number(match.quantity) : 0);
    }, 0);

  return Math.max(0, totalStock - activeBorrowedQty);
}

// Initialize Lifecycle App
document.addEventListener('DOMContentLoaded', () => {
  setupProfileCoursesDropdown();
  registerGlobalEventListeners();
  loadSavedSheetSettingsInputs();
  checkSessionRouting();
});

function setupProfileCoursesDropdown() {
  const selectNode = document.getElementById('profile-course');
  if (selectNode) {
    COURSE_OPTIONS.forEach(course => {
      const opt = document.createElement('option');
      opt.value = course;
      opt.textContent = course;
      selectNode.appendChild(opt);
    });
  }
}

function loadSavedSheetSettingsInputs() {
  document.getElementById('sheet-settings-id').value = sheetSettings.spreadsheetId;
  document.getElementById('sheet-settings-tabname').value = sheetSettings.tabName;
  document.getElementById('sheet-settings-apiurl').value = sheetSettings.apiUrl;
}

function checkSessionRouting() {
  const userBadge = document.getElementById('header-user-badge');
  const nameLabel = document.getElementById('user-display-name');
  const roleLabel = document.getElementById('user-display-role');

  document.querySelectorAll('.workspace-step').forEach(node => node.classList.add('hidden'));

  if (session) {
    userBadge.classList.remove('hidden');
    nameLabel.textContent = session.studentInfo ? session.studentInfo.name : session.studentNumber;
    roleLabel.textContent = `${session.role} Account`;

    if (session.role === 'admin') {
      stepMain.classList.remove('hidden');
      studentWorkspace.classList.add('hidden');
      adminWorkspace.classList.remove('hidden');
      renderAdminWorkspace();
    } else if (session.studentInfo && session.studentInfo.name) {
      stepMain.classList.remove('hidden');
      adminWorkspace.classList.add('hidden');
      studentWorkspace.classList.remove('hidden');
      renderStudentWorkspace();
    } else {
      stepProfileSetup.classList.remove('hidden');
    }
  } else {
    userBadge.classList.add('hidden');
    stepAuth.classList.remove('hidden');
    toggleAuthUIElements();
  }
}

// ==========================================
// Notification Toasts & Audio Feedback Synths
// ==========================================
function showToast(msg, type = 'success') {
  toastMessage.textContent = msg;
  toastContainer.className = `toast-container ${type}`;
  toastContainer.classList.remove('hidden');
  
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toastContainer.classList.add('hidden');
  }, 3200);
}

function playBeepSynth() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (err) {
    console.log('Web Audio context blocked/unsupported', err);
  }
}

// ==========================================
// Event Dispatcher Listeners Registration
// ==========================================
function registerGlobalEventListeners() {
  document.getElementById('toggle-auth-mode-btn').addEventListener('click', () => {
    isSignUpMode = !isSignUpMode;
    toggleAuthUIElements();
  });

  document.getElementById('auth-form').addEventListener('submit', handleAuthSubmit);
  document.getElementById('profile-form').addEventListener('submit', handleProfileSubmit);
  document.getElementById('logout-btn').addEventListener('click', handleLogout);

  // Student routing tabs
  document.querySelectorAll('[data-tab]').forEach(tabBtn => {
    tabBtn.addEventListener('click', (e) => {
      document.querySelectorAll('[data-tab]').forEach(btn => btn.classList.remove('active'));
      e.currentTarget.classList.add('active');
      activeStudentTab = e.currentTarget.getAttribute('data-tab');
      
      document.querySelectorAll('#student-workspace .tab-content').forEach(tc => tc.classList.add('hidden'));
      document.getElementById(`student-tab-${activeStudentTab}`).classList.remove('hidden');
      renderStudentWorkspace();
    });
  });

  // Catalog search filtering listeners
  document.getElementById('catalog-search').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderStudentCatalog();
  });

  document.getElementById('category-filters-container').addEventListener('click', (e) => {
    if (e.target.classList.contains('pill-btn')) {
      document.querySelectorAll('#category-filters-container .pill-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      categoryFilter = e.target.getAttribute('data-cat');
      renderStudentCatalog();
    }
  });

  // Cart handling bindings
  document.getElementById('verify-counts-checkbox').addEventListener('change', (e) => {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (e.target.checked && cart.length > 0) {
      checkoutBtn.removeAttribute('disabled');
    } else {
      checkoutBtn.setAttribute('disabled', true);
    }
  });

  document.getElementById('checkout-btn').addEventListener('click', handleCheckout);

  // Scanner modal bindings
  document.getElementById('open-scanner-borrow-btn').addEventListener('click', () => openScannerModal('borrow'));
  document.getElementById('open-scanner-return-btn').addEventListener('click', () => openScannerModal('return'));
  document.getElementById('close-scanner-modal-btn').addEventListener('click', closeScannerModal);
  document.getElementById('manual-barcode-trigger-btn').addEventListener('click', () => {
    const val = document.getElementById('manual-barcode-input').value;
    if (val.trim()) {
      handleSuccessfulScan(val.trim());
      document.getElementById('manual-barcode-input').value = '';
    } else {
      showToast('Please specify a barcode string value', 'error');
    }
  });

  // Receipt interface close event
  document.getElementById('receipt-close-btn').addEventListener('click', () => {
    checkSessionRouting();
  });

  // Admin routing tabs
  document.querySelectorAll('[data-admin-tab]').forEach(tabBtn => {
    tabBtn.addEventListener('click', (e) => {
      document.querySelectorAll('[data-admin-tab]').forEach(btn => btn.classList.remove('active'));
      e.currentTarget.classList.add('active');
      activeAdminTab = e.currentTarget.getAttribute('data-admin-tab');
      
      document.querySelectorAll('#admin-workspace .admin-tab-content').forEach(tc => tc.classList.add('hidden'));
      document.getElementById(`admin-tab-${activeAdminTab}`).classList.remove('hidden');
      renderAdminWorkspace();
    });
  });

  // Admin Tool CRUD Form handle
  document.getElementById('admin-tool-form').addEventListener('submit', handleAddOrEditTool);
  document.getElementById('admin-cancel-tool-edit').addEventListener('click', resetAdminToolForm);
  document.getElementById('admin-reset-defaults-btn').addEventListener('click', () => {
    if (confirm('Reset tool catalog and quantities back to the default inventory list?')) {
      tools = JSON.parse(JSON.stringify(DEFAULT_TOOLS_DATABASE));
      localStorage.setItem('invent_tools_v3', JSON.stringify(tools));
      resetAdminToolForm();
      renderAdminInventoryCRUDList();
      showToast('Default tool inventory & quantities restored!', 'success');
    }
  });

  // Admin settings spreadsheet sync
  document.getElementById('sheet-settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    sheetSettings.spreadsheetId = document.getElementById('sheet-settings-id').value.trim();
    sheetSettings.tabName = document.getElementById('sheet-settings-tabname').value.trim() || 'Inventory';
    sheetSettings.apiUrl = document.getElementById('sheet-settings-apiurl').value.trim();

    localStorage.setItem('invent_sheet_id', sheetSettings.spreadsheetId);
    localStorage.setItem('invent_sheet_tab', sheetSettings.tabName);
    localStorage.setItem('invent_api_url', sheetSettings.apiUrl);

    showToast('Spreadsheet configuration paths saved locally!', 'success');
  });
}

// ==========================================
// Authentication Workflow Pipeline Handling
// ==========================================
function toggleAuthUIElements() {
  const title = document.getElementById('auth-title');
  const desc = document.getElementById('auth-desc');
  const submitBtn = document.getElementById('auth-submit-btn');
  const toggleBtn = document.getElementById('toggle-auth-mode-btn');

  const confirmIdGroup = document.getElementById('signup-confirm-id-group');
  const confirmPwGroup = document.getElementById('signup-confirm-pw-group');

  if (isSignUpMode) {
    title.textContent = 'Create Inventory Account';
    desc.textContent = 'Sign up with your college student format to borrow tools.';
    submitBtn.textContent = 'Create Account';
    toggleBtn.textContent = 'Already have an account? Sign In';
    confirmIdGroup.classList.remove('hidden');
    confirmPwGroup.classList.remove('hidden');
  } else {
    title.textContent = 'Sign In to Proceed';
    desc.textContent = 'Enter your valid pupil credentials or administrator code.';
    submitBtn.textContent = 'Authenticate Access';
    toggleBtn.textContent = "Don't have an account? Sign Up";
    confirmIdGroup.classList.add('hidden');
    confirmPwGroup.classList.add('hidden');
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const studentNum = document.getElementById('auth-student-number').value.trim().toUpperCase();
  const pass = document.getElementById('auth-password').value;

  if (studentNum === 'ADMIN' && pass === 'admin123') {
    session = { studentNumber: 'ADMIN', role: 'admin', studentInfo: { name: 'System Administrator' } };
    localStorage.setItem('invent_session_v3', JSON.stringify(session));
    showToast('Logged in as System Administrator', 'success');
    checkSessionRouting();
    return;
  }

  const PUPPattern = /^\d{4}-\d{5}-[A-Z]{2}-\d$/;
  if (studentNum !== 'ADMIN' && !PUPPattern.test(studentNum)) {
    showToast('Invalid format. Please follow (e.g., 2023-12345-MN-0)', 'error');
    return;
  }

  if (isSignUpMode) {
    const confirmNum = document.getElementById('auth-confirm-student-number').value.trim().toUpperCase();
    const confirmPass = document.getElementById('auth-confirm-password').value;

    if (studentNum !== confirmNum) {
      showToast('Student Numbers do not match', 'error');
      return;
    }
    if (pass !== confirmPass) {
      showToast('Passwords do not match', 'error');
      return;
    }
    if (pass.length < 5) {
      showToast('Password must be at least 5 characters long', 'error');
      return;
    }

    session = { studentNumber: studentNum, role: 'student', studentInfo: null };
  } else {
    if (pass.length < 5) {
      showToast('Password should be at least 5 characters', 'error');
      return;
    }

    const matchedTxn = transactions.find(t => t.studentNumber === studentNum);
    const cachedProfile = matchedTxn ? {
      name: matchedTxn.studentName,
      course: matchedTxn.course,
      section: matchedTxn.section,
      instructor: matchedTxn.professor,
      subject: matchedTxn.subject
    } : null;

    session = { studentNumber: studentNum, role: 'student', studentInfo: cachedProfile };
  }

  localStorage.setItem('invent_session_v3', JSON.stringify(session));
  showToast(session.studentInfo ? `Welcome back, ${session.studentInfo.name}!` : 'Account validated successfully!', 'success');
  checkSessionRouting();
}

function handleProfileSubmit(e) {
  e.preventDefault();
  const profileFormObj = {
    name: document.getElementById('profile-name').value.trim(),
    course: document.getElementById('profile-course').value,
    section: document.getElementById('profile-section').value.trim(),
    instructor: document.getElementById('profile-instructor').value.trim(),
    subject: document.getElementById('profile-subject').value.trim()
  };

  session.studentInfo = profileFormObj;
  localStorage.setItem('invent_session_v3', JSON.stringify(session));
  showToast('Profile configuration records loaded successfully!', 'success');
  checkSessionRouting();
}

function handleLogout() {
  session = null;
  cart = [];
  lastTxn = null;
  localStorage.removeItem('invent_session_v3');
  
  document.getElementById('auth-student-number').value = '';
  document.getElementById('auth-password').value = '';
  document.getElementById('auth-confirm-student-number').value = '';
  document.getElementById('auth-confirm-password').value = '';
  
  showToast('Logged out successfully from session context.', 'info');
  checkSessionRouting();
}

// ==========================================
// Live Hardware QR/Barcode Engine Handlers
// ==========================================
function openScannerModal(mode) {
  scannerMode = mode;
  isScannerOpen = true;
  
  document.getElementById('scanner-modal-title').textContent = mode === 'borrow' ? 'Scan Equipment to Borrow' : 'Scan Equipment to Return';
  document.getElementById('scanner-modal').classList.remove('hidden');
  document.getElementById('scanner-camera-error').classList.add('hidden');

  setTimeout(() => {
    if (typeof Html5Qrcode !== "undefined") {
      html5QrcodeScanner = new Html5Qrcode("react-scan-camera-feed");
      html5QrcodeScanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
        (decodedText) => {
          handleSuccessfulScan(decodedText);
        },
        () => {}
      ).catch(err => {
        console.error(err);
        const errFrame = document.getElementById('scanner-camera-error');
        errFrame.textContent = "Camera access denied or secure context (HTTPS) environment required. Use manual barcode input below.";
        errFrame.classList.remove('hidden');
      });
    } else {
      showToast('Barcode scanner engine not loaded yet.', 'error');
    }
  }, 350);
}

function closeScannerModal() {
  isScannerOpen = false;
  document.getElementById('scanner-modal').classList.add('hidden');
  if (html5QrcodeScanner && html5QrcodeScanner.isScanning) {
    html5QrcodeScanner.stop().then(() => html5QrcodeScanner.clear()).catch(e => console.error(e));
  }
}

function addToolToCartWithStockCheck(tool) {
  const available = getAvailableStock(tool.id);
  const existing = cart.find(item => item.tool.id === tool.id);
  const currentInCart = existing ? existing.quantity : 0;

  if (available <= 0) {
    showToast(`${tool.name} is currently out of stock.`, 'error');
    return false;
  }

  if (currentInCart + 1 > available) {
    showToast(`Limit reached: Only ${available} available for ${tool.name}.`, 'warning');
    return false;
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ tool, quantity: 1, note: '' });
  }
  return true;
}

function handleSuccessfulScan(barcode) {
  playBeepSynth();
  const matchedTool = tools.find(t => t.barcode === barcode || t.id.toLowerCase() === barcode.toLowerCase());

  if (matchedTool) {
    if (scannerMode === 'borrow') {
      if (addToolToCartWithStockCheck(matchedTool)) {
        showToast(`Added: ${matchedTool.name} to borrowing list.`, 'success');
        renderStudentCatalog();
        renderCartUI();
      }
    } else {
      handleDirectScanReturn(matchedTool);
    }
  } else {
    showToast(`Unrecognized barcode signature target: "${barcode}"`, 'warning');
  }
  closeScannerModal();
}

function handleDirectScanReturn(tool) {
  let updatedAny = false;
  let transactionReferenceId = null;

  transactions = transactions.map(t => {
    if (t.studentNumber === session.studentNumber && t.status === 'Active') {
      const containsTool = t.items.some(item => item.toolId === tool.id);
      if (containsTool) {
        updatedAny = true;
        transactionReferenceId = t.transactionId;
        return { ...t, status: 'Returned', returnTimestamp: new Date().toISOString() };
      }
    }
    return t;
  });

  if (updatedAny) {
    localStorage.setItem('invent_txns_v3', JSON.stringify(transactions));
    showToast(`Successfully registered tool return for ${tool.name}!`, 'success');
    renderStudentWorkspace();
    
    if (sheetSettings.apiUrl && transactionReferenceId) {
      sendRemoteSpreadsheetSync(transactionReferenceId, 'Returned');
    }
  } else {
    showToast(`No open borrowing logs found on your account for: ${tool.name}`, 'error');
  }
}

// ==========================================
// Student Panel Logic & Rendering Modules
// ==========================================
function renderStudentWorkspace() {
  if (activeStudentTab === 'borrow') {
    renderStudentCatalog();
    renderCartUI();
  } else if (activeStudentTab === 'returns') {
    renderStudentActiveReturns();
  } else if (activeStudentTab === 'history') {
    renderStudentTransactionLogs();
  }
}

function renderStudentCatalog() {
  const container = document.getElementById('catalog-list');
  container.innerHTML = '';

  const list = tools.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchStr = t.name.toLowerCase().includes(q) || 
                     t.id.toLowerCase().includes(q) || 
                     t.barcode.includes(searchQuery) ||
                     (t.notes && t.notes.toLowerCase().includes(q));
    const matchCat = categoryFilter === 'all' || t.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchStr && matchCat;
  });

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">No tools found matching your filters.</div>`;
    return;
  }

  list.forEach(tool => {
    const available = getAvailableStock(tool.id);
    const totalStock = Number(tool.stock) || 0;
    const inCartItem = cart.find(c => c.tool.id === tool.id);
    const inCartQty = inCartItem ? inCartItem.quantity : 0;
    const remainingToPick = Math.max(0, available - inCartQty);

    let stockClass = 'available';
    let stockLabel = `${available} / ${totalStock} Available`;
    if (available === 0) {
      stockClass = 'empty';
      stockLabel = `Out of Stock (0/${totalStock})`;
    } else if (available <= 2) {
      stockClass = 'low';
    }

    const noteHtml = tool.notes
      ? `<div class="tool-note-box">📝 ${tool.notes}</div>`
      : '';

    const card = document.createElement('div');
    card.className = `tool-catalog-item ${available === 0 ? 'out-of-stock' : ''}`;
    card.innerHTML = `
      <div class="tool-meta-row">
        <div class="tool-meta-left">
          <span class="tool-avatar">${tool.icon || '🔧'}</span>
          <div class="tool-info">
            <h4 class="tool-title-text">${tool.name}</h4>
            <p class="tool-category-badge">${tool.category}</p>
          </div>
        </div>
        <span class="stock-pill ${stockClass}">${stockLabel}</span>
      </div>
      <p class="tool-desc-text">${tool.description || 'No equipment description specified.'}</p>
      ${noteHtml}
      <div class="tool-footer-row">
        <span class="tool-specs-label">${tool.specs || 'Standard Specs'}</span>
        <button type="button" class="btn-blue-sm add-cart-btn" ${remainingToPick <= 0 ? 'disabled' : ''}>
          ${available === 0 ? 'Unavailable' : (remainingToPick <= 0 ? 'Max Selected' : 'Add to List')}
        </button>
      </div>
    `;
    card.querySelector('.add-cart-btn').addEventListener('click', () => {
      if (addToolToCartWithStockCheck(tool)) {
        showToast(`Added ${tool.name} to list`, 'success');
        renderStudentCatalog();
        renderCartUI();
      }
    });
    container.appendChild(card);
  });
}

function renderCartUI() {
  const container = document.getElementById('cart-items-container');
  const actionsBox = document.getElementById('cart-actions-box');
  const checkbox = document.getElementById('verify-counts-checkbox');
  const checkoutBtn = document.getElementById('checkout-btn');
  
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-state text-center py-8">
        <p class="text-xs text-slate-400 font-medium">Your checklist window is empty.</p>
        <p class="text-[10px] text-slate-300 mt-1">Scan or choose tools to start layout.</p>
      </div>
    `;
    actionsBox.classList.add('hidden');
    checkbox.checked = false;
    checkoutBtn.setAttribute('disabled', true);
    return;
  }

  actionsBox.classList.remove('hidden');

  cart.forEach(item => {
    const maxAvail = getAvailableStock(item.tool.id);
    const row = document.createElement('div');
    row.className = 'cart-item-card';
    row.innerHTML = `
      <div class="cart-item-top">
        <div class="cart-item-details">
          <span class="cart-item-icon">${item.tool.icon || '🔧'}</span>
          <div>
            <h5 class="cart-item-name">${item.tool.name}</h5>
            <p class="cart-item-sub font-mono">${item.tool.id} • Max: ${maxAvail}</p>
          </div>
        </div>
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn dec-btn">-</button>
          <span class="qty-value">${item.quantity}</span>
          <button type="button" class="qty-btn inc-btn" ${item.quantity >= maxAvail ? 'disabled' : ''}>+</button>
          <button type="button" class="cart-trash-btn" title="Remove">×</button>
        </div>
      </div>
      <input type="text" class="cart-item-note-input" placeholder="Optional item note (e.g., size, condition, length)..." value="${item.note || ''}" />
    `;

    row.querySelector('.dec-btn').addEventListener('click', () => {
      item.quantity -= 1;
      cart = cart.filter(i => i.quantity > 0);
      renderStudentCatalog();
      renderCartUI();
    });

    row.querySelector('.inc-btn').addEventListener('click', () => {
      if (item.quantity < maxAvail) {
        item.quantity += 1;
        renderStudentCatalog();
        renderCartUI();
      } else {
        showToast(`Only ${maxAvail} units available for ${item.tool.name}.`, 'warning');
      }
    });

    row.querySelector('.cart-trash-btn').addEventListener('click', () => {
      cart = cart.filter(i => i.tool.id !== item.tool.id);
      showToast('Removed item from cart', 'info');
      renderStudentCatalog();
      renderCartUI();
    });

    row.querySelector('.cart-item-note-input').addEventListener('input', (e) => {
      item.note = e.target.value;
    });

    container.appendChild(row);
  });

  if (checkbox.checked) {
    checkoutBtn.removeAttribute('disabled');
  } else {
    checkoutBtn.setAttribute('disabled', true);
  }
}

function handleCheckout() {
  if (cart.length === 0) return;
  if (!document.getElementById('verify-counts-checkbox').checked) {
    showToast('You must verify your physical inventory tool counts match', 'error');
    return;
  }

  // Re-validate stock before finalizing checkout
  for (const item of cart) {
    const available = getAvailableStock(item.tool.id);
    if (item.quantity > available) {
      showToast(`Insufficient stock for ${item.tool.name}. Only ${available} left.`, 'error');
      return;
    }
  }

  const transactionId = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
  const timestamp = new Date().toISOString();
  const generalNote = document.getElementById('checkout-general-note').value.trim();

  const newTxn = {
    transactionId,
    timestamp,
    studentNumber: session.studentNumber,
    studentName: session.studentInfo.name,
    course: session.studentInfo.course,
    section: session.studentInfo.section,
    professor: session.studentInfo.instructor,
    subject: session.studentInfo.subject,
    generalNote,
    status: 'Active',
    items: cart.map(item => ({
      toolId: item.tool.id,
      name: item.tool.name,
      category: item.tool.category,
      barcode: item.tool.barcode,
      quantity: item.quantity,
      note: (item.note || '').trim()
    }))
  };

  transactions = [newTxn, ...transactions];
  localStorage.setItem('invent_txns_v3', JSON.stringify(transactions));
  
  lastTxn = newTxn;
  cart = [];
  document.getElementById('checkout-general-note').value = '';
  document.getElementById('verify-counts-checkbox').checked = false;

  renderReceiptInvoice(newTxn);
  
  document.querySelectorAll('.workspace-step').forEach(node => node.classList.add('hidden'));
  stepReceipt.classList.remove('hidden');

  if (sheetSettings.apiUrl) {
    sendRemoteSpreadsheetCheckout(newTxn);
  }
}

function renderStudentActiveReturns() {
  const container = document.getElementById('active-borrows-list');
  container.innerHTML = '';

  const activeTxns = transactions.filter(t => t.studentNumber === session.studentNumber && t.status === 'Active');

  if (activeTxns.length === 0) {
    container.innerHTML = `<div class="empty-state text-center py-6">You do not hold any active borrowed equipment items at this moment.</div>`;
    return;
  }

  activeTxns.forEach(txn => {
    const card = document.createElement('div');
    card.className = 'active-borrow-card';
    
    const itemsListHtml = txn.items.map(i => `
      <li class="text-xs font-medium">
        ${i.name} <span class="text-slate-400 font-bold">x${i.quantity}</span>
        ${i.note ? `<span class="text-blue-600 font-semibold"> — Note: ${i.note}</span>` : ''}
      </li>
    `).join('');

    const generalNoteHtml = txn.generalNote
      ? `<p class="text-xs text-slate-600 mt-2"><strong>Borrowing Note:</strong> ${txn.generalNote}</p>`
      : '';

    card.innerHTML = `
      <div class="flex justify-between items-start gap-4">
        <div>
          <span class="font-mono font-bold text-xs text-blue-600">${txn.transactionId}</span>
          <p class="text-[10px] text-slate-400 mt-0.5">Checked-out: ${new Date(txn.timestamp).toLocaleString()}</p>
          <ul class="mt-3 space-y-1 list-disc pl-4">${itemsListHtml}</ul>
          ${generalNoteHtml}
        </div>
        <button type="button" class="btn btn-light-sm manual-return-item-btn shrink-0">Return Record</button>
      </div>
    `;

    card.querySelector('.manual-return-item-btn').addEventListener('click', () => {
      txn.status = 'Returned';
      txn.returnTimestamp = new Date().toISOString();
      localStorage.setItem('invent_txns_v3', JSON.stringify(transactions));
      showToast('Equipment logged and returned successfully!', 'success');
      renderStudentActiveReturns();
      
      if (sheetSettings.apiUrl) {
        sendRemoteSpreadsheetSync(txn.transactionId, 'Returned');
      }
    });

    container.appendChild(card);
  });
}

function renderStudentTransactionLogs() {
  const body = document.getElementById('student-history-table-body');
  body.innerHTML = '';

  const studentLogs = transactions.filter(t => t.studentNumber === session.studentNumber);

  if (studentLogs.length === 0) {
    body.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-xs text-slate-400">No account history found.</td></tr>`;
    return;
  }

  studentLogs.forEach(txn => {
    const row = document.createElement('tr');
    const labelItems = txn.items
      .map(i => `${i.name} (x${i.quantity})${i.note ? ` [${i.note}]` : ''}`)
      .join(', ');
    const noteLine = txn.generalNote ? `<div class="text-[10px] text-blue-600 mt-0.5">Note: ${txn.generalNote}</div>` : '';
    const statusBadge = txn.status === 'Active' ? '<span class="status-badge amber">Active</span>' : '<span class="status-badge emerald">Returned</span>';

    row.innerHTML = `
      <td class="font-mono font-bold text-xs">${txn.transactionId}</td>
      <td class="text-xs">${new Date(txn.timestamp).toLocaleString()}</td>
      <td class="text-xs max-w-xs">${labelItems}${noteLine}</td>
      <td>${statusBadge}</td>
    `;
    body.appendChild(row);
  });
}

function renderReceiptInvoice(txn) {
  const body = document.getElementById('receipt-invoice-body');
  const itemsHtml = txn.items.map(i => `
    <div class="invoice-item-row py-1.5 border-b border-dashed">
      <div class="flex justify-between text-xs">
        <span class="text-slate-600">${i.name} (${i.toolId})</span>
        <span class="font-bold text-slate-800">x${i.quantity}</span>
      </div>
      ${i.note ? `<div class="text-[10px] text-blue-600 mt-0.5">Note: ${i.note}</div>` : ''}
    </div>
  `).join('');

  const generalNoteHtml = txn.generalNote
    ? `<p class="mt-1"><span class="font-bold text-slate-500">General Note:</span> ${txn.generalNote}</p>`
    : '';

  body.innerHTML = `
    <div class="invoice-title-block border-b pb-3 mb-4 text-center">
      <h3 class="font-extrabold text-base text-slate-800 tracking-tight">${txn.transactionId}</h3>
      <p class="text-[10px] text-slate-400 font-mono mt-0.5">${new Date(txn.timestamp).toLocaleString()}</p>
    </div>
    <div class="invoice-meta space-y-1 mb-4 bg-slate-50 p-3 rounded-2xl border text-[11px]">
      <p><span class="font-bold text-slate-500">Borrower:</span> ${txn.studentName} (${txn.studentNumber})</p>
      <p class="truncate"><span class="font-bold text-slate-500">Course:</span> ${txn.course}</p>
      <p><span class="font-bold text-slate-500">Class Section:</span> ${txn.section} | <span class="font-bold text-slate-500">Subject:</span> ${txn.subject}</p>
      <p><span class="font-bold text-slate-500">Professor:</span> ${txn.professor}</p>
      ${generalNoteHtml}
    </div>
    <div class="invoice-items-heading text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 pl-1">Equipment Handout List</div>
    <div class="invoice-items-container space-y-1">${itemsHtml}</div>
  `;
}

// ==========================================
// Admin Panel Logic & CRUD Data Engines
// ==========================================
function renderAdminWorkspace() {
  calculateAdminAnalytics();
  if (activeAdminTab === 'transactions') {
    renderAdminGlobalTransactions();
  } else if (activeAdminTab === 'inventory') {
    renderAdminInventoryCRUDList();
  }
}

function calculateAdminAnalytics() {
  const totalBorrows = transactions.length;
  const activeBorrows = transactions.filter(t => t.status === 'Active').length;
  const returnedBorrows = totalBorrows - activeBorrows;
  const totalUsers = new Set(transactions.map(t => t.studentNumber)).size;

  document.getElementById('stat-total-borrows').textContent = totalBorrows;
  document.getElementById('stat-active-borrows').textContent = activeBorrows;
  document.getElementById('stat-returned-borrows').textContent = returnedBorrows;
  document.getElementById('stat-total-users').textContent = totalUsers;

  const categoryCounts = { "Power Tools": 0, "Hand Tools": 0, "Materials": 0 };
  transactions.forEach(t => {
    t.items.forEach(i => {
      const matchedKey = Object.keys(categoryCounts).find(
        k => k.toLowerCase() === (i.category || '').toLowerCase()
      );
      if (matchedKey) {
        categoryCounts[matchedKey] += Number(i.quantity) || 0;
      }
    });
  });

  const maxVolume = Math.max(...Object.values(categoryCounts), 1);
  const chartContainer = document.getElementById('analytics-category-chart');
  chartContainer.innerHTML = '';

  Object.entries(categoryCounts).forEach(([cat, val]) => {
    const pct = (val / maxVolume) * 100;
    const barRow = document.createElement('div');
    barRow.className = 'chart-bar-row';
    barRow.innerHTML = `
      <div class="bar-label-text text-xs font-semibold w-24">${cat}</div>
      <div class="bar-track flex-1 bg-slate-100 h-5 rounded-lg overflow-hidden relative">
        <div class="bar-fill bg-blue-600 h-full rounded-lg transition-all" style="width: ${pct}%"></div>
        <span class="bar-value-text absolute inset-y-0 left-3 flex items-center text-[10px] font-bold text-slate-700">${val} units</span>
      </div>
    `;
    chartContainer.appendChild(barRow);
  });
}

function renderAdminGlobalTransactions() {
  const body = document.getElementById('admin-transactions-table-body');
  body.innerHTML = '';

  if (transactions.length === 0) {
    body.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-xs text-slate-400">No system transaction records.</td></tr>`;
    return;
  }

  transactions.forEach(txn => {
    const row = document.createElement('tr');
    const itemsLabel = txn.items
      .map(i => `${i.name} (x${i.quantity})${i.note ? ` [${i.note}]` : ''}`)
      .join(', ');
    const generalNoteHtml = txn.generalNote
      ? `<div class="text-[10px] text-blue-600 mt-0.5">Note: ${txn.generalNote}</div>`
      : '';
    const statusLabel = txn.status === 'Active'
      ? '<span class="status-badge amber">Active</span>'
      : '<span class="status-badge emerald">Returned</span>';
    
    const actionsHtml = txn.status === 'Active' 
      ? `<button type="button" class="btn btn-emerald-xs admin-force-return-btn">Mark Returned</button>` 
      : `<span class="text-[10px] font-bold text-slate-400 uppercase">Closed Logs</span>`;

    row.innerHTML = `
      <td class="font-mono font-bold text-xs">${txn.transactionId}</td>
      <td class="text-xs">
        <div class="font-bold">${txn.studentName}</div>
        <div class="text-[10px] text-slate-400 font-mono">${txn.studentNumber}</div>
      </td>
      <td class="text-xs">
        <div class="truncate max-w-xs">${txn.course}</div>
        <div class="text-[10px] text-blue-500 font-semibold mt-0.5">${txn.subject} - Section ${txn.section}</div>
      </td>
      <td class="text-xs max-w-xs">${itemsLabel}${generalNoteHtml}</td>
      <td>${statusLabel}</td>
      <td>${actionsHtml}</td>
    `;

    if (txn.status === 'Active') {
      row.querySelector('.admin-force-return-btn').addEventListener('click', () => {
        txn.status = 'Returned';
        txn.returnTimestamp = new Date().toISOString();
        localStorage.setItem('invent_txns_v3', JSON.stringify(transactions));
        showToast('Marked as returned by Administrator override.', 'success');
        calculateAdminAnalytics();
        renderAdminGlobalTransactions();
        
        if (sheetSettings.apiUrl) {
          sendRemoteSpreadsheetSync(txn.transactionId, 'Returned');
        }
      });
    }

    body.appendChild(row);
  });
}

function renderAdminInventoryCRUDList() {
  const container = document.getElementById('admin-inventory-list');
  container.innerHTML = '';

  tools.forEach(tool => {
    const avail = getAvailableStock(tool.id);
    const total = Number(tool.stock) || 0;
    const item = document.createElement('div');
    item.className = 'admin-inventory-item';
    item.innerHTML = `
      <div class="flex justify-between items-center bg-white border rounded-2xl p-4 shadow-sm gap-3">
        <div class="flex items-center gap-3">
          <span class="text-xl">${tool.icon || '🔧'}</span>
          <div>
            <h4 class="text-xs font-bold text-slate-800">${tool.name} <span class="font-mono text-[10px] text-blue-600">(${avail}/${total} avail)</span></h4>
            <p class="text-[10px] font-mono text-slate-400">ID: ${tool.id} | Barcode: ${tool.barcode} | ${tool.category}</p>
            ${tool.notes ? `<p class="text-[10px] text-blue-600 mt-0.5">Note: ${tool.notes}</p>` : ''}
          </div>
        </div>
        <div class="flex gap-2 shrink-0">
          <button type="button" class="btn btn-light-xs edit-tool-btn">Edit</button>
          <button type="button" class="btn btn-rose-xs delete-tool-btn">Delete</button>
        </div>
      </div>
    `;

    item.querySelector('.edit-tool-btn').addEventListener('click', () => {
      editingTool = tool;
      document.getElementById('tool-form-title').textContent = `Modify Record: ${tool.id}`;
      document.getElementById('admin-cancel-tool-edit').classList.remove('hidden');
      document.getElementById('admin-tool-submit-btn').textContent = 'Update Item Details';
      
      document.getElementById('tool-form-id').value = tool.id;
      document.getElementById('tool-form-id').setAttribute('disabled', true);
      document.getElementById('tool-form-name').value = tool.name;
      document.getElementById('tool-form-barcode').value = tool.barcode;
      document.getElementById('tool-form-stock').value = Number.isFinite(Number(tool.stock)) ? Number(tool.stock) : 1;
      document.getElementById('tool-form-category').value = tool.category;
      document.getElementById('tool-form-icon').value = tool.icon || '🔧';
      document.getElementById('tool-form-desc').value = tool.description || '';
      document.getElementById('tool-form-specs').value = tool.specs || '';
      document.getElementById('tool-form-notes').value = tool.notes || '';
    });

    item.querySelector('.delete-tool-btn').addEventListener('click', () => {
      if (confirm(`Are you sure you want to completely remove ${tool.name} from records?`)) {
        tools = tools.filter(t => t.id !== tool.id);
        localStorage.setItem('invent_tools_v3', JSON.stringify(tools));
        showToast('Equipment removed from database catalogs.', 'info');
        renderAdminInventoryCRUDList();
      }
    });

    container.appendChild(item);
  });
}

function handleAddOrEditTool(e) {
  e.preventDefault();
  const idValue = document.getElementById('tool-form-id').value.trim();
  const stockValue = Math.max(0, parseInt(document.getElementById('tool-form-stock').value, 10) || 0);

  const formPayload = {
    id: idValue,
    name: document.getElementById('tool-form-name').value.trim(),
    barcode: document.getElementById('tool-form-barcode').value.trim(),
    stock: stockValue,
    category: document.getElementById('tool-form-category').value,
    icon: document.getElementById('tool-form-icon').value.trim() || '🔧',
    description: document.getElementById('tool-form-desc').value.trim(),
    specs: document.getElementById('tool-form-specs').value.trim(),
    notes: document.getElementById('tool-form-notes').value.trim()
  };

  if (editingTool) {
    tools = tools.map(t => t.id === editingTool.id ? formPayload : t);
    showToast('Inventory tool data schema updated!', 'success');
  } else {
    if (tools.some(t => t.id.toLowerCase() === idValue.toLowerCase())) {
      showToast('A tool item already exists with this Unique SKU Identifier ID', 'error');
      return;
    }
    tools.push(formPayload);
    showToast('New hardware asset appended into catalog stocks!', 'success');
  }

  localStorage.setItem('invent_tools_v3', JSON.stringify(tools));
  resetAdminToolForm();
  renderAdminInventoryCRUDList();
}

function resetAdminToolForm() {
  editingTool = null;
  document.getElementById('tool-form-title').textContent = 'Add New Tool Catalog Item';
  document.getElementById('admin-cancel-tool-edit').classList.add('hidden');
  document.getElementById('admin-tool-submit-btn').textContent = 'Save Item Record';
  
  document.getElementById('tool-form-id').removeAttribute('disabled');
  document.getElementById('admin-tool-form').reset();
  document.getElementById('tool-form-stock').value = 1;
  document.getElementById('tool-form-icon').value = '🔧';
}

// ==========================================
// Google Sheets Webhook Interface Synchronization
// ==========================================
async function sendRemoteSpreadsheetCheckout(txn) {
  try {
    showToast('Syncing checkout records with Google Sheets pipeline...', 'info');
    
    const payload = {
      action: 'checkout',
      ...txn,
      cart: txn.items.map(item => ({
        quantity: item.quantity,
        note: item.note || '',
        tool: { id: item.toolId, name: item.name, category: item.category, barcode: item.barcode }
      }))
    };

    const res = await fetch(sheetSettings.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const parsed = await res.json();
    if (parsed.status === 'success') {
      showToast('Google Spreadsheet transaction logs synchronized!', 'success');
    } else {
      showToast('Spreadsheet Error: ' + parsed.message, 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Network synchronization timed-out. Record saved to local backup arrays.', 'warning');
  }
}

async function sendRemoteSpreadsheetSync(transactionId, nextStatus) {
  try {
    showToast('Pushing return status synchronization data...', 'info');
    const returnPayload = {
      action: 'return',
      transactionId: transactionId,
      status: nextStatus,
      returnTimestamp: new Date().toISOString()
    };

    const res = await fetch(sheetSettings.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(returnPayload)
    });
    const parsed = await res.json();
    if (parsed.status === 'success') {
      showToast('Google Sheet row updated to Returned!', 'success');
    } else {
      showToast('Spreadsheet Sync Refused: ' + parsed.message, 'error');
    }
  } catch (err) {
    console.error(err);
    showToast('Failed to contact Google API Endpoint. Cached change state locally.', 'warning');
  }
}