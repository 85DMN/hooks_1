import { useEffect, useState } from 'react';
import UserDetail from './UserDetail';
import './UserList.css';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch('/users.json')
      .then((response) => {
        if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className="layout">
      <ul className="user-list">
        {users.map((user) => (
          <li
            key={user.id}
            className={`user-item${selectedId === user.id ? ' active' : ''}`}
            onClick={() => setSelectedId(user.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSelectedId(user.id);
            }}
          >
            <span className="user-name">{user.name}</span>
          </li>
        ))}
      </ul>

      {/* Единственный экземпляр карточки — справа от списка */}
      <div className="detail-pane">
        <UserDetail userId={selectedId} onBack={() => setSelectedId(null)} />
      </div>
    </div>
  );
}

export default UserList;
