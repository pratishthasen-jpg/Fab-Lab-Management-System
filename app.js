/**
 * FabLab Hub – Smart Fab Lab Management System Application Engine
 * Updated with Simple English, Live Machine Status, Per-Gram INR Pricing,
 * Emergency Routing, Missed Slot Lockouts, and Booking Tracker Timelines.
 */

// Application State Store
const state = {
  isLoggedIn: false,
  currentRole: 'student', // 'student', 'faculty', 'staff'
  currentView: 'dashboard', // 'dashboard', 'machines', 'history', 'materials', 'repairs'
  selectedLoginRole: 'student',

  // Profile Modal State
  activeProfileTab: 'view', // 'view', 'edit', 'password'

  // User Accounts Database per Role
  user: {
    name: 'Alex Rivera',
    id: 'STU-2026-8842',
    dept: 'Mechanical Eng.',
    semester: '6th Semester',
    email: 'alex.rivera@univ.edu',
    phone: '+91 98765 43210',
    avatar: 'AR',
    isBlockedForMissed: false, // Locks student if previous booking was missed
    missedReason: ''
  },

  users: {
    student: {
      name: 'Alex Rivera',
      id: 'STU-2026-8842',
      dept: 'Mechanical & Mechatronics Eng.',
      semester: '6th Semester',
      email: 'alex.rivera@univ.edu',
      phone: '+91 98765 43210',
      avatar: 'AR',
      isBlockedForMissed: false,
      missedReason: ''
    },
    faculty: {
      name: 'Dr. Sarah Jenkins',
      id: 'FAC-2026-102',
      dept: 'Robotics & Automation Dept.',
      semester: 'Faculty Guide / HOD',
      email: 'sarah.jenkins@univ.edu',
      phone: '+91 98765 11223',
      avatar: 'SJ'
    },
    staff: {
      name: 'Marcus Vance',
      id: 'STF-2026-005',
      dept: 'Senior FabLab Manager',
      semester: 'Lab Administration',
      email: 'marcus.vance@univ.edu',
      phone: '+91 98765 99887',
      avatar: 'MV'
    }
  },

  // Live Machine Status Fleet Database
  // Statuses: 'Available' (🟢), 'Booked' (🟡), 'Next Available' (🔵), 'Waiting for Maintenance' (🟠), 'Under Repair' (🔧), 'Not Working' (🔴)
  machines: [
    {
      id: 'm1',
      name: '3D Printer Fleet (Metal X & Carbon)',
      category: 'Additive Manufacturing',
      image: 'images/3d_printer_machine_1784654982801.jpg',
      liveStatus: 'Available', // 'Available', 'Booked', 'Under Repair', 'Not Working', 'Waiting for Maintenance'
      bookedTime: null,
      bookedBy: null,
      nextAvailableTime: 'Immediate',
      expectedReadyDate: 'Ready Now',
      personResponsible: 'Rajesh Kumar',
      lastMaintenanceDate: '10 July 2026',
      totalCount: 7,
      workingCount: 5,
      notWorkingCount: 2,
      description: 'Industrial dual-extrusion continuous carbon fiber 3D printer for creating high-strength engineering parts.',
      uses: ['Functional Engineering Parts', 'Custom Tooling & Jigs', 'Lightweight Structures'],
      allowedMaterials: ['Onyx Carbon Fiber', 'Engineering PLA Ultra', 'High-Temp Tough PETG', 'ABS Filament'],
      restrictedMaterials: ['Flexible TPU (Requires special extruder)', 'Unapproved Third-party Filaments'],
      safetyInstructions: 'Keep build chamber glass closed during printing. Wear heat-resistant gloves when removing build plate.',
      materials: [
        { name: 'PLA Filament', size: '1 Gram', unit: 'Per Gram', price: 2.50 },
        { name: 'ABS Filament', size: '1 Gram', unit: 'Per Gram', price: 3.20 },
        { name: 'PETG Filament', size: '1 Gram', unit: 'Per Gram', price: 2.80 },
        { name: 'Onyx Carbon Fiber Spool', size: '1 Gram', unit: 'Per Gram', price: 7.50 }
      ]
    },
    {
      id: 'm2',
      name: 'Laser Cutter Pro X500',
      category: 'Laser Cutting',
      image: 'images/laser_cutter_machine_1784654965198.jpg',
      liveStatus: 'Booked',
      bookedTime: '2:00 PM – 4:00 PM',
      bookedBy: 'Maya Lin (Robotics)',
      nextAvailableTime: '4:30 PM Today',
      expectedReadyDate: 'Available Today',
      personResponsible: 'Vikram Singh',
      lastMaintenanceDate: '25 June 2026',
      totalCount: 4,
      workingCount: 3,
      notWorkingCount: 1,
      description: 'High-precision 150W CO2 laser cutter and engraver suitable for acrylic, wood, leather, and fabric.',
      uses: ['Precision Vector Cutting', 'Surface Engraving', 'Prototyping Enclosures', 'Architectural Models'],
      allowedMaterials: ['Acrylic Sheet (up to 10mm)', 'MDF / Plywood (up to 8mm)', 'Leather', 'Cardboard'],
      restrictedMaterials: ['PVC / Vinyl (Toxic chlorine gas risk)', 'Polycarbonate', 'Glass', 'Thick Metals'],
      safetyInstructions: 'Mandatory safety goggles required. Ensure fume exhaust is running before starting beam.',
      materials: [
        { name: 'Acrylic Sheet (3mm Clear)', size: '600x400mm Sheet', unit: 'Sheet', price: 650 },
        { name: 'MDF Board (4mm Standard)', size: '600x400mm Sheet', unit: 'Sheet', price: 350 },
        { name: 'Birch Plywood (3mm Grade A)', size: '600x400mm Sheet', unit: 'Sheet', price: 480 }
      ]
    },
    {
      id: 'm3',
      name: 'CNC Router Heavy Mill 5000',
      category: 'Subtractive Milling',
      image: 'images/cnc_router_machine_1784654995725.jpg',
      liveStatus: 'Available',
      bookedTime: null,
      bookedBy: null,
      nextAvailableTime: 'Immediate',
      expectedReadyDate: 'Ready Now',
      personResponsible: 'Suresh Nair',
      lastMaintenanceDate: '02 July 2026',
      totalCount: 3,
      workingCount: 3,
      notWorkingCount: 0,
      description: 'Heavy-duty 5-axis CNC Router machine for high-speed precision milling of aluminum alloys and hardwoods.',
      uses: ['3D Surface Contouring', 'Aluminum Prototypes', 'Hardwood Carving', 'Chassis Fabrication'],
      allowedMaterials: ['Aluminum 6061-T6', 'Brass', 'Hardwood (Oak/Walnut)', 'Machinable Wax'],
      restrictedMaterials: ['Steel (Requires coolant mist)', 'Carbon Fiber Sheets (Dry dust hazard)'],
      safetyInstructions: 'Eye protection and ear plugs mandatory. Keep hands clear of spindle during rotation.',
      materials: [
        { name: 'Aluminum 6061 Block', size: '200x150x25mm Block', unit: 'Block', price: 1850 },
        { name: 'Hardwood Block (Oak)', size: '300x200x50mm Block', unit: 'Block', price: 950 }
      ]
    },
    {
      id: 'm4',
      name: 'Vinyl Cutter CraftPro 24',
      category: 'Cutters & Plotters',
      image: 'images/laser_cutter_machine_1784654965198.jpg',
      liveStatus: 'Under Repair',
      bookedTime: null,
      bookedBy: null,
      nextAvailableTime: '26 July 2026',
      expectedReadyDate: 'Expected Ready: 26 July',
      personResponsible: 'Amit Patel',
      lastMaintenanceDate: '15 July 2026',
      totalCount: 2,
      workingCount: 1,
      notWorkingCount: 1,
      description: 'Precision contour vinyl roll cutter for sticker decals, PCB masking templates, and flexible stencils.',
      uses: ['Decal Cutting', 'Solder Mask Stencils', 'Flexible Circuit Cutouts'],
      allowedMaterials: ['Adhesive Vinyl Roll', 'Heat Transfer Vinyl', 'Paper Masking Tape'],
      restrictedMaterials: ['Rigid Plastics', 'Metals', 'Thick Cardboard'],
      safetyInstructions: 'Keep loose clothing away from feed rollers during operation.',
      materials: [
        { name: 'Adhesive Vinyl Roll (Glossy)', size: '1 Meter', unit: 'Meter', price: 280 }
      ]
    },
    {
      id: 'm5',
      name: 'PCB Precision Milling Station',
      category: 'Electronics Prototyping',
      image: 'images/pcb_mill_machine_1784655011692.jpg',
      liveStatus: 'Not Working',
      bookedTime: null,
      bookedBy: null,
      nextAvailableTime: 'Unavailable',
      expectedReadyDate: 'Pending Spindle Part',
      personResponsible: 'Priya Sharma',
      lastMaintenanceDate: '18 June 2026',
      totalCount: 2,
      workingCount: 0,
      notWorkingCount: 2,
      description: 'Subtractive high-RPM PCB milling station for chemical-free double-sided printed circuit board fabrication.',
      uses: ['Double-Sided PCB Isolation Routing', 'Solder Mask Milling', 'Through-hole Drilling'],
      allowedMaterials: ['FR-4 Copper Clad Laminate', 'FR-1 Paper Phenolic'],
      restrictedMaterials: ['Aluminum', 'Glass Substrates'],
      safetyInstructions: 'Use vacuum hood to collect fiberglass dust. Wear protective safety glasses.',
      materials: [
        { name: 'FR-4 Double Sided Copper Board', size: '160x100mm Board', unit: 'Board', price: 220 }
      ]
    }
  ],

  // Materials Available Stock Database
  inventory: [
    { id: 'inv1', name: 'PLA Filament', category: '3D Printing', available: 12000, unit: 'Grams', minQty: 5000, maxQty: 20000, status: 'In Stock', badge: '🟢 In Stock', costPerUnit: 2.50 },
    { id: 'inv2', name: 'ABS Filament', category: '3D Printing', available: 8000, unit: 'Grams', minQty: 5000, maxQty: 25000, status: 'In Stock', badge: '🟢 In Stock', costPerUnit: 3.20 },
    { id: 'inv3', name: 'PETG Filament', category: '3D Printing', available: 6500, unit: 'Grams', minQty: 3000, maxQty: 15000, status: 'In Stock', badge: '🟢 In Stock', costPerUnit: 2.80 },
    { id: 'inv4', name: 'Acrylic Sheet (3mm Clear)', category: 'Laser Cutting', available: 18, unit: 'Sheets', minQty: 10, maxQty: 40, status: 'Low Stock', badge: '🟡 Low Stock', costPerUnit: 650 },
    { id: 'inv5', name: 'MDF Board (4mm Standard)', category: 'Woodworking', available: 45, unit: 'Sheets', minQty: 20, maxQty: 60, status: 'In Stock', badge: '🟢 In Stock', costPerUnit: 350 },
    { id: 'inv6', name: 'Adhesive Vinyl Roll', category: 'Plotting', available: 2, unit: 'Meters', minQty: 5, maxQty: 15, status: 'Reorder Required', badge: '🔴 Reorder Required', costPerUnit: 280 },
    { id: 'inv7', name: 'Aluminum 6061 Block', category: 'CNC Milling', available: 15, unit: 'Blocks', minQty: 8, maxQty: 30, status: 'In Stock', badge: '🟢 In Stock', costPerUnit: 1850 }
  ],

  // Master Bookings Database
  // Tracker step indices:
  // 1: Booking Submitted
  // 2: Waiting for Staff Approval
  // 3: Approved by Staff
  // 4: Create Token / Token Created
  // 5: Entered Fab Lab
  // 6: Completed
  // Or special states: 'Cancelled', 'Missed Time Slot', 'Waiting for Faculty Approval', 'Faculty Approved', 'Faculty Rejected'
  bookings: [
    {
      id: 'BK-9921',
      studentName: 'Alex Rivera',
      studentId: 'STU-2026-8842',
      dept: 'Mechanical Eng.',
      machineId: 'm2',
      machineName: 'Laser Cutter Pro X500',
      material: 'Acrylic Sheet (3mm Clear)',
      materialCost: 650,
      facultyGuide: 'Dr. Sarah Jenkins',
      projectTitle: 'Drone Chassis Lightweight Shell',
      date: '2026-07-24',
      timeSlot: '10:00 AM – 12:00 PM',
      isEmergency: false,
      facultyApproval: 'Not Required', // Standard bookings only need Staff approval
      staffApproval: 'Approved',
      status: 'Approved', // 'Waiting for Staff Approval', 'Approved', 'Cancelled', 'Missed Time Slot', 'Waiting for Faculty Approval'
      trackerStep: 4, // 'Approved by Staff / Token Created'
      tokenNumber: 'FL-TKN-8842',
      createdAt: '2026-07-21 09:30 AM'
    },
    {
      id: 'BK-9924',
      studentName: 'Maya Lin',
      studentId: 'STU-2026-4410',
      dept: 'Robotics Institute',
      machineId: 'm1',
      machineName: '3D Printer Fleet (Metal X & Carbon)',
      material: 'PLA Filament',
      materialCost: 750, // 300g @ ₹2.50/g
      facultyGuide: 'Dr. Sarah Jenkins',
      projectTitle: 'Robotic Gripper Finger Joint',
      date: '2026-07-25',
      timeSlot: '02:00 PM – 04:00 PM',
      isEmergency: true, // Emergency goes ONLY to Staff, bypasses Faculty
      facultyApproval: 'Bypassed',
      staffApproval: 'Waiting for Approval',
      status: 'Waiting for Staff Approval',
      trackerStep: 2,
      tokenNumber: null,
      createdAt: '2026-07-22 11:15 AM'
    },
    {
      id: 'BK-9915',
      studentName: 'Rohan Sharma',
      studentId: 'STU-2026-9901',
      dept: 'Electrical Eng.',
      machineId: 'm3',
      machineName: 'CNC Router Heavy Mill 5000',
      material: 'Aluminum 6061 Block',
      materialCost: 1850,
      facultyGuide: 'Dr. Sarah Jenkins',
      projectTitle: 'Sensor Housing Box',
      date: '2026-07-20',
      timeSlot: '09:00 AM – 11:00 AM',
      isEmergency: false,
      facultyApproval: 'Waiting for Approval', // Missed booking! Sent to Faculty
      staffApproval: 'Approved',
      status: 'Missed Time Slot',
      trackerStep: -1, // Special Missed Slot Flow
      tokenNumber: 'FL-TKN-9915-EXPIRED',
      missedReason: 'Medical Emergency on Date',
      createdAt: '2026-07-19 04:00 PM'
    }
  ],

  // Faculty Attendance & Staff Attendance Log
  attendance: {
    faculty: [
      { name: 'Dr. Sarah Jenkins', dept: 'Robotics & Automation', status: 'Present', checkInTime: '08:45 AM' },
      { name: 'Prof. Robert Vance', dept: 'Mechanical Eng.', status: 'Present', checkInTime: '09:10 AM' },
      { name: 'Dr. Elena Rostova', dept: 'Electrical Eng.', status: 'On Leave', checkInTime: '-' }
    ],
    staff: [
      { name: 'Marcus Vance', role: 'Senior Lab Manager', status: 'Present', checkInTime: '08:30 AM' },
      { name: 'Rajesh Kumar', role: '3D Printing Tech', status: 'Present', checkInTime: '08:40 AM' },
      { name: 'Vikram Singh', role: 'Laser Lab Tech', status: 'Present', checkInTime: '08:50 AM' },
      { name: 'Amit Patel', role: 'CNC / Plotter Tech', status: 'Present', checkInTime: '09:00 AM' }
    ]
  },

  notifications: [
    { id: 1, title: 'Booking Approved', message: 'Your booking BK-9921 for Laser Cutter Pro X500 was approved by Staff. Token #FL-TKN-8842 created.', time: '10 mins ago', read: false },
    { id: 2, title: 'Machine Status Update', message: 'Vinyl Cutter CraftPro 24 is now Under Repair.', time: '1 hour ago', read: false }
  ],

  // Booking Wizard Temporary Draft State
  wizard: {
    currentStep: 1,
    machineId: null,
    material: null,
    materialPrice: 0,
    gramQty: 100, // Default 100g if per gram
    studentName: 'Alex Rivera',
    enrollmentNo: 'STU-2026-8842',
    dept: 'Mechanical Eng.',
    semester: '6th Semester',
    email: 'alex.rivera@univ.edu',
    phone: '+91 98765 43210',
    facultyGuide: 'Dr. Sarah Jenkins',
    projectTitle: '',
    date: '2026-07-24',
    timeSlot: null,
    isEmergency: false // Checkbox option
  }
};

