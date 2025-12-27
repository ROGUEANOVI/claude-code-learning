# Cheatsheet: Casos de Uso Comunes - Workflows Paso a Paso

Esta guía muestra workflows completos para tareas comunes con Claude Code.

## 📚 Explorar un Proyecto Nuevo

### Objetivo
Entender rápidamente un proyecto desconocido.

### Workflow
```bash
# 1. Navega al proyecto
cd /ruta/al/proyecto

# 2. Inicia Claude Code
claude

# 3. Visión general
> dame una visión general de este proyecto

# 4. Estructura
> explica la estructura de directorios

# 5. Archivos importantes
> cuáles son los archivos más importantes?

# 6. Punto de entrada
> cuál es el entry point de la aplicación?

# 7. Dependencias
> qué dependencias usa este proyecto?

# 8. Scripts disponibles
> qué scripts npm/yarn hay disponibles?

# 9. Convenciones
> qué convenciones de código usa este proyecto?

# 10. Guarda contexto en memoria
> /memory
# [Edita CLAUDE.md con lo aprendido]
```

### Tips
- Usa `@package.json` para ver dependencias
- Referencia directorios con `@src/` para explorar
- Guarda notas importantes en CLAUDE.md

---

## 🐛 Debugging de un Error

### Objetivo
Encontrar y corregir un bug específico.

### Workflow
```bash
# 1. Inicia Claude
claude

# 2. Describe el error
> Tengo un error: [copia el error aquí]

# 3. Muestra el código relevante
> el error viene de @src/buggy-file.js

# 4. Análisis
> analiza por qué ocurre este error

# 5. Sugerencias
> sugiere 2-3 formas de arreglarlo

# 6. Discute opciones
> cuál es la mejor opción y por qué?

# 7. Implementa fix
> implementa la opción 2

# 8. Verifica
> muéstrame los cambios que hiciste

# 9. Tests
> genera un test que verifique que el bug está arreglado

# 10. Commit
> commit este fix con mensaje descriptivo
```

### Tips
- Copia el stack trace completo
- Usa `/seguridad` si sospechas vulnerabilidad
- Siempre agrega un test de regresión

---

## ♻️ Refactorizar Código Legacy

### Objetivo
Modernizar código antiguo manteniendo funcionalidad.

### Workflow
```bash
# 1. Inicia en Plan Mode (solo lectura)
claude --permission-mode plan

# 2. Analiza el código
> /analizar
> @src/legacy-code.js

# 3. Identifica problemas
> qué code smells ves aquí?

# 4. Sugerencias
> /refactor
> @src/legacy-code.js

# 5. Revisa sugerencias
> explica cada sugerencia de refactorización

# 6. Sal de Plan Mode
> /permissions
# [Cambia a normal mode]

# 7. Tests primero (si no existen)
> /tests
> @src/legacy-code.js
> genera tests para este código antes de refactorizar

# 8. Ejecuta tests
!npm test

# 9. Refactoriza paso a paso
> refactoriza solo la función X a ES2024

# 10. Verifica tests
!npm test

# 11. Siguiente refactorización
> ahora refactoriza la función Y

# 12. Tests again
!npm test

# 13. Commit
> commit la refactorización con descripción detallada
```

### Tips
- Siempre usa Plan Mode primero para análisis
- Refactoriza incrementalmente (función por función)
- Ejecuta tests después de cada cambio
- Usa `/refactor` para sugerencias automáticas

---

## 🔐 Revisión de Seguridad

### Objetivo
Auditar código por vulnerabilidades.

### Workflow
```bash
# 1. Inicia Claude
claude

# 2. Revisión de seguridad
> /seguridad
> @src/api/authentication.js

# 3. Análisis OWASP
> revisa específicamente por:
> - SQL Injection
> - XSS
> - Manejo de credenciales
> - Input validation

# 4. Revisa dependencias
!npm audit

# 5. Analiza resultados
> analiza el output de npm audit
> [pega output]

# 6. Prioriza vulnerabilidades
> cuáles vulnerabilidades debo arreglar primero?

# 7. Fix críticos
> arregla la vulnerabilidad crítica en [paquete]

# 8. Actualiza dependencias
!npm update [paquete]

# 9. Tests de seguridad
> genera tests que verifiquen que no hay XSS en @src/components/UserInput.js

# 10. Documenta
> actualiza CLAUDE.md con las mejores prácticas de seguridad del proyecto
```

### Tips
- Ejecuta `npm audit` regularmente
- Prioriza vulnerabilidades críticas
- Revisa input validation en todas las API
- Documenta políticas de seguridad en CLAUDE.md

---

## ✅ Generar Tests

