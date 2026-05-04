import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../common/Sidebar";
import Navbar from "../../common/Navbar";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FeedbackList = () => {
  const [allFeedbacks, setAllFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllFeedbacks = async () => {
      try {
        const [userRes, recipientRes, agentRes] = await Promise.all([
          fetch(`${process.env.REACT_APP_API_URL}/admin/feedbacks`),
          fetch(`${process.env.REACT_APP_API_URL}/admin/Recipientfeedbacks`),
          fetch(`${process.env.REACT_APP_API_URL}/admin/Agentfeedbacks`)
        ]);

        if (!userRes.ok || !recipientRes.ok || !agentRes.ok) {
          throw new Error("One or more network responses were not ok");
        }

        const [userData, recipientData, agentData] = await Promise.all([
          userRes.json(),
          recipientRes.json(),
          agentRes.json()
        ]);

        const combined = [
          ...userData.map(f => ({ ...f, role: "User" })),
          ...recipientData.map(f => ({ ...f, role: "Recipient" })),
          ...agentData.map(f => ({ ...f, role: "Agent" }))
        ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setAllFeedbacks(combined);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllFeedbacks();
  }, []);

  const deleteFeedback = async (id, role) => {
    let url = `${process.env.REACT_APP_API_URL}/admin/deleteFeedback`;
    if (role === "Recipient") url = `${process.env.REACT_APP_API_URL}/admin/deleteRecipientFeedback`;
    if (role === "Agent") url = `${process.env.REACT_APP_API_URL}/admin/deleteAgentFeedback`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || result.message || "Failed to delete feedback");
      }

      setAllFeedbacks(prev => prev.filter((feedback) => feedback._id !== id));
      toast.success(`${role} feedback deleted successfully`);

      // Redirect to dashboard after a short delay, as per "not redirecting" complaint
      setTimeout(() => {
        navigate('/AdminHome');
      }, 2000);
    } catch (error) {
      toast.error(error.message);
    }
  };
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <ToastContainer />
      <Sidebar />
      <div className="content admin-content">
        <Navbar />

        <div className="container-fluid pt-4 px-4">
          <div className="row g-4">
            <div className="col-12">
              <div className="glass-card h-100 p-4" data-aos="fade-up">
                <h6 className="mb-4">All Feedbacks & Complaints</h6>
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">#</th>
                        <th scope="col">Role</th>
                        <th scope="col">Title</th>
                        <th scope="col">Description</th>
                        <th scope="col">Sender Email</th>
                        <th scope="col">Submitted At</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allFeedbacks.length > 0 ? (
                        allFeedbacks.map((feedback, index) => (
                          <tr key={feedback._id}>
                            <th scope="row">{index + 1}</th>
                            <td>
                              <span className={`badge ${feedback.role === 'User' ? 'bg-primary' :
                                  feedback.role === 'Recipient' ? 'bg-info' : 'bg-success'
                                }`}>
                                {feedback.role}
                              </span>
                            </td>
                            <td>{feedback.title}</td>
                            <td>{feedback.description}</td>
                            <td>{feedback.email}</td>
                            <td>{new Date(feedback.createdAt).toLocaleString()}</td>
                            <td>
                              <a href="#" onClick={(e) => {
                                e.preventDefault();
                                deleteFeedback(feedback._id, feedback.role);
                              }}>
                                <i
                                  className="fa fa-trash"
                                  style={{ color: "#ff6b6b" }}
                                  aria-hidden="true"
                                ></i>
                              </a>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center">
                            No feedbacks available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedbackList;
