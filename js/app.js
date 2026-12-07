document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. PWA Service Worker Registration ---
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('SW fail', err));
  }

  // --- 2. Network Status Check ---
  const netStatus = document.getElementById('network-status');
  function updateNetStatus() {
    if (!navigator.onLine) netStatus.classList.add('offline');
    else netStatus.classList.remove('offline');
  }
  window.addEventListener('online', updateNetStatus);
  window.addEventListener('offline', updateNetStatus);

  // --- 3. Theme Switcher Logic ---
  const themeDots = document.querySelectorAll('.theme-dot');
  const savedTheme = localStorage.getItem('wembley-theme') || 'navy';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeDots.forEach(dot => {
    if (dot.getAttribute('data-theme-val') === savedTheme) dot.classList.add('active');
    else dot.classList.remove('active');

    dot.addEventListener('click', () => {
      const newTheme = dot.getAttribute('data-theme-val');
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('wembley-theme', newTheme);
      
      // Update active state on all switchers
      document.querySelectorAll('.theme-dot').forEach(d => {
        d.classList.toggle('active', d.getAttribute('data-theme-val') === newTheme);
      });
    });
  });

  // --- 4. View Management (Auth vs Student vs Admin) ---
  const viewAuth = document.getElementById('view-auth');
  const viewStudent = document.getElementById('view-student');
  const viewAdmin = document.getElementById('view-admin');
  
  function showView(viewName) {
    viewAuth.classList.add('hidden');
    viewStudent.classList.add('hidden');
    viewAdmin.classList.add('hidden');

    if (viewName === 'student') viewStudent.classList.remove('hidden');
    else if (viewName === 'admin') viewAdmin.classList.remove('hidden');
    else viewAuth.classList.remove('hidden');
  }

  // Check existing session
  const activeSession = localStorage.getItem('wembley-session');
  if (activeSession === 'student') showView('student');
  else if (activeSession === 'admin') showView('admin');
  else showView('auth');

  // --- 5. Authentication Logic (Simulation) ---
  let currentAuthType = 'student';
  const authTabs = document.querySelectorAll('.auth-tab');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');

  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentAuthType = tab.getAttribute('data-auth-type');
    });
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('login-id').value.trim();
    const pass = document.getElementById('login-pass').value.trim();

    // Simulated Auth
    if (currentAuthType === 'student' && id === 'student@123' && pass === 'student@123') {
      localStorage.setItem('wembley-session', 'student');
      showView('student');
      renderStudentUpdates();
    } else if (currentAuthType === 'admin' && id === 'admin@123' && pass === 'admin@123') {
      localStorage.setItem('wembley-session', 'admin');
      showView('admin');
      renderAdminUpdates();
    } else {
      loginError.style.display = 'block';
    }
  });

  // --- 6. Logout Logic ---
  document.getElementById('btn-logout-student').addEventListener('click', () => {
    localStorage.removeItem('wembley-session');
    showView('auth');
  });
  document.getElementById('btn-logout-admin').addEventListener('click', () => {
    localStorage.removeItem('wembley-session');
    showView('auth');
  });

  // --- 7. Offline Data Management (Teacher Updates) ---
  const adminForm = document.getElementById('admin-form');
  const adminList = document.getElementById('admin-list');
  const studentUpdatesList = document.getElementById('student-updates-list');

  // Load data from LocalStorage
  function getUpdates() {
    return JSON.parse(localStorage.getItem('wembley-updates') || '[]');
  }

  // Save data to LocalStorage
  function saveUpdates(updates) {
    localStorage.setItem('wembley-updates', JSON.stringify(updates));
  }

  // Admin: Post Update
  adminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('update-type').value;
    const title = document.getElementById('update-title').value;
    const desc = document.getElementById('update-desc').value;
    const date = new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short' });

    const updates = getUpdates();
    updates.unshift({ id: Date.now(), type, title, desc, date });
    saveUpdates(updates);

    adminForm.reset();
    renderAdminUpdates();
  });

  // Render Admin View
  function renderAdminUpdates() {
    const updates = getUpdates();
    adminList.innerHTML = '';
    if (updates.length === 0) {
      adminList.innerHTML = '<li style="text-align:center; color:var(--app-muted); font-size:0.875rem;">No updates posted yet.</li>';
      return;
    }
    updates.forEach(u => {
      adminList.innerHTML += `
        <li>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.25rem;">
            <strong style="color: var(--app-accent); font-size:0.75rem; text-transform:uppercase;">${u.type}</strong>
            <span style="font-size:0.7rem; color:var(--app-muted);">${u.date}</span>
          </div>
          <strong style="font-size:1rem;">${u.title}</strong>
          <p style="margin-top:0.25rem;">${u.desc}</p>
        </li>
      `;
    });
  }

  // Render Student View
  function renderStudentUpdates() {
    const updates = getUpdates();
    studentUpdatesList.innerHTML = '';
    if (updates.length === 0) {
      studentUpdatesList.innerHTML = '<li style="text-align:center; color:var(--app-muted); font-size:0.875rem;">No updates yet. Check back later.</li>';
      return;
    }
    updates.slice(0, 5).forEach(u => { // Show latest 5
      studentUpdatesList.innerHTML += `
        <li>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.25rem;">
            <strong style="color: var(--app-accent); font-size:0.75rem; text-transform:uppercase;">${u.type}</strong>
            <span style="font-size:0.7rem; color:var(--app-muted);">${u.date}</span>
          </div>
          <strong style="font-size:0.95rem;">${u.title}</strong>
          <p style="margin-top:0.25rem;">${u.desc}</p>
        </li>
      `;
    });
  }

});