import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Profile from '@pages/Profile';
import Search from '@pages/Search';
import Signup from '@pages/Signup';
import Upload from '@pages/Upload';
import AdminDashboard from '@pages/AdminDashboard';
import Login from '@pages/Login';
import Notifications from '@pages/Notifications';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profile/:username" element={<Profile />} />
      <Route path="/search" element={<Search />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/notifications" element={<Notifications />} />
    </Routes>
  );
}