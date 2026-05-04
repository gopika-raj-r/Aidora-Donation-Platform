import React from 'react';

/**
 * ChooseUs Component
 * Displays the mission and key features of the platform.
 */
function ChooseUs() {
	return (
		<div className="choose-us-section" id="ourmission">
			<div className="container">
				<div className="row justify-content-between align-items-center">
					<div className="col-lg-6 mb-5 mb-lg-0">
						<h2 className="choose-us-title display-5">Our Mission</h2>
						<p className="text-white-50 mb-5 text-justify" style={{ fontSize: '1.1rem' }}>
							At Aidora, our mission is to alleviate suffering and empower communities through compassionate action, sustainable initiatives, and unwavering dedication to those in need.
						</p>

						<div className="row g-4">
							<div className="col-md-6">
								<div className="feature-box">
									<div className="feature-icon">
										<img src="img/truck.svg" alt="Delivery" />
									</div>
									<h3 className="feature-title">Fast & Free Delivery</h3>
									<p className="feature-text">We provide free pick up and delivery for donation items directly from the customers.</p>
								</div>
							</div>

							<div className="col-md-6">
								<div className="feature-box">
									<div className="feature-icon">
										<img src="img/bag.svg" alt="Easy" />
									</div>
									<h3 className="feature-title">Easy to Donate</h3>
									<p className="feature-text">Our interactive and intuitive user interface allows you to view and donate without a hassle.</p>
								</div>
							</div>

							<div className="col-md-6">
								<div className="feature-box">
									<div className="feature-icon">
										<img src="img/support.svg" alt="Trusted" />
									</div>
									<h3 className="feature-title">Trusted Platform</h3>
									<p className="feature-text">Our platform is managed by individuals who strive to bring help to the needy.</p>
								</div>
							</div>

							<div className="col-md-6">
								<div className="feature-box">
									<div className="feature-icon">
										<img src="img/return.svg" alt="Payments" />
									</div>
									<h3 className="feature-title">Secure Payments</h3>
									<p className="feature-text">Our hassle-free payment structure helps make money donations easier than ever.</p>
								</div>
							</div>
						</div>
					</div>

					<div className="col-lg-5">
						<div className="img-wrap">
							<img
								src="img/charity.jpg"
								alt="Our Mission"
								className="img-fluid shadow-lg"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ChooseUs;
