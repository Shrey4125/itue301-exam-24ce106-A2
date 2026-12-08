import { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => JSON.parse(localStorage.getItem('customer') || 'null'));
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const role = customer?.role || null;
  const login = (nextToken, nextCustomer) => {
    localStorage.setItem('token', nextToken); localStorage.setItem('customer', JSON.stringify(nextCustomer));
    setToken(nextToken); setCustomer(nextCustomer);
  };
  const logout = () => {
    localStorage.removeItem('token'); localStorage.removeItem('customer'); setToken(null); setCustomer(null);
  };
  return <AuthContext.Provider value={{ customer, token, role, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
