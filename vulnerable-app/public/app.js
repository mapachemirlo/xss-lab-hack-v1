// Estado de la aplicación
let currentUser = null;

// Referencias a elementos del DOM
const loginSection = document.getElementById('login-section');
const appSection = document.getElementById('app-section');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const currentUserSpan = document.getElementById('current-user');

// Inicialización
document.addEventListener('DOMContentLoaded', async () => {
    await checkSession();
    setupEventListeners();
    setupLoginLogout();
});

// Verificar si hay sesión activa
async function checkSession() {
    try {
        const response = await fetch('/api/me');
        const data = await response.json();
        
        if (data.success) {
            currentUser = data.user;
            showApp();
        }
    } catch (error) {
        console.error('Error verificando sesión:', error);
    }
}

// Configurar Login y Logout
function setupLoginLogout() {
    // Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            
            const data = await response.json();
            
            if (data.success) {
                currentUser = data.user;
                showApp();
                alert('Login successful!');
            } else {
                alert('Invalid credentials');
            }
        } catch (error) {
            alert('Login error');
        }
    });

    // Logout
    logoutBtn.addEventListener('click', async () => {
        try {
            await fetch('/api/logout', { method: 'POST' });
            currentUser = null;
            showLogin();
            alert('Session closed');
        } catch (error) {
            alert('Logout error');
        }
    });
}

// Mostrar/ocultar secciones
function showLogin() {
    loginSection.classList.remove('hidden');
    appSection.classList.add('hidden');
}

function showApp() {
    loginSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    currentUserSpan.textContent = currentUser.username;
    loadComments();
    loadProfile();
}

// Sistema de tabs
function setupEventListeners() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Comentarios
    document.getElementById('comment-form').addEventListener('submit', postComment);
    
    // Búsqueda
    document.getElementById('search-form').addEventListener('submit', searchUsers);
    
    // Perfil
    document.getElementById('profile-form').addEventListener('submit', updateProfile);
}

function switchTab(tabName) {
    // Desactivar todos los tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Activar tab seleccionado
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Cargar contenido específico
    if (tabName === 'comments') loadComments();
    if (tabName === 'profile') loadProfile();
    if (tabName === 'users') loadUsersList();
}

// ============= COMENTARIOS (STORED XSS) =============
async function postComment(e) {
    e.preventDefault();
    
    const comment = document.getElementById('comment-input').value;
    
    try {
        const response = await fetch('/api/comments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ comment })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('comment-input').value = '';
            loadComments();
        }
    } catch (error) {
        alert('Error posting comment');
    }
}

async function loadComments() {
    try {
        const response = await fetch('/api/comments');
        const data = await response.json();
        
        const commentsList = document.getElementById('comments-list');
        
        if (data.comments.length === 0) {
            commentsList.innerHTML = '<p class="no-data">No comments yet</p>';
            return;
        }
        
        // VULNERABLE: innerHTML sin sanitización (DOM-based XSS)
        commentsList.innerHTML = data.comments.map(c => `
            <div class="comment">
                <strong>${c.username}</strong> - <small>${new Date(c.timestamp).toLocaleString()}</small>
                <p>${c.comment}</p>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error cargando comentarios:', error);
    }
}

// ============= BÚSQUEDA (REFLECTED XSS) =============
async function searchUsers(e) {
    e.preventDefault();
    
    const query = document.getElementById('search-input').value;
    
    try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        
        const resultsDiv = document.getElementById('search-results');
        
        // VULNERABLE: innerHTML con data.query sin sanitizar
        resultsDiv.innerHTML = `
            <h4>Results for: ${data.query}</h4>
            ${data.results.length === 0 ? '<p class="no-data">No users found</p>' : ''}
            ${data.results.map(u => `
                <div class="search-result">
                    <strong>${u.username}</strong> - ${u.email}
                </div>
            `).join('')}
        `;
    } catch (error) {
        alert('Search error');
    }
}

// ============= PERFIL (STORED XSS) =============
async function loadProfile() {
    try {
        const response = await fetch('/api/me');
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('bio-input').value = data.user.bio || '';
            
            // VULNERABLE: innerHTML sin sanitizar
            document.getElementById('profile-display').innerHTML = `
                <div class="profile-box">
                    <h4>Profile preview:</h4>
                    <p><strong>User:</strong> ${data.user.username}</p>
                    <p><strong>Email:</strong> ${data.user.email}</p>
                    <p><strong>Biography:</strong> ${data.user.bio}</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error cargando perfil:', error);
    }
}

async function updateProfile(e) {
    e.preventDefault();
    
    const bio = document.getElementById('bio-input').value;
    
    try {
        const response = await fetch('/api/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bio })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Profile updated!');
            loadProfile();
        }
    } catch (error) {
        alert('Error updating profile');
    }
}

// ============= USERS DIRECTORY (VIEW OTHER PROFILES) =============
async function loadUsersList() {
    try {
        const response = await fetch('/api/users');
        const data = await response.json();
        
        if (data.success) {
            const usersList = document.getElementById('users-list');
            
            usersList.innerHTML = `
                <div class="users-grid">
                    ${data.users.map(u => `
                        <div class="user-card" onclick="viewUserProfile(${u.id})">
                            <div class="user-avatar">${u.username.charAt(0).toUpperCase()}</div>
                            <div class="user-info">
                                <strong>${u.username}</strong>
                                <small>${u.email}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

async function viewUserProfile(userId) {
    try {
        const response = await fetch(`/api/users/${userId}`);
        const data = await response.json();
        
        if (data.success) {
            const profileDiv = document.getElementById('selected-user-profile');
            
            // VULNERABLE: innerHTML sin sanitizar - XSS en la biografía
            profileDiv.innerHTML = `
                <div class="profile-box selected-profile">
                    <h4>${data.user.username}'s Profile</h4>
                    <p><strong>Email:</strong> ${data.user.email}</p>
                    <p><strong>Biography:</strong></p>
                    <div class="bio-content">${data.user.bio || 'No biography'}</div>
                </div>
            `;
        }
    } catch (error) {
        alert('Error loading user profile');
    }
}

