import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false); // is the phone menu open?
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={close}>
          Clean<span>Ease</span>
        </Link>

        <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="menu" className={open ? 'nav open' : 'nav'} aria-label="Main">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/services" onClick={close}>Services</NavLink>
          <NavLink to="/my-bookings" onClick={close}>My bookings</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="link-button" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Log in</NavLink>
              <NavLink to="/register" onClick={close}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
