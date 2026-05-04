import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

/**
 * LandFooter Component
 * Displays the footer section with a feedback form.
 * Includes form validation and error handling for finding/submitting requests.
 */
function LandFooter() {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  /**
   * Validates the feedback form.
   * @returns {boolean} True if valid, false otherwise.
   */
  const validateForm = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles input changes.
   * @param {Event} e - Input change event.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  /**
   * Submits the feedback data to the server.
   */
  const submitFeedback = async () => {
    const userdata = JSON.parse(localStorage.getItem('userdata'));

    if (!userdata || !userdata._id) {
      toast.info('Please sign in to submit feedback.');
      navigate('/SignIn');
      return;
    }

    if (!validateForm()) {
      toast.error('Please fix the errors in the form.');
      return;
    }

    setIsSubmitting(true);

    const params = {
      title: formData.title,
      description: formData.description,
      user_id: userdata._id,
      email: userdata.authid?.email
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/admin/addfeedback`, {
        method: 'post',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(params)
      });

      const result = await response.json();

      if (response.ok && result.message) {
        toast.success('Feedback submitted successfully!');
        setFormData({ title: '', description: '' }); // Reset form
      } else {
        throw new Error(result.error || 'Failed to submit feedback');
      }
    } catch (error) {
      console.error('Feedback Error:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <footer className="footer-section text-white pt-5 mt-5" style={{ backgroundColor: 'var(--aidora-primary)' }}>
        <div className="container">
          <div className="row g-5 mb-5 justify-content-between">
            <div className="col-lg-5">
              <div className="mb-4">
                <a href="/" className="text-white text-decoration-none h3 fw-bold">
                  Aidora
                </a>
              </div>
              <p className="mb-4 text-white-50 fs-5 lh-base text-justify">
                Welcome to our Aidora Donation Platform. We believe in spreading compassion and making a positive impact on the world. Our mission is driven by a passion for uplifting communities and providing aid to those in need.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="feedback-card text-dark">
                <h3 className="mb-4 fw-bold">Send us your Feedback</h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label fw-bold small text-uppercase">Subject</label>
                    <input
                      type="text"
                      id="title"
                      name='title'
                      className={`form-control form-control-modern ${errors.title ? 'is-invalid' : ''}`}
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="What is this about?"
                    />
                    {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                  </div>
                  <div className="mb-4">
                    <label htmlFor="description" className="form-label fw-bold small text-uppercase">Message</label>
                    <textarea
                      id="description"
                      name='description'
                      className={`form-control form-control-modern ${errors.description ? 'is-invalid' : ''}`}
                      rows="4"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Tell us more..."
                    ></textarea>
                    {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                  </div>
                  <button
                    type="button"
                    onClick={submitFeedback}
                    className="btn btn-aidora w-100"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Feedback'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="border-top border-white-10 py-4 mt-4">
            <div className="row text-center text-lg-start align-items-center">
              <div className="col-lg-6">
                <p className="mb-0 text-white-50 small">
                  Copyright &copy; {new Date().getFullYear()}. All Rights Reserved.
                </p>
              </div>
              <div className="col-lg-6 text-lg-end">
                <span className="text-white-50 small">Developed by <a href="#" className="text-white text-decoration-underline">Your Name</a></span>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <ToastContainer position="bottom-right" theme="colored" />
    </>
  );
}

export default LandFooter;
