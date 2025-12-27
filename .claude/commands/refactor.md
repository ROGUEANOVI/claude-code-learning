# Comando: Sugerencias de Refactorización

Analiza el código proporcionado y sugiere refactorizaciones para mejorar calidad, legibilidad y mantenibilidad.

## Análisis de Código

### Code Smells Detectados

**Bloaters (Código Inflado):**
- [ ] Métodos largos (>20 líneas)
- [ ] Clases grandes (>200 líneas)
- [ ] Lista de parámetros larga (>3-4 parámetros)
- [ ] Grupos de datos primitivos (deberían ser objetos)
- [ ] Código duplicado

**Object-Orientation Abusers:**
- [ ] Switch statements (considerar polimorfismo)
- [ ] Campos temporales
- [ ] Refused bequest (herencia mal usada)
- [ ] Clases alternativas con interfaces diferentes

**Change Preventers:**
- [ ] Cambios divergentes (una clase cambia por muchas razones)
- [ ] Shotgun surgery (un cambio requiere modificar muchas clases)
- [ ] Jerarquías de herencia paralelas

**Dispensables (Código Innecesario):**
- [ ] Comentarios excesivos (el código debe ser auto-explicativo)
- [ ] Código duplicado
- [ ] Dead code (código no usado)
- [ ] Clase perezosa (hace muy poco)
- [ ] Generalidad especulativa (código para "futuro uso")

**Couplers (Acoplamiento):**
- [ ] Feature envy (método usa más datos de otra clase)
- [ ] Intimidad inapropiada (clases muy acopladas)
- [ ] Cadenas de mensajes (a.getB().getC().getD())
- [ ] Middle man (clase que solo delega)

## Refactorizaciones Sugeridas

### 1. Extract Method
**Cuándo:** Método largo, código duplicado, lógica compleja

**Antes:**
```javascript
function ejemploLargo() {
  // 50 líneas de código con múltiples responsabilidades
  // ...
}
```

**Después:**
```javascript
function ejemploClaro() {
  const datos = obtenerDatos();
  const procesado = procesarDatos(datos);
  return generarResultado(procesado);
}

function obtenerDatos() { /* ... */ }
function procesarDatos(datos) { /* ... */ }
function generarResultado(procesado) { /* ... */ }
```

### 2. Replace Temp with Query
**Cuándo:** Variables temporales que podrían ser métodos

**Antes:**
```javascript
const precioBase = cantidad * precioUnitario;
if (precioBase > 1000) {
  return precioBase * 0.95;
}
```

**Después:**
```javascript
function precioBase() {
  return cantidad * precioUnitario;
}

if (precioBase() > 1000) {
  return precioBase() * 0.95;
}
```

### 3. Introduce Parameter Object
**Cuándo:** Grupos de parámetros que van juntos

**Antes:**
```javascript
function crearUsuario(nombre, apellido, email, edad, ciudad, pais) {
  // ...
}
```

**Después:**
```javascript
function crearUsuario(datosPersonales, ubicacion) {
  // datosPersonales = { nombre, apellido, email, edad }
  // ubicacion = { ciudad, pais }
}
```

### 4. Replace Conditional with Polymorphism
**Cuándo:** Switch/if-else basado en tipo

**Antes:**
```javascript
function calcularArea(forma) {
  switch(forma.tipo) {
    case 'circulo':
      return Math.PI * forma.radio ** 2;
    case 'cuadrado':
      return forma.lado ** 2;
    case 'rectangulo':
      return forma.ancho * forma.alto;
  }
}
```

**Después:**
```javascript
class Circulo {
  calcularArea() {
    return Math.PI * this.radio ** 2;
  }
}

class Cuadrado {
  calcularArea() {
    return this.lado ** 2;
  }
}

// Uso
forma.calcularArea();
```

### 5. Decompose Conditional
**Cuándo:** Condicionales complejos

**Antes:**
```javascript
if (fecha < VERANO_INICIO || fecha > VERANO_FIN) {
  cargo = cantidad * precioInvierno + servicioInvierno;
} else {
  cargo = cantidad * precioVerano;
}
```

