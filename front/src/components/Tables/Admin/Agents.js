import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from '../../common/Sidebar'
import Navbar from '../../common/Navbar'
import AddAgent from "../../Forms/Admin/AddAgent";



function Agents() {
  const [agent, setAgent] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/viewAgent`)
      .then((res) => res.json())
      .then((result) => {
        console.log(result, "aserdtfgh");
        setAgent(result);
      })
      .catch((error) => {
        console.error("Error fetching agent:", error);
      });
  }, [refresh]);

  const deleteAgent = (id) => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/deleteAgents`, {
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
          toast.success(result.message || 'Agent deleted successfully');
          setRefresh((prev) => prev + 1);
          setTimeout(() => {
            window.location.href = '/AdminHome';
          }, 500);
        } else {
          toast.error(result.message || 'Failed to delete agent');
          if (res.status === 404) {
            setTimeout(() => {
              window.location.href = '/AdminHome';
            }, 500);
          }
        }
      })
      .catch((error) => {
        console.error("Error deleting agent:", error);
        toast.error('An error occurred while deleting the agent');
      });
  };
  const approveAgent = (authid) => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/approveAgent`, {
      method: "post",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ authid }),
    })
      .then(async (res) => {
        const text = await res.text();
        let result;
        try {
          result = JSON.parse(text);
        } catch (e) {
          result = { success: text === 'approved' || text === 'success', message: text };
        }

        if (res.ok || result.success || text === 'approved' || text === 'success') {
          toast.success(result.message || 'Agent approved successfully');
          setRefresh((prev) => prev + 1);
          setTimeout(() => {
            window.location.href = '/AdminHome';
          }, 500);
        } else {
          toast.error(result.message || 'Failed to approve agent');
        }
      })
      .catch((error) => {
        console.error("Error approving agent:", error);
        toast.error('An error occurred during approval');
      });
  };

  return (
    <>
      <Sidebar />
      <div className="content admin-content">
        <Navbar />
        <div class="container-fluid pt-4 px-4">
          <div class="row g-4">
            <AddAgent />
            <div className="col-sm-12 col-xl-12">
              <div className="glass-card h-100 p-4" data-aos="fade-up">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h6 className="mb-4">DELIVERY AGENTS</h6>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th scope="col">#</th>
                        <th scope="col">Agent Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Address</th>
                        <th scope="col">Aadhar</th>
                        <th scope="col">Contact</th>
                        <th scope="col">Status</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agent.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="text-center">
                            No Delivery Agents are registered.
                          </td>
                        </tr>
                      ) : (
                        agent.map((agent, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{agent.agentname}</td>
                            <td>{agent.authid?.email}</td>
                            <td>{agent.address}</td>
                            <td>{agent.aadhar}</td>
                            <td>{agent.contact}</td>
                            <td>
                              {agent.authid?.userstatus === 1 ? (
                                <span className="badge bg-success">Approved</span>
                              ) : (
                                <span className="badge bg-warning text-dark">Pending</span>
                              )}
                            </td>
                            <td>
                              {agent.authid?.userstatus === 0 && (
                                <button
                                  className="btn btn-primary me-1" style={{ padding: "5px 20px" }}
                                  onClick={() => approveAgent(agent.authid?._id)}
                                >
                                  Approve
                                </button>
                              )}
                              <Link to="/EditAgent" state={{ id: agent._id }}>
                                <button className="btn btn-success" style={{ padding: "5px 20px" }}>
                                  Edit
                                </button>
                              </Link>
                              <button
                                className="btn btn-danger ms-1" style={{ padding: "5px 20px" }}
                                onClick={() => deleteAgent(agent._id)}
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
          </div>
        </div>
      </div>
    </>
  )
}

export default Agents