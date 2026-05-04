import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../../LandingPage.css';

function MyDonations() {
  const [monetaryDonations, setMonetaryDonations] = useState([]);
  const [nonMonetaryDonations, setNonMonetaryDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const userdata = JSON.parse(localStorage.getItem('userdata'));
  const userId = userdata?._id;

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      const headers = { 'Content-Type': 'application/json' };
      const body = JSON.stringify({ userId });

      try {
        const [monetaryRes, nonMonetaryRes] = await Promise.all([
          fetch(`${process.env.REACT_APP_API_URL}/admin/getDonationHistory`, { method: 'POST', headers, body }),
          fetch(`${process.env.REACT_APP_API_URL}/admin/getMyNonMonetaryDonations`, { method: 'POST', headers, body })
        ]);

        if (!monetaryRes.ok || !nonMonetaryRes.ok) {
          throw new Error('Failed to fetch donation history');
        }

        const monetaryData = await monetaryRes.json();
        const nonMonetaryData = await nonMonetaryRes.json();

        setMonetaryDonations(monetaryData);
        setNonMonetaryDonations(nonMonetaryData);

      } catch (err) {
        console.error("Error fetching donation history:", err);
        setError("Failed to load your donations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  if (!userId) {
    return (
      <div className="section-padding text-center" style={{ paddingTop: '150px' }}>
        <h3>Please Log In</h3>
        <p>You need to be logged in to view your donation history.</p>
        <Link to="/SignIn" className="btn btn-aidora">Log In</Link>
      </div>
    );
  }

  const renderSkeleton = () => (
    <div className="row">
      {[1, 2, 3].map(n => (
        <div key={n} className="col-md-4 mb-4">
          <div className="loading-skeleton" style={{ height: '200px' }}></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="my-donations-wrapper">
      {/* Header Section */}
      <div className="bg-primary-soft section-padding pb-0" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              <h1 className="fw-bold display-5 mb-3 text-dark">My Donation History</h1>
              <p className="lead text-muted mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                Thank you for your generosity. Here is a record of your contributions.
              </p>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-muted">Home</Link></li>
                  <li className="breadcrumb-item active text-dark" aria-current="page">My Donations</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="section-padding bg-white min-vh-50">
        <div className="container">
          {loading ? (
            <>
              <h4 className="mb-4">Monetary Donations</h4>
              {renderSkeleton()}
              <h4 className="mb-4 mt-5">Non-Monetary Donations</h4>
              {renderSkeleton()}
            </>
          ) : error ? (
            <div className="alert alert-danger text-center">{error}</div>
          ) : (
            <>
              {/* Monetary Donations Section */}
              <div className="mb-5">
                <h3 className="section-title-main h4 mb-4 border-bottom pb-2">Monetary Donations</h3>
                {monetaryDonations.length === 0 ? (
                  <p className="text-muted fst-italic">No monetary donations made yet.</p>
                ) : (
                  <div className="row">
                    {monetaryDonations.map((donation) => (
                      <div className="col-md-6 col-lg-4 mb-4" key={donation._id}>
                        <div className="donation-card shadow-sm h-100 border">
                          <div className="p-3 d-flex align-items-center border-bottom bg-light">
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }} className="me-3">
                              <img
                                src={`${process.env.REACT_APP_API_URL}${donation.donationId?.donationimage}`}
                                alt="Donation"
                                className="w-100 h-100 object-fit-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                              />
                            </div>
                            <div>
                              <h5 className="mb-0 text-dark" style={{ fontSize: '1rem', fontWeight: 'bold' }}>{donation.donationId?.donationName}</h5>
                              <small className="text-muted">{new Date(donation.paymentDate).toLocaleDateString()}</small>
                            </div>
                            <div className="ms-auto text-end">
                              <span className={`badge ${donation.paymentStatus === 'success' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                {donation.paymentStatus}
                              </span>
                            </div>
                          </div>
                          <div className="p-3">
                            <div className="d-flex justify-content-between mb-2">
                              <span className="text-muted">Amount Donated:</span>
                              <span className="fw-bold text-primary">₹{donation.amount?.toFixed(2)}</span>
                            </div>
                            <p className="small text-muted mb-0 line-clamp-2">
                              {donation.donationId?.donationDescription}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Non-Monetary Donations Section */}
              <div>
                <h3 className="section-title-main h4 mb-4 border-bottom pb-2">Non-Monetary Donations</h3>
                {nonMonetaryDonations.length === 0 ? (
                  <p className="text-muted fst-italic">No non-monetary donations made yet.</p>
                ) : (
                  <div className="row">
                    {nonMonetaryDonations.map((donation) => (
                      <div className="col-md-6 col-lg-4 mb-4" key={donation._id}>
                        <div className="donation-card shadow-sm h-100 border">
                          <div className="p-3 d-flex align-items-center border-bottom bg-light">
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }} className="me-3">
                              <img
                                src={`${process.env.REACT_APP_API_URL}${donation.donationId?.donationimage}`}
                                alt="Donation"
                                className="w-100 h-100 object-fit-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                              />
                            </div>
                            <div>
                              <h5 className="mb-0 text-dark" style={{ fontSize: '1rem', fontWeight: 'bold' }}>{donation.donationId?.donationName}</h5>
                              <small className="text-muted text-uppercase" style={{ fontSize: '0.75rem' }}>{donation.donationId?.donationType}</small>
                            </div>
                            <div className="ms-auto">
                              <Link
                                to="/ViewDonorDonationDetails"
                                state={{ id: donation._id }}
                                className="btn btn-outline-primary btn-sm rounded-pill"
                              >
                                View
                              </Link>
                            </div>
                          </div>
                          <div className="p-3">
                            <p className="small text-muted mb-0 line-clamp-2">
                              {donation.donationId?.donationDescription}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyDonations;
