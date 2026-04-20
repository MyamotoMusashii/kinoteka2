import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ login: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Пароли не совпадают');
      return;
    }
    setLoading(true);
    try {
      await register({ login: form.login, email: form.email, password: form.password });
      nav('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const update = field => e => setForm({ ...form, [field]: e.target.value });

  return (
    <main className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Регистрация</h1>
        <form onSubmit={submit} className="auth__form">
          <label className="auth__field">
            <span>Логин</span>
            <input
              value={form.login}
              onChange={update('login')}
              required
              autoComplete="username"
            />
          </label>
          <label className="auth__field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={update('email')}
              required
              autoComplete="email"
            />
          </label>
          <label className="auth__field">
            <span>Пароль</span>
            <input
              type="password"
              value={form.password}
              onChange={update('password')}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </label>
          <label className="auth__field">
            <span>Повторите пароль</span>
            <input
              type="password"
              value={form.confirm}
              onChange={update('confirm')}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </label>
          {error && <p className="auth__error">{error}</p>}
          <button type="submit" className="btn auth__submit" disabled={loading}>
            {loading ? 'Создаем аккаунт…' : 'Создать аккаунт'}
          </button>
        </form>
        <p className="auth__switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </main>
  );
}
