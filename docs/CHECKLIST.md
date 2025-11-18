# ✅ Checklist de Prácticas - Laboratorio XSS

Usa esta lista para asegurarte de que completas todos los ejercicios y aprendes todos los conceptos.

## 🎯 Configuración Inicial

- [ ] Instalé Node.js
- [ ] Cloné/descargué el laboratorio
- [ ] Ejecuté `./start-lab.sh` exitosamente
- [ ] Puedo acceder a `http://localhost:3000`
- [ ] Puedo acceder a `http://localhost:4000/panel.html`

---

## 📚 Nivel 1: Principiante

### Exploración Básica
- [ ] Inicié sesión con `admin:admin123`
- [ ] Inicié sesión con `usuario:pass123`
- [ ] Exploré todas las tabs (Comentarios, Búsqueda, Perfil, Session Hijacking)
- [ ] Verifiqué mi sessionId actual en el tab de Session Hijacking

### Primer XSS
- [ ] Inyecté `<script>alert(1)</script>` en comentarios
- [ ] Vi la alerta ejecutarse
- [ ] Entiendo que el JavaScript se ejecutó en mi navegador

### Primer Robo de Cookie
- [ ] Abrí el panel del atacante en otra pestaña
- [ ] Activé auto-refresh en el panel
- [ ] Inyecté payload de robo de cookie en comentarios
- [ ] Vi mi cookie aparecer en el panel del atacante
- [ ] Copié la sessionId robada

### Primer Session Hijacking
- [ ] Abrí el navegador en modo incógnito
- [ ] Inicié sesión con cualquier usuario
- [ ] Fui al tab "Session Hijacking"
- [ ] Pegué la sessionId robada
- [ ] Secuestré la sesión exitosamente

---

## 🔥 Nivel 2: Intermedio

### Múltiples Vectores XSS

#### Stored XSS - Comentarios
- [ ] Probé `<script>alert('Comentario')</script>`
- [ ] Probé `<img src=x onerror=alert('Comentario')>`
- [ ] Probé `<svg onload=alert('Comentario')>`
- [ ] Robé cookies con payload fetch
- [ ] Robé cookies con payload imagen

#### Reflected XSS - Búsqueda
- [ ] Inyecté XSS en el campo de búsqueda
- [ ] Vi el XSS ejecutarse en los resultados
- [ ] Robé cookies via búsqueda

#### Reflected XSS - Página de Error
- [ ] Creé URL maliciosa con payload en el parámetro `message`
- [ ] Abrí la URL y vi el XSS ejecutarse
- [ ] Robé cookies via página de error

#### Stored XSS - Perfil
- [ ] Inyecté XSS en mi biografía
- [ ] Vi el XSS ejecutarse al ver mi perfil
- [ ] Robé cookies via perfil

### Payloads Diversos
- [ ] Probé al menos 5 payloads diferentes de la lista
- [ ] Entiendo la diferencia entre cada tipo de payload
- [ ] Puedo identificar cuándo usar cada payload

---

## 🛡️ Nivel 3: Avanzado

### Burp Suite Básico
- [ ] Instalé Burp Suite Community Edition
- [ ] Configuré el proxy del navegador
- [ ] Intercepté el request de login
- [ ] Vi las credenciales en texto plano
- [ ] Intercepté un POST a `/api/comments`
- [ ] Modifiqué el comentario para inyectar XSS
- [ ] Forwarded el request modificado

### Burp Suite - Repeater
- [ ] Envié un request al Repeater
- [ ] Probé 3+ payloads diferentes en Repeater
- [ ] Analicé las responses
- [ ] Identifiqué qué payloads funcionaron

### Burp Suite - Intruder
- [ ] Configuré un ataque en Intruder
- [ ] Marqué la posición del payload
- [ ] Cargué lista de 10+ payloads
- [ ] Ejecuté el ataque
- [ ] Analicé los resultados

### Burp Suite - Decoder
- [ ] Encodeé un payload en Base64
- [ ] Probé el payload encodeado con `eval(atob(...))`
- [ ] Encodeé un payload en URL encoding
- [ ] Encodeé un payload en HTML entities

---

## 💡 Nivel 4: Experto

### Técnicas Avanzadas
- [ ] Creé un payload que roba cookies + localStorage
- [ ] Creé un keylogger simple con XSS
- [ ] Creé un payload que redirige después de robar cookies
- [ ] Usé el script externo `/evil.js`
- [ ] Modifiqué `evil.js` para agregar mi propio payload

### Bypass Techniques
- [ ] Probé payloads con mayúsculas/minúsculas mezcladas
- [ ] Probé payloads sin espacios
- [ ] Probé payloads con encoding
- [ ] Probé payloads con template literals
- [ ] Probé payloads con `String.fromCharCode()`

