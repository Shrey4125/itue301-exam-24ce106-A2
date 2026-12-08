import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function GuestRoute({ children }) {
  const { token, role } = useAuth();
  if (!token) return children;
  return <Navigate to={role === 'agent' ? '/agent' : '/my-parcels'} replace />;
}
