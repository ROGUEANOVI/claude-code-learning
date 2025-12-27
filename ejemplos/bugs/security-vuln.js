// Bug: Vulnerabilidades de Seguridad (XSS, Injection)
// Dificultad: ⭐⭐⭐ Difícil
//
// Este código tiene vulnerabilidades de seguridad críticas
// ADVERTENCIA: Estos son ejemplos educativos. NUNCA uses este código en producción!

/**
 * BUG 1: XSS (Cross-Site Scripting) - innerHTML sin sanitizar
 */
function mostrarMensajeUsuario(mensaje) {
  const container = document.getElementById('mensajes');
  // Vulnerable: input de usuario insertado directamente en HTML
  container.innerHTML = `<div class="mensaje">${mensaje}</div>`;
}

// Exploit: mostrarMensajeUsuario('<img src=x onerror="alert(\'XSS\')">');

/**
 * BUG 2: SQL Injection (simulado)
 */
function buscarUsuarioPorNombre(db, nombre) {
  // Vulnerable: concatenación de strings en query
  const query = `SELECT * FROM usuarios WHERE nombre = '${nombre}'`;
  return db.execute(query);
}

// Exploit: buscarUsuarioPorNombre(db, "' OR '1'='1");
// Query resultante: SELECT * FROM usuarios WHERE nombre = '' OR '1'='1'

/**
 * BUG 3: Command Injection
 */
const { exec } = require('child_process');

function procesarArchivo(nombreArchivo) {
  // Vulnerable: input de usuario en comando shell
  exec(`cat /uploads/${nombreArchivo}`, (error, stdout) => {
    if (error) console.error(error);
    console.log(stdout);
  });
}

// Exploit: procesarArchivo('file.txt; rm -rf /')

/**
 * BUG 4: Path Traversal
 */
const fs = require('fs');
const path = require('path');

function leerArchivo(nombreArchivo) {
  // Vulnerable: sin validación de path
  const rutaCompleta = path.join('/uploads', nombreArchivo);
  return fs.readFileSync(rutaCompleta, 'utf-8');
}

// Exploit: leerArchivo('../../etc/passwd')

/**
 * BUG 5: Eval con input de usuario
 */
function calcularExpresion(expresion) {
  // Vulnerable: eval es extremadamente peligroso
  return eval(expresion);
}

// Exploit: calcularExpresion('require("child_process").exec("malicious command")')

/**
 * BUG 6: Weak password hashing
 */
const crypto = require('crypto');

function hashPassword(password) {
  // Vulnerable: MD5 está roto, sin salt
  return crypto.createHash('md5').update(password).digest('hex');
}

/**
 * BUG 7: Hardcoded credentials
 */
const API_KEY = 'sk-1234567890abcdef';  // Vulnerable: API key en código
const DB_PASSWORD = 'admin123';          // Vulnerable: password en código

function conectarDB() {
  return {
    host: 'db.example.com',
    user: 'admin',
    password: DB_PASSWORD  // Credential leak!
  };
}

/**
 * BUG 8: JWT sin validación de firma
 */
function verificarToken(token) {
  // Vulnerable: decodifica JWT sin verificar firma
  const parts = token.split('.');
  const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
  return payload;
}

/**
 * BUG 9: CORS demasiado permisivo
 */
function configurarCORS(req, res) {
  // Vulnerable: permite cualquier origen
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
}

/**
 * BUG 10: Deserialización insegura
 */
function deserializarDatos(jsonString) {
  // Vulnerable: JSON.parse con input no validado puede causar prototype pollution
  const data = JSON.parse(jsonString);

  // Merge sin validación
  return Object.assign({}, data);
}

// Exploit: deserializarDatos('{"__proto__": {"isAdmin": true}}')

/**
 * BUG 11: NoSQL Injection
 */
function buscarUsuarioMongoDB(db, email, password) {
  // Vulnerable: objeto pasado directamente sin validación
  return db.collection('users').findOne({
    email: email,
    password: password
  });
}

