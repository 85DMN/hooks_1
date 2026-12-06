import { useEffect, useState } from 'react';
import { getCachedUser, cacheUser } from './userCache';
import './UserDetail.css';

function UserDetail({ userId, onBack }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId === null) return;

    const cached = getCachedUser(userId);
    if (cached) {
      setUser(cached);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    setLoading(true);
    setError(null);

    fetch(`/users/${userId}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled) {
          cacheUser(userId, data);
          setUser(data);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (userId === null) {
    return <p className="placeholder">Выберите пользователя из списка</p>;
  }

  const details = user?.details ?? {};

  return (
    <div className="user-detail">
      {/* <button onClick={onBack} className="back-button">
        ← Назад к списку
      </button> */}

      <div className="profile">
        {user ? (
          <>
            <img src={user.avatar} alt={user.name} className="detail-avatar" />
            <h2>{user.name}</h2>
            {details.city && <p><strong>Город:</strong> {details.city}</p>}
            {details.company && <p><strong>Компания:</strong> {details.company}</p>}
            {details.position && <p><strong>Должность:</strong> {details.position}</p>}
          </>
        ) : (
          <p>{loading ? 'Загрузка профиля...' : 'Нет данных'}</p>
        )}
      </div>
    </div>
  );
}

export default UserDetail;
