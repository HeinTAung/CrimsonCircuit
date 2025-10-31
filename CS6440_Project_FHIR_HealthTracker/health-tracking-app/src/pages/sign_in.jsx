import React, { useState } from 'react';
import '../styles/sign_in.css';

function SignIn() {
  // Hold input values for the form fields
  const [patientId, setPatientId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Show error message if login failed
  const [error, setError] = useState('');

  // Runs when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault();

  // Form field validation
  if (!patientId || !email || !password){
    setError('Please fill in all the fields');
    return;
  }
 
  if (!email.includes('@')){
    setError('Please enter a vaild email address');
    return;
  }
  if (password.length < 7){
    setError('Password length must be 7 character');
    return;
  }

  if (!/[#\$%!@]/.test(password)){
    setError('Password must include at least one special character');
    return;
  }
  
  // Clear an errors before API call
  setError('');

  // Send login data to backend API

  // Save the FHIR patient info

}

  return (
  <div>
    <div className="main-container">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-title">Welcome to SMART Health Tracker</h2>
          <p className="login-subtitle">Patient Login</p>
          </div>
          
          <form id="loginForm" onSubmit = {handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="patientId"> Patient ID </label>
              <input type ="text" id="patientId" name="patientId" className="form-input" placeholder="Example : P1234" 
              value={patientId} onChange= {(e) => setPatientId(e.target.value)}/>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="email"> Email </label>
              <input type="email" id="email" name="email" className="form-input" placeholder="Example : demo@health.org"
              value={email} onChange= {(e) => setEmail(e.target.value)}/>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input type="password" id="password" name="password" className="form-input" placeholder="••••••••"
              value={password} onChange= {(e) => setPassword(e.target.value)}/>
            </div>

            <div class = 'error-message'>
              {error}
            </div>

            <button type="submit" className="sign-in-button">Sign In</button>
            <p className="footer-text">Created by Team Crimson Circuit</p> 
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignIn;


