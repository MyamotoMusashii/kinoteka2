"""FastAPI-бэкенд аутентификации для React-фронта."""

from datetime import datetime, timedelta, timezone
from typing import Optional

import jwt
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field

from auth import AuthError, User, authenticate, register
from db import get_user_by_login, init_db

JWT_SECRET = "dev-secret-change-me-in-production"
JWT_ALG = "HS256"
TOKEN_TTL = timedelta(days=7)

app = FastAPI(title="Kinopoisk Clone Auth API")

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://localhost:\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

bearer = HTTPBearer(auto_error=False)


@app.on_event("startup")
def _on_startup() -> None:
    init_db()


class RegisterIn(BaseModel):
    login: str = Field(min_length=1)
    email: str = Field(min_length=1)
    password: str = Field(min_length=6)


class LoginIn(BaseModel):
    identifier: str
    password: str


class UserOut(BaseModel):
    id: int
    login: str
    email: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


def _make_token(user: User) -> str:
    payload = {
        "sub": str(user.id),
        "login": user.login,
        "exp": datetime.now(timezone.utc) + TOKEN_TTL,
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


def _get_current_user(
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
) -> UserOut:
    if creds is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Токен отсутствует")
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALG])
    except jwt.PyJWTError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Невалидный или просроченный токен")

    row = get_user_by_login(payload.get("login", ""))
    if row is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Пользователь не найден")
    return UserOut(id=row["id"], login=row["login"], email=row["email"])


@app.post("/api/auth/register", response_model=TokenOut)
def api_register(data: RegisterIn) -> TokenOut:
    try:
        user = register(data.login, data.email, data.password)
    except AuthError as err:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, str(err))
    return TokenOut(
        access_token=_make_token(user),
        user=UserOut(id=user.id, login=user.login, email=user.email),
    )


@app.post("/api/auth/login", response_model=TokenOut)
def api_login(data: LoginIn) -> TokenOut:
    try:
        user = authenticate(data.identifier, data.password)
    except AuthError as err:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, str(err))
    return TokenOut(
        access_token=_make_token(user),
        user=UserOut(id=user.id, login=user.login, email=user.email),
    )


@app.get("/api/auth/me", response_model=UserOut)
def api_me(user: UserOut = Depends(_get_current_user)) -> UserOut:
    return user
