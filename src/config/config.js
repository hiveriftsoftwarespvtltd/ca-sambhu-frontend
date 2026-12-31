const LOCAL_API_URL = '/shambhu_api';
const PROD_API_URL = 'https://api.shambhukumar.co.in/shambhu_api';
const PROD_SITE_URL = 'https://shambhukumar.co.in';

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

export const config = Object.freeze({
  API_BASE_URL: isLocalHost ? LOCAL_API_URL : PROD_API_URL,
  SITE_URL: isLocalHost ? window.location.origin : PROD_SITE_URL,
  API_TIMEOUT: 15000,
  APP_NAME: 'Shambhu Kumar & Co.',
  APP_ENV: import.meta.env.MODE,
  IS_PRODUCTION: !isLocalHost,
  IS_LOCAL: isLocalHost,
});

export default config;
