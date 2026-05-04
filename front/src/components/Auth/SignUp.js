import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Auth.css';

function Signup() {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validate = () => {
    const newErrors = {};
    if (!firstname.trim()) newErrors.firstname = 'First name is required';
    if (!lastname.trim()) newErrors.lastname = 'Last name is required';

    // Contact validation
    if (!contact) {
      newErrors.contact = 'Contact is required';
    } else if (!/^\d{10}$/.test(contact)) {
      newErrors.contact = 'Contact must be a 10-digit number';
    }

    if (!address.trim()) newErrors.address = 'Address is required';
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const registerUser = () => {
    if (!validate()) return;

    const params = {
      firstname,
      lastname,
      contact,
      address,
      email,
      password,
      usertype: 3,
    };

    fetch(`${process.env.REACT_APP_API_URL}/auth/signup`, {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(params),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result === 'success') {
          toast.success('Registered successfully!', {
            position: 'top-right',
            autoClose: 2000,
          });
          setTimeout(() => {
            navigate('/SignIn');
          }, 2000);
        } else if (result === 'Email already exists') {
          toast.error('Email already exists!');
        } else {
          toast.error('Registration failed!');
        }
      })
      .catch((error) => {
        toast.error('Something went wrong!');
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <a href="/" className="auth-redirect-link">
            <h2>Donation Platform</h2>
          </a>
          <h3>Register Now</h3>
          <p className="text-muted">Create an account to donate and help</p>
        </div>

        <div className="auth-grid">
          <div className="auth-col">
            <div className="row">
              <div className="col-md-6">
                <div className="auth-form-group">
                  <label className="auth-label">First Name</label>
                  <input
                    type="text"
                    className={`auth-input ${errors.firstname ? 'is-invalid' : ''}`}
                    placeholder="John"
                    value={firstname}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  {errors.firstname && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.firstname}</div>}
                </div>
              </div>
              <div className="col-md-6">
                <div className="auth-form-group">
                  <label className="auth-label">Last Name</label>
                  <input
                    type="text"
                    className={`auth-input ${errors.lastname ? 'is-invalid' : ''}`}
                    placeholder="Doe"
                    value={lastname}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                  {errors.lastname && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.lastname}</div>}
                </div>
              </div>
            </div>

            <div className="auth-form-group">
              <label className="auth-label">Contact Number</label>
              <input
                type="number"
                className={`auth-input ${errors.contact ? 'is-invalid' : ''}`}
                placeholder="10-digit mobile number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              {errors.contact && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.contact}</div>}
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
                placeholder="Enter your full address"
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
                  placeholder="Set a password"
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

            <button type="button" className="auth-btn" onClick={registerUser} style={{ marginTop: '32px' }}>
              Register <i className="fa fa-user-plus" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <p className="mb-0">
            Already have an Account? <a className="auth-link" href="/SignIn">Sign In</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
