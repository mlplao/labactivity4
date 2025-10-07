import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import RegisterForm from './components/RegisterForm';
import UserListPage from './components/UserListPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/users" element={<UserListPage />} />
      </Routes>
    </Router>
  );
}

export default App;