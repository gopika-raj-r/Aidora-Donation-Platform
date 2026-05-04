import React, { useEffect, useState } from "react";
import Sidebar from "../../common/Sidebar";
import Navbar from "../../common/Navbar";

function AgentProfile() {
  const [agentDetails, setAgentDetails] = useState(null);
  const [authDetails, setAuthDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userdata = JSON.parse(localStorage.getItem("userdata"));

    if (userdata && userdata._id) {
      const userId = userdata._id;
      fetch(`${process.env.REACT_APP_API_URL}/agent/getAgentProfile/${userId}`)
        .then((res) => res.json())
        .then((result) => {
          if (result) {
            setAgentDetails(result.agentDetails);
            setAuthDetails(result.authDetails);
          }
        })
        .catch((error) => {
          console.error("Error fetching agent data:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <>
      <Sidebar />
      <div className="content admin-content">
        <Navbar />
        <div className="container-fluid pt-4 px-4">
          <div className="row g-4 justify-content-center">
            <div className="col-sm-12 col-xl-8">
              <div className="glass-card shadow-lg p-5" data-aos="fade-up">
                <div className="text-center mb-4">
                  <div className="bg-primary-subtle d-inline-block p-4 rounded-circle mb-3">
                    <i className="fa fa-truck fa-4x text-primary"></i>
                  </div>
                  <h2 className="fw-bold text-dark">{agentDetails?.agentname || "Loading..."}</h2>
                  <p className="text-muted fs-5">{authDetails?.email}</p>
                  <span className="badge bg-primary rounded-pill px-4 py-2 fs-6">Delivery Personnel</span>
                </div>

                {loading ? (
                  <div className="text-center p-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : agentDetails ? (
                  <div className="row g-4 mt-2">
                    <div className="col-md-6">
                      <div className="p-4 rounded-4 bg-white shadow-sm border-start border-5 border-primary h-100">
                        <div className="d-flex align-items-center mb-2">
                          <i className="fa fa-phone text-primary me-2"></i>
                          <small className="text-uppercase text-muted fw-bold">Contact Number</small>
                        </div>
                        <div className="fs-5 fw-medium text-dark">{agentDetails.contact}</div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="p-4 rounded-4 bg-white shadow-sm border-start border-5 border-info h-100">
                        <div className="d-flex align-items-center mb-2">
                          <i className="fa fa-id-card text-info me-2"></i>
                          <small className="text-uppercase text-muted fw-bold">Aadhar Number</small>
                        </div>
                        <div className="fs-5 fw-medium text-dark">{agentDetails.aadhar}</div>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="p-4 rounded-4 bg-white shadow-sm border-start border-5 border-success">
                        <div className="d-flex align-items-center mb-2">
                          <i className="fa fa-map-marker-alt text-success me-2"></i>
                          <small className="text-uppercase text-muted fw-bold">Address</small>
                        </div>
                        <div className="fs-5 fw-medium text-dark">{agentDetails.address}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="alert alert-warning text-center">
                    Profile information could not be loaded. Please try again later.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AgentProfile;
