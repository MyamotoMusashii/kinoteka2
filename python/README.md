# Auth backend (FastAPI + SQLite)

REST API для регистрации и входа, хранит пользователей в SQLite, пароли хешируются bcrypt, сессия передаётся через JWT. React-фронт уже настроен на этот бэкенд.

## Структура

- `db.py` — слой БД: таблица `users` (id / login / email / password).
- `auth.py` — бизнес-логика: `register()`, `authenticate()`, хеширование паролей.
- `app.py` — FastAPI: эндпоинты `/api/auth/register`, `/api/auth/login`, `/api/auth/me`.
- `main.py` — опциональное CLI-демо (не нужно для работы сайта).
- `users.db` — файл SQLite, создаётся автоматически.

## Установка

Нужен Python 3.8+.

```powershell
cd "E:\MIYAMOTO PROJECT\python"
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Запуск бэкенда

```powershell
uvicorn app:app --reload --port 8000
```

Swagger с живыми запросами: http://localhost:8000/docs

## Запуск фронта

В другом терминале, из корня проекта:

```powershell
npm run dev
```

Vite поднимется на `http://localhost:5173`. CORS на бэкенде уже разрешает любой `localhost:*`.

Если хочешь явно указать URL бэкенда — добавь в `.env`:

```
VITE_AUTH_API_URL=http://localhost:8000
```

## Эндпоинты

| Метод | Путь                  | Тело                                       | Ответ                           |
|-------|-----------------------|--------------------------------------------|---------------------------------|
| POST  | `/api/auth/register`  | `{ login, email, password }`               | `{ access_token, user }`        |
| POST  | `/api/auth/login`     | `{ identifier, password }` (логин или email) | `{ access_token, user }`       |
| GET   | `/api/auth/me`        | заголовок `Authorization: Bearer <token>`  | `{ id, login, email }`          |

## Безопасность

- Пароли — bcrypt с автосолью, в БД только хеш.
- JWT подписывается HS256. Секрет `JWT_SECRET` в `app.py` — для разработки. Для продакшена вынеси в переменные окружения.
- SQL-запросы параметризованы (`?`), `UNIQUE`-ограничения на `login` и `email`.
- CORS ограничен `localhost:*`.
