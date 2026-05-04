import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LandNavbar from '../common/LandNavbar';
import '../../LandingPage.css'; // Ensure we have the base styles

function MyProfilePage() {
  // Use local storage as fallback if location state is missing (direct access)
  const userdata = JSON.parse(localStorage.getItem('userdata'));
  const location = useLocation();
  const userId = location.state?.userId || userdata?._id;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetch(`${process.env.REACT_APP_API_URL}/recipient/getUsers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    })
      .then((res) => res.json())
      .then((result) => {
        setUser(result);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching recipient:", error);
        setLoading(false);
      });
  }, [userId]);

  if (!userId) {
    return (
      <>
        <LandNavbar />
        <div className="section-padding text-center" style={{ paddingTop: '150px' }}>
          <h3>Please Log In</h3>
          <Link to="/SignIn" className="btn btn-aidora">Log In</Link>
        </div>
      </>
    );
  }

  return (
    <div className="profile-page-wrapper">
      <LandNavbar />

      {/* Background Wrapper with Gradient/Image */}
      <div className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: 'linear-gradient(135deg, #e3f2fd 0%, #f1f8e9 100%)', // Soft blue-green gradient
          paddingTop: '100px',
          paddingBottom: '50px'
        }}>

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-xl-7">
              {loading ? (
                <div className="glass-card p-5 text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : user ? (
                <div className="glass-card shadow-lg" style={{
                  backdropFilter: 'blur(12px)',
                  backgroundColor: 'rgba(255, 255, 255, 0.7)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  overflow: 'hidden'
                }}>
                  {/* Header / Cover Area */}
                  <div className="bg-primary-soft p-4 text-center position-relative" style={{ height: '80px' }}>
                    <h2 className="text-dark fw-bold position-relative z-1">My Profile</h2>
                  </div>

                  <div className="px-4 px-md-5 pb-5 pt-5 mt-5">
                    <div className="d-flex justify-content-center" style={{ marginTop: '-60px' }}>
                      <div className="bg-white p-1 rounded-circle shadow-sm">
                        <div className="bg-light rounded-circle d-flex align-items-center justify-content-center text-primary fw-bold"
                          style={{ width: '120px', height: '120px', fontSize: '3rem' }}>
                          {user.firstname?.charAt(0)}{user.lastname?.charAt(0)}
                        </div>
                      </div>
                    </div>

                    <div className="text-center mt-3 mb-4">
                      <h3 className="fw-bold">{user.firstname} {user.lastname}</h3>
                      <p className="text-muted mb-1">{user.authid?.email}</p>
                      <span className="badge bg-success-soft text-success rounded-pill px-3 py-1">Active Member</span>
                    </div>

                    <div className="row g-4 mt-2">
                      <div className="col-sm-6">
                        <div className="p-3 rounded-3 bg-white shadow-sm h-100 border-start border-4 border-primary">
                          <small className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.875rem', letterSpacing: '1px' }}>Contact</small>
                          <div className="fw-medium text-dark">{user.contact}</div>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="p-3 rounded-3 bg-white shadow-sm h-100 border-start border-4 border-info">
                          <small className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.875rem', letterSpacing: '1px' }}>Location</small>
                          <div className="fw-medium text-dark">{user.address}</div>
                        </div>
                      </div>
                      <div className="col-sm-12">
                        <div className="p-3 rounded-3 bg-white shadow-sm h-100 border-start border-4 border-secondary">
                          <small className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.875rem', letterSpacing: '1px' }}>Member Since</small>
                          <div className="fw-medium text-dark">
                            {user.authid?.createdAt ? new Date(user.authid.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-center">
                      <Link
                        to="/UserProfileUpdate"
                        state={{ id: userId }}
                        className="btn btn-aidora btn-lg px-5 rounded-pill shadow-sm"
                      >
                        Edit Profile
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="alert alert-danger">Failed to load profile.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProfilePage;
