// Bug: Memory Leaks Sutiles
// Dificultad: ⭐⭐⭐ Difícil
//
// Este código tiene varios memory leaks que pueden pasar desapercibidos
// Encuentra los leaks y corrígelos usando Claude Code

/**
 * BUG 1: Event listeners no removidos
 */
class ComponenteConEvento {
  constructor(elemento) {
    this.elemento = elemento;
    this.contador = 0;

    // Event listener añadido pero nunca removido
    this.elemento.addEventListener('click', () => {
      this.contador++;
      console.log('Contador:', this.contador);
    });
  }

  // Falta método para cleanup!
}

/**
 * BUG 2: Timer no limpiado
 */
class ComponenteConTimer {
  constructor() {
    this.data = new Array(1000000).fill('🔥');  // 1MB de datos

    // Timer que nunca se limpia
    this.intervalo = setInterval(() => {
      console.log('Timer ejecutando...', this.data.length);
    }, 1000);
  }

  // Falta método destroy!
}

/**
 * BUG 3: Closures que retienen referencias
 */
function crearMazo() {
  const datosGrandes = new Array(1000000).fill('📊');  // Datos grandes

  return {
    obtenerTamaño() {
      // Closure retiene TODA la referencia a datosGrandes
      return datosGrandes.length;
    }
  };
}

/**
 * BUG 4: Cache sin límite de tamaño
 */
class CacheSinLimite {
  constructor() {
    this.cache = {};
  }

  set(key, value) {
    // Cache crece infinitamente
    this.cache[key] = value;
  }

  get(key) {
    return this.cache[key];
  }
}

/**
 * BUG 5: Referencias circulares
 */
function crearEstructuraCircular() {
  const obj1 = { nombre: 'Objeto 1' };
  const obj2 = { nombre: 'Objeto 2' };

  // Referencias circulares
  obj1.referencia = obj2;
  obj2.referencia = obj1;

  // En navegadores modernos el GC maneja esto, pero puede causar problemas
  // en sistemas legacy o con serialización
  return obj1;
}

/**
 * BUG 6: Array global que crece indefinidamente
 */
const logGlobal = [];

function registrarEvento(evento) {
  // Array global crece sin límite
  logGlobal.push({
    timestamp: new Date(),
    evento: evento,
    data: new Array(10000).fill('📝')  // Cada log ocupa espacio
  });
}

/**
 * BUG 7: DOM nodes no liberados
 */
class ControladorDOM {
  constructor() {
    this.elementosCreados = [];
  }

  crearElemento() {
    const div = document.createElement('div');
    div.innerHTML = new Array(1000).join('contenido grande ');

    // Guardamos referencia al elemento
    this.elementosCreados.push(div);

    // Aunque el elemento se remueva del DOM, nuestra referencia lo mantiene en memoria
    return div;
  }

  removerElementoDom(elemento) {
    if (elemento.parentNode) {
      elemento.parentNode.removeChild(elemento);
    }
    // BUG: No removemos la referencia de this.elementosCreados!
  }
}

/**
 * BUG 8: Promise chain sin limite
 */
let promiseChain = Promise.resolve();

function agregarTareaAlChain(tarea) {
  // Cada .then() agrega más referencias al chain
  // Si se llama miles de veces, el chain puede crecer indefinidamente
  promiseChain = promiseChain.then(() => {
    return tarea();
  });

  return promiseChain;
}

// Demostración de los leaks:
console.log('=== Ejemplos de Memory Leaks ===\n');

// Caso 1: Event listeners
console.log('Caso 1: Creando componentes con event listeners...');
const divs = [];
for (let i = 0; i < 5; i++) {
  const div = { addEventListener: (e, fn) => fn() };  // Mock DOM element
  new ComponenteConEvento(div);
  // Componentes se crean pero nunca se destruyen adecuadamente
}

// Caso 2: Timers
console.log('Caso 2: Creando componentes con timers...');
const componentes = [];
for (let i = 0; i < 3; i++) {
  componentes.push(new ComponenteConTimer());
  // Timers siguen corriendo incluso si ya no necesitamos los componentes
}

// Caso 3: Closures
console.log('Caso 3: Creando closures que retienen memoria...');
const mazos = [];
for (let i = 0; i < 5; i++) {
  mazos.push(crearMazo());
  // Cada mazo retiene 1MB de datos innecesariamente
}

// Caso 4: Cache sin límite
console.log('Caso 4: Llenando cache sin límite...');
const cache = new CacheSinLimite();
for (let i = 0; i < 1000; i++) {
  cache.set(`key${i}`, new Array(1000).fill(`valor ${i}`));
}

// Caso 5: Referencias circulares
console.log('Caso 5: Creando referencias circulares...');
const objetos = [];
for (let i = 0; i < 10; i++) {
  objetos.push(crearEstructuraCircular());
}

// Caso 6: Array global
console.log('Caso 6: Llenando array global...');
for (let i = 0; i < 100; i++) {
  registrarEvento(`Evento ${i}`);
}
console.log('Log global size:', logGlobal.length);

