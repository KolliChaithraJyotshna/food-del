import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const url = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('adminToken') || '')
  const [candidate, setCandidate] = useState(''); const [error, setError] = useState('')
  const login = async (event) => { event.preventDefault(); setError(''); try { const response = await fetch(`${url}/api/order/list`, { headers: { 'x-admin-token': candidate } }); const data = await response.json(); if (!response.ok || !data.success) return setError(data.message || 'Admin authentication failed.'); localStorage.setItem('adminToken', candidate); setAdminToken(candidate) } catch { setError('Unable to connect to the API.') } }
  const logout = () => { localStorage.removeItem('adminToken'); setAdminToken('') }
  if (!adminToken) return <main className="admin-login"><form onSubmit={login}><h1>Food Delivery Admin</h1><p>Enter the admin token configured on the API server.</p><input type="password" value={candidate} onChange={(event) => setCandidate(event.target.value)} placeholder="Admin token" required autoComplete="current-password" />{error && <p role="alert">{error}</p>}<button type="submit">Sign in</button></form></main>
  return <div><ToastContainer /><Navbar /><button type="button" onClick={logout} className="admin-logout">Sign out</button><hr /><div className="app-content"><Sidebar /><Routes><Route path="/" element={<Navigate to="/add" replace />} /><Route path="/add" element={<Add url={url} adminToken={adminToken} />} /><Route path="/list" element={<List url={url} adminToken={adminToken} />} /><Route path="/orders" element={<Orders url={url} adminToken={adminToken} />} /></Routes></div></div>
}
export default App
