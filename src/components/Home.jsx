import React from 'react';

const Home = () => {
  return (
    <div className="container-fluid mt-4">
      <header>
        <div
          className="text-center d-flex align-items-center justify-content-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
            height: '80vh',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            color: 'white',
          }}
        >
          {/* Dark Overlay for text readability */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.7)',
            }}
          ></div>

          {/* Hero Content */}
          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="row">
              <div className="col-lg-8 col-md-10 mx-auto">
                <h1>Discover Your Life,Travel
                  where You want</h1>
                <p className="lead mb-4">
                  Would you like exploer nature paradise in the world,Let's find the best destinations in world with us 
                </p>
                <a href="#" className="btn btn-success me-2">
                  Get Started
                </a>
                <a href="#" className="btn btn-outline-light">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Section 2: Why Choose Us Cards */}
      <section className="py-5">
        <h2 className="mb-4 text-center">Why Choose Us?</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Exploer</h5>
                <p className="card-text">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Voluptatum, aspernatur?
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Reliability</h5>
                <p className="card-text">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Voluptatum, aspernatur?
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Support</h5>
                <p className="card-text">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Voluptatum, aspernatur?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Call to Action (CTA) */}
      <section className="text-center py-5 bg-success text-white rounded">
        <h2>Get Started Today!</h2>
        <p className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit,
          natus.
        </p>
        <a href="/register" className="btn btn-light btn-lg">
          Register Now
        </a>
      </section>
    </div>
  );
};

export default Home;