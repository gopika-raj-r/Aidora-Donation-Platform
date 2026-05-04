import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Auth.css';

function SigninPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 3) {
      newErrors.password = 'Password must be at least 3 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault(); // prevent form submit refresh if wrapped in form or just good practice
    if (!validateForm()) {
      return;
    }

    let param = {
      email: email,
      password: password,
    };

    fetch(`${process.env.REACT_APP_API_URL}/auth/signin`, {
      method: "post",
      body: JSON.stringify(param),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem("userdata", JSON.stringify(data));
          const userType = data.authid.usertype;

          let path;
          if (userType === 0) {
            path = '/AdminHome';
          } else if (userType === 1) {
            path = '/RecipientHome';
          } else if (userType === 2) {
            path = '/DeliveryHome';
          } else if (userType === 3) {
            path = '/';
          } else {
            console.log("Unknown user type");
            path = '/';
          }

          toast.success('Login Successful!', {
            autoClose: 1000,
            onClose: () => navigate(path),
          });
        } else {
          const newErrors = {};
          if (res.status === 403) {
            toast.warning(data); // Display "Your account is pending approval..."
          } else if (data === 'Invalid password') {
            newErrors.password = 'Incorrect password';
            toast.error('Login Failed!');
          } else if (data === 'Invalid email' || data === 'User not found') {
            newErrors.email = 'Email not found';
            toast.error('Login Failed!');
          } else {
            toast.error('Login Failed!');
          }
          setErrors(newErrors);
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
        toast.error('An error occurred. Please try again.');
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <a href="/" className="auth-redirect-link">
            <h2>Donation Platform</h2>
          </a>
          <h3>Welcome Back</h3>
          <p className="text-muted">Sign in to your account to continue</p>
        </div>

        <div className="auth-form-group">
          <label className="auth-label" htmlFor="email">Email Address</label>
          <input
            type="email"
            className={`auth-input ${errors.email ? 'is-invalid' : ''}`}
            id="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.email}</div>}
        </div>

        <div className="auth-form-group">
          <label className="auth-label" htmlFor="password">Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              className={`auth-input ${showPassword ? 'password-input' : ''} ${errors.password ? 'is-invalid' : ''}`}
              id="password"
              placeholder="Enter your password"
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

        <button type="button" className="auth-btn" onClick={handleLogin}>
          Sign In <i className="fa fa-arrow-right" aria-hidden="true"></i>
        </button>

        <div className="auth-footer">
          <p className="mb-2">New here? <a className="auth-link" href="/Signup">Create an Account</a></p>
          <div className="auth-divider"></div>
          <p className="mb-1">Want to help deliver? <a className="auth-link" href="/AgentSignup">Join as Delivery Agent</a></p>
          <p className="mb-0">Need assistance? <a className="auth-link" href="/RecipientSignup">Register as Recipient</a></p>
        </div>
      </div>
    </div>
  );
}

export default SigninPage;
