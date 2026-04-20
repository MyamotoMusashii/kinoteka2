// Клиент REST-бэкенда на FastAPI. Токен и профиль хранятся в LocalStorage.
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8000';
const TOKEN_KEY = 'kp_token';
const USER_KEY = 'kp_user';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

const saveSession = ({ access_token, user }) => {
  localStorage.setItem(TOKEN_KEY, access_token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
};

const extractError = err =>
  err.response?.data?.detail || err.message || 'Ошибка сети';

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {
    return null;
  }
};

export async function register({ login, email, password }) {
  try {
    const { data } = await api.post('/api/auth/register', { login, email, password });
    return saveSession(data);
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export async function login({ identifier, password }) {
  try {
    const { data } = await api.post('/api/auth/login', { identifier, password });
    return saveSession(data);
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
