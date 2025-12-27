# Código con Bugs Intencionales

Esta carpeta contiene código JavaScript con **bugs sutiles e intencionales** para practicar debugging con Claude Code.

## Objetivo

Aprender a:
- Identificar bugs difíciles de detectar
- Usar Claude Code para debugging efectivo
- Entender errores comunes en JavaScript
- Implementar fixes robustos

## Archivos

| Archivo | Tipo de Bug | Dificultad |
|---------|-------------|-----------|
| `null-pointer.js` | Null/undefined errors | ⭐ Fácil |
| `async-issues.js` | Problemas con async/await | ⭐⭐ Medio |
| `memory-leak.js` | Memory leaks sutiles | ⭐⭐⭐ Difícil |
| `security-vuln.js` | Vulnerabilidades XSS/injection | ⭐⭐⭐ Difícil |
| `race-condition.js` | Race conditions | ⭐⭐⭐⭐ Muy Difícil |

## Cómo Usar

### Paso 1: Lee el código
```bash
claude
> lee @ejemplos/bugs/null-pointer.js
> explica qué hace este código
```

### Paso 2: Encuentra el bug
```bash
> encuentra el bug en este código
> explica por qué es un problema
```

### Paso 3: Implementa el fix
```bash
> sugiere 2-3 formas de arreglar esto
> implementa la mejor opción
```

### Paso 4: Prevé regresiones
```bash
> /tests
> genera un test que verifique que el bug no vuelva a ocurrir
```

## Comandos Útiles

- `/analizar` - Analiza el código antes de buscar bugs
- `/seguridad` - Para bugs de seguridad
- `/tests` - Genera tests de regresión

## Tips para Debugging

1. **Lee el código primero** - Entiende qué se supone que hace
2. **Identifica inputs** - Qué valores pueden llegar a las funciones?
3. **Encuentra edge cases** - Qué pasa con valores extremos?
4. **Traza ejecución** - Sigue el flujo del código mentalmente
5. **Usa Claude** - Pregunta sobre partes confusas

## Desafíos Extra

Una vez que encuentres el bug obvio, busca:
- **Bugs adicionales** que podrían no ser evidentes
- **Mejoras de código** más allá del fix
- **Vulnerabilidades de seguridad** relacionadas
- **Problemas de rendimiento**

## Soluciones

Las soluciones están en los comentarios al final de cada archivo, pero intenta resolverlos tú mismo primero!

## Siguiente Paso

Después de practicar con estos bugs, ve a `ejercicios/04-debugging/` para ejercicios más completos.
