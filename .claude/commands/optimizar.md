# Comando: Optimizar Rendimiento

Revisa el código proporcionado buscando problemas de rendimiento y oportunidades de optimización.

## Análisis de Rendimiento

### Bottlenecks Identificados
- Operaciones costosas en loops
- Consultas N+1 (si aplica)
- Operaciones bloqueantes
- Uso ineficiente de memoria
- Cálculos redundantes

### Complejidad Algorítmica
- Complejidad temporal (Big O) de funciones clave
- Oportunidades para reducir complejidad
- Algoritmos más eficientes disponibles

### Optimizaciones Específicas

**Memoria:**
- Memory leaks potenciales
- Uso excesivo de memoria
- Oportunidades de caching
- Liberación de recursos

**CPU:**
- Operaciones innecesarias
- Cálculos que se pueden cachear
- Lazy loading opportunities
- Paralelización posible

**I/O:**
- Operaciones de disco/red
- Batching de operaciones
- Async vs sync
- Conexiones a DB

### Optimizaciones de Código

**JavaScript/Node.js:**
- Uso de Map/Set vs Arrays
- Métodos de array eficientes
- Evitar recálculos
- Memoization

**Patrones de Optimización:**
- Debouncing/Throttling
- Lazy evaluation
- Object pooling
- Virtual scrolling (UI)

## Recomendaciones Priorizadas

1. **Alta prioridad** (impacto inmediato):
   - [Optimizaciones que tienen el mayor impacto]

2. **Media prioridad** (mejoras notables):
   - [Optimizaciones con buen ROI]

3. **Baja prioridad** (optimizaciones menores):
   - [Nice to have pero menor impacto]

## Código Optimizado

Para cada optimización significativa, proporciona:
- Código original (antes)
- Código optimizado (después)
- Explicación de la mejora
- Impacto esperado en rendimiento

---

**Nota:** Enfócate en optimizaciones que realmente importan. Evita optimización prematura, pero identifica claramente dónde el rendimiento es crítico.
