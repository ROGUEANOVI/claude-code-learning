// Código Legacy: API con Callbacks (Pre-async/await)
// Refactoriza este código a async/await moderno

const fs = require('fs');
const http = require('http');

// Callback hell example
function obtenerDatosUsuario(userId, callback) {
  fs.readFile(`./users/${userId}.json`, 'utf8', function(err, data) {
    if (err) {
      callback(err, null);
      return;
    }

    var usuario = JSON.parse(data);

    http.get(`http://api.example.com/profile/${userId}`, function(res) {
      var body = '';

      res.on('data', function(chunk) {
        body += chunk;
      });

      res.on('end', function() {
        try {
          var perfil = JSON.parse(body);
          usuario.perfil = perfil;

          fs.readFile(`./posts/${userId}.json`, 'utf8', function(err2, postsData) {
            if (err2) {
              callback(err2, null);
              return;
            }

            var posts = JSON.parse(postsData);
            usuario.posts = posts;

            callback(null, usuario);
          });
        } catch (e) {
          callback(e, null);
        }
      });

      res.on('error', function(err) {
        callback(err, null);
      });
    });
  });
}

// Pyramid of doom
function procesarPedido(pedidoId, callback) {
  validarPedido(pedidoId, function(err, esValido) {
    if (err || !esValido) {
      callback(err || new Error('Pedido inválido'));
    } else {
      verificarInventario(pedidoId, function(err, hayStock) {
        if (err || !hayStock) {
          callback(err || new Error('Sin stock'));
        } else {
          procesarPago(pedidoId, function(err, pagoOk) {
            if (err || !pagoOk) {
              callback(err || new Error('Pago fallido'));
            } else {
              enviarPedido(pedidoId, function(err, tracking) {
                if (err) {
                  callback(err);
                } else {
                  callback(null, { success: true, tracking });
                }
              });
            }
          });
        }
      });
    }
  });
}

// Helpers simulados
function validarPedido(id, cb) {
  setTimeout(() => cb(null, true), 100);
}

function verificarInventario(id, cb) {
  setTimeout(() => cb(null, true), 100);
}

function procesarPago(id, cb) {
  setTimeout(() => cb(null, true), 100);
}

function enviarPedido(id, cb) {
  setTimeout(() => cb(null, 'TRACK123'), 100);
}

/* REFACTORIZACIÓN SUGERIDA:

const fs = require('fs').promises;
const fetch = require('node-fetch');

async function obtenerDatosUsuario(userId) {
  const [userData, perfilData, postsData] = await Promise.all([
    fs.readFile(`./users/${userId}.json`, 'utf8'),
    fetch(`http://api.example.com/profile/${userId}`).then(r => r.json()),
    fs.readFile(`./posts/${userId}.json`, 'utf8')
  ]);

  const usuario = JSON.parse(userData);
  usuario.perfil = perfilData;
  usuario.posts = JSON.parse(postsData);

  return usuario;
}

async function procesarPedido(pedidoId) {
  const esValido = await validarPedido(pedidoId);
  if (!esValido) throw new Error('Pedido inválido');

  const hayStock = await verificarInventario(pedidoId);
  if (!hayStock) throw new Error('Sin stock');

  const pagoOk = await procesarPago(pedidoId);
  if (!pagoOk) throw new Error('Pago fallido');

  const tracking = await enviarPedido(pedidoId);

  return { success: true, tracking };
}

*/
