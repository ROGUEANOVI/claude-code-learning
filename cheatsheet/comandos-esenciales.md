# Cheatsheet: Comandos Esenciales de Claude Code

## Comandos de Inicio

| Comando | Descripción | Ejemplo |
|---------|-------------|---------|
| `claude` | Iniciar sesión interactiva | `claude` |
| `claude "prompt"` | Iniciar con prompt específico | `claude "explica este proyecto"` |
| `claude -p "query"` | Modo print (no-interactivo) | `claude -p "analiza main.js"` |
| `claude --continue` | Continuar última sesión | `claude --continue` |
| `claude --resume` | Resumir sesión anterior | `claude --resume` |
| `claude --version` | Ver versión instalada | `claude --version` |
| `claude --help` | Ayuda de comandos CLI | `claude --help` |

## Comandos Dentro de Claude (Slash Commands)

### Información y Ayuda
| Comando | Descripción |
|---------|-------------|
| `/help` | Mostrar comandos disponibles |
| `/status` | Estado de la sesión (modelo, tokens, etc.) |
| `/cost` | Ver uso de tokens y costos |
| `/version` o `/v` | Versión de Claude Code |

### Gestión de Sesiones
| Comando | Descripción |
|---------|-------------|
| `/resume` | Cambiar a otra sesión |
| `/resume [nombre]` | Resumir sesión específica |
| `/rename [nombre]` | Renombrar sesión actual |
| `/clear` | Limpiar conversación actual |
| `/compact` | Compactar historial (reducir tokens) |

### Configuración
| Comando | Descripción |
|---------|-------------|
| `/config` | Abrir configuración |
| `/memory` | Editar CLAUDE.md |
| `/model` | Cambiar modelo (sonnet/opus/haiku) |
| `/permissions` | Ver/cambiar permisos |
| `/vim` | Activar modo Vim |

### Agentes y Herramientas
| Comando | Descripción |
|---------|-------------|
| `/agents` | Ver/gestionar subagentes |
| `/mcp` | Configurar MCP servers |
| `/context` | Visualizar contexto como grid |

### Control de Ejecución
| Comando | Descripción |
|---------|-------------|
| `/rewind` | Deshacer cambios (rewind interactivo) |
| `/doctor` | Diagnosticar problemas de instalación |

## Referencias a Archivos

| Sintaxis | Descripción | Ejemplo |
|----------|-------------|---------|
| `@archivo` | Referenciar archivo específico | `@src/main.js` |
| `@directorio/` | Referenciar directorio | `@src/components/` |
| `@archivo:123` | Línea específica | `@main.js:42` |
| `@archivo:10-20` | Rango de líneas | `@utils.js:10-20` |

### Ejemplos de Uso
```bash
# Leer archivo
> lee @package.json

# Explicar código
> explica @src/auth.js

# Comparar archivos
> compara @old.js con @new.js

# Explorar directorio
> qué hay en @src/components/?

# Ver función específica
> muéstrame la función en @utils.js:45
```

## Memoria del Proyecto (CLAUDE.md)

| Sintaxis | Descripción |
|----------|-------------|
| `# texto` (al inicio) | Agregar a CLAUDE.md rápidamente |
| `/memory` | Abrir CLAUDE.md para editar |
| `> lee @CLAUDE.md` | Leer memoria actual |

### Ejemplo
```bash
# Este proyecto usa React 18 con TypeScript
# Las APIs están en src/api/
# Siempre ejecuta tests antes de commitear
```

## Modos de Operación

### Iniciar con Modo Específico
| Comando | Descripción |
|---------|-------------|
| `claude --permission-mode normal` | Pide aprobación para editar |
| `claude --permission-mode plan` | Solo lectura (plan mode) |
| `claude --dangerously-skip-permissions` | Auto-accept (cuidado!) |

### Cambiar Modo Durante Sesión
- **Shift+Tab**: Ciclar entre modos
- Ver indicador en prompt:
  - Sin indicador = Normal mode
  - `⏵⏵ accept edits on` = Auto-accept
  - `⏸ plan mode on` = Plan mode

## Git Integration

