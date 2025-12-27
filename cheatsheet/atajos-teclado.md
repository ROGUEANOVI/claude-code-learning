# Cheatsheet: Atajos de Teclado de Claude Code

## Atajos Esenciales (Úsalos Todo el Tiempo)

| Atajo | Acción | Notas |
|-------|--------|-------|
| `Ctrl+C` | Cancelar generación actual / Salir | Presiona dos veces para forzar salida |
| `Ctrl+D` | Salir de Claude Code | Alternativa a escribir "exit" |
| `Ctrl+L` | Limpiar pantalla | No borra el historial, solo limpia visualización |
| `Shift+Tab` | Cambiar modo de permisos | Cicla: Normal → Auto-accept → Plan |
| `Esc` + `Esc` | Rewind (deshacer cambios) | Presiona Escape dos veces |
| `?` | Mostrar shortcuts disponibles | Ayuda rápida de atajos |

## Control de Input

| Atajo | Acción | Notas |
|-------|--------|-------|
| `Up` / `Down` | Navegar historial de comandos | Como en bash |
| `Ctrl+R` | Búsqueda reversa en historial | Buscar comandos anteriores |
| `Ctrl+A` | Ir al inicio de la línea | |
| `Ctrl+E` | Ir al final de la línea | |
| `Ctrl+U` | Borrar desde cursor hasta inicio | |
| `Ctrl+K` | Borrar desde cursor hasta final | |
| `Ctrl+W` | Borrar palabra anterior | |
| `Tab` | Autocompletar comando | Autocomplete para slash commands |

## Input Multilínea

Varias formas de escribir múltiples líneas:

| Método | Atajo | Plataforma |
|--------|-------|-----------|
| **Escape rápido** | `\` + `Enter` | Todas (funciona siempre) |
| **macOS default** | `Option+Enter` o `Alt+Enter` | macOS |
| **Después de config** | `Shift+Enter` | Todas (requiere configuración de terminal) |
| **Control sequence** | `Ctrl+J` | Todas |

### Ejemplo de Input Multilínea
```bash
> Este es un prompt largo \
que continúa en la siguiente línea \
y termina aquí.
```

## Visualización y Output

| Atajo | Acción | Notas |
|-------|--------|-------|
| `Ctrl+O` | Toggle verbose output | Muestra/oculta "pensamiento" de Claude |
| `Ctrl+L` | Limpiar pantalla | Útil cuando el output es muy largo |
| `Ctrl+S` | Pausar scroll de output | Detener scroll automático |
| `Ctrl+Q` | Resumir scroll | Continuar scroll |

## Gestión de Sesiones y Contexto

| Atajo | Acción | Notas |
|-------|--------|-------|
| `Esc` + `Esc` | Rewind interactivo | Deshacer cambios recientes |
| `Shift+Tab` | Cambiar modo de permisos | Normal ↔ Auto-accept ↔ Plan |
| `Option+P` (macOS) | Cambiar modelo | Sonnet ↔ Opus ↔ Haiku |
| `Alt+P` (Windows/Linux) | Cambiar modelo | Sonnet ↔ Opus ↔ Haiku |

## Clipboard e Imágenes

| Atajo | Acción | Plataforma | Notas |
|-------|--------|-----------|-------|
| `Ctrl+V` | Pegar imagen del clipboard | macOS / Linux | **NO** Cmd+V en macOS |
| `Alt+V` | Pegar imagen del clipboard | Windows | |
| `Drag & Drop` | Añadir archivo/imagen | Todas | Arrastra al terminal |

**IMPORTANTE**: En macOS, usa `Ctrl+V` (NO `Cmd+V`) para pegar imágenes.

## Comandos Rápidos con Prefijos

| Prefijo | Acción | Ejemplo |
|---------|--------|---------|
| `/` | Comando slash | `/help`, `/memory`, `/status` |
| `#` | Agregar a CLAUDE.md | `# Este proyecto usa React` |
| `!` | Comando bash directo | `!ls -la` |
| `@` | Referenciar archivo | `@src/main.js` |

## Modo Vim (Opcional)

Si activaste modo vim con `/vim`:

### Normal Mode

| Atajo | Acción |
|-------|--------|
| `Esc` | Entrar a Normal mode |
| `i` | Insert mode (inicio) |
| `a` | Insert mode (después del cursor) |
| `I` | Insert mode (inicio de línea) |
| `A` | Insert mode (final de línea) |
| `h/j/k/l` | Izquierda/Abajo/Arriba/Derecha |
| `w` | Siguiente palabra |
| `b` | Palabra anterior |
| `0` | Inicio de línea |
| `$` | Final de línea |
| `dd` | Borrar línea |
| `x` | Borrar carácter |
| `u` | Deshacer |
| `Ctrl+R` | Rehacer |

### Insert Mode
| Atajo | Acción |
|-------|--------|
| `Esc` | Volver a Normal mode |
| (Tecleo normal) | Escribir texto |

## Background Tasks

| Atajo | Acción | Notas |
|-------|--------|-------|
| `Ctrl+B` | Enviar a background | Mueve comando actual a background |
| `/tasks` | Ver tareas background | Lista de tareas corriendo |
| `Ctrl+C` | Cancelar tarea | Si estás viendo output de tarea |

### Ejemplo
```bash
# Iniciar tarea larga
> ejecuta todos los tests

# Presiona Ctrl+B para moverla a background
# Continúa trabajando en otras cosas
# Revisa con /tasks
```

## Debugging y Troubleshooting

