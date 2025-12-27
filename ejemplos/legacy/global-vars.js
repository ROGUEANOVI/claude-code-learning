// Código Legacy: Variables Globales Excesivas
// Refactoriza eliminando globals y usando módulos

// PROBLEMAS: Todas estas variables contaminan el scope global
var config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

var currentUser = null;
var userPermissions = [];
var activeSession = null;

var cache = {};
var requestQueue = [];
var isProcessing = false;

var CONSTANT_A = 100;
var CONSTANT_B = 200;
var MAX_RETRIES = 3;

// Funciones que dependen de globals
function login(username, password) {
  currentUser = { username, password };
  activeSession = Date.now();
  fetchPermissions(username);
}

function fetchPermissions(username) {
  if (cache[username]) {
    userPermissions = cache[username];
    return;
  }

  // Fetch and update globals
  userPermissions = ['read', 'write'];
  cache[username] = userPermissions;
}

function hasPermission(perm) {
  return userPermissions.includes(perm);
}

function addToQueue(request) {
  requestQueue.push(request);

  if (!isProcessing) {
    processQueue();
  }
}

function processQueue() {
  if (requestQueue.length === 0) {
    isProcessing = false;
    return;
  }

  isProcessing = true;
  var request = requestQueue.shift();

  // Process...
  setTimeout(processQueue, 100);
}

function calculate() {
  return CONSTANT_A * CONSTANT_B;
}

/* REFACTORIZACIÓN SUGERIDA:

// config.js
export const CONFIG = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
  maxRetries: 3
};

// constants.js
export const CONSTANT_A = 100;
export const CONSTANT_B = 200;

// auth.js
class AuthManager {
  constructor() {
    this.currentUser = null;
    this.activeSession = null;
    this.permissionsCache = new Map();
  }

  login(username, password) {
    this.currentUser = { username, password };
    this.activeSession = Date.now();
    return this.fetchPermissions(username);
  }

  async fetchPermissions(username) {
    if (this.permissionsCache.has(username)) {
      return this.permissionsCache.get(username);
    }

    const permissions = await this.fetchFromApi(username);
    this.permissionsCache.set(username, permissions);
    return permissions;
  }

  hasPermission(perm) {
    const permissions = this.permissionsCache.get(this.currentUser?.username) || [];
    return permissions.includes(perm);
  }
}

// requestQueue.js
class RequestQueue {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }

  add(request) {
    this.queue.push(request);

    if (!this.isProcessing) {
      this.process();
    }
  }

  async process() {
    if (this.queue.length === 0) {
      this.isProcessing = false;
      return;
    }

    this.isProcessing = true;
    const request = this.queue.shift();

    await this.executeRequest(request);
    this.process();
  }
}

// calculator.js
import { CONSTANT_A, CONSTANT_B } from './constants.js';

export function calculate() {
  return CONSTANT_A * CONSTANT_B;
}

// main.js
import { AuthManager } from './auth.js';
import { RequestQueue } from './requestQueue.js';
import { calculate } from './calculator.js';

const auth = new AuthManager();
const queue = new RequestQueue();

// Uso
await auth.login('user', 'pass');
if (auth.hasPermission('write')) {
  queue.add(someRequest);
}

*/
