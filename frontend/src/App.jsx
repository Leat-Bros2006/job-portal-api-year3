import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';

import UserLayout from './layouts/UserLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './pages/user/Home';
import JobDetail from './pages/user/JobDetail';
import MyApplications from './pages/user/MyApplications';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import JobForm from './components/admin/JobForm';
import About from './pages/user/About';
import Companies from './pages/user/Companies';
import Contact from './pages/user/Contact';
import { ThemeProvider } from './context/ThemeContext';
import Profile from './pages/Profile';

function App() {
    const [user, setUser] = useState(() => {
        try {
            const token = localStorage.getItem('token');
            const savedUser = localStorage.getItem('user');

            if (!token || !savedUser) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                return null;
            }

            return JSON.parse(savedUser);
        } catch {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            return null;
        }
    });

    const renderAdminLayout = () => {
        if (!user) return <Navigate to="/login" replace />;
        if (user.role !== 'employer' && user.role !== 'admin') {
            return <Navigate to="/" replace />;
        }
        return <AdminLayout user={user} setUser={setUser} />;
    };

    const renderAuthLayout = () => {
        if (user) {
            return (
                <Navigate
                    to={user.role === 'seeker' ? '/' : '/admin'}
                    replace
                />
            );
        }
        return <AuthLayout />;
    };

    const redirectDashboard = () => {
        if (!user) return <Navigate to="/login" replace />;
        return (
            <Navigate
                to={user.role === 'seeker' ? '/my-applications' : '/admin'}
                replace
            />
        );
    };

    return (
        <ThemeProvider>
            <BrowserRouter>
                <Routes>
                    {/* 1. User Layout */}
                    <Route element={<UserLayout user={user} setUser={setUser} />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/companies" element={<Companies />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/jobs/:id" element={<JobDetail user={user} />} />
                        <Route
                            path="/my-applications"
                            element={
                                user?.role === 'seeker' ? (
                                    <MyApplications user={user} />
                                ) : (
                                    <Navigate to={user ? '/admin' : '/login'} replace />
                                )
                            }
                        />
                        <Route path="/dashboard" element={redirectDashboard()} />
                        <Route
                            path="/profile"
                            element={
                                user ? (
                                    <Profile user={user} setUser={setUser} />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            }
                        />
                    </Route>

                    {/* 2. Auth Layout */}
                    <Route element={renderAuthLayout()}>
                        <Route path="/login" element={<Login setUser={setUser} />} />
                        <Route path="/register" element={<Register />} />
                    </Route>

                    {/* 3. Admin Layout */}
                    <Route path="/admin" element={renderAdminLayout()}>
                        <Route index element={<AdminDashboard user={user} />} />
                        <Route path="post-job" element={<JobForm user={user} />} />
                    </Route>

                    {/* 4. Protect URL  */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;