| Atajo | Acción | Cuándo usar |
|-------|--------|-------------|
| `Ctrl+O` | Ver pensamiento de Claude | Debuggear por qué Claude hace algo |
| `Ctrl+C` | Cancelar | Claude está haciendo algo incorrecto |
| `Esc` + `Esc` | Rewind | Deshacer cambios que no querías |
| `?` | Ver todos los shortcuts | Olvidaste un atajo |

## Terminal Shell Shortcuts (Funcionan en Claude)

Estos son shortcuts estándar de terminal que también funcionan:

| Atajo | Acción |
|-------|--------|
| `Ctrl+A` | Inicio de línea |
| `Ctrl+E` | Final de línea |
| `Ctrl+U` | Borrar hasta inicio |
| `Ctrl+K` | Borrar hasta final |
| `Ctrl+W` | Borrar palabra anterior |
| `Ctrl+Y` | Pegar lo último borrado (yank) |
| `Ctrl+T` | Intercambiar caracteres |
| `Alt+F` | Siguiente palabra |
| `Alt+B` | Palabra anterior |
| `Alt+D` | Borrar palabra siguiente |

## Combinaciones Poderosas

### Workflow Rápido de Refactorización
```
1. @archivo.js              (ver código)
2. /refactor                (analizar)
3. Shift+Tab                (cambiar a auto-accept si confías)
4. [hacer cambios]
5. Esc+Esc                  (rewind si no te gusta)
```

### Workflow de Git
```
1. > qué cambié?
2. Ctrl+O                   (ver pensamiento)
3. > commit
4. Shift+Tab                (auto-accept para commit)
```

### Debugging Rápido
```
1. > encuentra bugs en @archivo.js
2. Ctrl+L                   (limpiar pantalla para ver mejor)
3. > explica el bug #1
4. > arréglalo
```

## Configuración de Terminal (Mejoras Opcionales)

### Habilitar Shift+Enter para Multilínea

**iTerm2 (macOS):**
1. Preferences → Keys → Key Bindings
2. Add: `Shift+Enter` → Send Text: `\n`

**Terminal.app (macOS):**
Usa `Option+Enter` (ya funciona por defecto)

**Windows Terminal:**
1. Settings → Actions
2. Add: `Shift+Enter` → `sendInput "\n"`

**Linux (GNOME Terminal):**
1. Edit → Preferences → Shortcuts
2. Add custom shortcut

## Tips para Máxima Productividad

### Usa Estos Atajos Constantemente
- `Ctrl+R`: Buscar en historial (super útil!)
- `Shift+Tab`: Cambiar permisos según necesites
- `Ctrl+O`: Ver pensamiento cuando algo no tiene sentido
- `Esc+Esc`: Deshacer rápidamente

### Combina con Comandos
```bash
# Patrón eficiente:
Ctrl+R              # Buscar comando anterior
[modificar]         # Ajustar según necesites
\                   # Agregar línea extra
Enter               # Ejecutar
```

### Workflow con Imágenes
```bash
# 1. Tomar screenshot (OS shortcut)
# 2. En Claude:
Ctrl+V              # Pegar imagen (macOS/Linux: NO Cmd+V)
# 3. Describir qué necesitas
> Genera código para este diseño
```

## Referencia Rápida por Categoría

### 🎯 Control Básico
- `Ctrl+C`: Cancelar
- `Ctrl+D`: Salir
- `Ctrl+L`: Limpiar pantalla

### 📝 Edición
- `Up/Down`: Historial
- `Ctrl+R`: Búsqueda
- `\` + `Enter`: Multilínea

### 🔧 Modos
- `Shift+Tab`: Cambiar permisos
- `Option/Alt+P`: Cambiar modelo
- `Ctrl+O`: Ver pensamiento

### ↩️ Deshacer
- `Esc+Esc`: Rewind
- `/rewind`: Rewind interactivo

### 📋 Clipboard
- `Ctrl+V`: Pegar imagen (macOS/Linux)
- `Alt+V`: Pegar imagen (Windows)
- `Drag & Drop`: Añadir archivos

### ❓ Ayuda
- `?`: Ver shortcuts
- `/help`: Ver comandos

## Diferencias por Sistema Operativo

| Funcionalidad | macOS | Windows | Linux |
|---------------|-------|---------|-------|
| Pegar imagen | `Ctrl+V` | `Alt+V` | `Ctrl+V` |
| Cambiar modelo | `Option+P` | `Alt+P` | `Alt+P` |
| Multilínea default | `Option+Enter` | `Ctrl+J` | `Ctrl+J` |
| Terminal | iTerm2 / Terminal.app | Windows Terminal | GNOME / Konsole |

## Práctica Recomendada

### Día 1: Básicos
Practica estos atajos:
- `Ctrl+C`, `Ctrl+D`, `Ctrl+L`
- `Up/Down` para historial
- `\` + `Enter` para multilínea

### Día 2: Navegación
- `Ctrl+R` para buscar
- `Ctrl+A` / `Ctrl+E` para navegar línea
- `Tab` para autocompletar

### Día 3: Productividad
- `Shift+Tab` para cambiar modos
- `Esc+Esc` para rewind
- `Ctrl+O` para verbose mode

### Día 4: Avanzado
- `Ctrl+B` para background
- `?` para ver todos los shortcuts
- Clipboard shortcuts

---

**Imprime esta cheatsheet y pégala cerca de tu monitor!**

Para más recursos:
- `comandos-esenciales.md` - Comandos de Claude
- `casos-uso-comunes.md` - Workflows completos
