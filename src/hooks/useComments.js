import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

// Комментарии общие для всех пользователей браузера (ключ не скоуплен по userId),
// но удалять может только автор — проверка по userId внутри записи.
// Структура: { [movieId]: Comment[] }
//   Comment = { id, userId, userName, text, createdAt }
const KEY = 'kp_comments';

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
};

export function useComments(movieId) {
  const { user } = useAuth();
  const [all, setAll] = useState(read);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(all));
  }, [all]);

  // Синхронизация между вкладками
  useEffect(() => {
    const onStorage = e => {
      if (e.key === KEY) setAll(read());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const comments = all[movieId] || [];

  const addComment = useCallback(
    text => {
      if (!user) throw new Error('Войдите, чтобы комментировать');
      const trimmed = text.trim();
      if (!trimmed) throw new Error('Комментарий не может быть пустым');
      if (trimmed.length > 2000) throw new Error('Слишком длинный комментарий');

      const comment = {
        id: crypto.randomUUID(),
        userId: user.id,
        userName: user.login,
        text: trimmed,
        createdAt: Date.now(),
      };
      setAll(prev => ({ ...prev, [movieId]: [...(prev[movieId] || []), comment] }));
    },
    [movieId, user]
  );

  const deleteComment = useCallback(
    commentId => {
      setAll(prev => ({
        ...prev,
        [movieId]: (prev[movieId] || []).filter(
          c => !(c.id === commentId && c.userId === user?.id)
        ),
      }));
    },
    [movieId, user]
  );

  return { comments, addComment, deleteComment, canComment: !!user, currentUserId: user?.id };
}
