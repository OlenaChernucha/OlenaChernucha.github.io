'use strict';

const STORAGE_KEY = 'authUser';

const statusText = document.querySelector('#status');
const openBtn = document.querySelector('#open-login');
const logoutBtn = document.querySelector('#logout');
const modal = document.querySelector('#login-modal');
const closeBtn = document.querySelector('#close-modal');
const cancelBtn = document.querySelector('#cancel');
const form = document.querySelector('#login-form');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const rememberInput = document.querySelector('#remember');
const errorBox = document.querySelector('#error');

// Користувач збережений 
function getSavedUser() {
  const data = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

function openModal() {
  modal.classList.remove('hidden');
  loginInput.focus();
}

function closeModal() {
  modal.classList.add('hidden');
  form.reset();
  errorBox.classList.add('hidden');
}

function showAuthorized(user) {
  statusText.textContent = `Ви увійшли як ${user.login}`;
  openBtn.classList.add('hidden');
  logoutBtn.classList.remove('hidden');
}

function showGuest() {
  statusText.textContent = 'Ви не авторизовані';
  logoutBtn.classList.add('hidden');
  openBtn.classList.remove('hidden');
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove('hidden');
}

// Перевірка авторизації 
document.addEventListener('DOMContentLoaded', () => {
  const user = getSavedUser();

  if (user) {
    showAuthorized(user);
  } else {
    showGuest();
    openModal();
  }
});

// Відправлення форми
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;

  if (!login || !password) {
    showError('Введіть логін і пароль');
    return;
  }

  // лише логін
  const user = { login };
  const storage = rememberInput.checked ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, JSON.stringify(user));

  closeModal();
  showAuthorized(user);
});

// Вихід
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  showGuest();
  openModal();
});


openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// Закриття по кліку на темний фон 
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});