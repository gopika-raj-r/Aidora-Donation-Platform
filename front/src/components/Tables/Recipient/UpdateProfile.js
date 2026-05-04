import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../common/Sidebar';
import Navbar from '../../common/Navbar';
import { toast } from 'react-toastify';

function UpdateProfile() {
  const location = useLocation();
  // Robust retrieval of ID
  const recipientId = location.state?.id || JSON.parse(localStorage.getItem('userdata'))?._id;

  const [recipient, setRecipient] = useState({
    recipientname: '',
    authid: { email: '' },
    contact: '',
    address: ''
  });
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (!recipientId) {
      setLoading(false);
      return;
    }

    fetch(`${process.env.REACT_APP_API_URL}/recipient/getRecipient`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipientId })
    })
      .then((res) => res.json())
      .then((result) => {
        setRecipient(result);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching recipient:", error);
        toast.error("Failed to load profile data.");
        setLoading(false);
      });
  }, [recipientId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      setRecipient((prevState) => ({
        ...prevState,
        authid: { ...prevState.authid, email: value }
      }));
    } else {
      setRecipient((prevState) => ({
        ...prevState,
        [name]: value
      }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    fetch(`${process.env.REACT_APP_API_URL}/recipient/updateRecipient`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipient)
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Profile updated successfully!");
        navigate('/profile', { state: { id: recipientId } });
      })
      .catch((error) => {
        console.error("Error updating recipient:", error);
        toast.error("Failed to update profile.");
      });
  };

  return (
    <>
      <Sidebar />
      <div className="content admin-content">
        <Navbar />

        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
          style={{
            background: 'linear-gradient(135deg, #e3f2fd 0%, #f1f8e9 100%)',
            paddingTop: '80px',
            paddingBottom: '40px'
          }}>

          <div className="col-md-8 col-lg-6">
            {loading ? (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="glass-card shadow-lg p-5" style={{
                backdropFilter: 'blur(12px)',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.5)'
              }}>
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-primary mb-1">Edit Profile</h2>
                  <p className="text-muted">Update your personal information below</p>
                </div>

                <form onSubmit={handleSave}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control rounded-pill px-4 border-0 shadow-sm"
                      id="recipientname"
                      name="recipientname"
                      placeholder="Full Name"
                      value={recipient.recipientname}
                      onChange={handleChange}
                      style={{ background: '#f8f9fa' }}
                      required
                    />
                    <label htmlFor="recipientname" className="ps-4">Full Name</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className="form-control rounded-pill px-4 border-0 shadow-sm"
                      id="email"
                      name="email"
                      placeholder="name@example.com"
                      value={recipient.authid?.email || ''}
                      onChange={handleChange}
                      style={{ background: '#e9ecef' }}
                      readOnly
                      disabled
                    />
                    <label htmlFor="email" className="ps-4">Email Address (Read-only)</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control rounded-pill px-4 border-0 shadow-sm"
                      id="contact"
                      name="contact"
                      placeholder="Contact Number"
                      value={recipient.contact}
                      onChange={handleChange}
                      style={{ background: '#f8f9fa' }}
                    />
                    <label htmlFor="contact" className="ps-4">Contact Number</label>
                  </div>

                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      className="form-control rounded-pill px-4 border-0 shadow-sm"
                      id="address"
                      name="address"
                      placeholder="Address"
                      value={recipient.address}
                      onChange={handleChange}
                      style={{ background: '#f8f9fa' }}
                    />
                    <label htmlFor="address" className="ps-4">Address</label>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm hover-lift"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg rounded-pill px-5 shadow-sm"
                      onClick={() => navigate(-1)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default UpdateProfile;
