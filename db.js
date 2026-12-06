// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//   AutoShield Pro â€“ Supabase + Local DB (db.js)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

const SUPABASE_URL = 'https://zdvxbwghzxjfwhbexryu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_PjDrG005SiYwJMa_BHIEnw_ux1XQcym';

const DB_KEYS = {
  USERS: 'asp_db_users',
  APPOINTMENTS: 'asp_db_appointments',
  SERVICES: 'asp_db_services',
  ESTIMATES: 'asp_db_estimates',
  SESSION: 'asp_current_user'
};

const TABLE_MAP = {
  [DB_KEYS.USERS]: 'users',
  [DB_KEYS.APPOINTMENTS]: 'appointments',
  [DB_KEYS.SERVICES]: 'services',
  [DB_KEYS.ESTIMATES]: 'estimates'
};

async function sbFetch(table, method = 'GET', body = null, query = '') {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    method,
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: body ? JSON.stringify(body) : null
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function initDatabase() {
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify([
      { id: 1, username: 'admin', password: 'Password@123', fullName: 'Workshop Admin', email: 'admin@autoshieldpro.com', role: 'Admin', createdAt: '2026-11-27 10:00:00' }
    ]));
  }
}

function getTable(key) {
  initDatabase();
  return JSON.parse(localStorage.getItem(key) || '[]');
}

async function fetchTable(key) {
  const table = TABLE_MAP[key];
  try {
    const rows = await sbFetch(table, 'GET', null, '?select=*');
    localStorage.setItem(key, JSON.stringify(rows));
    return rows;
  } catch (e) {
    return getTable(key);
  }
}

function saveToTable(key, record) {
  const rows = getTable(key);
  rows.push(record);
  localStorage.setItem(key, JSON.stringify(rows));
  const table = TABLE_MAP[key];
  if (table) {
    const payload = { ...record };
    if (table === 'estimates') {
      payload.parts_cost = payload.partsCost; delete payload.partsCost;
      payload.labor_cost = payload.laborCost; delete payload.laborCost;
    }
    sbFetch(table, 'POST', payload).catch(() => {});
  }
  return record;
}

async function registerUserAsync(username, password, fullName, email) {
  try {
    const existing = await sbFetch('users', 'GET', null, `?username=eq.${encodeURIComponent(username)}`);
    if (existing.length > 0) return { ok: false, message: 'Username already exists in Supabase.' };
    const created = await sbFetch('users', 'POST', {
      username, password, full_name: fullName || username, email, role: 'Customer'
    });
    return { ok: true, user: created[0] };
  } catch (e) {
    return { ok: false, message: 'Supabase error: ' + e.message };
  }
}

async function loginUserAsync(username, password) {
  try {
    const rows = await sbFetch('users', 'GET', null, `?username=eq.${encodeURIComponent(username)}&password=eq.${encodeURIComponent(password)}`);
    if (!rows.length) return { ok: false, message: 'Invalid username or password.' };
    const found = rows[0];
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify({
      id: found.id,
      username: found.username,
      fullName: found.full_name || found.fullName || found.username,
      role: found.role || 'Customer'
    }));
    return { ok: true, user: found };
  } catch (e) {
    return { ok: false, message: 'Login error: ' + e.message };
  }
}

async function resetUserPasswordAsync(usernameOrEmail, newPassword) {
  try {
    const rows = await sbFetch('users', 'GET', null, `?or=(username.eq.${encodeURIComponent(usernameOrEmail)},email.eq.${encodeURIComponent(usernameOrEmail)})`);
    if (!rows.length) return { ok: false, message: 'Username or Gmail not found in Supabase.' };
    await sbFetch('users', 'PATCH', { password: newPassword }, `?id=eq.${rows[0].id}`);
    return { ok: true, message: 'Password updated in Supabase! You can now log in.' };
  } catch (e) {
    return { ok: false, message: 'Reset error: ' + e.message };
  }
}

function getCurrentUser() {
  const raw = localStorage.getItem(DB_KEYS.SESSION);
  return raw ? JSON.parse(raw) : null;
}

function logoutUser() {
  localStorage.removeItem(DB_KEYS.SESSION);
}

function updateNavForAuth() {
  const user = getCurrentUser();
  const isAdmin = user && user.role === 'Admin';
  const dbNav = document.getElementById('navDbLink');
  if (dbNav) dbNav.style.display = isAdmin ? 'block' : 'none';
  const loginBtn = document.getElementById('navLoginBtn');
  if (loginBtn) {
    loginBtn.textContent = user ? (isAdmin ? 'ðŸ›¡ï¸ Admin' : 'ðŸ‘¤ ' + user.username) : 'Login';
    loginBtn.href = 'login.html';
  }
}

window.addEventListener('DOMContentLoaded', updateNavForAuth);
initDatabase();
