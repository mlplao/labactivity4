import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserListPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/users/')
      .then(response => setUsers(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.firstname} {user.lastname} | {user.email} | {user.gender}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserListPage;