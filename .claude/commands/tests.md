# Comando: Generación de Tests

Analiza el código proporcionado y ayuda a crear tests comprehensivos.

## Análisis de Cobertura Actual

### Identificar Código Sin Tests
- Funciones sin cobertura de tests
- Ramas de código no testeadas
- Edge cases no cubiertos
- Código crítico sin tests

### Análisis de Tests Existentes
- Calidad de los tests actuales
- Tests redundantes o innecesarios
- Tests que podrían ser más robustos
- Gaps en la estrategia de testing

## Estrategia de Testing

### Tipos de Tests Necesarios

**Unit Tests:**
- Funciones puras
- Lógica de negocio
- Utilidades
- Componentes aislados

**Integration Tests:**
- Interacciones entre módulos
- API endpoints
- Database operations
- Servicios externos (mocked)

**End-to-End Tests:**
- Flujos críticos de usuario
- Casos de uso principales

## Generación de Test Cases

Para cada función/módulo a testear:

### 1. Happy Path
- Caso normal de uso
- Inputs válidos
- Output esperado

### 2. Edge Cases
- Valores límite (0, -1, máximos)
- Strings vacíos
- Arrays vacíos
- Null/undefined
- Tipos de datos incorrectos

### 3. Error Handling
- Inputs inválidos
- Errores de red/DB
- Timeouts
- Estados inconsistentes

### 4. Boundary Conditions
- Valores mínimos y máximos
- Transiciones de estado
- Condiciones de carrera

## Framework y Estructura

**Para JavaScript/Node.js:**
```javascript
// Estructura sugerida
describe('NombreDeLaFunción', () => {
  describe('cuando recibe inputs válidos', () => {
    it('debería retornar el resultado esperado', () => {
      // Arrange
      // Act
      // Assert
    });
  });

  describe('cuando recibe inputs inválidos', () => {
    it('debería lanzar un error apropiado', () => {
      // Test
    });
  });

  describe('edge cases', () => {
    it('debería manejar valores límite correctamente', () => {
      // Test
    });
  });
});
```

## Test Cases Específicos

Para cada función identificada sin tests, proporciona:

### Función: `nombreFuncion(params)`

**Test 1: Happy Path**
```javascript
it('descripción del test', () => {
  // Código del test
});
```

**Test 2: Edge Case - [descripción]**
```javascript
it('descripción del test', () => {
  // Código del test
});
```

**Test 3: Error Handling - [descripción]**
```javascript
it('descripción del test', () => {
  // Código del test
});
```

## Mocking y Stubs

**Dependencias a mockear:**
- APIs externas
- Bases de datos
- Sistema de archivos
- Timers y fechas
- Randomización

**Estrategia:**
```javascript
// Ejemplo de mock
jest.mock('./dependency', () => ({
  method: jest.fn(() => 'mocked result')
}));
```

## Test Data

**Fixtures sugeridos:**
- Datos de prueba representativos
- Casos extremos
- Datos inválidos para tests negativos

## Mejores Prácticas

### Do's ✅
- Tests independientes (no dependen de orden)
- Nombres descriptivos
- Un concepto por test
- Arrange-Act-Assert pattern
- Mock dependencias externas
- Tests rápidos

### Don'ts ❌
- Tests que dependen de timing
- Tests con datos hardcodeados que cambian
- Tests que dependen de otros tests
- Tests muy complejos (el test mismo tiene bugs)
- Tests que testean implementación en vez de comportamiento

## Cobertura Objetivo

**Mínimo recomendado:**
- Funciones críticas: 100%
- Lógica de negocio: 90%
- Utilidades: 80%
- UI Components: 70%
- Código general: 70%

## Priorización

### Alta Prioridad (testear primero):
1. Funciones críticas de negocio
2. Código que maneja dinero/pagos
3. Autenticación y autorización
4. Funciones con bugs históricos

### Media Prioridad:
1. APIs públicas
2. Transformaciones de datos
3. Validaciones

### Baja Prioridad:
1. Código trivial (getters/setters simples)
2. Configuración estática
3. UI puramente presentacional

---

**Formato de salida:**

1. Análisis de cobertura actual
2. Lista priorizada de funciones sin tests
3. Test cases específicos generados
4. Estrategia de mocking
5. Código de tests listo para copiar y adaptar
