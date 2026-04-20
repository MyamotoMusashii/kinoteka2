"""Бизнес-логика: регистрация и авторизация. Пароли хешируются через bcrypt."""

from dataclasses import dataclass

import bcrypt

from db import create_user, get_user_by_email, get_user_by_login


class AuthError(Exception):
    """Ошибка валидации или аутентификации."""


@dataclass
class User:
    id: int
    login: str
    email: str


def _hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def _verify_password(password: str, password_hash: str) -> bool:
    return bcrypt.checkpw(password.encode(), password_hash.encode())


def register(login: str, email: str, password: str) -> User:
    """Регистрирует нового пользователя. Кидает AuthError при конфликте/невалидных данных."""
    login = login.strip()
    email = email.strip().lower()

    if not login or not email or not password:
        raise AuthError("Все поля обязательны")
    if len(password) < 6:
        raise AuthError("Пароль должен быть не короче 6 символов")
    if "@" not in email or "." not in email:
        raise AuthError("Некорректный email")

    if get_user_by_login(login):
        raise AuthError("Пользователь с таким логином уже существует")
    if get_user_by_email(email):
        raise AuthError("Пользователь с таким email уже существует")

    user_id = create_user(login, email, _hash_password(password))
    return User(id=user_id, login=login, email=email)


def authenticate(identifier: str, password: str) -> User:
    """Проверяет пару логин-или-email + пароль. Возвращает User либо кидает AuthError."""
    key = identifier.strip()
    if not key or not password:
        raise AuthError("Введите логин/email и пароль")

    row = get_user_by_login(key) or get_user_by_email(key.lower())
    if not row:
        raise AuthError("Пользователь не найден")
    if not _verify_password(password, row["password"]):
        raise AuthError("Неверный пароль")

    return User(id=row["id"], login=row["login"], email=row["email"])
