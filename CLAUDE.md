# Proyecto de Práctica: Claude Code Masterclass

## Descripción del Proyecto

Este es un **proyecto de aprendizaje diseñado específicamente para dominar Claude Code** en la terminal. Contiene ejercicios prácticos, código de ejemplo, comandos personalizados y referencias rápidas organizadas progresivamente desde nivel básico hasta avanzado.

## Objetivos de Aprendizaje

Al completar este proyecto, dominarás:

1. **Fundamentos de Claude Code**
   - Navegación y exploración de código
   - Uso de referencias (@archivo, @directorio)
   - Gestión de memoria con CLAUDE.md
   - Modos de permisos (normal, auto-accept, plan)

2. **Workflows con Git**
   - Crear commits descriptivos con Claude
   - Gestionar ramas y resolver conflictos
   - Crear pull requests
   - Integración con GitHub CLI

3. **Refactorización y Clean Code**
   - Identificar code smells
   - Aplicar design patterns
   - Modernizar código legacy
   - Mejorar legibilidad y mantenibilidad

4. **Debugging Efectivo**
   - Encontrar y diagnosticar bugs
   - Implementar fixes robustos
   - Crear tests de regresión
   - Prevenir errores futuros

5. **Características Avanzadas**
   - Model Context Protocol (MCP)
   - Subagentes especializados
   - Modo headless y automatización
   - Workflows personalizados

## Estructura del Proyecto

```
.
├── .claude/
│   └── commands/              # Comandos personalizados (slash commands)
│       ├── analizar.md       # Análisis de código
│       ├── optimizar.md      # Optimización de rendimiento
│       ├── seguridad.md      # Revisión de seguridad
│       ├── tests.md          # Generación de tests
│       └── refactor.md       # Sugerencias de refactorización
│
├── ejercicios/               # Ejercicios organizados por nivel
│   ├── 01-basicos/          # Nivel 1: Fundamentos
│   ├── 02-git/              # Nivel 2: Git y control de versiones
│   ├── 03-refactoring/      # Nivel 3: Refactorización
│   ├── 04-debugging/        # Nivel 4: Debugging
│   └── 05-avanzado/         # Nivel 5: Características avanzadas
│
├── ejemplos/                 # Código de ejemplo para practicar
│   ├── bugs/                # Código con bugs intencionales
│   ├── legacy/              # Código legacy para refactorizar
│   └── project-setup/       # Setup de proyecto moderno
│
├── scripts/                  # Scripts de demostración
│   ├── demo-basico.sh       # Demo de comandos básicos
│   ├── demo-git.sh          # Demo de Git workflow
│   └── demo-workflow.sh     # Demo de workflow completo
│
├── cheatsheet/              # Referencias rápidas
│   ├── comandos-esenciales.md
│   ├── atajos-teclado.md
│   └── casos-uso-comunes.md
│
├── CLAUDE.md                # Este archivo (memoria del proyecto)
└── README.md                # Guía principal de aprendizaje
```

## Comandos Personalizados Disponibles

Este proyecto incluye 5 comandos personalizados que puedes usar en cualquier momento:

| Comando | Descripción | Cuándo usarlo |
|---------|-------------|---------------|
| `/analizar` | Analiza código para calidad, patrones y code smells | Antes de refactorizar o al revisar código |
| `/optimizar` | Identifica problemas de rendimiento y bottlenecks | Cuando notes lentitud o quieras mejorar performance |
| `/seguridad` | Revisa código por vulnerabilidades (OWASP Top 10) | Antes de deployar o al trabajar con datos sensibles |
| `/tests` | Genera tests y identifica código sin cobertura | Al escribir features nuevos o refactorizar |
| `/refactor` | Sugiere mejoras de código y patrones modernos | Al mantener código legacy o mejorar legibilidad |

## Convenciones del Proyecto

### Lenguaje
- Todos los archivos están en **español** para facilitar el aprendizaje
- Código de ejemplo usa **JavaScript/Node.js** (lenguaje universal)
- Comentarios explicativos en cada archivo

### Organización de Ejercicios
- **Cada ejercicio** tiene:
  - Descripción del problema
  - Objetivos de aprendizaje
  - Pasos sugeridos
  - Consejos y trucos
- **Archivo SOLUCIONES.md** en cada carpeta con respuestas detalladas
- **Progresión lógica**: completar en orden (01 → 02 → 03 → 04 → 05)

### Código de Ejemplo
- **Bugs intencionales**: Código que parece correcto pero tiene errores sutiles
- **Código legacy**: Patrones antiguos que necesitan modernización
- **README.md** en cada carpeta explica qué buscar

## Ruta de Aprendizaje Recomendada

### Semana 1: Fundamentos
1. Lee `README.md` principal
2. Completa ejercicios en `01-basicos/`
3. Practica con `cheatsheet/comandos-esenciales.md`
4. Prueba los comandos personalizados en archivos de ejemplo

### Semana 2: Git y Workflows
1. Completa ejercicios en `02-git/`
2. Practica crear commits y PRs
3. Ejecuta `scripts/demo-git.sh`
4. Usa `/analizar` en código real

### Semana 3: Refactorización
1. Completa ejercicios en `03-refactoring/`
2. Refactoriza código en `ejemplos/legacy/`
3. Usa `/refactor` y `/optimizar`
4. Compara tus soluciones con SOLUCIONES.md

### Semana 4: Debugging
1. Completa ejercicios en `04-debugging/`
2. Encuentra y corrige bugs en `ejemplos/bugs/`
3. Usa `/tests` para prevenir regresiones
4. Practica debugging en proyectos reales

### Semana 5: Avanzado
1. Completa ejercicios en `05-avanzado/`
2. Configura MCP para herramientas externas
3. Crea subagentes personalizados
4. Automatiza workflows con modo headless

## Notas Importantes

### Para Claude Code
- Este es un **entorno de práctica seguro** - experimenta libremente
- Todos los bugs son **intencionales** para aprendizaje
- No hay riesgo de romper código de producción
- Usa cualquier modo de permisos según tu confort

### Para el Usuario
- **No te saltes ejercicios** - cada uno construye sobre el anterior
- **Practica activamente** - no solo leas, ejecuta comandos
- **Compara soluciones** - hay múltiples formas correctas
- **Personaliza** - adapta ejercicios a tus proyectos reales
- **Pide ayuda** - pregunta a Claude Code cuando te atores

## Recursos Adicionales

- **Documentación oficial**: https://code.claude.com/docs/
- **Quickstart**: https://code.claude.com/docs/en/quickstart.md
- **Common Workflows**: https://code.claude.com/docs/en/common-workflows.md
- **MCP Integration**: https://code.claude.com/docs/en/mcp.md

## Próximos Pasos

1. Lee `README.md` para la guía completa
2. Revisa `cheatsheet/comandos-esenciales.md`
3. Empieza con `ejercicios/01-basicos/01-exploracion.md`
4. ¡Diviértete aprendiendo!

---

**Última actualización**: 2025-12-27
**Versión**: 1.0
**Nivel**: Básico → Avanzado
