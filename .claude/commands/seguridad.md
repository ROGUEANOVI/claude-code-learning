# Comando: Revisión de Seguridad

Realiza una auditoría de seguridad del código proporcionado, identificando vulnerabilidades y riesgos.

## OWASP Top 10 Check

### A01: Broken Access Control
- [ ] Validación de autorización en todas las rutas
- [ ] Prevención de path traversal
- [ ] Control de acceso a recursos
- [ ] Validación de permisos de usuario

### A02: Cryptographic Failures
- [ ] Datos sensibles en tránsito (HTTPS)
- [ ] Almacenamiento seguro de contraseñas (hashing)
- [ ] Uso apropiado de algoritmos criptográficos
- [ ] Claves y secretos bien protegidos

### A03: Injection
- [ ] SQL Injection (queries parametrizadas)
- [ ] NoSQL Injection
- [ ] Command Injection
- [ ] XPath/LDAP Injection
- [ ] Sanitización de inputs

### A04: Insecure Design
- [ ] Threat modeling realizado
- [ ] Principio de privilegio mínimo
- [ ] Defensa en profundidad
- [ ] Validación de lógica de negocio

### A05: Security Misconfiguration
- [ ] Configuraciones de seguridad por defecto
- [ ] Headers de seguridad (CSP, X-Frame-Options, etc.)
- [ ] Mensajes de error que no exponen información
- [ ] Servicios innecesarios deshabilitados

### A06: Vulnerable and Outdated Components
- [ ] Dependencias actualizadas
- [ ] Componentes con vulnerabilidades conocidas
- [ ] Auditoría de dependencias (npm audit, etc.)

### A07: Identification and Authentication Failures
- [ ] Protección contra brute force
- [ ] Session management seguro
- [ ] Multi-factor authentication considerado
- [ ] Validación de credenciales robusta

### A08: Software and Data Integrity Failures
- [ ] Verificación de integridad de código
- [ ] Validación de datos deserializados
- [ ] CI/CD pipeline seguro
- [ ] Validación de updates

### A09: Security Logging and Monitoring Failures
- [ ] Logging de eventos de seguridad
- [ ] Monitoreo de actividad sospechosa
- [ ] Alertas configuradas
- [ ] Logs no contienen datos sensibles

### A10: Server-Side Request Forgery (SSRF)
- [ ] Validación de URLs externas
- [ ] Whitelist de dominios permitidos
- [ ] Prevención de acceso a recursos internos

## Vulnerabilidades Comunes JavaScript/Node.js

### Cross-Site Scripting (XSS)
- Inputs sin sanitizar en el DOM
- `innerHTML` con contenido no confiable
- `eval()` o `Function()` con input de usuario
- Templates sin escape automático

### Prototype Pollution
- Merge de objetos sin validación
- Propiedades `__proto__` manipulables

### Regular Expression Denial of Service (ReDoS)
- Regex con backtracking catastrófico
- Regex sin timeout

### Path Traversal
- Acceso a archivos del sistema
- `..` en rutas de archivos

## Análisis de Datos Sensibles

**Datos expuestos:**
- Credenciales hardcodeadas
- API keys en código
- Tokens en logs
- PII (Personally Identifiable Information)
- Datos financieros sin encriptar

**Recomendaciones:**
- Usar variables de entorno
- Secrets management (Vault, etc.)
- Encriptación de datos sensibles
- Sanitización de logs

## Input Validation

**Validación necesaria en:**
- Parámetros de query
- Request body
- Headers
- Cookies
- File uploads

**Tipo de validación:**
- Whitelist vs Blacklist
- Tipo de datos
- Rangos y límites
- Formato y encoding
- Sanitización de output

## Reporte de Vulnerabilidades

Para cada vulnerabilidad encontrada:

**Severidad:** 🔴 Crítica | 🟠 Alta | 🟡 Media | 🟢 Baja

**Descripción:** Qué es la vulnerabilidad

**Ubicación:** Archivo y línea de código

**Impacto:** Qué puede pasar si se explota

**Solución:** Cómo arreglarlo (con código ejemplo)

**Prioridad:** Cuándo debe ser arreglado

---

**Formato de salida:**

1. Resumen ejecutivo (vulnerabilidades críticas)
2. Análisis detallado por categoría
3. Código vulnerable vs código seguro
4. Plan de remediación priorizado
