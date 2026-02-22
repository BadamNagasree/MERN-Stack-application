import React, { useState, useEffect } from 'react';
import './user.css';
import axios from 'axios';
import {Link} from "react-router-dom"

const User = () => {
  const [users, setUsers] = useState([]);  // ✅ Array state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/users");
        // ✅ Handle backend response structure: response.data.data || response.data
        setUsers(response.data.data || response.data || []);
      } catch (e) {
        console.log(e);
        setUsers([]);  // ✅ Empty array on error
      }
    };
    fetchData();
  }, []);

  return (
    <div className='userTable'>
     <Link to="/add"><button type="button" className="btn btn-primary">Add user<i className="fa-regular fa-user"></i></button></Link> 

      <table className="table">
        <thead>
          <tr>
            <th scope="col">S.no</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody className="table-group-divider">
          
          {Array.isArray(users) && users.length > 0 ? (
            users.map((user, index) => (  
              <tr key={user._id || index}>
                <th scope="row">{index + 1}</th>
                <td>{user.name}</td>     
                <td>{user.email}</td>   
                <td>{user.address}</td>   
                <td>
  <button type="button" className="btn btn-success">
    <i className="fa-regular fa-pen-to-square"></i> Edit
  </button>
  <button type="button" className="btn btn-danger">
    <i className="fa-solid fa-trash"></i> Delete
  </button>
</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default User;
