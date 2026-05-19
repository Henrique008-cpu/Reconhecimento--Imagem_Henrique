// app.js — TaskFlow: Gerenciador de Tarefas
// Toda persistência via localStorage, sem backend.

document.addEventListener('DOMContentLoaded', () => {

  // ─── DB Simulation ──────────────────────────────────────────────────────────
  const DB = {
    get users() { return JSON.parse(localStorage.getItem('users') || '[]'); },
    set users(v) { localStorage.setItem('users', JSON.stringify(v)); },
    get todos() { return JSON.parse(localStorage.getItem('todos') || '[]'); },
    set todos(v) { localStorage.setItem('todos', JSON.stringify(v)); },
    get currentUser() { return JSON.parse(localStorage.getItem('currentUser') || 'null'); },
    set currentUser(v) {
      if (v) localStorage.setItem('currentUser', JSON.stringify(v));
      else localStorage.removeItem('currentUser');
    },
  };

  // Inicializa arrays se ainda não existirem
  if (!localStorage.getItem('users')) DB.users = [];
  if (!localStorage.getItem('todos')) DB.todos = [];

  // ─── Navegação entre telas ───────────────────────────────────────────────────
  const screens = {
    login: document.getElementById('screen-login'),
    register: document.getElementById('screen-register'),
    dashboard: document.getElementById('screen-dashboard'),
  };

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  // ─── Helpers de validação ────────────────────────────────────────────────────
  function clearErrors(...ids) {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('show');
    });
  }

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    if (msg) el.textContent = msg;
    el.classList.add('show');
  }

  function showAlert(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 4000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ─── AUTH: LOGIN ─────────────────────────────────────────────────────────────
  document.getElementById('form-login').addEventListener('submit', e => {
    e.preventDefault();
    clearErrors('login-email-err', 'login-pass-err', 'login-alert');

    const email = document.getElementById('login-email').value.trim();
    const pass  = document.getElementById('login-pass').value.trim();
    let valid = true;

    if (!email) { showError('login-email-err', 'O e-mail é obrigatório.'); valid = false; }
    if (!pass)  { showError('login-pass-err', 'A senha é obrigatória.'); valid = false; }
    if (!valid) return;

    const user = DB.users.find(u => u.email === email && u.password === pass);
    if (!user) {
      showAlert('login-alert', 'E-mail não cadastrado ou senha incorreta.');
      return;
    }

    DB.currentUser = { id: user.id, name: user.name, email: user.email };
    document.getElementById('login-email').value = '';
    document.getElementById('login-pass').value = '';
    enterDashboard();
  });

  // ─── AUTH: CADASTRO ──────────────────────────────────────────────────────────
  document.getElementById('form-register').addEventListener('submit', e => {
    e.preventDefault();
    clearErrors('reg-name-err', 'reg-email-err', 'reg-pass-err', 'reg-alert');

    const name  = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass  = document.getElementById('reg-pass').value.trim();
    let valid = true;

    if (!name)                    { showError('reg-name-err', 'O nome é obrigatório.'); valid = false; }
    if (!isValidEmail(email))     { showError('reg-email-err', 'Informe um e-mail válido.'); valid = false; }
    if (pass.length < 6)          { showError('reg-pass-err', 'A senha deve ter ao menos 6 caracteres.'); valid = false; }
    if (!valid) return;

    const users = DB.users;
    if (users.find(u => u.email === email)) {
      showError('reg-email-err', 'Este e-mail já está em uso.');
      return;
    }

    const newUser = { id: Date.now().toString(), name, email, password: pass };
    DB.users = [...users, newUser];
    DB.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email };

    document.getElementById('reg-name').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-pass').value = '';
    enterDashboard();
  });

  // ─── AUTH: LOGOUT ────────────────────────────────────────────────────────────
  document.getElementById('btn-logout').addEventListener('click', () => {
    DB.currentUser = null;
    showScreen('login');
  });

  // ─── Navegação Login ↔ Cadastro ──────────────────────────────────────────────
  document.getElementById('go-register').addEventListener('click', () => {
    clearErrors('login-email-err', 'login-pass-err', 'login-alert');
    showScreen('register');
  });
  document.getElementById('go-login').addEventListener('click', () => {
    clearErrors('reg-name-err', 'reg-email-err', 'reg-pass-err', 'reg-alert');
    showScreen('login');
  });

  // ─── DASHBOARD: Inicialização ────────────────────────────────────────────────
  function enterDashboard() {
    const user = DB.currentUser;
    document.getElementById('greeting-name').textContent = user.name;
    renderTodos();
    showScreen('dashboard');
  }

  // ─── TODOS: Adicionar ────────────────────────────────────────────────────────
  document.getElementById('form-todo').addEventListener('submit', e => {
    e.preventDefault();
    clearErrors('todo-title-err');

    const title = document.getElementById('todo-title').value.trim();
    const type  = document.getElementById('todo-type').value;
    const desc  = document.getElementById('todo-desc').value.trim();

    if (!title) { showError('todo-title-err', 'O título é obrigatório.'); return; }

    const user = DB.currentUser;
    const newTodo = {
      id: Date.now().toString(),
      userId: user.email,
      title,
      type,
      description: desc,
      done: false,
    };

    DB.todos = [...DB.todos, newTodo];

    document.getElementById('todo-title').value = '';
    document.getElementById('todo-type').value = 'Trabalho';
    document.getElementById('todo-desc').value = '';

    renderTodos();
  });

  // ─── TODOS: Concluir tarefa ───────────────────────────────────────────────────
  function completeTodo(id) {
    const todos = DB.todos.map(t => t.id === id ? { ...t, done: true } : t);
    DB.todos = todos;
    renderTodos();
  }

  // ─── TODOS: Renderização ─────────────────────────────────────────────────────
  function getBadge(type) {
    const map = {
      'Trabalho': { cls: 'badge-work',     icon: '💼' },
      'Pessoal':  { cls: 'badge-personal', icon: '🏠' },
      'Estudos':  { cls: 'badge-study',    icon: '📚' },
    };
    return map[type] || { cls: 'badge-work', icon: '📌' };
  }

  function renderTodos() {
    const user  = DB.currentUser;
    const list  = document.getElementById('todo-list');
    const count = document.getElementById('task-count');
    const all   = DB.todos.filter(t => t.userId === user.email);

    // Pendentes primeiro, concluídas no final
    const sorted = [
      ...all.filter(t => !t.done),
      ...all.filter(t => t.done),
    ];

    count.textContent = `${all.length} ${all.length === 1 ? 'tarefa' : 'tarefas'}`;

    if (sorted.length === 0) {
      list.innerHTML = `
        <div class="glass rounded-2xl p-10 text-center text-slate-400 flex flex-col items-center gap-3">
          <span class="text-4xl">📋</span>
          <p class="text-base">Nenhuma tarefa cadastrada ainda.</p>
          <p class="text-sm text-slate-500">Use o formulário acima para adicionar sua primeira tarefa.</p>
        </div>`;
      return;
    }

    list.innerHTML = sorted.map(todo => {
      const badge = getBadge(todo.type);
      const descHtml = todo.description
        ? `<p class="text-sm text-slate-400 mt-1 leading-relaxed">${escapeHtml(todo.description)}</p>`
        : '';
      const btnHtml = todo.done
        ? `<span class="text-xs text-emerald-400 font-semibold flex items-center gap-1"><span>✔</span> Concluída</span>`
        : `<button onclick="App.complete('${todo.id}')"
             class="text-xs px-3 py-1.5 rounded-lg border border-sky-500/40 text-sky-400
                    hover:bg-sky-500/15 transition-all font-medium">
             Concluir
           </button>`;

      return `
        <div class="glass rounded-xl p-5 task-card ${todo.done ? 'done' : ''}">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="badge ${badge.cls}">${badge.icon} ${todo.type}</span>
              </div>
              <p class="font-medium text-white task-title truncate">${escapeHtml(todo.title)}</p>
              ${descHtml}
            </div>
            <div class="flex-shrink-0 pt-1">
              ${btnHtml}
            </div>
          </div>
        </div>`;
    }).join('');
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ─── API pública (chamada por onclick inline) ────────────────────────────────
  window.App = { complete: completeTodo };

  // ─── Bootstrap: verifica sessão ativa ───────────────────────────────────────
  if (DB.currentUser) {
    enterDashboard();
  } else {
    showScreen('login');
  }
});
