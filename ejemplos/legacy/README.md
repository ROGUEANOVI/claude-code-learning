# Código Legacy para Refactorizar

Código antiguo que necesita modernización. Practica refactorización con Claude Code.

## Archivos

- **old-api.js** - API con callbacks (pre-async/await)
- **jquery-spaghetti.js** - Código jQuery desorganizado
- **global-vars.js** - Uso excesivo de variables globales

## Objetivos

- Modernizar a ES2024
- Eliminar code smells
- Aplicar mejores prácticas
- Mejorar legibilidad

## Cómo Usar

```bash
claude
> /refactor
> @ejemplos/legacy/old-api.js
> moderniza este código
```

## Desafíos

1. Mantener funcionalidad exacta
2. Agregar tests antes de refactorizar
3. Refactorizar paso a paso
4. Documentar cambios
