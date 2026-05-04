import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
import './Auth.css';

function RecipientSignUp() {
    const [recipientname, setRecipientName] = useState("");
    const [contact, setContact] = useState("");
    const [address, setAddress] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const validateForm = () => {
        let errors = {};

        if (!recipientname.trim()) errors.recipientname = "Recipient name is required.";
        if (!contact) errors.contact = "Contact is required.";
        if (!contact) errors.contact = "Contact is required.";
        if (!address.trim()) errors.address = "Address is required.";
        if (!email) errors.email = "Email is required.";
        else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email format.";
        if (!password) errors.password = "Password is required.";
        else if (password.length < 3) errors.password = "Password must be at least 3 characters long.";

        setErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const saveRecipient = async (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        let params = {
            recipientname,
            contact,
            address,
            email,
            password,
            usertype: 1,
        };

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/admin/AddRecipient`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(params),
            });

            if (response.status === 409) {
                setErrors({ ...errors, email: "Email already exists." });
                return;
            }

            if (response.ok) {
                const result = await response.json();
                if (result === 'success') {
                    toast.success("Recipient added successfully.");
                    setErrors({});
                    setRecipientName("");
                    setContact("");
                    setAddress("");
                    setEmail("");
                    setPassword("");
                    setTimeout(() => {
                        navigate("/SignIn");
                    }, 2000);
                } else {
                    toast.error("Failed to add Recipient. Please try again.");
                }
            } else {
                throw new Error("Failed to add Recipient.");
            }
        } catch (error) {
            console.error("Error adding Recipient:", error);
            toast.error("Failed to add Recipient. Please try again.");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card auth-card-wide">
                <div className="auth-header">
                    <a href="/" className="auth-redirect-link">
                        <h2>Donation Platform</h2>
                    </a>
                    <h3>Recipient Sign Up</h3>
                    <p className="text-muted">Register to receive donations</p>
                </div>


                <form onSubmit={saveRecipient}>
                    <div className="auth-grid">
                        <div className="auth-col">
                            <div className="auth-form-group">
                                <label className="auth-label">Recipient Name</label>
                                <input
                                    type="text"
                                    className={`auth-input ${errors.recipientname ? 'is-invalid' : ''}`}
                                    placeholder="Full Name"
                                    value={recipientname}
                                    onChange={(event) => setRecipientName(event.target.value)}
                                />
                                {errors.recipientname && (
                                    <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.recipientname}</div>
                                )}
                            </div>

                            <div className="auth-form-group">
                                <label className="auth-label">Contact</label>
                                <input
                                    type="number"
                                    className={`auth-input ${errors.contact ? 'is-invalid' : ''}`}
                                    placeholder="Mobile Number"
                                    value={contact}
                                    onChange={(event) => setContact(event.target.value)}
                                />
                                {errors.contact && (
                                    <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.contact}</div>
                                )}
                            </div>
                        </div>

                        <div className="auth-col">
                            <div className="auth-form-group">
                                <label className="auth-label">Address</label>
                                <textarea
                                    className={`auth-textarea ${errors.address ? 'is-invalid' : ''}`}
                                    placeholder="Full Address"
                                    value={address}
                                    onChange={(event) => setAddress(event.target.value)}
                                    style={{ height: '115px' }}
                                ></textarea>
                                {errors.address && (
                                    <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.address}</div>
                                )}
                            </div>

                            <div className="auth-form-group">
                                <label className="auth-label">Email</label>
                                <input
                                    type="email"
                                    className={`auth-input ${errors.email ? 'is-invalid' : ''}`}
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                />
                                {errors.email && (
                                    <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.email}</div>
                                )}
                            </div>

                            <div className="auth-form-group">
                                <label className="auth-label">Password</label>
                                <div className="password-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className={`auth-input ${showPassword ? 'password-input' : ''} ${errors.password ? 'is-invalid' : ''}`}
                                        placeholder="Set Password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                    />
                                    <i
                                        className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle-icon`}
                                        onClick={togglePasswordVisibility}
                                        aria-hidden="true"
                                    ></i>
                                </div>
                                {errors.password && (
                                    <div className="error-message"><i className="fa fa-exclamation-circle"></i> {errors.password}</div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="auth-grid">
                        <div className="auth-full-width">
                            <button
                                type="submit"
                                className="auth-btn"
                            >
                                Create Account <i className="fa fa-plus"></i>
                            </button>
                        </div>
                    </div>

                    <div className="auth-footer">
                        <p className="mb-0">
                            Already have an Account? <a className="auth-link" href="/SignIn">Sign In</a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RecipientSignUp;
