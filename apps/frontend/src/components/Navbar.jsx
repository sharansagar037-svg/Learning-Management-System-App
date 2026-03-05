import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-app flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-black tracking-tight text-ink">
            LMS<span className="text-brand">Pro</span>
          </Link>
          <NavLink to="/courses" className="hidden text-sm font-medium text-slate-700 hover:text-ink md:block">
            Explore
          </NavLink>
        </div>
        <div className="hidden w-full max-w-xl flex-1 md:block">
          <input
            readOnly
            value="Search for anything..."
            className="w-full cursor-default rounded-full border border-slate-300 bg-slateSoft px-4 py-2 text-sm text-slate-500"
          />
        </div>
        <nav className="flex items-center gap-3 text-sm">
          <NavLink to="/courses" className="font-medium hover:text-brand">
            Courses
          </NavLink>
          {isAuthenticated && user?.role === 'instructor' && (
            <NavLink to="/instructor" className="font-medium hover:text-brand">
              Instructor
            </NavLink>
          )}
          {isAuthenticated && user?.role === 'admin' && (
            <NavLink to="/admin" className="font-medium hover:text-brand">
              Admin
            </NavLink>
          )}
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="btn-outline">
                Login
              </NavLink>
              <NavLink to="/signup" className="btn-primary">
                Sign up
              </NavLink>
            </>
          ) : (
            <>
              <span className="max-w-32 truncate text-slate-600">{user.name}</span>
              <button onClick={handleLogout} className="btn-outline">
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
