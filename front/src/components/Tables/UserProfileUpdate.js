import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import LandNavbar from '../common/LandNavbar';
import '../../LandingPage.css';

function UserProfileUpdate() {
  const location = useLocation();
  const navigate = useNavigate();

  // Fallback to local storage if location state is missing
  const localUserData = JSON.parse(localStorage.getItem('userdata'));
  const userId = location.state?.id || localUserData?._id;

  const [user, setUser] = useState({
    firstname: '',
    lastname: '',
    authid: { email: '' },
    contact: '',
    address: ''
  });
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
        console.error("Error fetching Users:", error);
        setLoading(false);
      });
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      setUser((prevState) => ({
        ...prevState,
        authid: { ...prevState.authid, email: value }
      }));
    } else {
      setUser((prevState) => ({
        ...prevState,
        [name]: value
      }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault(); // Prevent form submission refresh
    fetch(`${process.env.REACT_APP_API_URL}/recipient/updateUser`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    })
      .then((res) => res.json())
      .then(() => {
        navigate(-1); // Go back to profile
      })
      .catch((error) => {
        console.error("Error updating user:", error);
        alert("Failed to update profile. Please try again.");
      });
  };

  if (!userId) {
    return (
      <>
        <LandNavbar />
        <div className="section-padding text-center" style={{ paddingTop: '150px' }}>
          <h3>Access Denied</h3>
          <Link to="/" className="btn btn-aidora">Home</Link>
        </div>
      </>
    );
  }

  return (
    <div className="update-profile-wrapper">
      <LandNavbar />

      <div className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: 'linear-gradient(135deg, #e3f2fd 0%, #f1f8e9 100%)',
          paddingTop: '100px',
          paddingBottom: '50px'
        }}>

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-xl-6">
              {loading ? (
                <div className="glass-card p-5 text-center">Loading...</div>
              ) : (
                <div className="glass-card shadow-lg" style={{
                  backdropFilter: 'blur(12px)',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                }}>
                  <div className="card-body p-4 p-md-5">
                    <div className="text-center mb-4">
                      <h2 className="fw-bold mb-1">Edit Profile</h2>
                      <p className="text-muted">Update your personal information</p>
                    </div>

                    <form onSubmit={handleSave}>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <div className="form-floating mb-3">
                            <input
                              type="text"
                              className="form-control"
                              id="firstname"
                              name="firstname"
                              placeholder="First Name"
                              value={user.firstname}
                              onChange={handleChange}
                              required
                            />
                            <label htmlFor="firstname">First Name</label>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-floating mb-3">
                            <input
                              type="text"
                              className="form-control"
                              id="lastname"
                              name="lastname"
                              placeholder="Last Name"
                              value={user.lastname}
                              onChange={handleChange}
                              required
                            />
                            <label htmlFor="lastname">Last Name</label>
                          </div>
                        </div>
                      </div>

                      <div className="form-floating mb-3">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          placeholder="name@example.com"
                          value={user.authid?.email}
                          onChange={handleChange}
                          disabled
                          title="Email cannot be changed directly"
                          style={{ backgroundColor: '#e9ecef', opacity: 1 }}
                        />
                        <label htmlFor="email">Email Address (Read-only)</label>
                      </div>

                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className="form-control"
                          id="contact"
                          name="contact"
                          placeholder="Contact Number"
                          value={user.contact}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="contact">Contact Number</label>
                      </div>

                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          className="form-control"
                          id="address"
                          name="address"
                          placeholder="Address"
                          value={user.address}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="address">Address</label>
                      </div>

                      <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                        <button
                          type="button"
                          className="btn btn-outline-secondary me-md-2"
                          onClick={() => navigate(-1)}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn btn-aidora px-4"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfileUpdate;