// Helper: Format INR Currency (₹)
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
}

// Initial setup on window load
window.addEventListener('DOMContentLoaded', () => {
  // Show Mandatory Login Screen by default
  document.getElementById('login-overlay').style.display = 'flex';
  lucide.createIcons();
});

// Single Role selector on Login Form
function selectLoginRole(role) {
  state.selectedLoginRole = role;
  document.querySelectorAll('.role-radio-card').forEach(card => card.classList.remove('selected'));
  document.getElementById(`role-card-${role}`).classList.add('selected');
}

// Quick Demo Login helper button
function quickFillDemo(role) {
  state.selectedLoginRole = role;
  selectLoginRole(role);
  if (role === 'student') {
    document.getElementById('login-username').value = 'alex.rivera';
  } else if (role === 'faculty') {
    document.getElementById('login-username').value = 'sarah.jenkins';
  } else if (role === 'staff') {
    document.getElementById('login-username').value = 'marcus.vance';
  }
}

// Handle Login Submission
function handleLoginSubmit(e) {
  e.preventDefault();
  const role = state.selectedLoginRole;
  
  state.isLoggedIn = true;
  state.currentRole = role;
  state.user = { ...state.users[role] };
  state.currentView = 'dashboard';

  // Hide login screen overlay
  document.getElementById('login-overlay').style.display = 'none';

  // Update Navbar UI Elements
  document.getElementById('nav-user-name').innerText = state.user.name;
  document.getElementById('user-display-name').innerText = state.user.name;
  document.getElementById('user-display-role').innerText = role === 'student' ? 'Student' : (role === 'faculty' ? 'Faculty' : 'Staff Manager');
  document.getElementById('user-avatar-initials').innerText = state.user.avatar;

  renderSidebar();
  renderView();
  showToast(`Welcome, ${state.user.name}! Logged in as ${role.toUpperCase()}.`);
}

