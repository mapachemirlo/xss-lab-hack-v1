const express = require('express');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Base de datos en memoria (simulada)
const users = [
  { id: 1, username: 'admin', password: 'admin123', email: 'admin@vulnerable.com', bio: 'Administrador del sistema' },
  { id: 2, username: 'usuario', password: 'pass123', email: 'user@vulnerable.com', bio: 'Usuario normal' }
];

const sessions = {}; // { sessionId: userId }
const comments = []; // Array de comentarios (Stored XSS)
const messages = {}; // { userId: [messages] } (Stored XSS)

// Endpoint de login - VULNERABLE: No sanitiza input
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    const sessionId = uuidv4();
    sessions[sessionId] = user.id;
    
    // Cookie SIN HttpOnly ni Secure (vulnerable a robo)
    res.cookie('sessionId', sessionId, { 
      maxAge: 3600000,
      httpOnly: false, // VULNERABLE: JavaScript puede acceder
      secure: false    // VULNERABLE: Se envía por HTTP
    });
    
    res.json({ 
      success: true, 
      message: 'Login exitoso',
      user: { id: user.id, username: user.username, email: user.email }
    });
  } else {
    res.status(401).json({ success: false, message: 'Credenciales inválidas' });
  }
});

// Endpoint para obtener usuario actual
app.get('/api/me', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  
  const user = users.find(u => u.id === userId);
  res.json({ success: true, user: { id: user.id, username: user.username, email: user.email, bio: user.bio } });
});

// Endpoint de logout
app.post('/api/logout', (req, res) => {
  const sessionId = req.cookies.sessionId;
  delete sessions[sessionId];
  res.clearCookie('sessionId');
  res.json({ success: true, message: 'Logout exitoso' });
});

// STORED XSS: Comentarios sin sanitización
app.post('/api/comments', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  
  const user = users.find(u => u.id === userId);
  const { comment } = req.body;
  
  // VULNERABLE: No sanitiza el comentario
  comments.push({
    id: comments.length + 1,
    username: user.username,
    comment: comment, // XSS aquí
    timestamp: new Date().toISOString()
  });
  
  res.json({ success: true, message: 'Comentario agregado' });
});

// STORED XSS: Obtener comentarios
app.get('/api/comments', (req, res) => {
  res.json({ success: true, comments });
});

// REFLECTED XSS: Búsqueda sin sanitización
app.get('/api/search', (req, res) => {
  const query = req.query.q;
  
  // VULNERABLE: Devuelve el query sin sanitizar
  const results = users.filter(u => 
    u.username.includes(query || '') || u.email.includes(query || '')
  );
  
  res.json({ 
    success: true, 
    query: query, // XSS aquí si se renderiza en el cliente
    results: results.map(u => ({ username: u.username, email: u.email }))
  });
});

// STORED XSS: Actualizar perfil
app.post('/api/profile', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  
  const user = users.find(u => u.id === userId);
  const { bio } = req.body;
  
  // VULNERABLE: No sanitiza la biografía
  user.bio = bio;
  
  res.json({ success: true, message: 'Perfil actualizado' });
});

// REFLECTED XSS: Página de error
app.get('/error', (req, res) => {
  const message = req.query.message || 'Error desconocido';
  
  // VULNERABLE: Inyecta directamente en HTML
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Error</title>
      <style>
        body { font-family: Arial; padding: 20px; }
        .error { color: red; border: 1px solid red; padding: 10px; }
      </style>
    </head>
    <body>
      <h1>Error</h1>
      <div class="error">
        ${message}
      </div>
      <a href="/index.html">Volver al inicio</a>
    </body>
    </html>
  `);
});

// Endpoint para verificar sesión con cookie manual
app.post('/api/verify-session', (req, res) => {
  const { sessionId } = req.body;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'Sesión inválida' });
  }
  
  const user = users.find(u => u.id === userId);
  res.cookie('sessionId', sessionId, { 
    maxAge: 3600000,
    httpOnly: false,
    secure: false
  });
  
  res.json({ 
    success: true, 
    message: 'Sesión verificada',
    user: { id: user.id, username: user.username, email: user.email }
  });
});

// Endpoint para listar sesiones activas (para demostración)
app.get('/api/sessions', (req, res) => {
  const activeSessions = Object.entries(sessions).map(([sessionId, userId]) => {
    const user = users.find(u => u.id === userId);
    return {
      sessionId,
      username: user.username,
      userId
    };
  });
  
  res.json({ success: true, sessions: activeSessions });
});

// Endpoint para listar todos los usuarios (sin contraseñas)
app.get('/api/users', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  
  // Devuelve todos los usuarios sin contraseñas
  const usersList = users.map(u => ({
    id: u.id,
    username: u.username,
    email: u.email,
    bio: u.bio // VULNERABLE: No sanitiza la bio
  }));
  
  res.json({ success: true, users: usersList });
});

// Endpoint para obtener perfil de un usuario específico
app.get('/api/users/:id', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const userId = sessions[sessionId];
  
  if (!userId) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  
  const targetUserId = parseInt(req.params.id);
  const user = users.find(u => u.id === targetUserId);
  
  if (!user) {
    return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
  }
  
  // VULNERABLE: No sanitiza la biografía
  res.json({ 
    success: true, 
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      bio: user.bio // XSS aquí
    }
  });
});

app.listen(PORT, () => {
  console.log(`[VULNERABLE APP] Running on http://localhost:${PORT}`);
  console.log(`[USERS] Available credentials:`);
  console.log(`   - admin:admin123`);
  console.log(`   - usuario:pass123`);
});
