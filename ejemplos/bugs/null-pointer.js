// Bug: Null/Undefined Errors
// Dificultad: ⭐ Fácil
//
// Este código tiene bugs relacionados con valores null/undefined
// Encuentra los bugs y corrígelos usando Claude Code

/**
 * Obtiene el nombre completo de un usuario
 */
function getNombreCompleto(usuario) {
  return usuario.nombre + ' ' + usuario.apellido;
}

/**
 * Calcula el precio total con descuento
 */
function calcularPrecioConDescuento(producto) {
  const precio = producto.precio;
  const descuento = producto.descuento.porcentaje;
  return precio - (precio * descuento / 100);
}

/**
 * Obtiene la ciudad de un usuario
 */
function getCiudad(usuario) {
  return usuario.direccion.ciudad.toUpperCase();
}

/**
 * Procesa lista de usuarios
 */
function procesarUsuarios(usuarios) {
  const nombresCompletos = [];

  for (let i = 0; i <= usuarios.length; i++) {
    const usuario = usuarios[i];
    nombresCompletos.push(getNombreCompleto(usuario));
  }

  return nombresCompletos;
}

/**
 * Obtiene el primer elemento de un array
 */
function getPrimerElemento(arr) {
  return arr[0].valor;
}

/**
 * Configura usuario con valores por defecto
 */
function configurarUsuario(config) {
  return {
    nombre: config.nombre,
    edad: config.edad || 18,
    premium: config.premium,  // debe ser false por defecto
    creditos: config.creditos || 0
  };
}

// Ejemplos de uso que fallarán:
console.log('=== Ejemplos de Uso ===\n');

try {
  // Caso 1: Usuario sin apellido
  const usuario1 = { nombre: 'Juan' };
  console.log('Usuario 1:', getNombreCompleto(usuario1));
} catch (error) {
  console.log('Error caso 1:', error.message);
}

try {
  // Caso 2: Producto sin descuento
  const producto1 = { precio: 100 };
  console.log('Precio 1:', calcularPrecioConDescuento(producto1));
} catch (error) {
  console.log('Error caso 2:', error.message);
}

try {
  // Caso 3: Usuario sin dirección
  const usuario2 = { nombre: 'Ana', apellido: 'García' };
  console.log('Ciudad:', getCiudad(usuario2));
} catch (error) {
  console.log('Error caso 3:', error.message);
}

try {
  // Caso 4: Array de usuarios
  const usuarios = [
    { nombre: 'Pedro', apellido: 'López' },
    { nombre: 'María', apellido: 'Martínez' }
  ];
  console.log('Usuarios:', procesarUsuarios(usuarios));
} catch (error) {
  console.log('Error caso 4:', error.message);
}

try {
  // Caso 5: Array vacío
  const items = [];
  console.log('Primer item:', getPrimerElemento(items));
} catch (error) {
  console.log('Error caso 5:', error.message);
}

try {
  // Caso 6: Config con premium = false
  const config = { nombre: 'Test', edad: 25, premium: false };
  console.log('Usuario config:', configurarUsuario(config));
} catch (error) {
  console.log('Error caso 6:', error.message);
}

// ============================================================
// SOLUCIÓN (No mires hasta que hayas intentado resolverlo!)
// ============================================================
/*

BUGS ENCONTRADOS:

1. getNombreCompleto() - No valida si apellido existe
   Fix: usar optional chaining o validación

2. calcularPrecioConDescuento() - Accede a producto.descuento.porcentaje sin validar
   Fix: validar que descuento exista

3. getCiudad() - Chain de acceso sin validación
   Fix: usar optional chaining o validaciones

4. procesarUsuarios() - Off-by-one error (i <= usuarios.length debería ser i < usuarios.length)
   Fix: cambiar condición del loop

5. getPrimerElemento() - No valida si array está vacío o elemento tiene 'valor'
   Fix: validar array y propiedad

6. configurarUsuario() - || operator considera false como falsy
   Fix: usar ?? (nullish coalescing) en vez de ||

CÓDIGO CORREGIDO:

function getNombreCompleto(usuario) {
  const nombre = usuario?.nombre ?? '';
  const apellido = usuario?.apellido ?? '';
  return `${nombre} ${apellido}`.trim();
}

function calcularPrecioConDescuento(producto) {
  const precio = producto?.precio ?? 0;
  const descuento = producto?.descuento?.porcentaje ?? 0;
  return precio - (precio * descuento / 100);
}

function getCiudad(usuario) {
  return usuario?.direccion?.ciudad?.toUpperCase() ?? 'CIUDAD DESCONOCIDA';
}

function procesarUsuarios(usuarios) {
  if (!Array.isArray(usuarios)) return [];

  const nombresCompletos = [];
  for (let i = 0; i < usuarios.length; i++) {  // Cambio: i < en vez de i <=
    const usuario = usuarios[i];
    nombresCompletos.push(getNombreCompleto(usuario));
  }
  return nombresCompletos;
}

function getPrimerElemento(arr) {
  if (!arr || arr.length === 0) return null;
  return arr[0]?.valor ?? null;
}

function configurarUsuario(config) {
  return {
    nombre: config?.nombre ?? 'Anónimo',
    edad: config?.edad ?? 18,
    premium: config?.premium ?? false,  // Usa ?? en vez de ||
    creditos: config?.creditos ?? 0
  };
}

LECCIONES APRENDIDAS:

1. Siempre valida que las propiedades existan antes de accederlas
2. Usa optional chaining (?.) para acceso seguro
3. Usa nullish coalescing (??) en vez de || para valores booleanos/0
4. Cuidado con off-by-one errors en loops
5. Valida arrays antes de acceder a elementos
6. Considera edge cases: null, undefined, arrays vacíos, etc.

*/
