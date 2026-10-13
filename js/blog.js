'use strict';

const API_URL = 'https://dummyjson.com/posts';
const mainContent = document.querySelector('.main-content');

function createPost(post) {
  const article = document.createElement('article');
  article.classList.add('post');

  const title = document.createElement('h2');
  title.textContent = post.title;

  const body = document.createElement('p');
  body.textContent = post.body;

  article.append(title, body);
  return article;
}

async function loadPosts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    const data = await response.json();

  
    mainContent.innerHTML = '';
    data.posts.forEach((post) => {
      mainContent.append(createPost(post));
    });
  } catch (error) {
    console.error('Не вдалося завантажити дописи:', error);
    mainContent.textContent = 'Не вдалося завантажити дописи.';
  }
}

loadPosts();