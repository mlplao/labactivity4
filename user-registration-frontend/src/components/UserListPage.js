import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserListPage() {
  const [users, setUsers] = useState([]);

  // Fetch users when component mounts
  useEffect(() => {
    fetchUsers();
  }, []);

  // Function to fetch users
  const fetchUsers = () => {
    axios.get('http://127.0.0.1:8000/api/users/')
      .then(response => setUsers(response.data))
      .catch(error => console.error(error));
  };

  // Delete user handler
  const handleDelete = async (userId) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/users/${userId}/`);
      fetchUsers(); // Refresh user list after deletion
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.firstname} {user.lastname} | {user.email} | {user.gender}
            <button onClick={() => handleDelete(user.id)}>Delete</button>
            {/* Add your Edit button here if needed */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserListPage;