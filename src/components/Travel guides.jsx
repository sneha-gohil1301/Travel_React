import React from 'react';

export const Guides = () => {
    return (
        <div>
            {/* HERO */}
            <section className="hero-section text-center text-white position-relative">
                <img src={"https://images.unsplash.com/photo-1533233521468-7f200e486fbd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="hero" className="w-100 hero-img" />
                <div className="hero-overlay d-flex flex-column justify-content-center align-items-center">
                    <h1 className="display-6 fw-bold">About us our travel agency and guidelines</h1>
                    <p className="lead mb-3">Discover who we are &amp; why we travel</p>
                    <h2 className="hero-tagline">PASSION LED US HERE</h2>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h3 className="text-center mb-4 fw-bold">OUR STORY</h3>
                    <div className="row align-items-center">
                        <div className="col-md-5 mb-4 mb-md-0">
                            <div className="story-image shadow-sm">
                                <img src={"https://images.unsplash.com/photo-1572052742995-02efc0c2c324?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="story" className="img-fluid rounded  " />
                            </div>
                        </div>

                        <div className="col-md-7">
                            <h4 className="fw-bold">Our journey start with a passion for travel</h4>
                            <p className="text-muted">
                                Every journey begins with a single step—and ours started with a passion for exploring the unknown. What began as a backpacking trip across Southeast Asia turned into a lifelong mission: to help others discover the beauty, culture, and adventure the world has to offer.

                                We believe travel is more than ticking places off a list. It’s about the people you meet, the food you taste, the stories you collect, and the memories that stay with you forever.

                                From hidden mountain villages to bustling city streets, we’ve wandered, learned, and grown. Along the way, we realized that travel should be accessible, authentic, and unforgettable. That’s why we created this platform—to share our experiences, guide your adventures, and make sure your journey is as unique as you are
                            </p>

                            <p className="small text-muted">
                                We are a fast growing company, but we have never lost sight of our core values. We believe in collaboration,
                                innovation, and customer satisfaction.
                            </p>

                            <div className="row mt-3">
                                <div className="col-sm-6 d-flex">
                                    <i className="bi bi-award-fill fs-3 text-primary me-3"></i>
                                    <div>
                                        <h6 className="mb-0">Versatile Brand</h6>
                                        <small className="text-muted">We are crafting a digital method that resonates with sense of modern.</small>
                                    </div>
                                </div>

                                <div className="col-sm-6 d-flex mt-3 mt-sm-0">
                                    <i className="bi bi-lightning-fill fs-3 text-primary me-3"></i>
                                    <div>
                                        <h6 className="mb-0">Digital Agency</h6>
                                        <small className="text-muted">We behave in innovation by merging primary with relevant ideas.</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h4 className="text-center fw-bold mb-3">HAPPY CUSTOMER</h4>
                    <p className="text-center text-muted mb-4">We deliver what we promise. See what clients are expressing about us.</p>

                  
                </div>
            </section>
        </div>
    );
}

function Testimonial({ avatar, name, role, text }) {
    return (
        <div className="col-md-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <img src={avatar} alt={name} className="rounded-circle testimonial-avatar me-3" />
                        <div>
                            <h6 className="mb-0">{name}</h6>
                            <small className="text-muted">{role}</small>
                        </div>
                    </div>
                    <p className="small text-muted">{text}</p>
                </div>
            </div>
        </div>
    );

};
export default Guides;