// Handle Logout
function handleLogout() {
  state.isLoggedIn = false;
  document.getElementById('login-overlay').style.display = 'flex';
  closeProfileModal();
  showToast('Logged out successfully.');
}

// User Permission Guard
function checkPermission(viewName) {
  if (state.currentRole === 'student') {
    const allowed = ['dashboard', 'machines', 'history'];
    return allowed.includes(viewName);
  } else if (state.currentRole === 'faculty') {
    const allowed = ['dashboard'];
    return allowed.includes(viewName);
  } else if (state.currentRole === 'staff') {
    const allowed = ['dashboard', 'machines', 'materials', 'repairs'];
    return allowed.includes(viewName);
  }
  return false;
}

// Render Sidebar Items strictly per Role
function renderSidebar() {
  const menuContainer = document.getElementById('sidebar-menu');
  let html = '';

  if (state.currentRole === 'student') {
    html = `
      <div class="menu-category">Student Portal</div>
      <a class="menu-item ${state.currentView === 'dashboard' ? 'active' : ''}" onclick="setView('dashboard')">
        <i data-lucide="layout-dashboard"></i> Overview
      </a>
      <a class="menu-item ${state.user.isBlockedForMissed ? 'disabled' : ''}" onclick="${state.user.isBlockedForMissed ? "showToast('Booking locked due to missed slot. Waiting for Faculty approval.', 'error')" : 'openBookingWizard()'}">
        <i data-lucide="plus-circle"></i> Book Machine
      </a>
      <a class="menu-item ${state.currentView === 'machines' ? 'active' : ''}" onclick="setView('machines')">
        <i data-lucide="cpu"></i> Machine Status & Prices
      </a>
      <a class="menu-item ${state.currentView === 'history' ? 'active' : ''}" onclick="setView('history')">
        <i data-lucide="clock"></i> Previous Bookings
      </a>
    `;
  } else if (state.currentRole === 'faculty') {
    const missedRequestsCount = state.bookings.filter(b => b.status === 'Missed Time Slot' && b.facultyApproval === 'Waiting for Approval').length;
    html = `
      <div class="menu-category">Faculty Clearance</div>
      <a class="menu-item ${state.currentView === 'dashboard' ? 'active' : ''}" onclick="setView('dashboard')">
        <i data-lucide="award"></i> Missed Booking Requests
        ${missedRequestsCount > 0 ? `<span class="badge-count">${missedRequestsCount}</span>` : ''}
      </a>
    `;
  } else if (state.currentRole === 'staff') {
    const pendingStaffCount = state.bookings.filter(b => b.status === 'Waiting for Staff Approval').length;
    html = `
      <div class="menu-category">Staff Control Center</div>
      <a class="menu-item ${state.currentView === 'dashboard' ? 'active' : ''}" onclick="setView('dashboard')">
        <i data-lucide="shield-check"></i> Master Bookings
        ${pendingStaffCount > 0 ? `<span class="badge-count">${pendingStaffCount}</span>` : ''}
      </a>
      <a class="menu-item ${state.currentView === 'machines' ? 'active' : ''}" onclick="setView('machines')">
        <i data-lucide="cpu"></i> Live Machine Controls
      </a>
      <a class="menu-item ${state.currentView === 'materials' ? 'active' : ''}" onclick="setView('materials')">
        <i data-lucide="box"></i> Materials Available
      </a>
    `;
  }

  menuContainer.innerHTML = html;
  lucide.createIcons();
}

function setView(viewName) {
  if (!checkPermission(viewName)) {
    showToast('Access Restricted: View not permitted for your user role.', 'error');
    return;
  }
  state.currentView = viewName;
  renderSidebar();
  renderView();
}

// Main Dynamic View Renderer
function renderView() {
  const content = document.getElementById('content-body');
  const title = document.getElementById('page-title');

  if (state.currentRole === 'student') {
    renderStudentPortal(content, title);
  } else if (state.currentRole === 'faculty') {
    renderFacultyPortal(content, title);
  } else if (state.currentRole === 'staff') {
    renderStaffPortal(content, title);
  }

  lucide.createIcons();
}

/* ==========================================================================
   STUDENT PORTAL RENDERING
   ========================================================================== */