### Escenarios Complejos
- [ ] Robé cookies de 2+ usuarios diferentes
- [ ] Secuestré múltiples sesiones
- [ ] Mantuve una sesión secuestrada activa por 5+ minutos
- [ ] Documenté todo el flujo de ataque paso a paso

### Análisis de Tráfico
- [ ] Abrí DevTools y vi el tráfico de red
- [ ] Identifiqué los requests POST maliciosos
- [ ] Vi las cookies siendo enviadas al servidor atacante
- [ ] Analicé los headers de las requests

---

## 🎓 Conceptos Teóricos

### Entiendo XSS
- [ ] Puedo explicar qué es Stored XSS
- [ ] Puedo explicar qué es Reflected XSS
- [ ] Puedo explicar qué es DOM-based XSS
- [ ] Entiendo la diferencia entre los tres tipos
- [ ] Puedo dar ejemplos de cada tipo

### Entiendo el Impacto
- [ ] Entiendo cómo se roban cookies
- [ ] Entiendo cómo funcionan las sesiones
- [ ] Entiendo por qué HttpOnly protege cookies
- [ ] Entiendo qué es session hijacking
- [ ] Puedo explicar el impacto de un XSS en producción

### Defensa y Mitigación
- [ ] Sé qué es sanitización de inputs
- [ ] Sé qué es encoding de outputs
- [ ] Conozco DOMPurify o librerías similares
- [ ] Entiendo la diferencia entre `innerHTML` y `textContent`
- [ ] Conozco los flags de cookies: HttpOnly, Secure, SameSite
- [ ] Sé qué es Content Security Policy (CSP)

---

## 🚀 Desafíos Extra

### Challenge 1: Sin Documentación
- [ ] Encontré TODAS las vulnerabilidades XSS sin leer las instrucciones
- [ ] Documenté cada vulnerabilidad encontrada
- [ ] Creé PoC (Proof of Concept) para cada una

### Challenge 2: Payload Personalizado
- [ ] Creé mi propio payload único
- [ ] El payload hace algo creativo/interesante
- [ ] Documenté cómo funciona

### Challenge 3: Análisis Completo
- [ ] Analicé todo el código fuente de la aplicación vulnerable
- [ ] Identifiqué todas las líneas vulnerables
- [ ] Propuse fixes para cada vulnerabilidad

### Challenge 4: Presentación
- [ ] Creé una presentación explicando XSS
- [ ] Demostré el ataque a alguien más
- [ ] Expliqué cómo defenderse

### Challenge 5: Código Seguro
- [ ] Creé una versión "fixed" de la aplicación
- [ ] Implementé sanitización
- [ ] Implementé CSP
- [ ] Configuré cookies seguras
- [ ] Verifiqué que los XSS ya no funcionan

---

## 📊 Autoevaluación

### He completado:
- [ ] 100% del Nivel 1
- [ ] 100% del Nivel 2
- [ ] 100% del Nivel 3
- [ ] 100% del Nivel 4
- [ ] Al menos 2 desafíos extra

### Puedo:
- [ ] Explicar XSS a otra persona
- [ ] Identificar vulnerabilidades XSS en código
- [ ] Explotar XSS en aplicaciones vulnerables
- [ ] Usar Burp Suite efectivamente
- [ ] Escribir código seguro contra XSS
- [ ] Configurar defenses contra XSS

### He aprendido:
- [ ] Diferentes tipos de XSS
- [ ] Técnicas de explotación
- [ ] Herramientas de pentesting
- [ ] Mejores prácticas de seguridad
- [ ] Impacto real de vulnerabilidades
- [ ] Responsabilidad ética

---

## 🎯 Certificación Personal

Cuando completes TODO lo anterior, puedes considerar que:

✅ **DOMINAS** los conceptos básicos de XSS  
✅ **PUEDES** identificar y explotar XSS  
✅ **ENTIENDES** cómo proteger aplicaciones  
✅ **ESTÁS LISTO** para buscar XSS en aplicaciones reales (con permiso)  

---

## 📝 Notas Personales

Usa este espacio para anotar tus descubrimientos:

**Fecha de inicio:** _______________

**Payloads que funcionaron mejor:**
- 
- 
- 

**Técnicas más interesantes:**
- 
- 

**Dudas o preguntas:**
- 
- 

**Próximos pasos:**
- 
- 

---

## 🎓 Recursos para Seguir Aprendiendo

Después de completar este laboratorio:

1. [ ] OWASP WebGoat
2. [ ] PortSwigger Web Security Academy
3. [ ] HackTheBox - Web Challenges
4. [ ] TryHackMe - Web Security Rooms
5. [ ] Bug Bounty Programs (con permiso)

---

**¡Felicidades por completar el laboratorio! 🎉**

**Recuerda:** Usa este conocimiento solo de forma ética y con permiso.
