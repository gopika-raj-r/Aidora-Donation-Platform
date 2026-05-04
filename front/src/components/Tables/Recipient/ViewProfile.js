import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import Sidebar from '../../common/Sidebar';
import Navbar from '../../common/Navbar';

function ViewProfile() {
  const location = useLocation();
  // robust retrieval of ID
  const recipientId = location.state?.id || JSON.parse(localStorage.getItem('userdata'))?._id;

  const [recipient, setRecipient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!recipientId) return; // Guard clause

    fetch(`${process.env.REACT_APP_API_URL}/recipient/getRecipient`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipientId })
    })
      .then((res) => res.json())
      .then((result) => {
        setRecipient(result);
      })
      .catch((error) => {
        console.error("Error fetching recipient:", error);
      });
  }, [recipientId]);

  const handleUpdateProfile = () => {
    navigate('/updateProfile', { state: { id: recipientId } });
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
            {recipient ? (
              <div className="glass-card shadow-lg" style={{
                backdropFilter: 'blur(12px)',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.5)',
                overflow: 'hidden'
              }}>


                <div className="px-4 pb-5 mt-5">

                  <div className="text-center mt-3 mb-4">
                    <h2 className="fw-bold text-dark">{recipient.recipientname}</h2>
                    <p className="text-muted mb-2">{recipient.authid?.email}</p>
                    <span className="badge bg-primary rounded-pill px-3 py-1">Recipient</span>
                  </div>

                  <div className="card-body px-md-5">
                    <div className="row g-4">
                      <div className="col-12">
                        <div className="p-3 rounded-4 bg-white shadow-sm border-start border-4 border-primary d-flex align-items-center">
                          <div className="me-3 text-primary"><i className="fa fa-phone fa-lg"></i></div>
                          <div>
                            <small className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.875rem' }}>Contact</small>
                            <div className="fw-medium text-dark">{recipient.contact}</div>
                          </div>
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="p-3 rounded-4 bg-white shadow-sm border-start border-4 border-info d-flex align-items-center">
                          <div className="me-3 text-info"><i className="fa fa-map-marker-alt fa-lg"></i></div>
                          <div>
                            <small className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.875rem' }}>Address</small>
                            <div className="fw-medium text-dark">{recipient.address}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 text-center">
                      <button
                        className="btn btn-primary btn-lg px-5 rounded-pill shadow-lg hover-scale"
                        onClick={handleUpdateProfile}
                      >
                        <i className="fa fa-edit me-2"></i> Update Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ViewProfile;
