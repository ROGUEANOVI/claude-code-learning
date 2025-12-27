// Bug: Race Conditions
// Dificultad: ⭐⭐⭐⭐ Muy Difícil
//
// Este código tiene race conditions sutiles que pueden causar bugs intermitentes
// Son especialmente difíciles porque no siempre se reproducen

/**
 * BUG 1: Counter compartido sin sincronización
 */
let globalCounter = 0;

async function incrementarContador() {
  // Race condition: lee-modifica-escribe no es atómico
  const temp = globalCounter;
  await new Promise(resolve => setTimeout(resolve, 1));  // Simula I/O
  globalCounter = temp + 1;
}

/**
 * BUG 2: Check-then-act sin atomicidad
 */
const cache = new Map();

async function obtenerOCrear(key, factoryFn) {
  // Race condition: entre el check y el set, otro proceso puede crear el mismo item
  if (!cache.has(key)) {
    const value = await factoryFn();  // Operación costosa
    cache.set(key, value);
  }

  return cache.get(key);
}

/**
 * BUG 3: Estado compartido en clase
 */
class ProcesadorDatos {
  constructor() {
    this.procesando = false;
    this.datos = [];
  }

  async procesarBatch(nuevosDatos) {
    // Race condition: múltiples llamadas pueden ver procesando=false
    if (this.procesando) {
      return;
    }

    this.procesando = true;

    this.datos.push(...nuevosDatos);
    await this.procesarTodo();

    this.procesando = false;
  }

  async procesarTodo() {
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log('Procesados:', this.datos.length, 'items');
  }
}

/**
 * BUG 4: Modificación concurrente de array
 */
const tareas = [];

async function agregarYProcesar(tarea) {
  // Race condition: múltiples pushes concurrentes
  tareas.push(tarea);

  // Procesar todas
  for (const t of tareas) {
    await t();
  }

  // Race condition: múltiples clear concurrentes
  tareas.length = 0;
}

/**
 * BUG 5: Double-checked locking incorrecta
 */
let instanciaSingleton = null;
let creandoInstancia = false;

async function getSingleton() {
  // Double-checked locking sin locks apropiados
  if (!instanciaSingleton) {
    if (!creandoInstancia) {
      creandoInstancia = true;

      // Operación costosa
      await new Promise(resolve => setTimeout(resolve, 100));
      instanciaSingleton = { id: Math.random() };

      creandoInstancia = false;
    }
  }

  return instanciaSingleton;
}

/**
 * BUG 6: Race en file operations
 */
const fs = require('fs').promises;

async function actualizarContadorEnArchivo(archivo) {
  // Race condition: read-modify-write no es atómico
  const contenido = await fs.readFile(archivo, 'utf-8');
  const contador = parseInt(contenido) + 1;
  await fs.writeFile(archivo, contador.toString());

  return contador;
}

/**
 * BUG 7: Event emitter con estado
 */
const EventEmitter = require('events');

class WorkerPool extends EventEmitter {
  constructor(maxWorkers = 3) {
    super();
    this.maxWorkers = maxWorkers;
    this.activeWorkers = 0;
    this.queue = [];
  }

  async ejecutar(tarea) {
    // Race condition: check y increment no son atómicos
    if (this.activeWorkers >= this.maxWorkers) {
      this.queue.push(tarea);
      return;
    }

    this.activeWorkers++;

    try {
      await tarea();
    } finally {
      this.activeWorkers--;

      // Race condition: otro worker podría estar decrementando también
      if (this.queue.length > 0) {
        const nextTarea = this.queue.shift();
        this.ejecutar(nextTarea);  // No await!
      }
    }
  }
}

// Demostración de race conditions:
console.log('=== Ejemplos de Race Conditions ===\n');

// Caso 1: Counter - debería ser 10, pero será menor
(async () => {
  globalCounter = 0;
  const promises = [];

  for (let i = 0; i < 10; i++) {
    promises.push(incrementarContador());
  }

  await Promise.all(promises);
  console.log('Caso 1 - Counter (debería ser 10):', globalCounter);
})();

