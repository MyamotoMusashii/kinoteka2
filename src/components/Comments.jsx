import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useComments } from '../hooks/useComments';

const fmt = ts => {
  const d = new Date(ts);
  return d.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Comments({ movieId }) {
  const { comments, addComment, deleteComment, canComment, currentUserId } = useComments(movieId);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const submit = e => {
    e.preventDefault();
    try {
      addComment(text);
      setText('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // Новые комментарии сверху
  const sorted = [...comments].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <section className="comments">
      <h2 className="comments__title">
        Комментарии <span>{comments.length}</span>
      </h2>

      {canComment ? (
        <form onSubmit={submit} className="comments__form">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Поделитесь мнением о фильме…"
            rows={3}
            maxLength={2000}
          />
          {error && <p className="auth__error">{error}</p>}
          <div className="comments__form-row">
            <span className="comments__counter">{text.length} / 2000</span>
            <button className="btn" type="submit" disabled={!text.trim()}>
              Отправить
            </button>
          </div>
        </form>
      ) : (
        <p className="comments__auth-hint">
          <Link to="/login">Войдите</Link>, чтобы оставить комментарий.
        </p>
      )}

      <ul className="comments__list">
        {sorted.length === 0 && <p className="empty">Пока никто не комментировал.</p>}
        {sorted.map(c => (
          <li key={c.id} className="comment">
            <div className="comment__head">
              <strong className="comment__author">{c.userName}</strong>
              <span className="comment__date">{fmt(c.createdAt)}</span>
              {c.userId === currentUserId && (
                <button
                  className="comment__delete"
                  onClick={() => deleteComment(c.id)}
                  title="Удалить комментарий"
                >
                  ×
                </button>
              )}
            </div>
            <p className="comment__text">{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