// Exploit: buscarUsuarioMongoDB(db, 'user@email.com', {$ne: null})
// Encuentra usuario sin necesitar password correcta

/**
 * BUG 12: RegEx DoS (ReDoS)
 */
function validarEmail(email) {
  // Vulnerable: regex con backtracking catastrófico
  const regex = /^([a-zA-Z0-9]+)+@[a-zA-Z0-9]+\.[a-zA-Z0-9]+$/;
  return regex.test(email);
}

// Exploit: validarEmail('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!')
// Causa hang por backtracking

// ============================================================
// SOLUCIÓN (No mires hasta que hayas intentado resolverlo!)
// ============================================================
/*

BUGS ENCONTRADOS Y SOLUCIONES:

1. XSS en mostrarMensajeUsuario()
   Fix: Usar textContent o sanitizar HTML

2. SQL Injection en buscarUsuarioPorNombre()
   Fix: Usar prepared statements/parameterized queries

3. Command Injection en procesarArchivo()
   Fix: Validar input, usar spawn en vez de exec, evitar shell

4. Path Traversal en leerArchivo()
   Fix: Validar y normalizar paths, whitelist de archivos

5. Eval con input de usuario
   Fix: NUNCA usar eval con input de usuario

6. Weak password hashing
   Fix: Usar bcrypt, argon2, o scrypt con salt

7. Hardcoded credentials
   Fix: Usar variables de entorno

8. JWT sin validación
   Fix: Usar librería que valide firma (jsonwebtoken)

9. CORS permisivo
   Fix: Whitelist de orígenes específicos

10. Deserialización insegura
    Fix: Validar input, evitar prototype pollution

11. NoSQL Injection
    Fix: Validar tipos de datos, sanitizar input

12. ReDoS
    Fix: Usar regex más eficiente o timeout

CÓDIGO CORREGIDO:

// Fix 1: XSS - sanitizar HTML
function mostrarMensajeUsuario(mensaje) {
  const container = document.getElementById('mensajes');
  const div = document.createElement('div');
  div.className = 'mensaje';
  div.textContent = mensaje;  // textContent escapa HTML automáticamente
  container.appendChild(div);
}

// O con librería de sanitización:
import DOMPurify from 'dompurify';

function mostrarMensajeUsuarioHTML(htmlMensaje) {
  const container = document.getElementById('mensajes');
  const sanitized = DOMPurify.sanitize(htmlMensaje);
  container.innerHTML = sanitized;
}

// Fix 2: SQL Injection - prepared statements
async function buscarUsuarioPorNombre(db, nombre) {
  // Usar parameterized query
  const query = 'SELECT * FROM usuarios WHERE nombre = ?';
  return await db.execute(query, [nombre]);
}

// Fix 3: Command Injection - usar spawn y validar
const { spawn } = require('child_process');
const path = require('path');

function procesarArchivo(nombreArchivo) {
  // Validar nombre de archivo
  if (!/^[a-zA-Z0-9_\-\.]+$/.test(nombreArchivo)) {
    throw new Error('Nombre de archivo inválido');
  }

  // Usar spawn en vez de exec (no usa shell)
  const cat = spawn('cat', [`/uploads/${nombreArchivo}`]);

  cat.stdout.on('data', (data) => {
    console.log(data.toString());
  });

  cat.on('error', (error) => {
    console.error('Error:', error);
  });
}

// Fix 4: Path Traversal - validar y normalizar
const fs = require('fs');
const path = require('path');

function leerArchivo(nombreArchivo) {
  const baseDir = path.resolve('/uploads');

  // Normalizar path y verificar que esté dentro de baseDir
  const rutaCompleta = path.resolve(baseDir, nombreArchivo);

  if (!rutaCompleta.startsWith(baseDir)) {
    throw new Error('Path traversal detectado');
  }

  return fs.readFileSync(rutaCompleta, 'utf-8');
}

// Fix 5: NUNCA usar eval
function calcularExpresion(expresion) {
  // Opción 1: Usar librería segura como math.js
  // const math = require('mathjs');
  // return math.evaluate(expresion);

  // Opción 2: Validar que solo contenga operaciones permitidas
  if (!/^[\d\s\+\-\*\/\(\)\.]+$/.test(expresion)) {
    throw new Error('Expresión inválida');
  }

  // Aún así, mejor usar librería dedicada
  return Function('"use strict"; return (' + expresion + ')')();
}

// Fix 6: Bcrypt para passwords
const bcrypt = require('bcrypt');

async function hashPassword(password) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  return hash;
}

async function verificarPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

// Fix 7: Variables de entorno
require('dotenv').config();

const API_KEY = process.env.API_KEY;
const DB_PASSWORD = process.env.DB_PASSWORD;

function conectarDB() {
  if (!DB_PASSWORD) {
    throw new Error('DB_PASSWORD no configurada');
  }

  return {
    host: process.env.DB_HOST || 'db.example.com',
    user: process.env.DB_USER || 'admin',
    password: DB_PASSWORD
  };
}

// Fix 8: JWT con validación
const jwt = require('jsonwebtoken');

function verificarToken(token) {
  const SECRET = process.env.JWT_SECRET;

  try {
    const payload = jwt.verify(token, SECRET);
    return payload;
  } catch (error) {
    throw new Error('Token inválido');
  }
}

// Fix 9: CORS específico
function configurarCORS(req, res) {
  const allowedOrigins = [
    'https://example.com',
    'https://app.example.com'
  ];

  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
}

// Fix 10: Deserialización segura
function deserializarDatos(jsonString) {
  try {
    const data = JSON.parse(jsonString);

    // Validar que no tenga __proto__ u otras propiedades peligrosas
    if (data.__proto__ || data.constructor || data.prototype) {
      throw new Error('Intento de prototype pollution detectado');
    }

    // Crear objeto limpio sin prototype pollution
    const cleanData = {};
    const allowedKeys = ['nombre', 'email', 'edad'];  // Whitelist

    for (const key of allowedKeys) {
      if (data.hasOwnProperty(key)) {
        cleanData[key] = data[key];
      }
    }

    return cleanData;
  } catch (error) {
    throw new Error('Datos inválidos');
  }
}

// Fix 11: NoSQL Injection - validar tipos
function buscarUsuarioMongoDB(db, email, password) {
  // Validar que sean strings
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new Error('Email y password deben ser strings');
  }

  return db.collection('users').findOne({
    email: { $eq: email },    // Usar operador explícito
    password: { $eq: password }
  });
}

// Fix 12: ReDoS - regex eficiente
function validarEmail(email) {
  // Regex más simple y eficiente
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Timeout opcional
  const timeoutMs = 100;
  const startTime = Date.now();

  const isValid = regex.test(email);

  if (Date.now() - startTime > timeoutMs) {
    throw new Error('Regex timeout - posible ReDoS');
  }

  return isValid;
}

LECCIONES APRENDIDAS:

1. NUNCA confíes en input de usuario
2. Siempre sanitiza/escapa output al HTML
3. Usa prepared statements para SQL
4. Valida y sanitiza nombres de archivo y paths
5. NUNCA uses eval() con input de usuario
6. Usa bcrypt/argon2 para passwords, nunca MD5/SHA1
7. NUNCA hardcodees credenciales en código
8. Valida firmas de JWT antes de confiar en el contenido
9. Configura CORS apropiadamente, no uses '*'
10. Valida input antes de deserializar
11. En NoSQL, valida tipos para prevenir injection
12. Cuidado con regex que pueden causar DoS

HERRAMIENTAS ÚTILES:

- npm audit: Detecta vulnerabilidades en dependencias
- OWASP ZAP: Testing de seguridad
- Snyk: Análisis de vulnerabilidades
- SonarQube: Code analysis
- ESLint security plugins

*/