// Caso 2: Cache - puede crear item múltiples veces
(async () => {
  cache.clear();
  let creaciones = 0;

  const factory = async () => {
    creaciones++;
    await new Promise(resolve => setTimeout(resolve, 10));
    return { valor: creaciones };
  };

  const promises = [];
  for (let i = 0; i < 5; i++) {
    promises.push(obtenerOCrear('key1', factory));
  }

  const resultados = await Promise.all(promises);
  console.log('Caso 2 - Creaciones (debería ser 1):', creaciones);
})();

// Caso 3: ProcesadorDatos - puede procesar dos veces
(async () => {
  const procesador = new ProcesadorDatos();

  await Promise.all([
    procesador.procesarBatch([1, 2, 3]),
    procesador.procesarBatch([4, 5, 6])
  ]);
  // Puede imprimir números incorrectos
})();

// Caso 4: Array compartido
(async () => {
  const tarea = async () => {
    await new Promise(resolve => setTimeout(resolve, 1));
  };

  await Promise.all([
    agregarYProcesar(tarea),
    agregarYProcesar(tarea),
    agregarYProcesar(tarea)
  ]);
})();

// Caso 5: Singleton - puede crear múltiples instancias
(async () => {
  instanciaSingleton = null;

  const instancias = await Promise.all([
    getSingleton(),
    getSingleton(),
    getSingleton()
  ]);

  const ids = instancias.map(i => i.id);
  const unique = new Set(ids);
  console.log('Caso 5 - Instancias únicas (debería ser 1):', unique.size);
})();