function renderStudentPortal(content, title) {
  if (state.currentView === 'dashboard') {
    title.innerText = 'Student Dashboard Overview';
    const myBookings = state.bookings.filter(b => b.studentId === state.user.id);
    const activeBooking = myBookings[0]; // Latest active booking

    content.innerHTML = `
      <!-- Welcome & Missed Booking Lock Warning Banner -->
      ${state.user.isBlockedForMissed ? `
        <div class="card" style="background: #FEE2E2; border: 2px solid #EF4444; color: #991B1B; margin-bottom: 24px;">
          <div style="display: flex; gap: 16px; align-items: center;">
            <i data-lucide="alert-triangle" style="width: 32px; height: 32px; color: #DC2626;"></i>
            <div>
              <h3 style="font-size: 16px; font-weight: 700;">Booking Locked: Missed Previous Slot</h3>
              <p style="font-size: 13px; margin-top: 2px;">
                You missed your previous booking. Please wait for Faculty Approval or contact your Faculty Guide before booking again.
              </p>
            </div>
          </div>
        </div>
      ` : `
        <div class="card" style="background: linear-gradient(135deg, var(--primary), #484CD6); color: white; margin-bottom: 28px;">
          <h2 style="font-size: 24px; font-weight: 700;">Welcome back, ${state.user.name}!</h2>
          <p style="font-size: 14px; opacity: 0.9; margin-top: 4px;">${state.user.dept} • ${state.user.semester}</p>
          <div style="margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap;">
            <button class="btn btn-secondary" onclick="openBookingWizard()"><i data-lucide="plus-circle"></i> Book Machine Slot</button>
            <button class="btn btn-outline" style="color: white; border-color: rgba(255,255,255,0.4);" onclick="simulateMissedSlot()"><i data-lucide="clock"></i> Simulate Missed Slot (Demo)</button>
          </div>
        </div>
      `}

      <!-- Booking Status Tracker Card -->
      ${activeBooking ? renderBookingTrackerCard(activeBooking) : ''}

      <!-- Live Machine Status Fleet Grid -->
      <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <h3 class="card-title"><i data-lucide="cpu" style="color: var(--primary);"></i> Live Machine Status & Pricing (₹ Per Gram)</h3>
        <button class="btn btn-outline btn-sm" onclick="setView('machines')">View All Equipment</button>
      </div>

      <div class="machine-grid">
        ${state.machines.map(m => renderStudentMachineCard(m)).join('')}
      </div>
    `;
  } else if (state.currentView === 'machines') {
    title.innerText = 'Live Machine Status & Material Prices (₹)';
    content.innerHTML = `
      <div class="machine-grid">
        ${state.machines.map(m => renderStudentMachineCard(m)).join('')}
      </div>
    `;
  } else if (state.currentView === 'history') {
    title.innerText = 'My Previous Bookings';
    const myBookings = state.bookings.filter(b => b.studentId === state.user.id);
    
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i data-lucide="clock" style="color: var(--primary);"></i> Previous Bookings History</h3>
          <button class="btn btn-primary btn-sm" ${state.user.isBlockedForMissed ? 'disabled' : ''} onclick="openBookingWizard()"><i data-lucide="plus"></i> New Booking</button>
        </div>

        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Machine</th>
                <th>Selected Material</th>
                <th>Date & Slot</th>
                <th>Emergency?</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${myBookings.length > 0 ? myBookings.map(b => `
                <tr>
                  <td><strong>${b.id}</strong></td>
                  <td>${b.machineName}</td>
                  <td>${b.material} (${formatINR(b.materialCost)})</td>
                  <td>${b.date}<br><span style="font-size: 11px; color: var(--text-muted);">${b.timeSlot}</span></td>
                  <td>${b.isEmergency ? '<span class="badge badge-cancelled">EMERGENCY (Staff Only)</span>' : 'Standard'}</td>
                  <td>
                    <span class="badge ${b.status === 'Approved' ? 'badge-approved' : (b.status === 'Waiting for Staff Approval' ? 'badge-pending' : 'badge-cancelled')}">${b.status}</span>
                  </td>
                  <td>
                    ${b.status === 'Approved' ? `
                      <button class="btn btn-outline btn-sm" onclick="showTokenModal('${b.id}')"><i data-lucide="qr-code"></i> Access Token</button>
                    ` : `<span style="font-size: 11px; color: var(--text-muted);">${b.status}</span>`}
                  </td>
                </tr>
              `).join('') : `
                <tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 32px;">No previous booking records found.</td></tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
}

// Student Machine Card helper
function renderStudentMachineCard(m) {
  let badgeClass = 'badge-available';
  let badgeIcon = '🟢';
  let statusText = 'Available for Booking';
  let canBook = true;

  if (m.liveStatus === 'Available') {
    badgeClass = 'badge-available';
    badgeIcon = '🟢';
    statusText = 'Available';
  } else if (m.liveStatus === 'Booked') {
    badgeClass = 'badge-booked';
    badgeIcon = '🟡';
    statusText = `Booked (${m.bookedTime})`;
  } else if (m.liveStatus === 'Under Repair') {
    badgeClass = 'badge-repair';
    badgeIcon = '🔧';
    statusText = 'Under Repair';
    canBook = false;
  } else if (m.liveStatus === 'Not Working') {
    badgeClass = 'badge-not-working';
    badgeIcon = '🔴';
    statusText = 'Not Working';
    canBook = false;
  } else if (m.liveStatus === 'Waiting for Maintenance') {
    badgeClass = 'badge-waiting';
    badgeIcon = '🟠';
    statusText = 'Waiting for Maintenance';
  }

  return `
    <div class="machine-card">
      <img src="${m.image}" class="machine-img" alt="${m.name}">
      <div class="machine-body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="badge ${badgeClass}">${badgeIcon} ${statusText}</span>
          <span style="font-size: 11px; color: var(--text-muted);">${m.category}</span>
        </div>
        <h3 class="machine-title">${m.name}</h3>
        <p class="machine-desc">${m.description}</p>
        
        ${m.liveStatus === 'Booked' ? `
          <div style="font-size: 11px; padding: 6px 10px; background: rgba(245, 158, 11, 0.1); border-radius: 6px; margin-bottom: 12px; color: #92400E;">
            Booked By: <strong>${m.bookedBy}</strong><br>Next Available: <strong>${m.nextAvailableTime}</strong>
          </div>
        ` : ''}

        ${m.liveStatus === 'Under Repair' ? `
          <div style="font-size: 11px; padding: 6px 10px; background: rgba(139, 92, 246, 0.1); border-radius: 6px; margin-bottom: 12px; color: #5B21B6;">
            This machine is under repair. Please choose another machine.<br><em>${m.expectedReadyDate}</em>
          </div>
        ` : ''}

        ${m.liveStatus === 'Not Working' ? `
          <div style="font-size: 11px; padding: 6px 10px; background: rgba(239, 68, 68, 0.1); border-radius: 6px; margin-bottom: 12px; color: #991B1B;">
            This machine is currently not working.
          </div>
        ` : ''}

        <div style="font-size: 12px; font-weight: 600; color: var(--primary); margin-bottom: 12px;">
          Material Price: ₹${m.materials[0].price} ${m.materials[0].unit}
        </div>

        <div style="display: flex; gap: 8px;">
          <button class="btn btn-outline btn-sm" style="flex: 1; justify-content: center;" onclick="viewMachineDetails('${m.id}')">Details</button>
          <button class="btn btn-primary btn-sm" style="flex: 1; justify-content: center;" ${(!canBook || state.user.isBlockedForMissed) ? 'disabled' : ''} onclick="openBookingWizard('${m.id}')">
            ${m.liveStatus === 'Booked' ? 'Book Next Slot' : (canBook ? 'Book Machine' : 'Unavailable')}
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render Visual Booking Status Tracker Timeline
function renderBookingTrackerCard(b) {
  let stepsHtml = '';

  if (b.status === 'Missed Time Slot' || b.status === 'Waiting for Faculty Approval') {
    // Missed Flow Timeline
    stepsHtml = `
      <div class="tracker-timeline">
        <div class="tracker-step completed">
          <div class="tracker-icon"><i data-lucide="check"></i></div>
          <span class="tracker-step-title">Submitted</span>
        </div>
        <div class="tracker-step completed">
          <div class="tracker-icon"><i data-lucide="check"></i></div>
          <span class="tracker-step-title">Approved by Staff</span>
        </div>
        <div class="tracker-step cancelled">
          <div class="tracker-icon"><i data-lucide="x"></i></div>
          <span class="tracker-step-title">Missed Time Slot</span>
        </div>
        <div class="tracker-step current">
          <div class="tracker-icon"><i data-lucide="clock"></i></div>
          <span class="tracker-step-title">Waiting for Faculty Approval</span>
        </div>
        <div class="tracker-step grey">
          <div class="tracker-icon">5</div>
          <span class="tracker-step-title">Student Can Book Again</span>
        </div>
      </div>
    `;
  } else if (b.status === 'Cancelled') {
    // Rejection / Cancelled Timeline
    stepsHtml = `
      <div class="tracker-timeline">
        <div class="tracker-step completed">
          <div class="tracker-icon"><i data-lucide="check"></i></div>
          <span class="tracker-step-title">Submitted</span>
        </div>
        <div class="tracker-step cancelled">
          <div class="tracker-icon"><i data-lucide="x"></i></div>
          <span class="tracker-step-title">Cancelled</span>
        </div>
      </div>
    `;
  } else {
    // Standard Normal Flow Timeline
    const step = b.trackerStep || 2;
    stepsHtml = `
      <div class="tracker-timeline">
        <div class="tracker-step ${step >= 1 ? 'completed' : 'grey'}">
          <div class="tracker-icon">${step >= 1 ? '<i data-lucide="check"></i>' : '1'}</div>
          <span class="tracker-step-title">Submitted</span>
        </div>
        <div class="tracker-step ${step === 2 ? 'current' : (step > 2 ? 'completed' : 'grey')}">
          <div class="tracker-icon">${step > 2 ? '<i data-lucide="check"></i>' : '2'}</div>
          <span class="tracker-step-title">Waiting for Staff Approval</span>
        </div>
        <div class="tracker-step ${step === 3 ? 'current' : (step > 3 ? 'completed' : 'grey')}">
          <div class="tracker-icon">${step > 3 ? '<i data-lucide="check"></i>' : '3'}</div>
          <span class="tracker-step-title">Approved by Staff</span>
        </div>
        <div class="tracker-step ${step === 4 ? 'current' : (step > 4 ? 'completed' : 'grey')}">
          <div class="tracker-icon">${step > 4 ? '<i data-lucide="check"></i>' : '4'}</div>
          <span class="tracker-step-title">Token Created</span>
        </div>
        <div class="tracker-step ${step === 5 ? 'current' : (step > 5 ? 'completed' : 'grey')}">
          <div class="tracker-icon">${step > 5 ? '<i data-lucide="check"></i>' : '5'}</div>
          <span class="tracker-step-title">Entered Fab Lab</span>
        </div>
        <div class="tracker-step ${step === 6 ? 'completed' : 'grey'}">
          <div class="tracker-icon">${step === 6 ? '<i data-lucide="check"></i>' : '6'}</div>
          <span class="tracker-step-title">Completed</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="card" style="margin-bottom: 28px; border-left: 5px solid var(--primary);">
      <div class="card-header" style="margin-bottom: 10px;">
        <h3 class="card-title"><i data-lucide="activity" style="color: var(--primary);"></i> Current Booking Status Tracker</h3>
        <span class="badge ${b.status === 'Approved' ? 'badge-approved' : (b.status === 'Waiting for Staff Approval' ? 'badge-pending' : 'badge-cancelled')}">${b.status}</span>
      </div>

      <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px;">
        Booking <strong>#${b.id}</strong> • Machine: <strong>${b.machineName}</strong> • Date: <strong>${b.date}</strong> (${b.timeSlot})
      </div>

      ${stepsHtml}

      ${b.status === 'Approved' ? `
        <div style="text-align: right; margin-top: 10px;">
          <button class="btn btn-primary btn-sm" onclick="showTokenModal('${b.id}')"><i data-lucide="qr-code"></i> View Access Token</button>
        </div>
      ` : ''}
    </div>
  `;
}

// Simulate Missed Time Slot for Demo Testing
function simulateMissedSlot() {
  if (state.bookings.length > 0) {
    const b = state.bookings[0];
    b.status = 'Missed Time Slot';
    b.trackerStep = -1;
    b.facultyApproval = 'Waiting for Approval';
    b.tokenNumber = null;

    state.user.isBlockedForMissed = true;
    state.user.missedReason = 'Student did not arrive during time slot';

    state.notifications.unshift({
      id: Date.now(),
      title: 'Missed Booking Alert',
      message: `You missed your booking ${b.id} for ${b.machineName}. Approval request sent to Faculty.`,
      time: 'Just now',
      read: false
    });

    showToast('Simulated Missed Time Slot: Booking locked until Faculty approves.', 'error');
    renderView();
  }
}

/* ==========================================================================
   FACULTY PORTAL RENDERING (SIMPLIFIED)
   ========================================================================== */
function renderFacultyPortal(content, title) {
  title.innerText = 'Faculty Approval Dashboard';

  const missedRequests = state.bookings.filter(b => b.status === 'Missed Time Slot' && b.facultyApproval === 'Waiting for Approval');
  const clearedRequests = state.bookings.filter(b => b.facultyApproval === 'Faculty Approved' || b.facultyApproval === 'Faculty Rejected');

  content.innerHTML = `
    <!-- Attendance Overview Card -->
    <div class="card" style="margin-bottom: 24px;">
      <h3 class="card-title" style="margin-bottom: 16px;"><i data-lucide="user-check" style="color: var(--primary);"></i> Today's Attendance Overview</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
          <h4 style="font-size: 13px; color: var(--text-muted); margin-bottom: 8px;">Faculty Guides On Duty:</h4>
          ${state.attendance.faculty.map(f => `
            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-main); border-radius: 6px; font-size: 12px; margin-bottom: 6px;">
              <span><strong>${f.name}</strong> (${f.dept})</span>
              <span class="badge ${f.status === 'Present' ? 'badge-approved' : 'badge-cancelled'}">${f.status}</span>
            </div>
          `).join('')}
        </div>
        <div>
          <h4 style="font-size: 13px; color: var(--text-muted); margin-bottom: 8px;">Staff On Duty:</h4>
          ${state.attendance.staff.map(s => `
            <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-main); border-radius: 6px; font-size: 12px; margin-bottom: 6px;">
              <span><strong>${s.name}</strong> (${s.role})</span>
              <span class="badge badge-approved">Present</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Missed Booking Requests Queue -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i data-lucide="alert-circle" style="color: #DC2626;"></i> Missed Booking Approval Requests</h3>
        <span class="badge badge-pending">${missedRequests.length} Pending Clearance</span>
      </div>

      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 16px;">
        Students who missed their booked time slot are locked out from creating new bookings until you review and approve their request.
      </p>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Machine</th>
              <th>Previous Date</th>
              <th>Previous Slot</th>
              <th>Reason</th>
              <th>Faculty Action</th>
            </tr>
          </thead>
          <tbody>
            ${missedRequests.length > 0 ? missedRequests.map(b => `
              <tr>
                <td><strong>${b.studentName}</strong><br><span style="font-size: 11px; color: var(--text-muted);">${b.dept} (${b.studentId})</span></td>
                <td>${b.machineName}</td>
                <td>${b.date}</td>
                <td>${b.timeSlot}</td>
                <td><span style="font-size: 12px; color: #991B1B;">${b.missedReason || 'Missed scheduled lab session'}</span></td>
                <td>
                  <div style="display: flex; gap: 6px;">
                    <button class="btn btn-secondary btn-sm" onclick="facultyClearanceAction('${b.id}', 'Approve')"><i data-lucide="check"></i> Approve Rebooking</button>
                    <button class="btn btn-danger btn-sm" onclick="facultyClearanceAction('${b.id}', 'Reject')"><i data-lucide="x"></i> Reject Request</button>
                  </div>
                </td>
              </tr>
            `).join('') : `
              <tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 32px;">No missed booking clearance requests pending.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function facultyClearanceAction(bookingId, action) {
  const b = state.bookings.find(x => x.id === bookingId);
  if (b) {
    if (action === 'Approve') {
      b.facultyApproval = 'Faculty Approved';
      b.status = 'Cleared';
      state.user.isBlockedForMissed = false; // Unlock student rebooking
      showToast(`Approved ${b.studentName}'s missed booking request. Student can book again.`);
    } else {
      b.facultyApproval = 'Faculty Rejected';
      b.status = 'Cancelled';
      showToast(`Rejected ${b.studentName}'s missed booking request. Rebooking remains locked.`);
    }

    state.notifications.unshift({
      id: Date.now(),
      title: `Faculty Clearance: ${action}`,
      message: `Dr. Sarah Jenkins ${action.toLowerCase()}d your missed booking request.`,
      time: 'Just now',
      read: false
    });

    renderView();
  }
}

/* ==========================================================================
   STAFF PORTAL RENDERING
   ========================================================================== */
function renderStaffPortal(content, title) {
  if (state.currentView === 'machines') {
    renderStaffLiveMachineControls(content, title);
    return;
  } else if (state.currentView === 'materials') {
    renderStaffMaterialsAvailable(content, title);
    return;
  }

  title.innerText = 'Staff Master Bookings & Approvals';

  const pendingBookings = state.bookings.filter(b => b.status === 'Waiting for Staff Approval');
  const approvedBookings = state.bookings.filter(b => b.status === 'Approved');
  const cancelledBookings = state.bookings.filter(b => b.status === 'Cancelled');

  const totalMachines = state.machines.reduce((acc, m) => acc + m.totalCount, 0);
  const workingMachines = state.machines.filter(m => m.liveStatus === 'Available' || m.liveStatus === 'Booked').length;

  content.innerHTML = `
    <!-- Staff Master Summary Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon"><i data-lucide="clock"></i></div>
        <div class="stat-info">
          <h3>${pendingBookings.length} Pending</h3>
          <p>Bookings Waiting for Staff</p>
        </div>
      </div>
      <div class="stat-card secondary">
        <div class="stat-icon"><i data-lucide="check-circle"></i></div>
        <div class="stat-info">
          <h3>${approvedBookings.length} Approved</h3>
          <p>Tokens Created Today</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><i data-lucide="x-circle"></i></div>
        <div class="stat-info">
          <h3>${cancelledBookings.length} Cancelled</h3>
          <p>Rejected Bookings Log</p>
        </div>
      </div>
      <div class="stat-card secondary">
        <div class="stat-icon"><i data-lucide="cpu"></i></div>
        <div class="stat-info">
          <h3>${workingMachines} / ${state.machines.length} Working</h3>
          <p>Live Machine Fleet Status</p>
        </div>
      </div>
    </div>

    <!-- Master Booking Approvals Table -->
    <div class="card" style="margin-bottom: 28px;">
      <div class="card-header">
        <h3 class="card-title"><i data-lucide="layers" style="color: var(--primary);"></i> Master Booking Requests & Token Generation</h3>
      </div>
      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Details</th>
              <th>Machine & Material</th>
              <th>Type</th>
              <th>Staff Approval</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${state.bookings.map(b => `
              <tr>
                <td><strong>${b.id}</strong></td>
                <td><strong>${b.studentName}</strong><br><span style="font-size: 11px; color: var(--text-muted);">${b.studentId}</span></td>
                <td>${b.machineName}<br><span style="font-size: 11px; color: var(--text-muted);">${b.material} (${formatINR(b.materialCost)})</span></td>
                <td>${b.isEmergency ? '<span class="badge badge-cancelled">EMERGENCY (Staff Direct)</span>' : 'Standard'}</td>
                <td><span class="badge ${b.staffApproval === 'Approved' ? 'badge-approved' : 'badge-pending'}">${b.staffApproval}</span></td>
                <td><span class="badge ${b.status === 'Approved' ? 'badge-approved' : (b.status === 'Cancelled' ? 'badge-cancelled' : 'badge-pending')}">${b.status}</span></td>
                <td>
                  ${b.staffApproval === 'Waiting for Approval' ? `
                    <div style="display: flex; gap: 6px;">
                      <button class="btn btn-secondary btn-sm" onclick="staffAction('${b.id}', 'Approve')">Approve & Create Token</button>
                      <button class="btn btn-danger btn-sm" onclick="staffAction('${b.id}', 'Reject')">Reject & Cancel</button>
                    </div>
                  ` : `
                    ${b.status === 'Approved' ? `<button class="btn btn-outline btn-sm" onclick="showTokenModal('${b.id}')">View Token</button>` : `<span style="font-size: 11px; color: var(--text-muted);">Cancelled (No Token)</span>`}
                  `}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function staffAction(bookingId, action) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (booking) {
    if (action === 'Approve') {
      booking.staffApproval = 'Approved';
      booking.status = 'Approved';
      booking.trackerStep = 4;
      booking.tokenNumber = `FL-TKN-${Math.floor(1000 + Math.random() * 9000)}`;
      showToast(`Approved booking ${bookingId}. Token #${booking.tokenNumber} created.`);
    } else {
      booking.staffApproval = 'Rejected';
      booking.status = 'Cancelled';
      booking.tokenNumber = null; // Do NOT generate token on rejection
      showToast(`Rejected booking ${bookingId}. Request marked as Cancelled.`);
    }

    state.notifications.unshift({
      id: Date.now(),
      title: `Booking Update: ${bookingId}`,
      message: `Staff Manager Marcus Vance ${action.toLowerCase()}d your booking request.`,
      time: 'Just now',
      read: false
    });

    renderView();
  }
}

/* ==========================================================================
   STAFF LIVE MACHINE STATUS CONTROLS
   ========================================================================== */
function renderStaffLiveMachineControls(content, title) {
  title.innerText = 'Staff Live Machine Status Controls';

  const total = state.machines.length;
  const working = state.machines.filter(m => m.liveStatus === 'Available' || m.liveStatus === 'Booked').length;
  const booked = state.machines.filter(m => m.liveStatus === 'Booked').length;
  const available = state.machines.filter(m => m.liveStatus === 'Available').length;
  const repair = state.machines.filter(m => m.liveStatus === 'Under Repair').length;
  const notWorking = state.machines.filter(m => m.liveStatus === 'Not Working').length;
  const waiting = state.machines.filter(m => m.liveStatus === 'Waiting for Maintenance').length;

  content.innerHTML = `
    <!-- Live Summary Cards -->
    <div class="stats-grid" style="margin-bottom: 24px;">
      <div class="stat-card"><div class="stat-icon"><i data-lucide="cpu"></i></div><div class="stat-info"><h3>${total} Total</h3><p>Machine Fleet</p></div></div>
      <div class="stat-card secondary"><div class="stat-icon"><i data-lucide="check-circle"></i></div><div class="stat-info"><h3>${working} Working</h3><p>Operational Units</p></div></div>
      <div class="stat-card"><div class="stat-icon"><i data-lucide="clock"></i></div><div class="stat-info"><h3>${booked} Booked</h3><p>In Active Use</p></div></div>
      <div class="stat-card secondary"><div class="stat-icon"><i data-lucide="smile"></i></div><div class="stat-info"><h3>${available} Available</h3><p>Ready for Booking</p></div></div>
      <div class="stat-card"><div class="stat-icon"><i data-lucide="wrench"></i></div><div class="stat-info"><h3>${repair} Repair</h3><p>Under Maintenance</p></div></div>
      <div class="stat-card secondary"><div class="stat-icon"><i data-lucide="alert-triangle"></i></div><div class="stat-info"><h3>${notWorking} Down</h3><p>Not Working</p></div></div>
    </div>

    <!-- Machine Status Modifier Cards -->
    <div class="machine-grid">
      ${state.machines.map(m => `
        <div class="machine-card">
          <div class="machine-body">
            <h4 class="machine-title">${m.name}</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px;">Category: ${m.category}</p>
            
            <div style="margin-bottom: 12px;">
              <span class="badge ${m.liveStatus === 'Available' ? 'badge-available' : (m.liveStatus === 'Booked' ? 'badge-booked' : (m.liveStatus === 'Under Repair' ? 'badge-repair' : 'badge-not-working'))}">
                Current Status: ${m.liveStatus}
              </span>
            </div>

            <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 16px;">
              Person Responsible: <strong>${m.personResponsible}</strong><br>
              Last Calibration: <strong>${m.lastMaintenanceDate}</strong>
            </div>

            <div style="font-size: 11px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Staff Action: Change Status</div>
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <button class="btn btn-outline btn-sm" onclick="changeMachineStatus('${m.id}', 'Available')">✔ Mark Available (🟢)</button>
              <button class="btn btn-outline btn-sm" onclick="changeMachineStatus('${m.id}', 'Booked')">✔ Mark Booked (🟡)</button>
              <button class="btn btn-outline btn-sm" onclick="changeMachineStatus('${m.id}', 'Waiting for Maintenance')">✔ Mark Waiting for Maintenance (🟠)</button>
              <button class="btn btn-outline btn-sm" onclick="changeMachineStatus('${m.id}', 'Under Repair')">✔ Mark Under Repair (🔧)</button>
              <button class="btn btn-danger btn-sm" onclick="changeMachineStatus('${m.id}', 'Not Working')">✔ Mark Not Working (🔴)</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function changeMachineStatus(machineId, newStatus) {
  const m = state.machines.find(x => x.id === machineId);
  if (m) {
    m.liveStatus = newStatus;
    if (newStatus === 'Booked') {
      m.bookedTime = '02:00 PM – 04:00 PM';
      m.bookedBy = 'Student User';
      m.nextAvailableTime = '04:30 PM';
    }
    showToast(`Updated ${m.name} status to ${newStatus}. Changes reflected for Students immediately.`);
    renderView();
  }
}

/* ==========================================================================
   STAFF MATERIALS AVAILABLE INVENTORY
   ========================================================================== */
function renderStaffMaterialsAvailable(content, title) {
  title.innerText = 'Materials Available Inventory';

  content.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title"><i data-lucide="box" style="color: var(--primary);"></i> Substrate & Filament Stock List</h3>
        <button class="btn btn-primary btn-sm" onclick="showToast('Reorder purchase order generated.')"><i data-lucide="plus"></i> Add Material Stock</button>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Material Name</th>
              <th>Category</th>
              <th>Available Stock</th>
              <th>Min Required</th>
              <th>Unit Price (₹)</th>
              <th>Stock Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${state.inventory.map(item => `
              <tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td><strong style="font-size: 15px;">${item.available} ${item.unit}</strong></td>
                <td>${item.minQty} ${item.unit}</td>
                <td><strong>₹${item.costPerUnit} ${item.unit === 'Grams' ? 'Per Gram' : '/' + item.unit}</strong></td>
                <td><span class="badge ${item.status === 'In Stock' ? 'badge-approved' : 'badge-cancelled'}">${item.badge}</span></td>
                <td>
                  <div style="display: flex; gap: 6px;">
                    <button class="btn btn-outline btn-sm" onclick="adjustStock('${item.id}', 1000)">+ Stock</button>
                    <button class="btn btn-outline btn-sm" onclick="adjustStock('${item.id}', -500)">- Use</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function adjustStock(itemId, delta) {
  const item = state.inventory.find(i => i.id === itemId);
  if (item) {
    item.available = Math.max(0, item.available + delta);
    showToast(`Updated ${item.name} stock to ${item.available} ${item.unit}`);
    renderView();
  }
}

/* ==========================================================================
   BOOKING WIZARD WITH EMERGENCY CHECKBOX & INR PER-GRAM PRICING
   ========================================================================== */
function openBookingWizard(machineId = null) {
  if (state.user.isBlockedForMissed) {
    showToast('You missed your previous booking. Please wait for Faculty Approval before booking again.', 'error');
    return;
  }

  state.wizard.currentStep = 1;
  state.wizard.machineId = machineId || state.machines[0].id;
  
  const modal = document.getElementById('booking-modal');
  modal.classList.add('active');
  renderWizardStep();
}

function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('active');
}

function renderWizardStep() {
  const container = document.getElementById('wizard-step-content');
  const step = state.wizard.currentStep;

  for (let i = 1; i <= 5; i++) {
    const node = document.getElementById(`step-node-${i}`);
    node.classList.remove('active', 'completed');
    if (i === step) node.classList.add('active');
    else if (i < step) node.classList.add('completed');
  }

  if (step === 1) {
    const selectedMachine = state.machines.find(m => m.id === state.wizard.machineId);
    container.innerHTML = `
      <div style="margin-bottom: 20px;">
        <h4>Step 1: Select Equipment</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Choose Fab Lab machine for your fabrication job.</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 24px;">
        ${state.machines.map(m => `
          <div class="slot-card ${m.id === state.wizard.machineId ? 'selected' : ''}" onclick="selectWizardMachine('${m.id}')">
            <strong>${m.name}</strong>
            <p style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">${m.category}</p>
          </div>
        `).join('')}
      </div>

      ${selectedMachine ? `
        <div class="card" style="background: var(--bg-main); border: 1px solid var(--border-color); margin-bottom: 24px;">
          <div style="display: flex; gap: 20px; align-items: center;">
            <img src="${selectedMachine.image}" style="width: 130px; height: 90px; object-fit: cover; border-radius: 10px;">
            <div>
              <h4 style="font-size: 16px;">${selectedMachine.name}</h4>
              <p style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">${selectedMachine.description}</p>
            </div>
          </div>
        </div>
      ` : ''}

      <div style="display: flex; justify-content: flex-end;">
        <button class="btn btn-primary" onclick="nextWizardStep()">Next: Choose Material <i data-lucide="arrow-right"></i></button>
      </div>
    `;
  } else if (step === 2) {
    const selectedMachine = state.machines.find(m => m.id === state.wizard.machineId);
    state.wizard.material = state.wizard.material || selectedMachine.materials[0].name;
    state.wizard.materialPrice = state.wizard.materialPrice || selectedMachine.materials[0].price;

    container.innerHTML = `
      <div style="margin-bottom: 20px;">
        <h4>Step 2: Choose Material (₹ Per Gram / Unit)</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Select compatible material for ${selectedMachine.name}.</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;">
        ${selectedMachine.materials.map(mat => `
          <div style="padding: 16px; border-radius: 12px; border: 2px solid ${mat.name === state.wizard.material ? 'var(--primary)' : 'var(--border-color)'}; background: ${mat.name === state.wizard.material ? 'var(--primary-light)' : 'white'}; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" onclick="selectWizardMaterial('${mat.name}', ${mat.price})">
            <div>
              <strong>${mat.name}</strong>
              <p style="font-size: 12px; color: var(--text-muted);">Unit: ${mat.size}</p>
            </div>
            <strong style="color: var(--primary); font-size: 16px;">₹${mat.price} ${mat.unit}</strong>
          </div>
        `).join('')}
      </div>

      <div style="display: flex; justify-content: space-between;">
        <button class="btn btn-outline" onclick="prevWizardStep()"><i data-lucide="arrow-left"></i> Back</button>
        <button class="btn btn-primary" onclick="nextWizardStep()">Next: Student Information <i data-lucide="arrow-right"></i></button>
      </div>
    `;
  } else if (step === 3) {
    container.innerHTML = `
      <div style="margin-bottom: 20px;">
        <h4>Step 3: Student Details & Emergency Option</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Enter project information for lab approval.</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="form-group">
          <label class="form-label">Student Name</label>
          <input type="text" class="form-control" value="${state.wizard.studentName}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Enrollment Number</label>
          <input type="text" class="form-control" value="${state.wizard.enrollmentNo}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Department</label>
          <input type="text" class="form-control" value="${state.wizard.dept}">
        </div>
        <div class="form-group">
          <label class="form-label">Faculty Guide</label>
          <input type="text" class="form-control" value="${state.wizard.facultyGuide}" readonly>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Project Title</label>
        <input type="text" class="form-control" id="wiz-project-title" placeholder="e.g. Mechatronics Arm Prototyping" value="${state.wizard.projectTitle}">
      </div>

      <!-- Emergency Booking Checkbox Requirement -->
      <div style="margin-bottom: 20px; padding: 14px; background: #FEE2E2; border-radius: 10px; border: 1px solid #FCA5A5;">
        <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 13px; font-weight: 700; color: #991B1B;">
          <input type="checkbox" id="wiz-emergency-check" ${state.wizard.isEmergency ? 'checked' : ''} onchange="state.wizard.isEmergency = this.checked">
          <span>☐ This is an Emergency Booking</span>
        </label>
        <p style="font-size: 11px; color: #7F1D1D; margin-top: 4px; margin-left: 24px;">
          Note: Emergency bookings go ONLY to Staff for immediate review and bypass Faculty approval.
        </p>
      </div>

      <div style="display: flex; justify-content: space-between;">
        <button class="btn btn-outline" onclick="prevWizardStep()"><i data-lucide="arrow-left"></i> Back</button>
        <button class="btn btn-primary" onclick="saveStep3AndNext()">Next: Schedule Time Slot <i data-lucide="arrow-right"></i></button>
      </div>
    `;
  } else if (step === 4) {
    const slots = [
      { time: '09:00 AM – 11:00 AM', status: 'available' },
      { time: '11:00 AM – 01:00 PM', status: 'booked' },
      { time: '02:00 PM – 04:00 PM', status: 'available' },
      { time: '04:00 PM – 06:00 PM', status: 'available' }
    ];

    container.innerHTML = `
      <div style="margin-bottom: 20px;">
        <h4>Step 4: Select Booking Date & Time Slot</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Choose an available time slot for your session.</p>
      </div>

      <div class="form-group" style="max-width: 260px; margin-bottom: 20px;">
        <label class="form-label">Select Date</label>
        <input type="date" class="form-control" value="${state.wizard.date}" onchange="state.wizard.date = this.value">
      </div>

      <div class="slot-grid" style="margin-bottom: 24px;">
        ${slots.map(s => `
          <div class="slot-card ${s.status === 'booked' ? 'booked' : (state.wizard.timeSlot === s.time ? 'selected' : 'available')}" onclick="selectTimeSlot('${s.time}', '${s.status}')">
            <strong>${s.time}</strong>
            <p style="font-size: 11px; margin-top: 4px;">${s.status === 'booked' ? 'BUSY / BOOKED' : 'AVAILABLE'}</p>
          </div>
        `).join('')}
      </div>

      <div style="display: flex; justify-content: space-between;">
        <button class="btn btn-outline" onclick="prevWizardStep()"><i data-lucide="arrow-left"></i> Back</button>
        <button class="btn btn-primary" onclick="nextWizardStep()" ${!state.wizard.timeSlot ? 'disabled' : ''}>Next: Review Summary <i data-lucide="arrow-right"></i></button>
      </div>
    `;
  } else if (step === 5) {
    const selectedMachine = state.machines.find(m => m.id === state.wizard.machineId);

    container.innerHTML = `
      <div style="margin-bottom: 20px;">
        <h4>Step 5: Review & Submit Booking</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Confirm details before submitting request.</p>
      </div>

      <div class="card" style="background: var(--bg-main); border: 1px solid var(--border-color); margin-bottom: 24px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
          <div>
            <p style="color: var(--text-muted);">Student Name:</p>
            <strong>${state.wizard.studentName} (${state.wizard.enrollmentNo})</strong>
          </div>
          <div>
            <p style="color: var(--text-muted);">Emergency Request:</p>
            <strong>${state.wizard.isEmergency ? 'YES (Staff Direct)' : 'No (Standard)'}</strong>
          </div>
          <div>
            <p style="color: var(--text-muted);">Equipment:</p>
            <strong>${selectedMachine.name}</strong>
          </div>
          <div>
            <p style="color: var(--text-muted);">Material & Cost:</p>
            <strong>${state.wizard.material} (₹${state.wizard.materialPrice})</strong>
          </div>
          <div>
            <p style="color: var(--text-muted);">Scheduled Slot:</p>
            <strong>${state.wizard.date} (${state.wizard.timeSlot})</strong>
          </div>
          <div>
            <p style="color: var(--text-muted);">Project Title:</p>
            <strong>${state.wizard.projectTitle || 'Mechatronics Arm Prototyping'}</strong>
          </div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between;">
        <button class="btn btn-outline" onclick="prevWizardStep()"><i data-lucide="arrow-left"></i> Back</button>
        <button class="btn btn-secondary" onclick="submitBookingWizard()"><i data-lucide="send"></i> Submit Booking Request</button>
      </div>
    `;
  }

  lucide.createIcons();
}

function selectWizardMachine(mId) {
  state.wizard.machineId = mId;
  const m = state.machines.find(x => x.id === mId);
  state.wizard.material = m.materials[0].name;
  state.wizard.materialPrice = m.materials[0].price;
  renderWizardStep();
}

function selectWizardMaterial(name, price) {
  state.wizard.material = name;
  state.wizard.materialPrice = price;
  renderWizardStep();
}

function selectTimeSlot(time, status) {
  if (status === 'booked') {
    showToast('This time slot is unavailable. Please choose another available slot.', 'error');
    return;
  }
  state.wizard.timeSlot = time;
  renderWizardStep();
}

function saveStep3AndNext() {
  const titleInput = document.getElementById('wiz-project-title');
  if (titleInput) state.wizard.projectTitle = titleInput.value;
  nextWizardStep();
}

function nextWizardStep() {
  if (state.wizard.currentStep < 5) {
    state.wizard.currentStep++;
    renderWizardStep();
  }
}

function prevWizardStep() {
  if (state.wizard.currentStep > 1) {
    state.wizard.currentStep--;
    renderWizardStep();
  }
}

function submitBookingWizard() {
  const newBooking = {
    id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
    studentName: state.wizard.studentName,
    studentId: state.wizard.enrollmentNo,
    dept: state.wizard.dept,
    machineId: state.wizard.machineId,
    machineName: state.machines.find(m => m.id === state.wizard.machineId).name,
    material: state.wizard.material,
    materialCost: state.wizard.materialPrice,
    facultyGuide: state.wizard.facultyGuide,
    projectTitle: state.wizard.projectTitle || 'Mechatronics Arm Prototyping',
    date: state.wizard.date,
    timeSlot: state.wizard.timeSlot,
    isEmergency: state.wizard.isEmergency,
    facultyApproval: state.wizard.isEmergency ? 'Bypassed' : 'Not Required',
    staffApproval: 'Waiting for Approval',
    status: 'Waiting for Staff Approval',
    trackerStep: 2,
    tokenNumber: null,
    createdAt: new Date().toISOString()
  };

  state.bookings.unshift(newBooking);
  
  state.notifications.unshift({
    id: Date.now(),
    title: 'Booking Submitted',
    message: `Your booking ${newBooking.id} for ${newBooking.machineName} was submitted. Waiting for Staff Approval.`,
    time: 'Just now',
    read: false
  });

  closeBookingModal();
  showToast(`Booking ${newBooking.id} submitted! Waiting for Staff Approval.`);
  renderView();
}

/* ==========================================================================
   TOKEN & QR CODE MODAL PASS
   ========================================================================== */
function showTokenModal(bookingId) {
  const b = state.bookings.find(x => x.id === bookingId);
  if (!b || b.status !== 'Approved') {
    showToast('No active access token available for rejected or cancelled bookings.', 'error');
    return;
  }

  const modal = document.getElementById('token-modal');
  const body = document.getElementById('token-card-body');

  body.innerHTML = `
    <div class="token-header">
      <div>
        <h3 style="color: white; font-size: 18px;">FabLab Access Token Pass</h3>
        <p style="font-size: 11px; opacity: 0.7;">Token ID: ${b.tokenNumber || 'FL-TKN-OFFLINE'}</p>
      </div>
      <button class="btn btn-outline btn-sm" style="color: white; border-color: rgba(255,255,255,0.3);" onclick="closeTokenModal()">
        <i data-lucide="x"></i>
      </button>
    </div>

    <div class="token-qr-section">
      <div class="qr-box">
        <svg width="90" height="90" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" fill="white"/>
          <rect x="10" y="10" width="30" height="30" fill="#1E2139"/>
          <rect x="15" y="15" width="20" height="20" fill="white"/>
          <rect x="20" y="20" width="10" height="10" fill="#5B5FEF"/>
          
          <rect x="60" y="10" width="30" height="30" fill="#1E2139"/>
          <rect x="65" y="15" width="20" height="20" fill="white"/>
          <rect x="70" y="20" width="10" height="10" fill="#5B5FEF"/>
          
          <rect x="10" y="60" width="30" height="30" fill="#1E2139"/>
          <rect x="15" y="65" width="20" height="20" fill="white"/>
          <rect x="20" y="70" width="10" height="10" fill="#5B5FEF"/>
          
          <rect x="50" y="50" width="15" height="15" fill="#00C2A8"/>
          <rect x="70" y="70" width="15" height="15" fill="#1E2139"/>
        </svg>
      </div>
      <div>
        <h4 style="color: white; font-size: 16px;">${b.studentName}</h4>
        <p style="font-size: 12px; opacity: 0.8; margin-top: 2px;">${b.machineName}</p>
        <p style="font-size: 11px; opacity: 0.7; margin-top: 4px;">Slot: ${b.date} • ${b.timeSlot}</p>
        <span class="badge badge-approved" style="margin-top: 8px;">VERIFIED ACCESS TOKEN</span>
      </div>
    </div>
  `;

  modal.classList.add('active');
  lucide.createIcons();
}

function closeTokenModal() {
  document.getElementById('token-modal').classList.remove('active');
}

/* ==========================================================================
   MACHINE DETAILS PAGE MODAL (WITH LIVE STATUS & NEXT AVAILABLE TIME)
   ========================================================================== */
function viewMachineDetails(machineId) {
  const m = state.machines.find(x => x.id === machineId);
  if (!m) return;

  const modal = document.getElementById('machine-detail-modal');
  document.getElementById('machine-modal-title').innerText = m.name;
  
  let badgeClass = 'badge-available';
  let badgeIcon = '🟢';
  if (m.liveStatus === 'Booked') { badgeClass = 'badge-booked'; badgeIcon = '🟡'; }
  else if (m.liveStatus === 'Under Repair') { badgeClass = 'badge-repair'; badgeIcon = '🔧'; }
  else if (m.liveStatus === 'Not Working') { badgeClass = 'badge-not-working'; badgeIcon = '🔴'; }

  document.getElementById('machine-modal-body').innerHTML = `
    <img src="${m.image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
    
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <span class="badge ${badgeClass}">${badgeIcon} Live Status: ${m.liveStatus}</span>
      <span style="font-size: 12px; color: var(--text-muted);">Next Available: <strong>${m.nextAvailableTime}</strong></span>
    </div>

    <p style="font-size: 14px; color: var(--text-dark); margin-bottom: 16px;">${m.description}</p>

    <!-- Allowed vs Restricted Substrates -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 20px 0;">
      <div style="padding: 14px; background: var(--primary-light); border-radius: 10px;">
        <h5 style="color: var(--primary); margin-bottom: 6px;"><i data-lucide="check-circle-2"></i> Allowed Materials</h5>
        <ul style="font-size: 12px; padding-left: 18px; color: var(--text-dark);">
          ${m.allowedMaterials.map(mat => `<li>${mat}</li>`).join('')}
        </ul>
      </div>
      <div style="padding: 14px; background: #FEE2E2; border-radius: 10px;">
        <h5 style="color: #DC2626; margin-bottom: 6px;"><i data-lucide="alert-triangle"></i> Restricted Materials</h5>
        <ul style="font-size: 12px; padding-left: 18px; color: #991B1B;">
          ${m.restrictedMaterials.map(mat => `<li>${mat}</li>`).join('')}
        </ul>
      </div>
    </div>

    <!-- Material Price List (Rupees ₹ Per Gram / Unit) -->
    <div style="margin-bottom: 20px; padding: 14px; background: var(--bg-main); border-radius: 10px;">
      <h5 style="margin-bottom: 8px;"><i data-lucide="indian-rupee" style="color: var(--primary);"></i> Material Price List (₹)</h5>
      <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
        <thead>
          <tr style="text-align: left; border-bottom: 1px solid var(--border-color);">
            <th style="padding: 6px;">Material Name</th>
            <th style="padding: 6px;">Unit Size</th>
            <th style="padding: 6px;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${m.materials.map(mat => `
            <tr>
              <td style="padding: 6px;">${mat.name}</td>
              <td style="padding: 6px;">${mat.size}</td>
              <td style="padding: 6px;"><strong>₹${mat.price} ${mat.unit}</strong></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div style="margin-bottom: 20px; font-size: 12px; color: var(--text-muted);">
      <div><strong>Person Responsible:</strong> ${m.personResponsible}</div>
      <div><strong>Last Calibration:</strong> ${m.lastMaintenanceDate}</div>
    </div>

    <div style="margin-bottom: 20px;">
      <h4>Safety Instructions</h4>
      <p style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">${m.safetyInstructions}</p>
    </div>

    <div style="display: flex; justify-content: flex-end;">
      <button class="btn btn-primary" ${m.liveStatus === 'Under Repair' || m.liveStatus === 'Not Working' ? 'disabled' : ''} onclick="closeMachineModal(); openBookingWizard('${m.id}');">
        Book Machine
      </button>
    </div>
  `;

  modal.classList.add('active');
  lucide.createIcons();
}

function closeMachineModal() {
  document.getElementById('machine-detail-modal').classList.remove('active');
}

/* ==========================================================================
   USER PROFILE & ACCOUNT SETTINGS MODAL
   ========================================================================== */
function openProfileModal() {
  const modal = document.getElementById('profile-modal');
  switchProfileTab('view');
  modal.classList.add('active');
}

function closeProfileModal() {
  document.getElementById('profile-modal').classList.remove('active');
}

function switchProfileTab(tabName) {
  state.activeProfileTab = tabName;
  document.querySelectorAll('.profile-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`tab-btn-${tabName}`).classList.add('active');

  const content = document.getElementById('profile-tab-content');
  const u = state.user;

  if (tabName === 'view') {
    content.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 14px; font-size: 13px;">
        <div style="display: flex; align-items: center; gap: 16px; padding: 14px; background: var(--bg-main); border-radius: 12px;">
          <div class="user-avatar" style="width: 50px; height: 50px; font-size: 20px;">${u.avatar}</div>
          <div>
            <h4 style="font-size: 16px;">${u.name}</h4>
            <span class="user-role-badge" style="margin-top: 2px;">${state.currentRole.toUpperCase()}</span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px;">
          <div><span style="color: var(--text-muted);">User ID:</span><br><strong>${u.id}</strong></div>
          <div><span style="color: var(--text-muted);">Email Address:</span><br><strong>${u.email}</strong></div>
          <div><span style="color: var(--text-muted);">Department:</span><br><strong>${u.dept}</strong></div>
          <div><span style="color: var(--text-muted);">Contact Number:</span><br><strong>${u.phone}</strong></div>
        </div>

        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end;">
          <button class="btn btn-danger btn-sm" onclick="handleLogout()"><i data-lucide="log-out"></i> Logout</button>
        </div>
      </div>
    `;
  } else if (tabName === 'edit') {
    content.innerHTML = `
      <form onsubmit="handleProfileUpdate(event)">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-control" id="edit-name" value="${u.name}">
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-control" id="edit-email" value="${u.email}">
        </div>
        <div class="form-group">
          <label class="form-label">Contact Number</label>
          <input type="text" class="form-control" id="edit-phone" value="${u.phone}">
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn btn-outline" onclick="switchProfileTab('view')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    `;
  } else if (tabName === 'password') {
    content.innerHTML = `
      <form onsubmit="handlePasswordChange(event)">
        <div class="form-group">
          <label class="form-label">Current Password</label>
          <input type="password" class="form-control" placeholder="••••••••" required>
        </div>
        <div class="form-group">
          <label class="form-label">New Password</label>
          <input type="password" class="form-control" placeholder="••••••••" required>
        </div>
        <div class="form-group">
          <label class="form-label">Confirm New Password</label>
          <input type="password" class="form-control" placeholder="••••••••" required>
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn btn-outline" onclick="switchProfileTab('view')">Cancel</button>
          <button type="submit" class="btn btn-primary">Update Password</button>
        </div>
      </form>
    `;
  }

  lucide.createIcons();
}

function handleProfileUpdate(e) {
  e.preventDefault();
  state.user.name = document.getElementById('edit-name').value;
  state.user.email = document.getElementById('edit-email').value;
  state.user.phone = document.getElementById('edit-phone').value;

  document.getElementById('nav-user-name').innerText = state.user.name;
  document.getElementById('user-display-name').innerText = state.user.name;
  showToast('Profile updated successfully.');
  switchProfileTab('view');
}

function handlePasswordChange(e) {
  e.preventDefault();
  showToast('Password changed successfully.');
  switchProfileTab('view');
}

/* ==========================================================================
   NOTIFICATIONS & MESSAGES HELPERS
   ========================================================================== */
function toggleNotifications() {
  const modal = document.getElementById('notif-modal');
  const body = document.getElementById('notif-list-body');

  body.innerHTML = state.notifications.map(n => `
    <div style="padding: 12px; background: var(--bg-main); border-radius: 8px; border-left: 3px solid var(--primary);">
      <strong>${n.title}</strong>
      <p style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${n.message}</p>
      <span style="font-size: 10px; color: var(--text-light); margin-top: 4px; display: block;">${n.time}</span>
    </div>
  `).join('');

  modal.classList.toggle('active');
  document.getElementById('notif-dot').style.display = 'none';
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="info"></i> ${msg}`;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function handleGlobalSearch(event) {
  const query = event.target.value.toLowerCase();
  if (query.trim() === '') {
    renderView();
    return;
  }
}
