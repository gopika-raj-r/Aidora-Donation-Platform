import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CategoriesList() {
  const [categories, setCategories] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/viewCategories`)
      .then((res) => res.json())
      .then((result) => {

        setCategories(result);
      })
      .catch((error) => {
        console.error("Error fetching Categories:", error);
      });
  }, [refresh]);

  const deleteCategories = (id) => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/deleteCategories`, {
      method: "post",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    })
      .then(async (res) => {
        const text = await res.text();
        let result;
        try {
          result = JSON.parse(text);
        } catch (e) {
          result = { success: text === 'success', message: text };
        }

        if (res.ok || result.success || text === 'success') {
          // toast.success(result.message || 'Category deleted successfully'); // Assuming toast is available or centralized
          setRefresh((prev) => prev + 1); // Trigger a refresh
          setTimeout(() => {
            window.location.href = '/AdminHome';
          }, 500);
        }
      })
      .catch((error) => {
        console.error("Error deleting category:", error);
      });
  };

  return (
    <div className="col-sm-12 col-xl-6">
      <div className="glass-card h-100 p-4" data-aos="fade-up">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h6 className="mb-4">Categories</h6>
          <Link className="btn btn-primary" to="/DonationCategories">
            ADD CATEGORY
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Category Name</th>
                <th scope="col">Category Image</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No Categories added.
                  </td>
                </tr>
              ) : (
                categories.map((category, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{category.categoryname}</td>
                    <td>
                      <img
                        src={`${process.env.REACT_APP_API_URL}${category.image}`}
                        alt={category.categoryname}
                        style={{ width: "50px", height: "50px" }}
                      />
                    </td>
                    <td>
                      <button
                        className="btn btn-danger ms-1"
                        style={{ padding: "5px 20px" }}
                        onClick={() => deleteCategories(category._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CategoriesList;
