import React from 'react';
import '../styles/sign_in.css';

function SignIn() {
    
    /* 
    TODO: Add authentication logic
    TODO: Add navigation to dashboard
    TODO: Add form validation
    TODO: Add FHIR integration
    */
    
  return (
    <div>
      <div className="header">
        <h1>SMART Health Tracker</h1>
      </div>
      
      <div className="main-container">
        <div className="login-card">
          <div className="login-header">
            <h2 className="login-title"> Welcome to SMART Health Tracker</h2>
            <p className="login-subtitle">Patient Login</p>
          </div>
          
          <form id="loginForm">
            <div className="form-group">
                <label className="form-label" htmlFor="patientId"> Patient ID </label>
                <input type ="text" id="patientId" name="patientId" className="form-input" placeholder="Example : P1234"/>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="email"> Email </label>
              <input type="email" id="email" name="email" className="form-input" placeholder="Example : demo@health.org"/>
            </div>
            
            <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <input type="password" id="password" name="password" className="form-input" placeholder="••••••••"/>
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


