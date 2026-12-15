document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. THEME TOGGLE (Challenge: Light/Dark Mode)
     ========================================= */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('dashboard_theme');

  function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    themeToggleBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('dashboard_theme', isDark ? 'dark' : 'light');
  }

  applyTheme(savedTheme === 'dark');

  themeToggleBtn.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
  });

  /* =========================================
     2. GREETING & CLOCK (Challenge: Custom Name)
     ========================================= */
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('date');
  const greetingTextEl = document.getElementById('greeting-text');
  const editNameBtn = document.getElementById('edit-name-btn');
  const nameForm = document.getElementById('name-form');
  const nameInput = document.getElementById('name-input');
  const cancelNameBtn = document.getElementById('cancel-name-btn');

  let userName = localStorage.getItem('dashboard_name') || '';

  function updateClockAndGreeting() {
    const now = new Date();

    // Format Time (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}:${seconds}`;

    // Format Date
    const dateOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    dateEl.textContent = now.toLocaleDateString('en-US', dateOptions);

    // Greeting based on hour
    const hour = now.getHours();
    let greeting = 'Good Evening';
    if (hour >= 5 && hour < 12) {
      greeting = 'Good Morning';
    } else if (hour >= 12 && hour < 17) {
      greeting = 'Good Afternoon';
    }

    greetingTextEl.textContent = userName ? `${greeting}, ${userName}` : greeting;
  }

  updateClockAndGreeting();
  setInterval(updateClockAndGreeting, 1000);

  editNameBtn.addEventListener('click', () => {
    nameInput.value = userName;
    nameForm.classList.remove('hidden');
    nameInput.focus();
  });

  cancelNameBtn.addEventListener('click', () => {
    nameForm.classList.add('hidden');
  });

  nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userName = nameInput.value.trim();
    localStorage.setItem('dashboard_name', userName);
    nameForm.classList.add('hidden');
    updateClockAndGreeting();
  });

  /* =========================================
     3. FOCUS TIMER (25 Minutes)
     ========================================= */
  const DEFAULT_SECONDS = 25 * 60;
  let remainingSeconds = DEFAULT_SECONDS;
  let timerInterval = null;

  const timerDisplay = document.getElementById('timer-display');
  const timerStatus = document.getElementById('timer-status');
  const startBtn = document.getElementById('start-btn');
  const stopBtn = document.getElementById('stop-btn');
  const resetBtn = document.getElementById('reset-btn');

  function updateTimerDisplay() {
    const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
    const secs = String(remainingSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
  }

  startBtn.addEventListener('click', () => {
    if (timerInterval !== null) return;
    if (remainingSeconds <= 0) remainingSeconds = DEFAULT_SECONDS;

    timerStatus.textContent = 'Focus session in progress...';
    timerInterval = setInterval(() => {
      remainingSeconds--;
      updateTimerDisplay();

      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerStatus.textContent = 'Time is up! Take a short break.';
      }
    }, 1000);
  });

  stopBtn.addEventListener('click', () => {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerStatus.textContent = 'Timer paused';
    }
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    remainingSeconds = DEFAULT_SECONDS;
    updateTimerDisplay();
    timerStatus.textContent = 'Ready to focus';
  });

  updateTimerDisplay();

  /* =========================================
     4. TO-DO LIST (Challenge: Prevent Duplicate Tasks)
     ========================================= */
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskError = document.getElementById('task-error');
  const taskList = document.getElementById('task-list');

  let tasks = JSON.parse(localStorage.getItem('dashboard_tasks')) || [];
  let editingId = null;

  function saveTasks() {
    localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
  }

  function showTaskError(message) {
    taskError.textContent = message;
    taskError.classList.remove('hidden');
    setTimeout(() => {
      taskError.classList.add('hidden');
    }, 3000);
  }

  function isDuplicateTask(text, excludeId = null) {
    const normalized = text.trim().toLowerCase();
    return tasks.some(
      (task) => task.id !== excludeId && task.text.trim().toLowerCase() === normalized
    );
  }

  function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;

      if (editingId === task.id) {
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.className = 'edit-input';
        editInput.value = task.text;

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn btn-primary btn-sm';
        saveBtn.textContent = 'Save';
        saveBtn.addEventListener('click', () => saveEditedTask(task.id, editInput.value));

        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn btn-secondary btn-sm';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.addEventListener('click', () => {
          editingId = null;
          renderTasks();
        });

        editInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') saveEditedTask(task.id, editInput.value);
          if (e.key === 'Escape') {
            editingId = null;
            renderTasks();
          }
        });

        actions.append(saveBtn, cancelBtn);
        li.append(editInput, actions);
        setTimeout(() => editInput.focus(), 0);
      } else {
        const left = document.createElement('div');
        left.className = 'task-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        left.append(checkbox, span);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-secondary btn-sm';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
          editingId = task.id;
          renderTasks();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger btn-sm';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        actions.append(editBtn, deleteBtn);
        li.append(left, actions);
      }

      taskList.appendChild(li);
    });
  }

  function saveEditedTask(id, newText) {
    const trimmed = newText.trim();
    if (!trimmed) {
      showTaskError('Task cannot be empty.');
      return;
    }
    if (isDuplicateTask(trimmed, id)) {
      showTaskError('This task already exists!');
      return;
    }

    tasks = tasks.map((task) => (task.id === id ? { ...task, text: trimmed } : task));
    editingId = null;
    saveTasks();
    renderTasks();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
  }

  taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();

    if (!text) return;
    if (isDuplicateTask(text)) {
      showTaskError('Task already exists! Duplicate tasks are not allowed.');
      return;
    }

    tasks.push({
      id: Date.now(),
      text,
      completed: false
    });

    taskInput.value = '';
    taskError.classList.add('hidden');
    saveTasks();
    renderTasks();
  });

  renderTasks();

  /* =========================================
     5. QUICK LINKS
     ========================================= */
  const linkForm = document.getElementById('link-form');
  const linkNameInput = document.getElementById('link-name');
  const linkUrlInput = document.getElementById('link-url');
  const linksContainer = document.getElementById('links-container');

  const defaultLinks = [
    { id: 1, name: 'Google', url: 'https://google.com' },
    { id: 2, name: 'Gmail', url: 'https://mail.google.com' },
    { id: 3, name: 'Calendar', url: 'https://calendar.google.com' }
  ];

  const storedLinks = localStorage.getItem('dashboard_links');
  let quickLinks = storedLinks !== null ? JSON.parse(storedLinks) : defaultLinks;

  function saveLinks() {
    localStorage.setItem('dashboard_links', JSON.stringify(quickLinks));
  }

  function formatUrl(url) {
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }

  function renderLinks() {
    linksContainer.innerHTML = '';

    quickLinks.forEach((link) => {
      const pill = document.createElement('div');
      pill.className = 'link-pill';

      const anchor = document.createElement('a');
      anchor.href = link.url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = link.name;

      const removeBtn = document.createElement('button');
      removeBtn.className = 'link-delete';
      removeBtn.textContent = '×';
      removeBtn.title = `Remove ${link.name}`;
      removeBtn.addEventListener('click', () => {
        quickLinks = quickLinks.filter((item) => item.id !== link.id);
        saveLinks();
        renderLinks();
      });

      pill.append(anchor, removeBtn);
      linksContainer.appendChild(pill);
    });
  }

  linkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = linkNameInput.value.trim();
    const url = linkUrlInput.value.trim();

    if (!name || !url) return;

    quickLinks.push({
      id: Date.now(),
      name,
      url: formatUrl(url)
    });

    linkNameInput.value = '';
    linkUrlInput.value = '';
    saveLinks();
    renderLinks();
  });

  renderLinks();
});