### Objetivo
Crear tests comprehensivos para código.

### Workflow
```bash
# 1. Inicia Claude
claude

# 2. Identifica código sin tests
> /tests
> @src/utils/

# 3. Revisa cobertura
!npm run test:coverage

# 4. Analiza cobertura
> analiza el reporte de cobertura
> [pega output]

# 5. Prioriza
> qué funciones críticas no tienen tests?

# 6. Genera tests
> genera tests comprehensivos para @src/utils/calculations.js

# 7. Revisa tests generados
> explica cada test case

# 8. Agrega edge cases
> qué edge cases importantes faltan?

# 9. Genera edge cases
> genera tests para esos edge cases

# 10. Ejecuta tests
!npm test

# 11. Ajusta si necesario
> el test X está fallando, ajústalo

# 12. Commit
> commit los nuevos tests
```

### Tips
- Usa `npm run test:coverage` para ver gaps
- Empieza con funciones críticas
- Incluye happy path, edge cases y error handling
- Usa `/tests` para generar automáticamente

---

## 📝 Crear un Commit Profesional

### Objetivo
Commitear cambios con mensaje descriptivo.

### Workflow
```bash
# 1. Revisa cambios
> qué archivos he cambiado?

# 2. Ver diff
> muéstrame el git diff

# 3. Analiza cambios
> resume los cambios que hice

# 4. Crea commit
> crea un commit con mensaje descriptivo

# Claude generará algo como:
# feat: Add user authentication with JWT
#
# - Implement JWT token generation and validation
# - Add login and logout endpoints
# - Create middleware for protected routes
# - Add tests for auth flow
#
# Fixes #123

# 5. Verifica
!git log -1

# 6. Push (si es necesario)
!git push origin feature-branch
```

### Tips
- Usa conventional commits (feat:, fix:, refactor:)
- Claude incluye co-author automáticamente
- Revisa el diff antes de commitear
- Commitea cambios lógicos juntos

---

## 🔀 Resolver Conflictos de Merge

### Objetivo
Resolver conflictos de git eficientemente.

### Workflow
```bash
# 1. Intenta merge
!git merge feature-branch

# 2. Si hay conflictos
> ayúdame a resolver conflictos de merge

# 3. Ve archivos con conflictos
!git status

# 4. Analiza conflictos
> muéstrame el archivo con conflictos @src/config.js

# 5. Entiende contexto
> explica qué cambió en cada rama

# 6. Resuelve conflicto
> resuelve el conflicto manteniendo [descripción de lo que quieres]

# 7. Verifica resolución
> muéstrame cómo quedó el archivo

# 8. Siguiente conflicto
> ahora resuelve @src/api.js

# 9. Tests
!npm test

# 10. Completa merge
!git add .
!git commit -m "Merge feature-branch: resolved conflicts"

# 11. Verifica
!git log --graph --oneline
```

### Tips
- Usa Claude para entender qué cambió en cada rama
- Prueba tests después de resolver
- Pide a Claude que explique cambios complejos

---

## 🚀 Crear un Pull Request

### Objetivo
Crear un PR completo y profesional.

### Workflow
```bash
# 1. Asegúrate de estar en la rama correcta
!git status

# 2. Revisa todos los cambios desde main
!git log main..HEAD

# 3. Resume cambios
> resume todos los commits desde que divergí de main

# 4. Diff completo
!git diff main...HEAD

# 5. Analiza diff
> analiza estos cambios y crea una descripción de PR

# 6. Crea PR
> crea un pull request para main con:
> - Título descriptivo
> - Resumen de cambios
> - Test plan
> - Screenshots si aplica

# Claude usará gh CLI:
!gh pr create --title "..." --body "..."

# 7. Verifica PR creado
!gh pr view
```

