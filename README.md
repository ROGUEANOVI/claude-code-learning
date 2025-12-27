# Claude Code Masterclass - Guía Práctica de Aprendizaje

¡Bienvenido a tu entrenamiento completo para dominar Claude Code! Este proyecto contiene todo lo que necesitas para convertirte en un experto usando Claude Code en la terminal.

## ¿Qué es este proyecto?

Un **curso práctico hands-on** con:
- **20+ ejercicios progresivos** (básico → avanzado)
- **5 comandos personalizados** listos para usar
- **Código de ejemplo** con bugs reales y código legacy
- **Scripts de demostración** ejecutables
- **Referencias rápidas** (cheatsheets)
- **Soluciones detalladas** para cada ejercicio

## Inicio Rápido (5 minutos)

```bash
# 1. Asegúrate de tener Claude Code instalado
claude --version

# 2. Navega a este directorio
cd /home/rogueanovi/dev/claude-code

# 3. Inicia Claude Code
claude

# 4. Dentro de Claude, prueba:
> /help                    # Ver comandos disponibles
> lee @CLAUDE.md          # Conocer el proyecto
> /analizar              # Probar comando personalizado

# 5. Empieza tu primer ejercicio
> abre @ejercicios/01-basicos/01-exploracion.md
```

## Índice de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Ruta de Aprendizaje](#ruta-de-aprendizaje)
- [Ejercicios por Nivel](#ejercicios-por-nivel)
- [Comandos Personalizados](#comandos-personalizados)
- [Cheatsheets](#cheatsheets)
- [Código de Ejemplo](#código-de-ejemplo)
- [Scripts de Demostración](#scripts-de-demostración)
- [Preguntas Frecuentes](#preguntas-frecuentes)

## Estructura del Proyecto

```
📁 claude-code/
│
├── 📄 CLAUDE.md                  # Contexto del proyecto (léeme primero)
├── 📄 README.md                  # Esta guía
│
├── 📁 .claude/commands/          # Comandos personalizados
│   ├── analizar.md              # /analizar - Análisis de código
│   ├── optimizar.md             # /optimizar - Performance
│   ├── seguridad.md             # /seguridad - Vulnerabilidades
│   ├── tests.md                 # /tests - Generación de tests
│   └── refactor.md              # /refactor - Refactorización
│
├── 📁 ejercicios/                # Ejercicios prácticos
│   ├── 01-basicos/              # ⭐ Nivel 1: Fundamentos
│   ├── 02-git/                  # ⭐⭐ Nivel 2: Git
│   ├── 03-refactoring/          # ⭐⭐⭐ Nivel 3: Refactorización
│   ├── 04-debugging/            # ⭐⭐⭐⭐ Nivel 4: Debugging
│   └── 05-avanzado/             # ⭐⭐⭐⭐⭐ Nivel 5: Avanzado
│
├── 📁 ejemplos/                  # Código para practicar
│   ├── bugs/                    # Bugs intencionales
│   ├── legacy/                  # Código legacy
│   └── project-setup/           # Setup moderno
│
├── 📁 scripts/                   # Demos ejecutables
│   ├── demo-basico.sh
│   ├── demo-git.sh
│   └── demo-workflow.sh
│
└── 📁 cheatsheet/                # Referencias rápidas
    ├── comandos-esenciales.md
    ├── atajos-teclado.md
    └── casos-uso-comunes.md
```

## Ruta de Aprendizaje

### Opción 1: Curso Completo (Recomendado - 5 semanas)

Completa todos los ejercicios en orden:

```
Semana 1: Fundamentos       → ejercicios/01-basicos/
Semana 2: Git & Workflows   → ejercicios/02-git/
Semana 3: Refactorización   → ejercicios/03-refactoring/
Semana 4: Debugging         → ejercicios/04-debugging/
Semana 5: Avanzado          → ejercicios/05-avanzado/
```

### Opción 2: Fast Track (2 semanas)

Enfócate en lo esencial:

```
Días 1-3:   01-basicos/ + cheatsheets
Días 4-7:   02-git/ + demos
Días 8-10:  03-refactoring/ + ejemplos/legacy/
Días 11-14: 04-debugging/ + ejemplos/bugs/
```

### Opción 3: A tu Ritmo

Elige ejercicios según tus necesidades:

- **¿Nuevo en Claude Code?** → Empieza con `01-basicos/`
- **¿Sabes Git?** → Salta a `03-refactoring/`
- **¿Quieres optimizar?** → Ve directo a `ejemplos/legacy/`
- **¿Debugging?** → Prueba `ejemplos/bugs/`

## Ejercicios por Nivel

### Nivel 1: Fundamentos (⭐ Básico)

**Ubicación**: `ejercicios/01-basicos/`

| Ejercicio | Descripción | Duración |
|-----------|-------------|----------|
| `01-exploracion.md` | Cómo explorar un proyecto nuevo | 15 min |
| `02-referencias.md` | Usar @archivo y @directorio | 15 min |
| `03-memoria.md` | Trabajar con CLAUDE.md | 20 min |
| `04-modos.md` | Practicar modos de permisos | 20 min |

**Aprenderás**:
- Navegar código con Claude
- Referenciar archivos y directorios
- Configurar memoria del proyecto
- Usar diferentes modos de permisos

### Nivel 2: Git & Workflows (⭐⭐ Intermedio)

**Ubicación**: `ejercicios/02-git/`

| Ejercicio | Descripción | Duración |
|-----------|-------------|----------|
| `01-commits.md` | Crear commits descriptivos | 20 min |
| `02-branches.md` | Manejo de ramas | 25 min |
| `03-conflictos.md` | Resolver conflictos | 30 min |
| `04-pull-requests.md` | Crear PRs profesionales | 25 min |

**Aprenderás**:
- Crear commits con mensajes claros
- Gestionar ramas eficientemente
- Resolver conflictos de merge
- Crear pull requests completos

### Nivel 3: Refactorización (⭐⭐⭐ Intermedio-Avanzado)

**Ubicación**: `ejercicios/03-refactoring/`

| Ejercicio | Descripción | Duración |
|-----------|-------------|----------|
| `01-clean-code.md` | Principios de clean code | 30 min |
| `02-patrones.md` | Aplicar design patterns | 35 min |
| `03-modernizar.md` | Modernizar código legacy | 40 min |

**Aprenderás**:
- Identificar code smells
- Aplicar patrones de diseño
- Refactorizar código antiguo
- Mejorar legibilidad y mantenibilidad

### Nivel 4: Debugging (⭐⭐⭐⭐ Avanzado)

**Ubicación**: `ejercicios/04-debugging/`

| Ejercicio | Descripción | Duración |
|-----------|-------------|----------|
| `01-encontrar-bugs.md` | Identificar bugs sutiles | 30 min |
| `02-fix-bugs.md` | Corregir bugs con Claude | 35 min |
| `03-tests-regression.md` | Prevenir regresiones | 40 min |

**Aprenderás**:
- Encontrar bugs difíciles
- Implementar fixes robustos
- Crear tests de regresión
- Prevenir errores futuros

### Nivel 5: Avanzado (⭐⭐⭐⭐⭐ Experto)

**Ubicación**: `ejercicios/05-avanzado/`

| Ejercicio | Descripción | Duración |
|-----------|-------------|----------|
| `01-mcp-integration.md` | Integrar MCP | 45 min |
| `02-subagents.md` | Usar subagentes | 40 min |
| `03-headless-mode.md` | Scripts automatizados | 35 min |
| `04-custom-workflows.md` | Workflows personalizados | 45 min |

**Aprenderás**:
- Conectar herramientas externas con MCP
- Crear y usar subagentes especializados
- Automatizar tareas con modo headless
- Diseñar workflows personalizados

## Comandos Personalizados

Este proyecto incluye 5 comandos slash personalizados:

### `/analizar` - Análisis de Código

Analiza cualquier archivo o directorio para identificar:
- Estructura y organización
- Patrones de diseño utilizados
- Code smells y anti-patterns
- Oportunidades de mejora

```bash
# Uso
> /analizar
> Luego referencia: @archivo.js o @src/components/
```

### `/optimizar` - Optimización de Rendimiento

Revisa código buscando:
- Problemas de rendimiento
- Bottlenecks
- Oportunidades de optimización
- Sugerencias específicas

```bash
# Uso
> /optimizar
> Luego referencia el código a optimizar
```

### `/seguridad` - Revisión de Seguridad

Busca vulnerabilidades comunes:
- OWASP Top 10
- XSS, SQL Injection, CSRF
- Input sanitization
- Manejo de credenciales
- Exposición de datos sensibles

```bash
# Uso
> /seguridad
> Luego referencia el código a revisar
```

### `/tests` - Generación de Tests

Ayuda con testing:
- Identifica funciones sin tests
- Genera casos de prueba
- Sugiere edge cases
- Recomienda estrategias de testing

```bash
# Uso
> /tests
> Luego referencia el código a testear
```

### `/refactor` - Sugerencias de Refactorización

Mejora tu código:
- Identifica código duplicado
- Sugiere patrones más modernos
- Mejora legibilidad
- Aplica mejores prácticas

```bash
# Uso
> /refactor
> Luego referencia el código a refactorizar
```

## Cheatsheets

### Comandos Esenciales
**Archivo**: `cheatsheet/comandos-esenciales.md`

Referencia rápida de los comandos más usados de Claude Code.

### Atajos de Teclado
**Archivo**: `cheatsheet/atajos-teclado.md`

Todos los shortcuts para ser más productivo.

### Casos de Uso Comunes
**Archivo**: `cheatsheet/casos-uso-comunes.md`

Workflows paso a paso para tareas frecuentes.

## Código de Ejemplo

### Bugs Intencionales
**Ubicación**: `ejemplos/bugs/`

Código JavaScript con bugs reales para practicar debugging:

- `null-pointer.js` - Errores de null/undefined
- `async-issues.js` - Problemas con async/await
- `memory-leak.js` - Memory leaks sutiles
- `security-vuln.js` - Vulnerabilidades XSS/injection

### Código Legacy
**Ubicación**: `ejemplos/legacy/`

Código antiguo para practicar refactorización:

- `old-api.js` - API con callbacks (pre-async/await)
- `jquery-spaghetti.js` - Código jQuery desorganizado
- `global-vars.js` - Uso excesivo de variables globales

### Setup de Proyecto Moderno
**Ubicación**: `ejemplos/project-setup/`

Ejemplo de configuración profesional moderna.

## Scripts de Demostración

### Demo Básico
```bash
./scripts/demo-basico.sh
```
Demuestra comandos básicos de Claude Code.

### Demo Git
```bash
./scripts/demo-git.sh
```
Workflow completo de Git con Claude Code.

### Demo Workflow
```bash
./scripts/demo-workflow.sh
```
Workflow end-to-end: análisis → fix → test → commit.

## Cómo Usar Este Proyecto

### 1. Primera Vez

```bash
# Inicia Claude Code en este directorio
cd /home/rogueanovi/dev/claude-code
claude

# Deja que Claude se familiarice
> lee @CLAUDE.md
> muéstrame la estructura de @ejercicios/

# Empieza el primer ejercicio
> abre @ejercicios/01-basicos/01-exploracion.md
```

### 2. Para Cada Ejercicio

```bash
# Abre el ejercicio
> abre @ejercicios/XX-nombre/YY-ejercicio.md

# Lee las instrucciones
> explícame qué debo hacer

# Trabaja en el ejercicio con ayuda de Claude
> [sigue las instrucciones del ejercicio]

# Compara con la solución
> compara mi solución con @ejercicios/XX-nombre/SOLUCIONES.md
```

### 3. Practicando con Código de Ejemplo

```bash
# Para debugging
> encuentra el bug en @ejemplos/bugs/null-pointer.js
> explica por qué ocurre
> corrígelo

# Para refactorización
> /refactor
> @ejemplos/legacy/old-api.js
> moderniza este código a ES2024
```

### 4. Usando Comandos Personalizados

```bash
# Cualquier momento que necesites:
> /analizar          # Analizar código
> /optimizar         # Mejorar rendimiento
> /seguridad         # Revisar vulnerabilidades
> /tests             # Generar tests
> /refactor          # Refactorizar código
```

## Tips para Aprender Mejor

### Do's ✅

- **Practica activamente** - No solo leas, ejecuta comandos
- **Experimenta** - Prueba variaciones de los ejercicios
- **Usa los comandos personalizados** - Están ahí para ayudarte
- **Compara soluciones** - Aprende de diferentes enfoques
- **Toma notas** - Documenta lo que aprendes
- **Aplica a proyectos reales** - Transfiere el conocimiento

### Don'ts ❌

- **No te saltes niveles** - Cada uno construye sobre el anterior
- **No solo copies soluciones** - Entiende el por qué
- **No tengas miedo de preguntar** - Claude está aquí para ayudar
- **No te frustres** - El aprendizaje lleva tiempo
- **No ignores los cheatsheets** - Son muy útiles

## Preguntas Frecuentes

### ¿Necesito saber programar?

Sí, se asume conocimiento básico de JavaScript y Git. Si eres principiante, empieza con ejercicios básicos.

### ¿Cuánto tiempo toma completar todo?

- **Curso completo**: 5 semanas (~2 horas/día)
- **Fast track**: 2 semanas (~4 horas/día)
- **A tu ritmo**: Depende de ti

### ¿Puedo usar otros lenguajes?

Sí, los conceptos aplican a cualquier lenguaje. Los ejemplos están en JavaScript por ser universal.

### ¿Y si me atoro en un ejercicio?

1. Revisa el cheatsheet correspondiente
2. Pregunta a Claude Code directamente
3. Mira la solución en `SOLUCIONES.md`
4. Intenta de nuevo por tu cuenta

### ¿Puedo modificar los ejercicios?

¡Por supuesto! Personalízalos para tu contexto y proyectos.

### ¿Cómo actualizo el proyecto?

Este es tu copia local. Puedes modificarlo como quieras. Si quieres resetear, simplemente borra el directorio y vuelve a generarlo.

## Próximos Pasos

### Ahora Mismo

1. ✅ Lee `CLAUDE.md` para contexto del proyecto
2. ✅ Revisa `cheatsheet/comandos-esenciales.md`
3. ✅ Inicia Claude Code: `claude`
4. ✅ Empieza: `> abre @ejercicios/01-basicos/01-exploracion.md`

### Esta Semana

- Completa los 4 ejercicios básicos
- Practica con los comandos personalizados
- Ejecuta `./scripts/demo-basico.sh`
- Revisa todos los cheatsheets

### Este Mes

- Completa niveles 1, 2 y 3
- Refactoriza código en `ejemplos/legacy/`
- Crea tus propios comandos personalizados
- Aplica Claude Code a un proyecto real

## Recursos Adicionales

- **Documentación oficial**: [code.claude.com/docs](https://code.claude.com/docs/)
- **Quickstart**: [code.claude.com/docs/en/quickstart](https://code.claude.com/docs/en/quickstart.md)
- **Common Workflows**: [code.claude.com/docs/en/common-workflows](https://code.claude.com/docs/en/common-workflows.md)
- **MCP Integration**: [code.claude.com/docs/en/mcp](https://code.claude.com/docs/en/mcp.md)

## Contribuye

¿Encontraste un error? ¿Tienes sugerencias? ¿Creaste ejercicios nuevos?

Este es tu proyecto de aprendizaje. Personalízalo, mejóralo y compártelo si quieres.

---

**¡Buena suerte en tu journey para dominar Claude Code!**

*Última actualización: 2025-12-27*
