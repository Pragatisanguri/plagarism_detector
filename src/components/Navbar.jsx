import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Cpu,
  LayoutDashboard,
  GitCompareArrows,
  History,
  LogIn,
  LogOut,
  UserPlus,
  Menu,
  X,
} from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? 'bg-primary/15 text-primary shadow-sm'
        : 'text-muted hover:text-text hover:bg-panelHover/50'
    }`;

  const NavLinks = () => (
    <>
      {isAuthenticated && (
        <>
          <Link to="/dashboard" className={navLinkClass('/dashboard')} onClick={() => setMobileOpen(false)}>
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link to="/compare" className={navLinkClass('/compare')} onClick={() => setMobileOpen(false)}>
            <GitCompareArrows className="w-4 h-4" />
            Compare
          </Link>
          <Link to="/history" className={navLinkClass('/history')} onClick={() => setMobileOpen(false)}>
            <History className="w-4 h-4" />
            History
          </Link>
        </>
      )}
    </>
  );

  const AuthLinks = () => (
    <>
      {isAuthenticated ? (
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-background rounded-lg border border-panelHover">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <span className="text-sm text-text font-medium">{user?.name || 'User'}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted hover:text-accent hover:bg-accent/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted hover:text-text hover:bg-panelHover/50 transition-all"
            onClick={() => setMobileOpen(false)}
          >
            <LogIn className="w-4 h-4" />
            Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary hover:bg-blue-600 text-white shadow-lg shadow-primary/20 transition-all"
            onClick={() => setMobileOpen(false)}
          >
            <UserPlus className="w-4 h-4" />
            Register
          </Link>
        </div>
      )}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-panel/80 backdrop-blur-xl border-b border-panelHover shadow-lg shadow-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                AlgoPlagX
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavLinks />
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center">
            <AuthLinks />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-muted hover:text-text hover:bg-panelHover transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-panel border-t border-panelHover px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <NavLinks />
          <div className="border-t border-panelHover pt-3 mt-3">
            <AuthLinks />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
