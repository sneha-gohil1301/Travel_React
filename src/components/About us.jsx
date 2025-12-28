import React from 'react';
// Ensure you have Bootstrap imported in your main file (main.jsx or App.jsx)
// import 'bootstrap/dist/css/bootstrap.min.css'; 

const About = () => {
    return (
        <section className="py-5">
            <div className="container">

                {/* --- Top Section: About Us & Image --- */}
                <div className="row align-items-center">
                    <div className="col-md-6 d-flex justify-content-center mb-4 mb-md-0">
                        {/* Custom CSS class 'blob-shape' used here */}
                        <div className="blob-shape">
                            <img
                                src="https://cdn.wallpapersafari.com/1/38/rRia1f.jpg"
                                alt="Team"
                                className="img-fluid"
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <h5 className="fw-bold">About us </h5>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni ex optio officia quos nemo distinctio!
                        </p>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni ex optio officia quos nemo distinctio!
                        </p>
                        <button className="btn btn-outline-success">READ MORE</button>
                    </div>
                </div>

                {/* --- Bottom Section: Course/Service Cards --- */}
                <div className="text-center mt-5">
                    <h3 className="text-center fw-bold">
                        Manage Project With <span className="text-success">ProManage</span>
                    </h3>
                    <p className="text-center text-secondary mb-5">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt, quae.
                    </p>
                </div>

                <div className="row g-4">

                    {/* Card 1 */}
                    <div className="col-md-6">
                        <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                            <div className="d-flex justify-content-between">
                                <h4 className="fw-bold">ProManage Essentials</h4>
                                <span className="badge bg-success m-5 mt-2">Weekend</span>
                            </div>
                            <p className="mt-3 mb-1">10th December, Saturday</p>
                            <p className="mb-1">10:00 AM to 12:00 PM</p>
                            <p className="mb-4">Online</p>
                            <button className="btn btn-success px-4 rounded-pill">
                                Enroll Now &rarr;
                            </button>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-md-6">
                        <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                            <div className="d-flex justify-content-between">
                                <h4 className="fw-bold">Advanced Planning</h4>
                                <span className="badge bg-success m-5 mt-2">Weekend</span>
                            </div>
                            <p className="mt-3 mb-1">10th December, Saturday</p>
                            <p className="mb-1">10:00 AM to 12:00 PM</p>
                            <p className="mb-4">Online</p>
                            <button className="btn btn-success px-4 rounded-pill">
                                Enroll Now &rarr;
                            </button>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-md-6">
                        <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                            <div className="d-flex justify-content-between">
                                <h4 className="fw-bold"> Collaboration</h4>
                                <span className="badge bg-success m-5 mt-2">Weekend</span>
                            </div>
                            <p className="mt-3 mb-1">10th December, Saturday</p>
                            <p className="mb-1">10:00 AM to 12:00 PM</p>
                            <p className="mb-4">Online</p>
                            <button className="btn btn-success px-4 rounded-pill">
                                Enroll Now &rarr;
                            </button>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="col-md-6">
                        <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                            <div className="d-flex justify-content-between">
                                <h4 className="fw-bold">Risk Management & Reporting</h4>
                                <span className="badge bg-success m-5 mt-2">Weekend</span>
                            </div>
                            <p className="mt-3 mb-1">10th December, Saturday</p>
                            <p className="mb-1">10:00 AM to 12:00 PM</p>
                            <p className="mb-4">Online</p>
                            <button className="btn btn-success px-4 rounded-pill">
                                Enroll Now &rarr;
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;