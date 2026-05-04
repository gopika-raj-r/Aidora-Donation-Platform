import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LandNavbar from '../common/LandNavbar';
import LandFooter from '../common/LandFooter';
import '../../LandingPage.css';

function FullDonationsSection() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/ViewDonations`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        // Filter for approved donations (status === 1)
        const approvedDonations = data.filter(donation => donation.status === 1);
        setDonations(approvedDonations);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching donations:', error);
        setError("Failed to load donations. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="landing-page-wrapper">
      <LandNavbar />

      {/* Header Section */}
      <div className="bg-primary-soft section-padding pb-0" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              <h1 className="fw-bold display-5 mb-3 text-dark">All Donations</h1>
              <p className="lead text-muted mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                Browse through all available donation campaigns and make a difference today.
              </p>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-muted">Home</Link></li>
                  <li className="breadcrumb-item active text-dark" aria-current="page">Donations</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="section-padding bg-white min-vh-50">
        <div className="container">
          {loading ? (
            <div className="row">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="col-md-6 col-lg-3 mb-4">
                  <div className="loading-skeleton" style={{ height: '350px' }}></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="col-12">
              <div className="error-message mx-auto" style={{ maxWidth: '600px' }}>
                {error}
                <div className="mt-3">
                  <Link to="/" className="btn btn-outline-danger btn-sm">Go Back Home</Link>
                </div>
              </div>
            </div>
          ) : donations.length === 0 ? (
            <div className="text-center py-5">
              <img src="/img/no_donations.png" alt="No Donations" className="img-fluid mb-4" style={{ maxWidth: "300px", opacity: 0.8 }} />
              <h3 className="text-muted mb-3">No donations available at the moment.</h3>
              <p className="text-muted mb-4">We rely on generous donors like you. Check back soon!</p>
              <Link to="/" className="btn btn-aidora">Return Home</Link>
            </div>
          ) : (
            <div className="row">
              {donations.map(donation => {
                const donationProgress = donation.donationPrice > 0
                  ? (donation.amountDonated / donation.donationPrice) * 100
                  : 0;

                return (
                  <div className="col-12 col-md-6 col-lg-3 mb-4" key={donation._id}>
                    <div className="donation-card shadow-soft hover-lift h-100">
                      <div className="donation-img-wrapper">
                        <img
                          src={`${process.env.REACT_APP_API_URL}${donation.donationimage}`}
                          className="donation-img"
                          alt={donation.donationName}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/290x200'; }}
                        />
                        {donation.donationType === "non-monetary" && (
                          <div className="position-absolute top-0 end-0 m-3">
                            <span className="badge bg-white text-success shadow-sm px-2 py-1 rounded-pill small">
                              {donation.categoryId?.categoryname || 'Item'}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="donation-body d-flex flex-column">
                        <h3 className="donation-title">{donation.donationName}</h3>
                        <p className="donation-desc">{donation.description}</p>

                        <div className="mt-auto">
                          {donation.donationType === "non-monetary" ? (
                            <div className="d-grid mb-3">
                              <span className="badge bg-light text-dark border p-2">
                                Non-Monetary
                              </span>
                            </div>
                          ) : (
                            <>
                              <div className="donation-meta small mb-2">
                                <div className="d-flex justify-content-between">
                                  <span className="text-primary fw-bold">₹{donation.amountDonated}</span>
                                  <span className="text-muted">of ₹{donation.donationPrice}</span>
                                </div>
                              </div>
                              <div className="progress-wrapper mb-3">
                                <div className="progress custom-progress">
                                  <div
                                    className="progress-bar custom-bar"
                                    role="progressbar"
                                    style={{ width: `${Math.min(donationProgress, 100)}%` }}
                                    aria-valuenow={donationProgress}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                  ></div>
                                </div>
                              </div>
                            </>
                          )}

                          <Link
                            to="/ViewDonationDetails"
                            state={{ id: donation._id }}
                            className="btn btn-aidora w-100 btn-sm"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <LandFooter />
    </div>
  );
}

export default FullDonationsSection;
