import React from 'react';
import { Link } from 'react-router-dom';

/**
 * HeroSection Component
 * Displays the main introduction and call to action for the landing page.
 */
function HeroSection() {
	return (
		<div className="hero-section">
			<div className="container">
				<div className="row align-items-center justify-content-between">
					<div className="col-lg-5 mb-5 mb-lg-0" data-aos="fade-right">
						<h4 className="hero-title">
							Aidora <br />
							<span className="text-primary">Donation Platform</span>
						</h4>
						<p className="hero-subtitle text-justify">
							Welcome to our Aidora Donation Platform. At Aidora, we believe in spreading compassion and making a positive impact on the world. Our mission is driven by a passion for uplifting communities and providing aid to those in need. Through the generosity of donors like you, we can create lasting change.
						</p>
						<div className="mt-4">
							<Link to="/Donations" className="btn btn-aidora shadow-soft me-3">
								Donate Now
							</Link>
							<a href="#ourmission" className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-bold">
								Our Mission
							</a>
						</div>
					</div>
					<div className="col-lg-6" data-aos="fade-left">
						<div className="hero-img-container">
							<img
								src="img/Var02.png"
								alt="Aidora Donation Platform"
								className="img-fluid hero-img hover-lift"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default HeroSection;
