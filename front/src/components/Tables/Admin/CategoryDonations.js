import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import LandNavbar from "../../common/LandNavbar";
import LandFooter from "../../common/LandFooter";
import '../../../LandingPage.css'; // Ensure we have the styles

/**
 * CategoryDonations Component
 * Displays a list of donations belonging to a specific category.
 */
function CategoryDonations() {
  const [donations, setDonations] = useState([]);
  const [category, setCategory] = useState({ categoryname: 'Category', image: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  const categoryId = location.state?.id;

  useEffect(() => {
    if (!categoryId) {
      setError("Category ID is missing.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      const params = { categoryId: categoryId };
      const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
      };

      try {
        // Fetch Category Details and Donations in parallel
        const [categoryRes, donationsRes] = await Promise.all([
          fetch(`${process.env.REACT_APP_API_URL}/admin/getCategorybyId`, { method: "post", headers, body: JSON.stringify(params) }),
          fetch(`${process.env.REACT_APP_API_URL}/admin/getDonationsbyCategory`, { method: "post", headers, body: JSON.stringify(params) })
        ]);

        if (!categoryRes.ok || !donationsRes.ok) {
          throw new Error("Failed to fetch data from server.");
        }

        const categoryData = await categoryRes.json();
        const donationsData = await donationsRes.json();

        setCategory(categoryData);
        // Filter for approved donations (status === 1)
        const approvedDonations = donationsData.filter(d => d.status === 1);
        setDonations(approvedDonations);

      } catch (err) {
        console.error("Error fetching category data:", err);
        setError("Failed to load category donations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryId]);

  return (
    <div className="landing-page-wrapper">
      <LandNavbar />

      {/* Header Section */}
      <div className="bg-primary-soft section-padding pb-0" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              {loading ? (
                <div className="d-inline-block bg-white p-3 rounded-circle shadow-sm mb-3">
                  <div className="loading-skeleton" style={{ width: '60px', height: '60px', borderRadius: '50%' }}></div>
                </div>
              ) : (
                category.image && (
                  <div className="d-inline-block bg-white p-3 rounded-circle shadow-sm mb-3">
                    <img
                      src={`${process.env.REACT_APP_API_URL}${category.image}`}
                      alt={category.categoryname}
                      style={{ width: "60px", height: "60px", objectFit: 'contain' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )
              )}
              <h1 className="fw-bold display-5 mb-3 text-dark">
                {loading ? <span className="loading-skeleton d-inline-block" style={{ width: '300px', height: '40px' }}></span> : category.categoryname}
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-muted">Home</Link></li>
                  <li className="breadcrumb-item active text-dark" aria-current="page">{category.categoryname || 'Donations'}</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Donations List Section */}
      <div className="section-padding bg-white min-vh-50">
        <div className="container">
          {loading ? (
            <div className="row">
              {[1, 2, 3, 4].map(n => (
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
              <img src="/img/no_donations.png" alt="No Donations" className="img-fluid mb-4" style={{ maxWidth: "250px", opacity: 0.7 }} />
              <h3 className="text-muted">No active donations in this category yet.</h3>
              <p className="text-muted mb-4">Check back later or explore other causes.</p>
              <Link to="/" className="btn btn-aidora">Explore Categories</Link>
            </div>
          ) : (
            <div className="row">
              {donations.map((donation) => {
                const donationProgress = donation.donationPrice > 0
                  ? (donation.amountDonated / donation.donationPrice) * 100
                  : 0;

                return (
                  <div className="col-12 col-md-6 col-lg-4 mb-4" key={donation._id}>
                    <div className="donation-card shadow-soft hover-lift h-100">
                      <div className="donation-img-wrapper">
                        <img
                          src={`${process.env.REACT_APP_API_URL}${donation.donationimage}`}
                          className="donation-img"
                          alt={donation.donationName}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200'; }}
                        />
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="badge bg-white text-primary shadow-sm px-3 py-2 rounded-pill">
                            {category.categoryname}
                          </span>
                        </div>
                      </div>

                      <div className="donation-body d-flex flex-column">
                        <h3 className="donation-title">{donation.donationName}</h3>
                        <p className="donation-desc">{donation.description}</p>

                        <div className="mt-auto">
                          {donation.donationType === "non-monetary" ? (
                            <div className="mb-3">
                              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill w-100">
                                Item Donation
                              </span>
                            </div>
                          ) : (
                            <>
                              <div className="donation-meta small mb-2">
                                <div className="d-flex justify-content-between">
                                  <span className="text-primary fw-bold">Raised: ₹{donation.amountDonated}</span>
                                  <span className="text-muted">Goal: ₹{donation.donationPrice}</span>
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
                            className="btn btn-aidora w-100"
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

export default CategoryDonations;
