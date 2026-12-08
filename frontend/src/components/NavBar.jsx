import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
export default function NavBar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };
  return <nav className="navbar">
    <Link className="brand" to="/">
      <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="m3.5 7.8 8.5 4.4 8.5-4.4M12 12.2V21" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg></span>
      SwiftParcel
    </Link>
    {token && <div className="navlinks">
      <NavLink to="/book">Book parcel</NavLink>
      <NavLink to="/my-parcels">My parcels</NavLink>
      {role === 'agent' && <NavLink to="/agent">Agent panel</NavLink>}
      <button onClick={handleLogout}>Sign out</button>
    </div>}
  </nav>;
}