**Después:**
```javascript
const cargo = esInvierno(fecha)
  ? cargoInvierno(cantidad)
  : cargoVerano(cantidad);

function esInvierno(fecha) {
  return fecha < VERANO_INICIO || fecha > VERANO_FIN;
}
```

## Patrones Modernos JavaScript

### De Callbacks a Async/Await
**Antes:**
```javascript
function obtenerDatos(callback) {
  db.query('SELECT *', (err, result) => {
    if (err) callback(err);
    else callback(null, result);
  });
}
```

**Después:**
```javascript
async function obtenerDatos() {
  return await db.query('SELECT *');
}
```

### De Loops a Métodos de Array
**Antes:**
```javascript
const resultado = [];
for (let i = 0; i < items.length; i++) {
  if (items[i].activo) {
    resultado.push(items[i].nombre);
  }
}
```

**Después:**
```javascript
const resultado = items
  .filter(item => item.activo)
  .map(item => item.nombre);
```

### De var a const/let
**Antes:**
```javascript
var nombre = 'Juan';
var edad = 30;
```

**Después:**
```javascript
const nombre = 'Juan';
let edad = 30;
```

### Destructuring
**Antes:**
```javascript
function saludar(usuario) {
  console.log('Hola ' + usuario.nombre + ' ' + usuario.apellido);
}
```

**Después:**
```javascript
function saludar({ nombre, apellido }) {
  console.log(`Hola ${nombre} ${apellido}`);
}
```

### Optional Chaining y Nullish Coalescing
**Antes:**
```javascript
const ciudad = usuario && usuario.direccion && usuario.direccion.ciudad;
const nombre = usuario.nombre !== null ? usuario.nombre : 'Anónimo';
```

**Después:**
```javascript
const ciudad = usuario?.direccion?.ciudad;
const nombre = usuario.nombre ?? 'Anónimo';
```

## Principios de Diseño

### SOLID

**S - Single Responsibility**
Cada clase/función debe tener una sola razón para cambiar.

**O - Open/Closed**
Abierto para extensión, cerrado para modificación.

**L - Liskov Substitution**
Subclases deben ser sustituibles por sus clases base.

**I - Interface Segregation**
Interfaces específicas mejor que interfaces generales.

**D - Dependency Inversion**
Depender de abstracciones, no de concreciones.

### DRY (Don't Repeat Yourself)
Eliminar duplicación de código.

### KISS (Keep It Simple, Stupid)
La solución más simple que funciona.

### YAGNI (You Aren't Gonna Need It)
No implementar funcionalidad hasta que sea necesaria.

## Plan de Refactorización

### Fase 1: Quick Wins (bajo riesgo, alto impacto)
1. Renombrar variables/funciones confusas
2. Extraer constantes mágicas
3. Eliminar código muerto
4. Formatear código consistentemente

### Fase 2: Mejoras de Estructura
1. Extraer métodos largos
2. Reducir parámetros
3. Introducir objetos de valor
4. Reorganizar módulos

### Fase 3: Rediseño (mayor riesgo)
1. Aplicar patrones de diseño
2. Reestructurar arquitectura
3. Refactorizar jerarquías de clases
4. Desacoplar módulos

## Métricas de Mejora

**Antes de refactorizar:**
- Líneas de código: [número]
- Complejidad ciclomática: [número]
- Duplicación: [porcentaje]
- Nivel de anidación: [número]

**Después de refactorizar:**
- Líneas de código: [número] (↓ X%)
- Complejidad ciclomática: [número] (↓ X%)
- Duplicación: [porcentaje] (↓ X%)
- Nivel de anidación: [número] (↓ X)

## Checklist de Refactorización

- [ ] Tests existentes siguen pasando
- [ ] Código más legible
- [ ] Complejidad reducida
- [ ] Duplicación eliminada
- [ ] Nombres descriptivos
- [ ] Funciones pequeñas y enfocadas
- [ ] Menos acoplamiento
- [ ] Mayor cohesión
- [ ] Documentación actualizada (si es necesaria)
- [ ] Code review realizado

---

**Formato de salida:**

1. Code smells identificados
2. Refactorizaciones sugeridas (priorizadas)
3. Código antes/después para cada refactorización
4. Plan de implementación paso a paso
5. Métricas esperadas de mejora
