// Тёмная тема (выбор запоминается)
const themeButton = document.querySelector('#theme');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-theme');
  themeButton.textContent = 'Светлая тема';
}

themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  themeButton.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Кнопка «Подробнее» (главная)
const button = document.querySelector('#showMore');
const moreText = document.querySelector('#moreText');

if (button) {
  button.addEventListener('click', () => {
    moreText.classList.toggle('d-none');
    button.textContent = moreText.classList.contains('d-none')
      ? 'Подробнее'
      : 'Скрыть';
  });
}

// Проекты из JSON (главная)
const list = document.querySelector('#projects');

if (list) {
  fetch('./data/projects.json')
    .then(response => response.json())
    .then(projects => {
      list.innerHTML = projects.map(project => `
        <article class="card p-3 mb-3">
          <h3>${project.title}</h3>
          <p class="mb-0">${project.description}</p>
        </article>
      `).join('');
    })
    .catch(() => {
      list.textContent = 'Не удалось загрузить проекты';
    });
}

// Проверка формы (контакты)
const form = document.querySelector('#contactForm');

if (form) {
  const nameInput = document.querySelector('#name');
  const email = document.querySelector('#email');
  const comment = document.querySelector('#comment');
  const formMessage = document.querySelector('#formMessage');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!nameInput.value.trim() || !email.value.includes('@') || !comment.value.trim()) {
      formMessage.textContent = 'Заполни все поля и проверь email';
      formMessage.className = 'mt-3 text-danger';
      return;
    }

    formMessage.textContent = 'Спасибо, ' + nameInput.value + '!';
    formMessage.className = 'mt-3 text-success';
    form.reset();
  });
}
