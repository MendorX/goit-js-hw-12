import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreButton = document.querySelector('.btn-load-more');
const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});

function createCard(image) {
  const {
    webformatURL,
    largeImageURL,
    tags,
    likes,
    views,
    comments,
    downloads,
  } = image;
  const card = document.createElement('li');
  card.className = 'card';

  const link = document.createElement('a');
  link.className = 'gallery-link';
  link.href = largeImageURL;
  link.dataset.type = 'image';
  // GLightbox вставляє опис як HTML, тому передаємо теги як звичайний текст.
  const description = document.createElement('span');
  description.textContent = tags;
  link.dataset.description = description.innerHTML;

  const photo = document.createElement('img');
  photo.src = webformatURL;
  photo.alt = tags;
  link.append(photo);

  const stats = document.createElement('dl');
  stats.className = 'stats';
  const metrics = {
    Likes: likes,
    Views: views,
    Comments: comments,
    Downloads: downloads,
  };
  for (const [label, value] of Object.entries(metrics)) {
    const group = document.createElement('div');
    const term = document.createElement('dt');
    const count = document.createElement('dd');
    term.textContent = label;
    count.textContent = value;
    group.append(term, count);
    stats.append(group);
  }

  card.append(link, stats);
  return card;
}

export function createGallery(images) {
  gallery.append(...images.map(createCard));
  lightbox.reload();
}

export function clearGallery() {
  gallery.replaceChildren();
}

export function showLoader() {
  loader.classList.remove('is-hidden');
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
  loader.classList.add('is-hidden');
}

export function showLoadMoreButton() {
  loadMoreButton.classList.remove('is-hidden');
  loadMoreButton.classList.add('is-visible');
  loadMoreButton.disabled = false;
}

export function hideLoadMoreButton() {
  loadMoreButton.disabled = true;
  loadMoreButton.classList.remove('is-visible');
  loadMoreButton.classList.add('is-hidden');
}
