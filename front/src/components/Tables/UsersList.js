import React, { useEffect, useState } from 'react';

function UsersList() {
  const [users, setUsers] = useState([]);
  const [refresh, setRefresh] = useState(0);


  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/admin/viewUsers`)
      .then((res) => res.json())
      .then((result) => {
        setUsers(result);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, [refresh]);

  return (
    <div className="col-12">
      <div className="glass-card h-100 p-4" data-aos="fade-up">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h6 className="mb-0">USERS LIST</h6>
        </div>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Contact</th>
                <th scope="col">Address</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    No users are registered.
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{user.firstname} {user.lastname}</td>
                    <td>{user.authid.email}</td>
                    <td>{user.contact}</td>
                    <td>{user.address}</td>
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

export default UsersList;
