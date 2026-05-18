import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <Link to="/" className="brand">📝 QuickNotes</Link>
      <div className="nav-right">
        <span className="nav-user">Hi, {user?.name} 👋</span>
        <button className="btn-logout" onClick={() => { logout(); navigate('/login'); }}>
          Logout
        </button>
      </div>
    </nav>
  );
}
