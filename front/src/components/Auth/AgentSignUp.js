import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Auth.css';

function AgentSignUp() {
  const [agentname, setAgentName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [aadhar, setAadhar] = useState('');

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {};

    if (!agentname.trim()) {
      newErrors.agentname = 'Agent name is required';
      valid = false;
    }

    if (!contact.trim()) {
      newErrors.contact = 'Contact number is required';
      valid = false;
    } else if (isNaN(contact) || contact.length !== 10) {
      newErrors.contact = 'Contact number must be a 10-digit number';
      valid = false;
    }

    if (!address.trim()) {
      newErrors.address = 'Address is required';
      valid = false;
    }
    if (!aadhar.trim()) {
      newErrors.aadhar = 'Aadhar number is required';
      valid = false;
    } else if (isNaN(aadhar) || aadhar.length !== 12) {
      newErrors.aadhar = 'Aadhar number must be a 12-digit number';
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const registerAgent = () => {
    if (validateForm()) {
      let params = {
        agentname,
        contact,
        address,
        aadhar,
        email,
        password,
        usertype: 2
      };

      fetch(`${process.env.REACT_APP_API_URL}/auth/agentSignup`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(params)
      })
        .then((res) => res.json())
        .then((result) => {
          if (result.message === 'Email already exists') {
            toast.error('Email already exists');
          } else if (result === 'success') {
            toast.success('Registered successfully');
            setTimeout(() => {
              navigate('/SignIn');
            }, 2000);
          } else {
            toast.error('Registration failed');
          }
        })
        .catch((error) => {
          console.error('Error:', error);
          toast.error('Registration failed due to server error');
        });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <a href="/" className="auth-redirect-link">
            <h2>Donation Platform</h2>
          </a>
          <h3>Agent Sign Up</h3>
          <p className="text-muted">Join us to help deliver happy smiles</p>
        </div>

        <div className="auth-grid">
          <div className="auth-col">
            <div className="auth-form-group">
              <label className="auth-label">Agent Name</label>
              <input
                type="text"
                className={`auth-input ${errors.agentname ? 'is-invalid' : ''}`}
                placeholder="Full Name"
                value={agentname}
                onChange={(e) => setAgentName(e.target.value)}
              />
              {errors.agentname && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.agentname}</div>}
            </div>

            <div className="auth-form-group">
              <label className="auth-label">Contact Number</label>
              <input
                type="number"
                className={`auth-input ${errors.contact ? 'is-invalid' : ''}`}
                placeholder="Mobile Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              {errors.contact && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.contact}</div>}
            </div>
            <div className="auth-form-group">
              <label className="auth-label">Aadhar Number</label>
              <input
                type="number"
                className={`auth-input ${errors.aadhar ? 'is-invalid' : ''}`}
                placeholder="12-digit Aadhar Number"
                value={aadhar}
                onChange={(e) => setAadhar(e.target.value)}
              />
              {errors.aadhar && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.aadhar}</div>}
            </div>
            <div className="auth-form-group">
              <label className="auth-label">Email Address</label>
              <input
                type="email"
                className={`auth-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.email}</div>}
            </div>
          </div>

          <div className="auth-col">
            <div className="auth-form-group">
              <label className="auth-label">Address</label>
              <textarea
                className={`auth-textarea ${errors.address ? 'is-invalid' : ''}`}
                placeholder="Agent Address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                style={{ height: '115px' }}
              ></textarea>
              {errors.address && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.address}</div>}
            </div>


            <div className="auth-form-group">
              <label className="auth-label">Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className={`auth-input ${showPassword ? 'password-input' : ''} ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Set password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <i
                  className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle-icon`}
                  onClick={togglePasswordVisibility}
                  aria-hidden="true"
                ></i>
              </div>
              {errors.password && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.password}</div>}
            </div>

            <button type="button" className="auth-btn" onClick={registerAgent} style={{ marginTop: '32px' }}>
              Sign Up <i className="fa fa-user-plus" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <p className="mb-0">
            Already have an Account? <a className="auth-link" href="/SignIn">Sign In</a>
          </p>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default AgentSignUp;