### Comandos Comunes
```bash
# Ver cambios
> qué archivos he cambiado?
> muestra el git diff

# Crear commit
> commit mis cambios con mensaje descriptivo
> crea un commit que explique el fix del bug #123

# Gestión de ramas
> crea una rama llamada feature/nueva-funcionalidad
> cambia a la rama main
> mergea feature-branch a main

# Pull Requests
> crea un PR
> crea un pull request para main con descripción detallada

# Resolver conflictos
> ayúdame a resolver los conflictos de merge
```

## Prompts Útiles

### Exploración
```bash
> dame una visión general de este proyecto
> explica la arquitectura del proyecto
> cómo está organizado el código?
> qué hace el archivo @main.js?
```

### Debugging
```bash
> hay un error cuando ejecuto npm test
> por qué falla este test?
> ayúdame a debuggear @buggy-file.js
> encuentra el bug en esta función
```

### Refactorización
```bash
> sugiere mejoras para @legacy-code.js
> refactoriza este código a ES2024
> cómo puedo mejorar el rendimiento de @slow-function.js?
> identifica código duplicado en @src/
```

### Code Review
```bash
> revisa mis cambios recientes
> qué posibles problemas ves en @new-feature.js?
> hay vulnerabilidades de seguridad en este código?
> sugiere tests para @new-component.js
```

### Documentación
```bash
> genera documentación para @api.js
> explica cómo usar esta función
> crea un README para este proyecto
> documenta el API endpoint en @routes.js
```

## Automatización y Scripting

### Pipe con Unix Tools
```bash
# Analizar logs
tail -f app.log | claude -p "alerta si hay errores"

# Revisar diff
git diff | claude -p "resume los cambios"

# Analizar directorio
ls -la | claude -p "qué archivos son importantes?"

# Procesar JSON
cat data.json | claude -p "resume estos datos"
```

### JSON Output
```bash
# Output JSON
claude -p "analiza código" --output-format json

# Stream JSON (real-time)
claude -p "procesar logs" --output-format stream-json
```

### Límite de Iteraciones
```bash
# Máximo 3 turnos agentic
claude -p "fix this" --max-turns 3
```

## Flags Útiles

| Flag | Descripción | Ejemplo |
|------|-------------|---------|
| `-p, --print` | Modo print (no-interactivo) | `claude -p "query"` |
| `-c, --continue` | Continuar última sesión | `claude -c` |
| `--resume [nombre]` | Resumir sesión específica | `claude --resume auth-fix` |
| `--model [modelo]` | Especificar modelo | `claude --model opus` |
| `--output-format` | Formato de salida | `--output-format json` |
| `--max-turns N` | Límite de iteraciones | `--max-turns 5` |
| `--permission-mode` | Modo de permisos | `--permission-mode plan` |
| `--dangerously-skip-permissions` | Auto-accept todo | (usar con cuidado) |

## Tips Rápidos

### Productividad
- Usa `Tab` para autocompletar comandos
- `Ctrl+R` para buscar en historial
- `Up/Down` para navegar comandos anteriores
- `Ctrl+C` para cancelar generación
- `Ctrl+L` para limpiar pantalla

### Ahorro de Tokens
- `/compact` para reducir historial
- `/clear` para empezar de cero
- Usar `--max-turns` en modo headless
- Ser específico en prompts

### Mejores Prácticas
- Nombra sesiones importantes con `/rename`
- Usa CLAUDE.md para contexto del proyecto
- Referencia archivos con `@` en vez de copiar código
- Aprovecha comandos personalizados del proyecto
- Usa plan mode para exploraciones grandes

## Comandos Personalizados de Este Proyecto

| Comando | Cuándo Usar |
|---------|-------------|
| `/analizar` | Analizar calidad de código |
| `/optimizar` | Mejorar rendimiento |
| `/seguridad` | Revisar vulnerabilidades |
| `/tests` | Generar tests |
| `/refactor` | Sugerencias de refactorización |

## Recursos Rápidos

- **Documentación**: https://code.claude.com/docs/
- **Quickstart**: https://code.claude.com/docs/en/quickstart
- **Troubleshooting**: https://code.claude.com/docs/en/troubleshooting

---

**Imprime esta cheatsheet y tenla a mano!**

Para más detalles, consulta:
- `atajos-teclado.md` - Todos los shortcuts
- `casos-uso-comunes.md` - Workflows paso a paso
