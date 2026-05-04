import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

function LandNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const userdata = JSON.parse(localStorage.getItem('userdata'));
    if (userdata) {
      setUserId(userdata._id);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userdata');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav
      className={`navbar navbar-expand-md fixed-top px-0 transition-all ${isScrolled ? 'bg-white shadow-soft py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="container">
        <a className={`navbar-brand fw-bold ${isScrolled ? 'text-primary' : 'text-dark'}`} href="/" style={{ fontSize: '1.5rem' }}>
          Aidora
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarsFurni"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarsFurni">
          <ul className="navbar-nav ms-auto mb-2 mb-md-0 align-items-center">
            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${currentPath === '/' ? 'text-primary fw-bold' : 'text-dark'}`}
                to="/"
                onClick={(e) => {
                  if (currentPath === '/') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a className={`nav-link px-3 ${currentPath === '/Donations' ? 'text-primary fw-bold' : 'text-dark'}`} href="/Donations">Donations</a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link px-3 text-dark"
                href="/#ourmission"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPath === '/') {
                    if (window.lenis) {
                      window.lenis.scrollTo('#ourmission');
                    } else {
                      const section = document.getElementById('ourmission');
                      if (section) section.scrollIntoView({ behavior: 'smooth' });
                    }
                  } else {
                    navigate('/', { state: { scrollTo: 'ourmission' } });
                  }
                }}
              >
                Our Mission
              </a>
            </li>

            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <a className={`nav-link px-3 ${currentPath === '/MyDonations' ? 'text-primary fw-bold' : 'text-dark'}`} href="/MyDonations">My Donations</a>
                </li>
                <li className="nav-item">
                  <Link to="/MyProfile" className={`nav-link px-3 ${currentPath === '/MyProfile' ? 'text-primary fw-bold' : 'text-dark'}`} state={{ userId: userId }}>My Profile</Link>
                </li>
              </>
            )}

            <li className="nav-item ms-lg-3">
              {isLoggedIn ? (
                <button className="btn btn-outline-danger rounded-pill px-4" onClick={handleLogout}>Log Out</button>
              ) : (
                <a className="btn btn-primary rounded-pill px-4 text-white" href='/SignIn'>Log In</a>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default LandNavbar;
