// Código Legacy: jQuery Spaghetti
// Refactoriza a JavaScript moderno sin jQuery

$(document).ready(function() {
  // Global variables everywhere
  var userData = null;
  var currentPage = 1;
  var isLoading = false;

  // Mixed concerns
  $('#loginBtn').click(function() {
    var username = $('#username').val();
    var password = $('#password').val();

    if (username == '' || password == '') {
      alert('Por favor complete todos los campos');
      return;
    }

    $.ajax({
      url: '/api/login',
      type: 'POST',
      data: { username: username, password: password },
      success: function(data) {
        userData = data;
        $('#loginForm').hide();
        $('#dashboard').show();
        loadDashboard();
      },
      error: function(xhr) {
        alert('Error: ' + xhr.responseText);
      }
    });
  });

  function loadDashboard() {
    $.get('/api/dashboard', function(data) {
      var html = '';
      for (var i = 0; i < data.items.length; i++) {
        html += '<div class="item">';
        html += '<h3>' + data.items[i].title + '</h3>';
        html += '<p>' + data.items[i].description + '</p>';
        html += '</div>';
      }
      $('#dashboardContent').html(html);

      // Event delegation missing
      $('.item').click(function() {
        var title = $(this).find('h3').text();
        alert('Clicked: ' + title);
      });
    });
  }

  // Repetitive code
  $('#saveBtn').click(function() {
    var name = $('#name').val();
    var email = $('#email').val();

    $.ajax({
      url: '/api/save',
      type: 'POST',
      data: { name: name, email: email },
      success: function() {
        alert('Guardado!');
      }
    });
  });

  $('#deleteBtn').click(function() {
    var id = $('#itemId').val();

    $.ajax({
      url: '/api/delete',
      type: 'POST',
      data: { id: id },
      success: function() {
        alert('Eliminado!');
      }
    });
  });
});

/* REFACTORIZACIÓN SUGERIDA:

class Dashboard {
  constructor() {
    this.userData = null;
    this.currentPage = 1;
    this.isLoading = false;
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('loginBtn')?.addEventListener('click', () => this.handleLogin());
    document.getElementById('saveBtn')?.addEventListener('click', () => this.handleSave());

    // Event delegation
    document.getElementById('dashboardContent')?.addEventListener('click', (e) => {
      const item = e.target.closest('.item');
      if (item) this.handleItemClick(item);
    });
  }

  async handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!this.validateLogin(username, password)) {
      this.showError('Por favor complete todos los campos');
      return;
    }

    try {
      this.userData = await this.api('/api/login', { username, password });
      this.showDashboard();
      await this.loadDashboard();
    } catch (error) {
      this.showError(error.message);
    }
  }

  async loadDashboard() {
    const data = await this.api('/api/dashboard');

    const html = data.items
      .map(item => `
        <div class="item">
          <h3>${this.escapeHtml(item.title)}</h3>
          <p>${this.escapeHtml(item.description)}</p>
        </div>
      `)
      .join('');

    document.getElementById('dashboardContent').innerHTML = html;
  }

  async api(url, data = null) {
    const options = {
      method: data ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json' }
    };

    if (data) options.body = JSON.stringify(data);

    const response = await fetch(url, options);
    if (!response.ok) throw new Error(await response.text());

    return response.json();
  }

  validateLogin(username, password) {
    return username && password;
  }

  showError(message) {
    // Better error UI instead of alert
    console.error(message);
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  showDashboard() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
  }
}

// Initialize
new Dashboard();

*/
