import React from 'react'
import './adduser.css';
import {Link} from 'react-router-dom';
const Adduser = () => {
  return (
    <div className='addUser'>
      <Link to="/" className="back-link">
  <i className="fas fa-arrow-left"></i> Back to Users
</Link>
      <h3>Add New User</h3>
      <form className='addUserForm'>
        <div className='inputGroup'>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" autoComplete='off' placeholder='Enter your Name'/>
        </div>
        <div className='inputGroup'>
          <label htmlFor="email">Email:</label>
          <input type="text" id="email" autoComplete='off' placeholder='Enter your email'/>
        </div>
        <div className='inputGroup'>
          <label htmlFor="address">Address:</label>
          <input type="text" id="address" autoComplete='off' placeholder='Enter your address'/>
        </div>
        <button type="button" className="btn btn-primary">Submit</button>
      </form>
      
    </div>
  )
}

export default Adduser
