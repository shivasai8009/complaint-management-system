document.addEventListener('DOMContentLoaded', () => {
    // --- LOGIN LOGIC ---
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const role = document.querySelector('input[name="role"]:checked').value;
            const username = document.getElementById('username').value;
            const password = passwordInput.value;
            const btn = document.getElementById('loginBtn');
            const originalBtnHtml = btn.innerHTML;
            
            try {
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
                btn.disabled = true;
                loginError.textContent = '';

                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ role, username, password })
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    sessionStorage.setItem('user', JSON.stringify(data.user));
                    sessionStorage.setItem('role', data.role);
                    window.location.href = '/dashboard.html';
                } else {
                    throw new Error(data.message || 'Authentication failed');
                }
            } catch (error) {
                loginError.textContent = error.message;
                btn.innerHTML = originalBtnHtml;
                btn.disabled = false;
            }
        });
    }

    // --- REGISTRATION LOGIC ---
    const showRegisterLink = document.getElementById('showRegisterLink');
    const showLoginLink = document.getElementById('showLoginLink');
    const registerForm = document.getElementById('registerForm');
    
    if (showRegisterLink && showLoginLink) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        });

        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
        });
    }

    const regRoleRadios = document.querySelectorAll('input[name="regRole"]');
    const extraFields = document.getElementById('extraFields');
    const solverFields = document.getElementById('solverFields');
    const regNameGroup = document.getElementById('regNameGroup');
    const regUserGroup = document.getElementById('regUserGroup');

    if (regRoleRadios.length > 0) {
        regRoleRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                const role = e.target.value;
                if (role === 'customer') {
                    extraFields.style.display = 'flex';
                    solverFields.style.display = 'none';
                    regNameGroup.style.display = 'flex';
                    regUserGroup.style.display = 'none';
                } else if (role === 'solver') {
                    extraFields.style.display = 'flex';
                    solverFields.style.display = 'flex';
                    regNameGroup.style.display = 'flex';
                    regUserGroup.style.display = 'none';
                } else if (role === 'admin') {
                    extraFields.style.display = 'none';
                    solverFields.style.display = 'none';
                    regNameGroup.style.display = 'none';
                    regUserGroup.style.display = 'flex';
                }
            });
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const role = document.querySelector('input[name="regRole"]:checked').value;
            const btn = document.getElementById('registerBtn');
            const regError = document.getElementById('regError');
            const originalBtnHtml = btn.innerHTML;
            
            const payload = {
                role: role,
                fullname: document.getElementById('regFullname').value,
                username: document.getElementById('regUsername').value,
                email: document.getElementById('regEmail').value,
                password: document.getElementById('regPassword').value,
                mobile: document.getElementById('regMobile').value,
                city: document.getElementById('regCity').value,
                address: document.getElementById('regAddress').value,
                specification: document.getElementById('regSpecification').value,
                about: document.getElementById('regAbout').value
            };

            try {
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Creating...';
                btn.disabled = true;
                regError.textContent = '';

                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    regError.style.color = 'var(--success)';
                    regError.textContent = data.message;
                    setTimeout(() => {
                        registerForm.reset();
                        document.getElementById('showLoginLink').click();
                    }, 2000);
                } else {
                    throw new Error(data.message || 'Registration failed');
                }
            } catch (error) {
                regError.textContent = error.message;
            } finally {
                btn.innerHTML = originalBtnHtml;
                btn.disabled = false;
            }
        });
    }

    // --- DASHBOARD LOGIC ---
    const userProfile = document.getElementById('userProfile');
    const logoutBtn = document.getElementById('logoutBtn');
    let currentComplaints = [];
    let currentComplaintId = null;

    if (userProfile && logoutBtn) {
        const userJson = sessionStorage.getItem('user');
        const role = sessionStorage.getItem('role');

        if (!userJson || !role) {
            window.location.href = '/';
            return;
        }

        const user = JSON.parse(userJson);
        const name = user.fullname || user.username || 'User';
        document.getElementById('userName').textContent = name;
        document.getElementById('userRole').textContent = role;
        document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();

        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.clear();
            window.location.href = '/';
        });

        // Role Visibility
        if (role === 'customer') {
            document.getElementById('navNewComplaint').style.display = 'block';
            document.getElementById('navProfile').style.display = 'block';
        } else if (role === 'solver') {
            document.getElementById('navProfile').style.display = 'block';
        } else if (role === 'admin') {
            document.getElementById('navUsers').style.display = 'block';
        }

        // Notification Toggle
        const notifToggle = document.getElementById('notifToggle');
        const notifDropdown = document.getElementById('notifDropdown');
        if (notifToggle && notifDropdown) {
            notifToggle.onclick = (e) => {
                e.stopPropagation();
                notifDropdown.style.display = notifDropdown.style.display === 'none' ? 'block' : 'none';
            };
            document.addEventListener('click', () => notifDropdown.style.display = 'none');
            notifDropdown.onclick = (e) => e.stopPropagation();
        }

        // Tab Switching
        const tabs = document.querySelectorAll('.nav-links a[data-tab]');
        const tabContents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = tab.getAttribute('data-tab');
                
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => {
                    c.style.display = 'none';
                    c.classList.remove('fade-in');
                });
                
                tab.classList.add('active');
                const target = document.getElementById(tabId);
                target.style.display = 'block';
                target.classList.add('fade-in');
                document.getElementById('pageTitle').textContent = tab.textContent.trim();

                if (tabId === 'tab-users' && role === 'admin') loadUsers();
                if (tabId === 'tab-profile') prefillProfile(user, role);
            });
        });

        loadDashboardData(role, user);
        if (role === 'admin') loadSolvers();

        // New Complaint
        const newComplaintForm = document.getElementById('newComplaintForm');
        if (newComplaintForm) {
            newComplaintForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const btn = document.getElementById('submitComplaintBtn');
                btn.disabled = true;
                
                const complaint = {
                    title: document.getElementById('compTitle').value,
                    category: document.getElementById('compCategory').value,
                    priority: document.getElementById('compPriority').value,
                    description: document.getElementById('compDescription').value,
                    email: user.email
                };

                try {
                    const response = await fetch('/api/complaints', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(complaint)
                    });
                    
                    if (response.ok) {
                        alert('Complaint submitted successfully!');
                        newComplaintForm.reset();
                        loadDashboardData(role, user);
                        document.querySelector('[data-tab="tab-overview"]').click();
                    }
                } catch(err) { console.error(err); }
                finally { btn.disabled = false; }
            });
        }

        // Profile Form
        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const btn = document.getElementById('updateProfileBtn');
                const msg = document.getElementById('profileMessage');
                btn.disabled = true;

                const updatedData = {
                    fullname: document.getElementById('profFullname').value,
                    mobile: document.getElementById('profMobile').value,
                    city: document.getElementById('profCity').value,
                    address: document.getElementById('profAddress').value,
                    password: document.getElementById('profPassword').value
                };

                if (role === 'solver') {
                    updatedData.specification = document.getElementById('profSpecification').value;
                    updatedData.about = document.getElementById('profAbout').value;
                }

                try {
                    const response = await fetch(`/api/users/${role}s/${user.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(updatedData)
                    });
                    
                    if (response.ok) {
                        const newUser = await response.json();
                        sessionStorage.setItem('user', JSON.stringify(newUser));
                        msg.style.color = 'var(--success)';
                        msg.textContent = 'Profile updated successfully!';
                        setTimeout(() => msg.textContent = '', 3000);
                    }
                } catch(err) { msg.textContent = 'Error updating profile'; }
                finally { btn.disabled = false; }
            });
        }

        // Modal Handlers
        const modal = document.getElementById('detailsModal');
        const closeBtn = document.querySelector('.close-btn');
        closeBtn.onclick = () => modal.style.display = "none";
        window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

        document.getElementById('assignSolverBtn').addEventListener('click', async () => {
            const solverId = document.getElementById('solverSelect').value;
            if (!solverId) return alert('Select a solver');
            
            try {
                await fetch(`/api/complaints/${currentComplaintId}/assign`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ solverId })
                });
                alert('Solver assigned successfully!');
                modal.style.display = "none";
                loadDashboardData(role, user);
            } catch(e) { console.error(e); }
        });

        document.getElementById('updateStatusBtn').addEventListener('click', async () => {
            const status = document.getElementById('statusSelect').value;
            const comments = document.getElementById('statusComments').value;
            
            try {
                await fetch(`/api/complaints/${currentComplaintId}/status`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        status, 
                        comments, 
                        solverId: role === 'solver' ? user.id : null 
                    })
                });
                alert('Status updated successfully!');
                modal.style.display = "none";
                loadDashboardData(role, user);
            } catch(e) { console.error(e); }
        });
    }

    async function loadDashboardData(role, user) {
        try {
            let endpoint = '/api/complaints';
            if (role === 'customer') {
                endpoint = `/api/complaints/customer/${user.email}`;
            } else if (role === 'solver') {
                endpoint = `/api/complaints/solver/${user.id}`;
            }

            const response = await fetch(endpoint);
            if (response.ok) {
                currentComplaints = await response.json();
                renderStats(currentComplaints);
                renderTable(currentComplaints.slice(0, 5), 'recentComplaintsTableBody');
                renderTable(currentComplaints, 'allComplaintsTableBody', true);
                loadStats();
            }
        } catch (error) { console.error(error); }
    }

    async function loadStats() {
        try {
            const res = await fetch('/api/complaints/stats');
            if (res.ok) {
                const data = await res.json();
                renderBreakdown(data.byCategory, 'categoryBreakdown', '#3b82f6');
                renderBreakdown(data.byPriority, 'priorityBreakdown', '#8b5cf6');
            }
        } catch (e) { console.error(e); }
    }

    function renderBreakdown(statsMap, containerId, color) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        const total = Object.values(statsMap).reduce((a, b) => a + b, 0);
        Object.entries(statsMap).forEach(([label, count]) => {
            const percentage = total > 0 ? (count / total * 100).toFixed(0) : 0;
            const item = document.createElement('div');
            item.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
                    <span style="font-weight: 500;">${label}</span>
                    <span style="color: var(--text-muted);">${count} (${percentage}%)</span>
                </div>
                <div style="width: 100%; height: 8px; background: rgba(255,255,255,0.05); border-radius: 10px; overflow: hidden;">
                    <div style="width: ${percentage}%; height: 100%; background: ${color}; border-radius: 10px; transition: width 1s ease-in-out;"></div>
                </div>
            `;
            container.appendChild(item);
        });
    }

    async function loadUsers() {
        try {
            const custRes = await fetch('/api/users/customers');
            const customers = await custRes.json();
            renderUserTable(customers, 'customersTableBody', 'customer');

            const solvRes = await fetch('/api/users/solvers');
            const solvers = await solvRes.json();
            renderUserTable(solvers, 'solversTableBody', 'solver');
        } catch(e) { console.error(e); }
    }

    function renderUserTable(users, tbodyId, type) {
        const tbody = document.getElementById(tbodyId);
        tbody.innerHTML = '';
        users.forEach(u => {
            const tr = document.createElement('tr');
            const statusClass = u.status === 'accepted' ? 'status-resolved' : (u.status === 'deactivated' ? 'status-progress' : 'status-new');
            tr.innerHTML = `
                <td>${u.fullname || u.username}</td>
                <td>${u.email}</td>
                <td>${u.mobile || (type === 'solver' ? u.specification : 'N/A')}</td>
                <td>${u.city || 'N/A'}</td>
                <td><span class="status-badge ${statusClass}">${u.status}</span></td>
                <td>
                    ${u.status !== 'accepted' ? `<button class="btn-small approve-btn" data-id="${u.id}">Approve</button>` : ''}
                    ${u.status !== 'deactivated' ? `<button class="btn-small deactivate-btn" data-id="${u.id}" style="color: var(--danger)">Deactivate</button>` : ''}
                </td>
            `;
            tbody.appendChild(tr);
        });
        tbody.querySelectorAll('.approve-btn').forEach(btn => btn.onclick = () => updateUserStatus(type, btn.dataset.id, 'accepted'));
        tbody.querySelectorAll('.deactivate-btn').forEach(btn => btn.onclick = () => updateUserStatus(type, btn.dataset.id, 'deactivated'));
    }

    async function updateUserStatus(role, id, status) {
        try {
            const res = await fetch(`/api/users/${role}s/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) { alert('User status updated'); loadUsers(); }
        } catch(e) { console.error(e); }
    }

    function prefillProfile(user, role) {
        document.getElementById('profFullname').value = user.fullname || user.username || '';
        document.getElementById('profMobile').value = user.mobile || '';
        document.getElementById('profCity').value = user.city || '';
        document.getElementById('profAddress').value = user.address || '';
        const solverFields = document.getElementById('profSolverFields');
        if (role === 'solver') {
            solverFields.style.display = 'flex';
            document.getElementById('profSpecification').value = user.specification || '';
            document.getElementById('profAbout').value = user.about || '';
        } else { solverFields.style.display = 'none'; }
    }

    async function openModal(complaint) {
        const role = sessionStorage.getItem('role');
        currentComplaintId = complaint.id;
        document.getElementById('modalBody').innerHTML = `
            <div style="margin-bottom: 1rem;"><p style="color: var(--text-muted); font-size: 0.9rem;">Customer Email</p><p style="font-weight: 500;">${complaint.email}</p></div>
            <div style="margin-bottom: 1rem;"><p style="color: var(--text-muted); font-size: 0.9rem;">Title</p><p style="font-weight: 500;">${complaint.title}</p></div>
            <div style="display: flex; gap: 2rem; margin-bottom: 1rem;">
                <div><p style="color: var(--text-muted); font-size: 0.9rem;">Category</p><p style="font-weight: 500;">${complaint.category}</p></div>
                <div><p style="color: var(--text-muted); font-size: 0.9rem;">Priority</p><p style="font-weight: 500;">${complaint.priority || 'N/A'}</p></div>
                <div><p style="color: var(--text-muted); font-size: 0.9rem;">Current Status</p><p style="font-weight: 500; text-transform: capitalize;">${complaint.status}</p></div>
            </div>
            <div style="margin-bottom: 1.5rem;"><p style="color: var(--text-muted); font-size: 0.9rem;">Description</p><div style="padding: 1rem; background: rgba(0,0,0,0.2); border-radius: 8px; margin-top: 0.5rem; line-height: 1.5;">${complaint.description}</div></div>
            <div id="transactionTimeline">
                <h3 style="font-size: 1.1rem; margin-bottom: 1rem;"><i class="fa-solid fa-timeline"></i> Transaction History</h3>
                <div id="transactionsList" style="display: flex; flex-direction: column; gap: 1rem; border-left: 2px solid var(--glass-border); padding-left: 1.5rem; margin-left: 0.5rem;"><p style="color: var(--text-muted); font-size: 0.9rem;">Loading history...</p></div>
            </div>
        `;
        document.getElementById('adminActions').style.display = (role === 'admin' && complaint.status === 'new') ? 'block' : 'none';
        document.getElementById('statusActions').style.display = (role === 'admin' || role === 'solver') ? 'block' : 'none';
        document.getElementById('detailsModal').style.display = 'flex';

        try {
            const res = await fetch(`/api/complaints/${complaint.id}/transactions`);
            const history = await res.json();
            const list = document.getElementById('transactionsList');
            if (history.length === 0) { list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No history found.</p>'; }
            else {
                list.innerHTML = history.map(t => `
                    <div style="position: relative;">
                        <span style="position: absolute; left: -1.9rem; top: 0.25rem; width: 10px; height: 10px; background: var(--primary); border-radius: 50%; border: 2px solid var(--bg-dark);"></span>
                        <div style="background: rgba(255,255,255,0.03); padding: 0.75rem; border-radius: var(--border-radius-sm);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                <span style="font-weight: 600; text-transform: capitalize; color: var(--primary);">${t.status}</span>
                                <span style="font-size: 0.75rem; color: var(--text-muted);">${new Date(t.transactionDate).toLocaleString()}</span>
                            </div>
                            <p style="font-size: 0.85rem;">${t.comments || 'No comments'}</p>
                        </div>
                    </div>
                `).join('');
            }
        } catch(e) { console.error(e); }
    }

    async function loadSolvers() {
        try {
            const res = await fetch('/api/solvers');
            const solvers = await res.json();
            const select = document.getElementById('solverSelect');
            solvers.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.id;
                opt.textContent = `${s.fullname} (${s.specification})`;
                select.appendChild(opt);
            });
        } catch(e) { console.error(e); }
    }

    function renderStats(complaints) {
        const total = complaints.length;
        const resolved = complaints.filter(c => c.status.toLowerCase() === 'resolved' || c.status.toLowerCase() === 'completed').length;
        const pending = total - resolved;
        document.getElementById('totalComplaints').textContent = total;
        document.getElementById('resolvedComplaints').textContent = resolved;
        document.getElementById('pendingComplaints').textContent = pending;
    }

    function renderTable(complaints, tbodyId, showPriority = false) {
        const tbody = document.getElementById(tbodyId);
        if (!tbody) return;
        tbody.innerHTML = '';
        if (complaints.length === 0) { tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted)">No complaints found</td></tr>`; return; }
        complaints.forEach(c => {
            const statusClass = c.status.toLowerCase() === 'new' ? 'status-new' : (c.status.toLowerCase() === 'resolved' || c.status.toLowerCase() === 'completed') ? 'status-resolved' : 'status-progress';
            const date = new Date(c.date).toLocaleDateString();
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>#${c.id}</td><td>${c.title}</td><td>${c.category}</td>${showPriority ? `<td>${c.priority || 'N/A'}</td>` : ''}<td>${date}</td><td><span class="status-badge ${statusClass}">${c.status}</span></td><td><button class="btn-small view-btn" data-id="${c.id}">View Details</button></td>`;
            tbody.appendChild(tr);
        });
        document.querySelectorAll(`#${tbodyId} .view-btn`).forEach(btn => btn.onclick = (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            const complaint = complaints.find(comp => comp.id === id);
            if (complaint) openModal(complaint);
        });
    }
});
