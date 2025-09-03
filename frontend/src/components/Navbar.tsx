
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useState, useRef, useEffect } from 'react';


const Navbar = () => {

  const { user, logout } = useAuth();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);


  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:justify-between items-start sm:items-center h-auto sm:h-16 py-2 sm:py-0">
        <Link to="/" className="text-xl font-bold text-green-700 tracking-tight mb-2 sm:mb-0">Waste Management</Link>
  <div className="flex gap-4 items-center w-full sm:w-auto flex-wrap sm:flex-nowrap">
          <Link to="/" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>Home</Link>
          {user && <Link to="/my-items" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/my-items' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>My Items</Link>}
          {user && <Link to="/claimed-items" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/claimed-items' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>Claimed Items</Link>}
          {user && <Link to="/add-item" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/add-item' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>Add Item</Link>}
          {!user && <Link to="/login" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/login' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>Login</Link>}
          {!user && <Link to="/register" className={`px-3 py-1 rounded hover:bg-green-50 transition-colors ${location.pathname === '/register' ? 'text-green-700 font-semibold underline' : 'text-neutral-700'}`}>Register</Link>}
          {user && (
            <div className="relative ml-2" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((open) => !open)}
                className="px-4 py-2 rounded bg-green-100 text-green-800 font-semibold border border-green-200 hover:bg-green-200 transition-colors flex items-center gap-2"
              >
                <span className="truncate max-w-[120px]">{user.username}</span>
                <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded shadow-lg border border-neutral-100 z-50 animate-fade-in">
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-b transition-colors"
                  >Logout</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
