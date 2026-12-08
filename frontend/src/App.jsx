import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import GuestRoute from './components/GuestRoute';
import NavBar from './components/NavBar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';
const AgentPanel = lazy(() => import('./pages/AgentPanel'));
export default function App() {
  return <AuthProvider><BrowserRouter><NavBar /><Routes>
    <Route path="/" element={<GuestRoute><LoginPage /></GuestRoute>} />
    <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />
    <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
    <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
    <Route path="/agent" element={<ProtectedRoute role="agent"><Suspense fallback={<main className="page">Loading agent tools…</main>}><AgentPanel /></Suspense></ProtectedRoute>} />
  </Routes></BrowserRouter></AuthProvider>;
}
