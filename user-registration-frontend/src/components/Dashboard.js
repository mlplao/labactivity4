import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => navigate('/register')}>Go to Register</button>
      <button onClick={() => navigate('/users')}>Go to User List</button>
    </div>
  );
}

export default Dashboard;