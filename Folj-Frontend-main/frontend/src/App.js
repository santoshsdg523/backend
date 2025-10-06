import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import RequestListPage from './components/RequestListPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken'));

  return (
    <Router>
      <div className="App">
        <Routes>
         
           <Route path="/login" element={<Login />} />
           <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/RequestListPage" element={<RequestListPage />} />
          <Route path="/" element={<Navigate to={ "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;