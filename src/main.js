import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery, PER_PAGE } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const gallery = document.querySelector('.gallery');
const loadMoreButton = document.querySelector('.btn-load-more');

let searchQuery = '';
let page = 1;
let latestRequest = 0;

function showError(message) {
  iziToast.error({
    message,
    class: 'search-error search-notice',
    position: 'topRight',
    backgroundColor: '#ef4040',
    progressBarColor: '#b51b1b',
    icon: 'error-icon',
  });
}

function clearNotices() {
  document.querySelectorAll('.iziToast.search-notice').forEach(toast => {
    iziToast.hide({}, toast);
  });
}

function scrollToNewImages() {
  const { height: cardHeight } =
    gallery.firstElementChild.getBoundingClientRect();
  window.scrollBy({ top: cardHeight * 2, behavior: 'smooth' });
}

async function loadImages() {
  // Попередній запит може завершитися після нового пошуку.
  const requestId = ++latestRequest;
  clearNotices();
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(searchQuery, page);
    if (requestId !== latestRequest) return;

    if (data.hits.length === 0) {
      showError(
        'Sorry, there are no images matching your search query. Please try again!'
      );
      return;
    }

    createGallery(data.hits);
    if (page > 1) scrollToNewImages();

    if (page * PER_PAGE < data.totalHits) {
      showLoadMoreButton();
    } else {
      iziToast.info({
        class: 'search-notice',
        position: 'topRight',
        message: "We're sorry, but you've reached the end of search results.",
      });
    }
  } catch {
    if (requestId !== latestRequest) return;
    if (page > 1) {
      page -= 1;
      showLoadMoreButton();
    }
    showError('Could not load images. Please try again!');
  } finally {
    if (requestId === latestRequest) hideLoader();
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  if (!query) return;

  searchQuery = query;
  page = 1;
  clearGallery();
  form.reset();
  loadImages();
});

loadMoreButton.addEventListener('click', () => {
  if (loadMoreButton.disabled) return;
  page += 1;
  loadImages();
});
