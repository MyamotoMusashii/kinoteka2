import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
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
        <h1 className="auth__title">Вход</h1>
        <form onSubmit={submit} className="auth__form">
          <label className="auth__field">
            <span>Логин или email</span>
            <input
              value={form.identifier}
              onChange={update('identifier')}
              required
              autoComplete="username"
            />
          </label>
          <label className="auth__field">
            <span>Пароль</span>
            <input
              type="password"
              value={form.password}
              onChange={update('password')}
              required
              autoComplete="current-password"
            />
          </label>
          {error && <p className="auth__error">{error}</p>}
          <button type="submit" className="btn auth__submit" disabled={loading}>
            {loading ? 'Вход…' : 'Войти'}
          </button>
        </form>
        <p className="auth__switch">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </div>
    </main>
  );
}