### Tips
- Usa `gh pr create` (GitHub CLI)
- Include test plan en descripción
- Agrega screenshots para cambios de UI
- Referencia issues relacionados (#123)

---

## 🔍 Code Review de Cambios

### Objetivo
Revisar código antes de mergear.

### Workflow
```bash
# 1. Checkout al PR
!gh pr checkout 123

# 2. Ver cambios
!git diff main..HEAD

# 3. Review automático
> /analizar
> revisa todos los cambios en este PR
> [pega diff o usa @archivos]

# 4. Revisión de seguridad
> /seguridad
> revisa los cambios por vulnerabilidades

# 5. Revisión de tests
> /tests
> qué tests faltan para estos cambios?

# 6. Sugerencias
> /refactor
> qué mejoras sugieres?

# 7. Comenta en PR
!gh pr comment 123 --body "Sugerencias: [...]"

# 8. Aprueba o solicita cambios
!gh pr review 123 --approve
# o
!gh pr review 123 --request-changes
```

### Tips
- Usa `/analizar`, `/seguridad`, `/tests` sistemáticamente
- Sé constructivo en comentarios
- Verifica que haya tests para cambios

---

## 📊 Optimizar Rendimiento

### Objetivo
Mejorar performance de código lento.

### Workflow
```bash
# 1. Identifica bottleneck
> tengo un problema de rendimiento en @src/data-processor.js
> la función processLargeDataset es muy lenta

# 2. Analiza código
> /optimizar
> @src/data-processor.js

# 3. Revisa complejidad
> cuál es la complejidad algorítmica de esta función?

# 4. Sugerencias de optimización
> sugiere 3 formas de optimizar esto

# 5. Benchmark actual
> crea un benchmark para medir el rendimiento actual

# 6. Implementa optimización
> implementa la opción 2 (la que usa Map en vez de Array)

# 7. Benchmark nuevo
> crea un benchmark para comparar el rendimiento

# 8. Compara resultados
!node benchmark.js

# 9. Analiza
> analiza estos resultados de benchmark
> [pega results]

# 10. Más optimizaciones si es necesario
> todavía está lento, qué más puedo hacer?
```

### Tips
- Mide antes y después (benchmarks)
- Usa `/optimizar` para sugerencias automáticas
- Considera caching, memoization, lazy loading
- No optimices prematuramente

---

## 📖 Generar Documentación

### Objetivo
Documentar código o proyecto.

### Workflow
```bash
# 1. Inicia Claude
claude

# 2. Para función específica
> genera JSDoc para @src/utils.js

# 3. Para API
> documenta todos los endpoints en @src/api/routes.js

# 4. Para README
> crea un README comprehensivo para este proyecto que incluya:
> - Qué es el proyecto
> - Cómo instalarlo
> - Cómo usarlo
> - Scripts disponibles
> - Estructura del proyecto

# 5. Para guía de contribución
> crea una guía de contribución (CONTRIBUTING.md) con:
> - Cómo hacer setup
> - Estándares de código
> - Proceso de PR
> - Cómo ejecutar tests

# 6. Para API docs
> genera documentación OpenAPI/Swagger para @src/api/

# 7. Revisa y ajusta
> el README necesita más detalle en la sección de instalación

# 8. Commit docs
> commit la documentación
```

### Tips
- Documenta mientras escribes código
- Usa estándares (JSDoc, OpenAPI, etc.)
- Incluye ejemplos de uso
- Mantén documentación actualizada

---

## 🎯 Workflow Diario Recomendado

### Mañana: Planning
```bash
# 1. Continúa sesión de ayer
claude --continue

# 2. Revisa lo que quedó pendiente
> qué quedó pendiente de ayer?

# 3. Planea el día
> hoy voy a trabajar en [feature/bug]
> ayúdame a crear un plan

# 4. Crea todos
> /memory
# [Agrega plan del día]
```

### Durante el Día: Desarrollo
```bash
# 1. Para cada tarea
> empieza [tarea]

# 2. Usa comandos personalizados
> /analizar  (antes de modificar)
> /tests     (después de modificar)
> /refactor  (si ves code smells)

# 3. Commit frecuentemente
> commit este cambio

# 4. Tests continuos
!npm test
```

### Tarde: Code Review
```bash
# 1. Revisa tus cambios
> qué cambié hoy?

# 2. Self-review
> revisa mis cambios de hoy por:
> - Code quality
> - Seguridad
> - Tests
> - Documentación

# 3. Crea PR
> crea un PR con todos los cambios de hoy

# 4. Documenta
> /memory
# [Documenta decisiones importantes]
```

---

## ⚡ Tips para Cada Caso de Uso

### General
- Nombra sesiones: `/rename [proyecto]-[feature]`
- Usa CLAUDE.md para contexto persistente
- Aprovecha comandos personalizados (`/analizar`, `/tests`, etc.)

### Exploración
- Usa Plan Mode (`--permission-mode plan`) para solo lectura
- Comienza con visión general, luego detalles
- Guarda hallazgos en CLAUDE.md

### Debugging
- Copia stack traces completos
- Muestra código relevante con `@archivo`
- Pide múltiples opciones de fix

### Refactoring
- Siempre tests primero
- Refactoriza incrementalmente
- Usa Plan Mode para análisis inicial

### Testing
- Prioriza código crítico
- Incluye happy path + edge cases + errors
- Mide cobertura

### Git
- Commits descriptivos
- Un concepto por commit
- Review antes de push

---

**Para más información:**
- `comandos-esenciales.md` - Todos los comandos
- `atajos-teclado.md` - Shortcuts útiles
