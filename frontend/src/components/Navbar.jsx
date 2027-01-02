import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/health-risks', label: 'Health Risks' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/safe-fitness', label: 'Safe Fitness' },
  { to: '/participate', label: 'Participate' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    toast.info('Logged out successfully.');
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" aria-label="SteroidSafe Home">
          <BrandLogo />
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/admin/login"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <ShieldCheck size={15} aria-hidden="true" />
            Admin
          </NavLink>
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <Link
              to="/account"
              className="btn btn-secondary btn-sm nav-auth-btn"
              title={`Demo dashboard for ${user?.fullName || user?.name}`}
            >
              <User size={15} aria-hidden="true" />
              <span>{(user?.fullName || user?.name || 'Account').split(' ')[0]}</span>
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm nav-auth-btn">
              <LogIn size={15} aria-hidden="true" />
              <span>Login</span>
            </Link>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-nav-list">
              {PRIMARY_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                >
                  <span>{link.label}</span>
                </NavLink>
              ))}
              <NavLink
                to="/admin/login"
                className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
              >
                <span>Admin Demo</span>
              </NavLink>
              <div style={{ height: 1, background: 'var(--border-subtle)', margin: '8px 0' }} />
              {isAuthenticated ? (
                <>
                  <NavLink to="/account" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span>User Dashboard</span>
                  </NavLink>
                  <button
                    type="button"
                    className="mobile-nav-link"
                    onClick={handleLogout}
                    style={{ color: 'var(--color-danger)', width: '100%' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <LogOut size={16} /> Logout
                    </span>
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span>Login</span>
                  </NavLink>
                  <NavLink to="/register" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span>Register</span>
                  </NavLink>
                </>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
