import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * DonationList Component
 * Fetches and displays a featured list of donations.
 */
function DonationList() {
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
        setDonations(approvedDonations.slice(0, 3)); // Limit to first 3 donations
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching donations:', error);
        setError('Failed to load donations.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="donation-list-section">
        <div className="container">
          <div className="row">
            {[1, 2, 3].map((n) => (
              <div key={n} className="col-md-4 mb-4">
                <div className="loading-skeleton" style={{ height: '400px' }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="donation-list-section">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="donation-list-section">
      <div className="container">
        <div className="row mb-5 align-items-end section-header">
          <div className="col-md-8">
            <h2 className="section-title-main">Every Donation Matters</h2>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>
              Your donations play a vital role in fueling our mission and enabling us to contribute to the cause.
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <Link to="/Donations" className="btn btn-outline-primary rounded-pill px-4">
              View All Causes
            </Link>
          </div>
        </div>

        <div className="row">
          {donations.length > 0 ? (
            donations.map(donation => {
              const donationProgress = donation.donationPrice > 0
                ? (donation.amountDonated / donation.donationPrice) * 100
                : 0;

              return (
                <div className="col-12 col-md-6 col-lg-4 mb-4" key={donation._id}>
                  <div className="donation-card shadow-soft hover-lift">
                    <div className="donation-img-wrapper">
                      <img
                        src={`${process.env.REACT_APP_API_URL}${donation.donationimage}`}
                        className="donation-img"
                        alt={donation.donationName}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200'; }}
                      />
                    </div>

                    <div className="donation-body">
                      <h3 className="donation-title">{donation.donationName}</h3>
                      <p className="donation-desc">{donation.description}</p>

                      {donation.donationType === "non-monetary" ? (
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                            {donation.categoryId?.categoryname || 'Item Donation'}
                          </span>
                        </div>
                      ) : (
                        <>
                          <div className="donation-meta">
                            <span className="text-primary">Raised: ₹{donation.amountDonated}</span>
                            <span className="text-muted">Goal: ₹{donation.donationPrice}</span>
                          </div>
                          <div className="progress-wrapper">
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
                            <div className="text-end mt-1">
                              <small className="text-muted">{Math.round(donationProgress)}%</small>
                            </div>
                          </div>
                        </>
                      )}

                      <div className="mt-auto">
                        <Link
                          to="/ViewDonationDetails"
                          state={{ id: donation._id }}
                          className="btn btn-aidora w-100"
                        >
                          Donate Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No active donation campaigns at the moment.</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DonationList;
