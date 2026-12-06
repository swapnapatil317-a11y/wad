// ═══════════════════════════════════════
//   AutoShield Pro – Database & Auth (db.js)
//   Client-side Relational Store (localStorage)
// ═══════════════════════════════════════

const DB_KEYS = {
  USERS: 'asp_db_users',
  APPOINTMENTS: 'asp_db_appointments',
  SERVICES: 'asp_db_services',
  ESTIMATES: 'asp_db_estimates',
  SESSION: 'asp_current_user'
};

// Initialize default tables & seed rows if empty
function initDatabase() {
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    const defaultUsers = [
      { id: 1, username: 'admin', password: 'Password@123', fullName: 'Workshop Admin', email: 'admin@autoshieldpro.com', role: 'Admin', createdAt: '2026-11-27 10:00:00' },
      { id: 2, username: 'swapna', password: 'Swapna@2026', fullName: 'Swapna Patil', email: 'swapna@example.com', role: 'Customer', createdAt: '2026-11-30 14:30:00' },
      { id: 3, username: 'michael_r', password: 'Bmw5Series!', fullName: 'Michael Rodriguez', email: 'michael@example.com', role: 'Customer', createdAt: '2026-12-01 09:15:00' }
    ];
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem(DB_KEYS.SERVICES)) {
    const defaultServices = [
      { id: 'SRV-01', name: 'Refresh Wash', category: 'Maintenance', price: 499, duration: '45 mins', warranty: 'N/A' },
      { id: 'SRV-02', name: 'Full Detail', category: 'Maintenance', price: 2499, duration: '3 hours', warranty: '30 Days' },
      { id: 'SRV-03', name: 'Ultimate Care', category: 'Maintenance', price: 5999, duration: '6 hours', warranty: '1 Year' },
      { id: 'SRV-04', name: 'Silver Shield Ceramic', category: 'Ceramic Coating', price: 7999, duration: '1 Day', warranty: '1 Year' },
      { id: 'SRV-05', name: 'Gold Guard Ceramic', category: 'Ceramic Coating', price: 14999, duration: '2 Days', warranty: '3 Years' },
      { id: 'SRV-06', name: 'Platinum Armor Ceramic', category: 'Ceramic Coating', price: 24999, duration: '3 Days', warranty: '5 Years' }
    ];
    localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(defaultServices));
  }

  if (!localStorage.getItem(DB_KEYS.APPOINTMENTS)) {
    const defaultAppointments = [
      { ref: 'ASP-849201', customer: 'Michael Rodriguez', email: 'michael@example.com', phone: '+1 555-0192', vehicle: 'BMW 5 Series 2022', service: 'Gold Guard – 3 Year ($899)', date: '2026-12-05', time: '10:00 AM – 12:00 PM', status: 'Confirmed' },
      { ref: 'ASP-849202', customer: 'Sarah Chen', email: 'sarah@example.com', phone: '+1 555-0148', vehicle: 'Range Rover Sport', service: 'Ultimate Care (?5,999)', date: '2026-12-06', time: '2:00 PM – 4:00 PM', status: 'Pending' }
    ];
    localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(defaultAppointments));
  }

  if (!localStorage.getItem(DB_KEYS.ESTIMATES)) {
    const defaultEstimates = [
      { id: 'EST-101', make: 'BMW', part: 'Brake Pads (Set of 4)', partsCost: 3200, laborCost: 960, tax: 749, total: 4909, date: '2026-12-02' },
      { id: 'EST-102', make: 'Toyota', part: 'Oil Filter + Oil Change', partsCost: 1200, laborCost: 200, tax: 252, total: 1652, date: '2026-12-03' }
    ];
    localStorage.setItem(DB_KEYS.ESTIMATES, JSON.stringify(defaultEstimates));
  }
}

function getTable(key) {
  initDatabase();
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveToTable(key, record) {
  const rows = getTable(key);
  rows.push(record);
  localStorage.setItem(key, JSON.stringify(rows));
  return record;
}

function registerUser(username, password, fullName, email) {
  const users = getTable(DB_KEYS.USERS);
  if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return { ok: false, message: 'Username already exists. Please choose another.' };
  }
  const newUser = {
    id: users.length + 1,
    username,
    password,
    fullName: fullName || username,
    email: email || `${username}@autoshieldpro.com`,
    role: 'Customer',
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19)
  };
  saveToTable(DB_KEYS.USERS, newUser);
  return { ok: true, user: newUser };
}

function loginUser(username, password) {
  const users = getTable(DB_KEYS.USERS);
  const found = users.find(
    u => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );
  if (!found) {
    return { ok: false, message: 'Invalid username or password.' };
  }
  localStorage.setItem(DB_KEYS.SESSION, JSON.stringify({
    id: found.id,
    username: found.username,
    fullName: found.fullName,
    role: found.role
  }));
  return { ok: true, user: found };
}

function getCurrentUser() {
  const raw = localStorage.getItem(DB_KEYS.SESSION);
  return raw ? JSON.parse(raw) : null;
}

function logoutUser() {
  localStorage.removeItem(DB_KEYS.SESSION);
}

function resetUserPassword(username, newPassword) {
  const users = getTable(DB_KEYS.USERS);
  const idx = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
  if (idx === -1) {
    return { ok: false, message: 'Username not found in database.' };
  }
  users[idx].password = newPassword;
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
  return { ok: true, message: 'Password updated in database! You can now log in.' };
}

// Dynamically update navbar: show Database link only for Admin, and update Login button
function updateNavForAuth() {
  const user = getCurrentUser();
  const isAdmin = user && user.role === 'Admin';
  const dbNav = document.getElementById('navDbLink');
  if (dbNav) {
    dbNav.style.display = isAdmin ? 'block' : 'none';
  }
  const loginBtn = document.getElementById('navLoginBtn');
  if (loginBtn) {
    if (user) {
      loginBtn.textContent = isAdmin ? '🛡️ Admin' : '👤 ' + user.username;
      loginBtn.href = 'login.html';
    } else {
      loginBtn.textContent = 'Login';
      loginBtn.href = 'login.html';
    }
  }
}

window.addEventListener('DOMContentLoaded', updateNavForAuth);

initDatabase();
