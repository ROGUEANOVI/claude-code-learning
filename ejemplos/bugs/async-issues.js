// Bug: Problemas con Async/Await
// Dificultad: ⭐⭐ Medio
//
// Este código tiene bugs relacionados con operaciones asíncronas
// Encuentra los bugs y corrígelos usando Claude Code

/**
 * Simula llamada a API
 */
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, nombre: `Usuario ${userId}` });
      } else {
        reject(new Error('ID inválido'));
      }
    }, 100);
  });
}

/**
 * Simula llamada a base de datos
 */
function fetchUserPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, titulo: 'Post 1', userId },
        { id: 2, titulo: 'Post 2', userId }
      ]);
    }, 100);
  });
}

/**
 * BUG 1: No maneja errores async
 */
async function getUserData(userId) {
  const user = await fetchUser(userId);
  return user;
}

/**
 * BUG 2: No espera la promesa
 */
function getUserName(userId) {
  const user = fetchUser(userId);
  return user.nombre;
}

/**
 * BUG 3: Loop con await (muy lento)
 */
async function getAllUsers(userIds) {
  const users = [];

  for (const id of userIds) {
    const user = await fetchUser(id);
    users.push(user);
  }

  return users;
}

/**
 * BUG 4: Promesa no esperada en forEach
 */
async function processUsers(userIds) {
  const results = [];

  userIds.forEach(async (id) => {
    const user = await fetchUser(id);
    results.push(user);
  });

  return results;
}

/**
 * BUG 5: Race condition en acceso a variable
 */
let sharedCounter = 0;

async function incrementCounter() {
  const currentValue = sharedCounter;
  await new Promise(resolve => setTimeout(resolve, 10));
  sharedCounter = currentValue + 1;
}

/**
 * BUG 6: Error no propagado correctamente
 */
async function fetchUserWithPosts(userId) {
  const user = await fetchUser(userId).catch(err => {
    console.error('Error:', err);
    return null;
  });

  const posts = await fetchUserPosts(userId);

  return { user, posts };
}

/**
 * BUG 7: Promise.all sin manejo de errores parciales
 */
async function fetchMultipleUsers(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  const users = await Promise.all(promises);
  return users;
}

// Ejemplos de uso que demuestran los bugs:
console.log('=== Ejemplos de Uso ===\n');

// Caso 1: Error no manejado
(async () => {
  try {
    const user = await getUserData(-1);  // ID inválido
    console.log('Usuario:', user);
  } catch (error) {
    console.log('Caso 1 - Error capturado:', error.message);
  }
})();

// Caso 2: Promesa no esperada
(() => {
  const nombre = getUserName(1);
  console.log('Caso 2 - Nombre:', nombre);  // Imprimirá [object Promise]
})();

// Caso 3: Loop lento (ejecuta en serie)
(async () => {
  console.time('Loop serial');
  await getAllUsers([1, 2, 3, 4, 5]);
  console.timeEnd('Loop serial');  // ~500ms (100ms * 5)
})();

// Caso 4: forEach con async (no espera)
(async () => {
  const results = await processUsers([1, 2, 3]);
  console.log('Caso 4 - Results length:', results.length);  // Imprimirá 0!
})();

// Caso 5: Race condition
(async () => {
  sharedCounter = 0;
  await Promise.all([
    incrementCounter(),
    incrementCounter(),
    incrementCounter()
  ]);
  console.log('Caso 5 - Counter:', sharedCounter);  // Debería ser 3, pero será 1
})();

// Caso 6: Error silenciado
(async () => {
  const result = await fetchUserWithPosts(-1);
  console.log('Caso 6 - Result:', result);  // user será null, pero no se propagó el error
})();

// Caso 7: Un error rompe todo Promise.all
(async () => {
  try {
    const users = await fetchMultipleUsers([1, 2, -1, 3]);  // -1 lanzará error
    console.log('Caso 7 - Users:', users);
  } catch (error) {
    console.log('Caso 7 - Error, perdimos todos los usuarios:', error.message);
  }
})();

// ============================================================
// SOLUCIÓN (No mires hasta que hayas intentado resolverlo!)
// ============================================================
/*

BUGS ENCONTRADOS Y SOLUCIONES:

1. getUserData() - No tiene try/catch, el error se propaga sin manejo
   Fix: Agregar manejo de errores o dejarlo que se propague intencionalmente con documentación

2. getUserName() - No usa await, retorna Promise en vez del nombre
   Fix: Hacer función async y usar await, o manejar con .then()

3. getAllUsers() - Ejecuta fetchs en serie (lento)
   Fix: Usar Promise.all para paralelizar

4. processUsers() - forEach no funciona con async, no espera las promesas
   Fix: Usar for...of o map con Promise.all

5. incrementCounter() - Race condition, múltiples calls sobrescriben el valor
   Fix: Usar operador atómico o lock/mutex

6. fetchUserWithPosts() - Error capturado pero no propagado
   Fix: Propagar error o manejarlo apropiadamente

7. fetchMultipleUsers() - Un error rompe Promise.all completo
   Fix: Usar Promise.allSettled para manejar errores parciales

CÓDIGO CORREGIDO:

// Fix 1: Documentar que el error se propaga, o agregar manejo
async function getUserData(userId) {
  try {
    const user = await fetchUser(userId);
    return user;
  } catch (error) {
    console.error(`Error obteniendo usuario ${userId}:`, error);
    throw error;  // Re-throw o manejar apropiadamente
  }
}

// Fix 2: Agregar async/await
async function getUserName(userId) {
  const user = await fetchUser(userId);
  return user.nombre;
}

// Fix 3: Paralelizar con Promise.all
async function getAllUsers(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  const users = await Promise.all(promises);
  return users;
}

// Fix 4: Usar for...of o map con Promise.all
async function processUsers(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  const users = await Promise.all(promises);
  return users;
}

// Fix 5: Evitar race condition
let sharedCounter = 0;

async function incrementCounter() {
  await new Promise(resolve => setTimeout(resolve, 10));
  sharedCounter++;  // Operación atómica
}
// Nota: Para concurrencia real, considerar mutex/lock o estructura atómica

// Fix 6: Propagar error correctamente
async function fetchUserWithPosts(userId) {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchUserPosts(userId);
    return { user, posts };
  } catch (error) {
    console.error('Error obteniendo datos del usuario:', error);
    throw error;  // Propagar para que caller decida qué hacer
  }
}

// Fix 7: Usar allSettled para manejar errores parciales
async function fetchMultipleUsers(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  const results = await Promise.allSettled(promises);

  return results
    .filter(result => result.status === 'fulfilled')
    .map(result => result.value);
}

LECCIONES APRENDIDAS:

1. Siempre maneja errores en funciones async
2. No olvides await cuando llamas funciones async
3. Usa Promise.all para paralelizar operaciones independientes
4. forEach NO funciona con async/await, usa for...of o map
5. Cuidado con race conditions en variables compartidas
6. No silencies errores, propágalos o manéjalos apropiadamente
7. Usa Promise.allSettled cuando quieres resultados parciales
8. Mide performance: serial vs paralelo puede hacer gran diferencia

*/
