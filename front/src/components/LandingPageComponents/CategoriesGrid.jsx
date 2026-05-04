import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * CategoriesGrid Component
 * Fetches and displays donation categories in a grid layout.
 */
function CategoriesGrid() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/viewCategories`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching categories:', error);
        setError('Failed to load categories. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="row">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="col-6 col-md-4 col-lg-2 mb-4">
              <div className="loading-skeleton" style={{ height: '140px' }}></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="error-message">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="categories-section">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <h2 className="section-title-main">Explore Categories</h2>
            <h5 className="text-muted">Find a cause that speaks to your heart.</h5>
          </div>
        </div>

        <div className="row">
          {categories.map(category => (
            <div key={category._id} className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4">
              <Link
                to='/categoryDonations'
                state={{ id: category._id }}
                className="category-card hover-lift"
              >
                <img
                  src={`${process.env.REACT_APP_API_URL}${category.image}`}
                  alt={category.categoryname}
                  className="category-icon"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/64'; }}
                />
                <h5 className="category-title">{category.categoryname}</h5>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoriesGrid;