// ============================================================
// SOLUCIÓN (No mires hasta que hayas intentado resolverlo!)
// ============================================================
/*

BUGS ENCONTRADOS Y SOLUCIONES:

1. ComponenteConEvento - Event listeners no removidos
   Fix: Guardar referencia a función y removerla en destroy()

2. ComponenteConTimer - Timers no limpiados
   Fix: clearInterval() en método destroy()

3. crearMazo() - Closure retiene datos grandes innecesariamente
   Fix: Solo retener lo necesario (length, no array completo)

4. CacheSinLimite - Cache crece sin límite
   Fix: Implementar LRU cache o límite máximo

5. crearEstructuraCircular() - Referencias circulares
   Fix: Evitar circular refs, o romperlas cuando ya no se necesitan

6. logGlobal - Array global sin límite
   Fix: Implementar rotación de logs o límite máximo

7. ControladorDOM - Referencias a DOM nodes no liberadas
   Fix: Remover referencias cuando se remueve del DOM

8. promiseChain - Promise chain crece indefinidamente
   Fix: No encadenar indefinidamente, crear nuevo chain periódicamente

CÓDIGO CORREGIDO:

// Fix 1: Event listeners con cleanup
class ComponenteConEvento {
  constructor(elemento) {
    this.elemento = elemento;
    this.contador = 0;

    // Guardar referencia a la función
    this.handleClick = () => {
      this.contador++;
      console.log('Contador:', this.contador);
    };

    this.elemento.addEventListener('click', this.handleClick);
  }

  destroy() {
    // Limpiar event listener
    this.elemento.removeEventListener('click', this.handleClick);
    this.elemento = null;  // Romper referencia
  }
}

// Fix 2: Timers con cleanup
class ComponenteConTimer {
  constructor() {
    this.data = new Array(1000000).fill('🔥');

    this.intervalo = setInterval(() => {
      console.log('Timer ejecutando...', this.data.length);
    }, 1000);
  }

  destroy() {
    clearInterval(this.intervalo);
    this.intervalo = null;
    this.data = null;  // Ayudar al GC
  }
}

// Fix 3: Closures - solo retener lo necesario
function crearMazo() {
  const datosGrandes = new Array(1000000).fill('📊');
  const tamaño = datosGrandes.length;  // Extraer solo lo necesario

  // datosGrandes puede ser garbage collected
  return {
    obtenerTamaño() {
      return tamaño;  // Solo retiene el número, no el array
    }
  };
}

// Fix 4: LRU Cache con límite
class CacheConLimite {
  constructor(maxSize = 100) {
    this.cache = new Map();  // Map mantiene orden de inserción
    this.maxSize = maxSize;
  }

  set(key, value) {
    // Si existe, remover para re-insertar al final
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    // Si excede límite, remover el más antiguo
    if (this.cache.size > this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
  }

  get(key) {
    if (!this.cache.has(key)) return undefined;

    // Move to end (LRU)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }
}

// Fix 5: Evitar o romper referencias circulares
function crearEstructuraCircular() {
  const obj1 = { nombre: 'Objeto 1' };
  const obj2 = { nombre: 'Objeto 2' };

  obj1.referencia = obj2;
  obj2.referencia = obj1;

  // Proporcionar método para limpiar
  obj1.destroy = () => {
    obj1.referencia = null;
    obj2.referencia = null;
  };

  return obj1;
}

// Fix 6: Array global con rotación
const MAX_LOG_SIZE = 1000;
const logGlobal = [];

function registrarEvento(evento) {
  logGlobal.push({
    timestamp: new Date(),
    evento: evento,
    data: new Array(100).fill('📝')  // Reducido también
  });

  // Mantener solo últimos N eventos
  if (logGlobal.length > MAX_LOG_SIZE) {
    logGlobal.shift();  // Remover el más antiguo
  }
}

// Fix 7: DOM nodes - liberar referencias
class ControladorDOM {
  constructor() {
    this.elementosCreados = new WeakSet();  // WeakSet permite GC
  }

  crearElemento() {
    const div = document.createElement('div');
    div.innerHTML = 'contenido';

    this.elementosCreados.add(div);

    return div;
  }

  removerElementoDom(elemento) {
    if (elemento.parentNode) {
      elemento.parentNode.removeChild(elemento);
    }
    // WeakSet permite que sea garbage collected automáticamente
  }
}

// Fix 8: Promise chain - resetear periódicamente
let promiseChain = Promise.resolve();
let chainLength = 0;
const MAX_CHAIN_LENGTH = 100;

function agregarTareaAlChain(tarea) {
  promiseChain = promiseChain.then(() => tarea());

  chainLength++;

  // Resetear chain periódicamente
  if (chainLength >= MAX_CHAIN_LENGTH) {
    promiseChain = Promise.resolve();
    chainLength = 0;
  }

  return promiseChain;
}

LECCIONES APRENDIDAS:

1. Siempre limpia event listeners en destroy/cleanup
2. Limpia timers (setInterval, setTimeout)
3. Cuidado con closures que retienen datos grandes
4. Implementa límites en caches y arrays que crecen
5. Evita o rompe referencias circulares
6. Libera referencias a DOM nodes cuando no se necesitan
7. Usa WeakMap/WeakSet cuando sea apropiado
8. Monitorea memoria en DevTools para detectar leaks
9. Implementa patrones de cleanup (destroy, dispose, etc.)
10. Considera usar weak references cuando sea apropiado

HERRAMIENTAS PARA DETECTAR LEAKS:

- Chrome DevTools: Memory Profiler
- Node.js: --inspect y heap snapshots
- clinic.js para Node.js
- Buscar por "Detached DOM elements" en Chrome

*/
