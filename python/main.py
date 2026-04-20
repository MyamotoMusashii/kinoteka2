"""CLI-демо: меню «Регистрация / Вход / Выход»."""

from getpass import getpass

from auth import AuthError, authenticate, register
from db import init_db


def _prompt_register() -> None:
    print("\n--- Регистрация ---")
    login = input("Логин: ")
    email = input("Email: ")
    password = getpass("Пароль: ")
    try:
        user = register(login, email, password)
        print(f"[OK] Пользователь '{user.login}' создан (id={user.id})")
    except AuthError as err:
        print(f"[ERR] {err}")


def _prompt_login() -> None:
    print("\n--- Вход ---")
    identifier = input("Логин или email: ")
    password = getpass("Пароль: ")
    try:
        user = authenticate(identifier, password)
        print(f"[OK] Добро пожаловать, {user.login}! (email: {user.email})")
    except AuthError as err:
        print(f"[ERR] {err}")


def main() -> None:
    init_db()
    actions = {
        "1": _prompt_register,
        "2": _prompt_login,
    }

    while True:
        print("\n=== Главное меню ===")
        print("1. Регистрация")
        print("2. Вход")
        print("0. Выход")
        choice = input("Выбор: ").strip()

        if choice == "0":
            print("До свидания!")
            return

        action = actions.get(choice)
        if action is None:
            print("Неизвестная команда")
            continue
        action()


if __name__ == "__main__":
    main()
