import { Link, NavLink, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const doLogout = () => {
    logout();
    nav('/');
  };

  const linkClass = ({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link');

  return (
    <header className="header">
      <Link to="/" className="logo">КИНОПОИСК</Link>
      <nav className="nav">
        <NavLink to="/" end className={linkClass}>Главная</NavLink>
        <NavLink to="/discover" className={linkClass}>Жанры</NavLink>
        {user && <NavLink to="/library" className={linkClass}>Моя библиотека</NavLink>}
      </nav>
      <SearchBar />
      <div className="header__auth">
        {user ? (
          <>
            <span className="header__user" title={user.email}>{user.login}</span>
            <button className="header__logout" onClick={doLogout}>Выйти</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav__link">Войти</Link>
            <Link to="/register" className="header__register">Регистрация</Link>
          </>
        )}
      </div>
    </header>
  );
}