// ============================================================
// SOLUCIÓN (No mires hasta que hayas intentado resolverlo!)
// ============================================================
/*

BUGS ENCONTRADOS Y SOLUCIONES:

1. Counter compartido - Read-modify-write no atómico
   Fix: Usar operadores atómicos o mutex

2. obtenerOCrear() - Check-then-act no atómico
   Fix: Usar promesa compartida o lock

3. ProcesadorDatos - Flag booleano no suficiente
   Fix: Usar queue y procesar secuencialmente

4. agregarYProcesar() - Modificación concurrente de array
   Fix: Sincronizar acceso o usar estructura thread-safe

5. getSingleton() - Double-checked locking incorrecta
   Fix: Usar inicialización única garantizada

6. actualizarContadorEnArchivo() - File operations no atómicas
   Fix: Usar file locking o operaciones atómicas

7. WorkerPool - Estado compartido sin sincronización
   Fix: Sincronizar acceso a activeWorkers y queue

CÓDIGO CORREGIDO:

// Fix 1: Mutex simple para JavaScript
class Mutex {
  constructor() {
    this._queue = [];
    this._locked = false;
  }

  async lock() {
    if (!this._locked) {
      this._locked = true;
      return;
    }

    return new Promise(resolve => {
      this._queue.push(resolve);
    });
  }

  unlock() {
    if (this._queue.length > 0) {
      const resolve = this._queue.shift();
      resolve();
    } else {
      this._locked = false;
    }
  }
}

// Uso del mutex
let globalCounter = 0;
const counterMutex = new Mutex();

async function incrementarContador() {
  await counterMutex.lock();
  try {
    const temp = globalCounter;
    await new Promise(resolve => setTimeout(resolve, 1));
    globalCounter = temp + 1;
  } finally {
    counterMutex.unlock();
  }
}

// Fix 2: Cache con promesa compartida
const cache = new Map();
const pendingPromises = new Map();

async function obtenerOCrear(key, factoryFn) {
  // Si ya está en cache, retornar
  if (cache.has(key)) {
    return cache.get(key);
  }

  // Si hay una creación en progreso, esperar a ella
  if (pendingPromises.has(key)) {
    return await pendingPromises.get(key);
  }

  // Crear nueva promesa y guardarla
  const promise = (async () => {
    try {
      const value = await factoryFn();
      cache.set(key, value);
      return value;
    } finally {
      pendingPromises.delete(key);
    }
  })();

  pendingPromises.set(key, promise);
  return await promise;
}

// Fix 3: ProcesadorDatos con queue
class ProcesadorDatos {
  constructor() {
    this.queue = [];
    this.procesando = false;
  }

  async procesarBatch(nuevosDatos) {
    // Agregar a queue
    this.queue.push(...nuevosDatos);

    // Si ya está procesando, retornar
    if (this.procesando) {
      return;
    }

    // Procesar todo en queue
    this.procesando = true;

    try {
      while (this.queue.length > 0) {
        const batch = this.queue.splice(0);  // Tomar todo
        await this.procesarTodo(batch);
      }
    } finally {
      this.procesando = false;
    }
  }

  async procesarTodo(datos) {
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log('Procesados:', datos.length, 'items');
  }
}

// Fix 4: Lock para array compartido
const tareas = [];
const tareasMutex = new Mutex();

async function agregarYProcesar(tarea) {
  await tareasMutex.lock();
  try {
    tareas.push(tarea);

    // Procesar todas
    for (const t of tareas) {
      await t();
    }

    tareas.length = 0;
  } finally {
    tareasMutex.unlock();
  }
}

// Fix 5: Singleton con inicialización única
let instanciaSingleton = null;
let singletonPromise = null;

async function getSingleton() {
  if (instanciaSingleton) {
    return instanciaSingleton;
  }

  if (!singletonPromise) {
    singletonPromise = (async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      instanciaSingleton = { id: Math.random() };
      return instanciaSingleton;
    })();
  }

  return await singletonPromise;
}

// Fix 6: File locking (requiere librería external)
// Opción 1: Usar librería como 'proper-lockfile'
const lockfile = require('proper-lockfile');

async function actualizarContadorEnArchivo(archivo) {
  const release = await lockfile.lock(archivo);

  try {
    const contenido = await fs.readFile(archivo, 'utf-8');
    const contador = parseInt(contenido) + 1;
    await fs.writeFile(archivo, contador.toString());
    return contador;
  } finally {
    await release();
  }
}

// Opción 2: Operaciones atómicas con rename
async function actualizarContadorAtomico(archivo) {
  const tempFile = `${archivo}.tmp`;

  // Lock con exclusive write
  const contenido = await fs.readFile(archivo, 'utf-8');
  const contador = parseInt(contenido) + 1;

  await fs.writeFile(tempFile, contador.toString());
  await fs.rename(tempFile, archivo);  // Rename es atómico en muchos FS

  return contador;
}

// Fix 7: WorkerPool sincronizado
class WorkerPool extends EventEmitter {
  constructor(maxWorkers = 3) {
    super();
    this.maxWorkers = maxWorkers;
    this.activeWorkers = 0;
    this.queue = [];
    this.mutex = new Mutex();
  }

  async ejecutar(tarea) {
    await this.mutex.lock();

    try {
      if (this.activeWorkers >= this.maxWorkers) {
        this.queue.push(tarea);
        return;
      }

      this.activeWorkers++;
    } finally {
      this.mutex.unlock();
    }

    try {
      await tarea();
    } finally {
      await this.procesarSiguiente();
    }
  }

  async procesarSiguiente() {
    await this.mutex.lock();

    try {
      this.activeWorkers--;

      if (this.queue.length > 0) {
        const nextTarea = this.queue.shift();
        this.activeWorkers++;

        // Ejecutar en background
        setImmediate(async () => {
          try {
            await nextTarea();
          } finally {
            await this.procesarSiguiente();
          }
        });
      }
    } finally {
      this.mutex.unlock();
    }
  }
}

LECCIONES APRENDIDAS:

1. Race conditions son bugs difíciles de detectar y reproducir
2. Operaciones read-modify-write deben ser atómicas
3. Check-then-act sin atomicidad causa races
4. Múltiples threads/procesos requieren sincronización
5. Usa mutex/locks cuando necesites atomicidad
6. En Node.js, async no significa thread-safe
7. File operations necesitan locking explícito
8. Cuidado con flags booleanos para control de flujo
9. Usa queues para serializar operaciones
10. Prueba con alta concurrencia para detectar races

HERRAMIENTAS ÚTILES:

- Stress testing con múltiples workers
- Node.js cluster module para testing
- Thread sanitizers (en otros lenguajes)
- Logging detallado para debugging
- Prometheus/métricas para detectar comportamiento anormal

PATRONES ÚTILES:

- Mutex/Lock para exclusión mutua
- Semaphore para limitar concurrencia
- Queue para serialización
- Promise memoization para deduplicación
- Atomic operations cuando sea posible

*/
