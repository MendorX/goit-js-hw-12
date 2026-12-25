import axios from 'axios';

const API_KEY = '59363704-172c03c863e760b836d23c70e';
export const PER_PAGE = 15;
const cache = new Map();
const DAY = 24 * 60 * 60 * 1000;

export async function getImagesByQuery(query, page) {
  const cacheKey = `${page}:${query}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() < cached.expires) {
    return cached.data;
  }

  const { data } = await axios.get('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: PER_PAGE,
    },
    timeout: 15000,
  });

  cache.set(cacheKey, { data, expires: Date.now() + DAY });
  return data;
}
