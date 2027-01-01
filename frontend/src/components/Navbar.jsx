import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, ChevronDown, Info, LogIn, LogOut, Menu, Settings, ShieldCheck, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/health-risks', label: 'Health Risks' },
  { to: '/causes', label: 'Causes' },
  { to: '/myth-fact', label: 'Myth vs Fact' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/safe-fitness', label: 'Safe Fitness' },
  { to: '/resources', label: 'Resources' },
  { to: '/participate', label: 'Participate' },
  { to: '/feedback', label: 'Feedback' },
];

const EXTRA_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/project-info', label: 'Project Info', icon: Info },
  { to: '/admin/login', label: 'Admin Demo', icon: ShieldCheck },
];

export default function Navbar({ theme, onToggleTheme }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    setMoreOpen(false);
    toast.info('Logged out successfully.');
    navigate('/login');
  };

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isExtraActive = EXTRA_LINKS.some((item) => item.to === pathname);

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

          <div className="nav-more-wrap" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-link${isExtraActive ? ' active' : ''}`}
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              More
              <ChevronDown
                size={15}
                style={{
                  transform: moreOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 180ms ease',
                }}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  className="nav-dropdown"
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                >
                  {EXTRA_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className={({ isActive }) =>
                          `nav-dropdown-item${isActive ? ' active' : ''}`
                        }
                      >
                        <Icon size={16} aria-hidden="true" />
                        {item.label}
                      </NavLink>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <Link
              to={isAdmin ? '/admin/dashboard' : '/account'}
              className="btn btn-secondary btn-sm nav-auth-btn"
              title={`Signed in as ${user?.fullName}`}
            >
              <User size={15} aria-hidden="true" />
              <span>{user?.fullName?.split(' ')[0] || 'Account'}</span>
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
              {[...PRIMARY_LINKS, ...EXTRA_LINKS].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `mobile-nav-link${isActive ? ' active' : ''}`
                  }
                >
                  <span>{link.label}</span>
                </NavLink>
              ))}
              <div style={{ height: 1, background: 'var(--border-subtle)', margin: '8px 0' }} />
              {isAuthenticated ? (
                <>
                  <NavLink to="/account" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <User size={16} /> User Dashboard
                    </span>
                  </NavLink>
                  <NavLink to="/profile" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <Settings size={16} /> Profile Settings
                    </span>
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
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <LogIn size={16} /> Login (Demo)
                    </span>
                  </NavLink>
                  <NavLink to="/register" className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
                    <span>Create Demo Account</span>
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
