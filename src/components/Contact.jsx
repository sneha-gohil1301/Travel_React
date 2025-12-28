import React from 'react';

const Contact = () => {
    return (
        <div className="contact-wrapper d-flex align-items-center justify-content-center text-white text-center">
            {/* Dark Overlay to make text readable over image */}
            <div className="overlay"></div>

            {/* Main Content */}
            <div className="content position-relative z-3 w-100">
                <h1 className="fw-bold mb-2">Contact Us</h1>
                <p className="mb-4">Enter your email to get started</p>

                {/* The Pill-Shaped Form */}
                <div
                    className="bg-white rounded-pill shadow mx-auto d-flex align-items-center p-2 gap-2 form-box"
                    style={{ maxWidth: '700px' }} // Added max-width to keep it looking like the video
                >
                    <input
                        type="text"
                        className="form-control rounded-pill border-0"
                        placeholder="Enter Your Name"
                    />
                    <input
                        type="email"
                        className="form-control rounded-pill border-0"
                        placeholder="Enter Your Email Address"
                    />
                    <button className="btn bg-success text-white rounded-pill fw-bold px-4">
                        SUBMIT
                    </button>
                </div>

                {/* Info Cards Section (Call Us) */}
                <div className="container mt-5">
                    <div className="row gy-4 justify-content-center">

                        {/* Call Us Card */}
                        <div className="col-md-4 d-flex justify-content-center">
                            <div
                                className="bg-white rounded p-4 text-black w-100"
                                style={{ borderBottom: "3px solid #198754" }} // Green border bottom
                            >
                                {/* Windows/Phone Icon */}
                                <div className="mb-3 text-success fs-2">
                                    <i className="bi bi-telephone-fill"></i>
                                </div>
                                <h5 className="fw-bold mb-3">Call Now</h5>
                                <p>+91 6352949292</p>
                            </div>
                        </div>

                        {/* You can add Email and Location cards here following the same pattern */}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;