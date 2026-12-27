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

function App() {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('user');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const renderAdminLayout = () => {
        if (!user) return <Navigate to="/login" replace />;
        if (user.role === 'seeker') return <Navigate to="/" replace />;
        return <AdminLayout user={user} setUser={setUser} />;
    };

    const redirectDashboard = () => {
        if (!user) return <Navigate to="/login" replace />;
        return <Navigate to={user.role === 'seeker' ? '/my-applications' : '/admin'} replace />;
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
                    </Route>

                    {/* 2. Auth Layout (គ្មាន Navbar / Sidebar) */}
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login setUser={setUser} />} />
                        <Route path="/register" element={<Register />} />
                    </Route>

                    {/* 3. Admin Layout (មាន Sidebar & Topbar ផ្ទាល់ខ្លួន) */}
                    <Route path="/admin" element={renderAdminLayout()}>
                        <Route index element={<AdminDashboard user={user} />} />
                        <Route path="post-job" element={<JobForm user={user} />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;