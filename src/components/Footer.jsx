import React from 'react';
// Assuming you are using the standard Bootstrap CSS
// import 'bootstrap/dist/css/bootstrap.min.css'; 
// Or if you are using the react-bootstrap components:
// import { Container, Row, Col, Nav, NavItem, NavLink } from 'react-bootstrap'; 

function TravelFooter() {
  return (
    // The 'footer' element is semantically correct
    // 'bg-dark' and 'text-white' set the color scheme
    // 'pt-5' adds top padding, 'mt-5' adds top margin to separate it from the main content
    <footer className="bg-dark text-white pt-5 pb-4 mt-5">
      {/* Container centers the content and adds padding */}
      <div className="container">
        {/* Row for the main content sections */}
        <div className="row text-center text-md-left">

          {/* --- Section 1: Brand/Logo and About --- */}
          {/* Col takes full width on extra small, half on small, and 3/12 on medium and up */}
          <div className="col-xs-12 col-sm-6 col-md-3 mx-auto mb-4">
            <h5 className="text-uppercase fw-bold mb-4">
              {/* You might replace "✈️ TravelGo" with an actual image logo */}
              ✈️ TravelGo
            </h5>
            <p>
              Your passport to the world. We offer unforgettable trips to exotic and popular destinations. Start your next adventure with us!
            </p>
          </div>

          <hr className="w-100 clearfix d-md-none" /> {/* Divider for mobile view */}

          {/* --- Section 2: Quick Links --- */}
          <div className="col-xs-12 col-sm-6 col-md-2 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">
              Explore
            </h6>
            <p>
              <a href="/destinations" className="text-white" style={{ textDecoration: 'none' }}>Destinations</a>
            </p>
            <p>
              <a href="/deals" className="text-white" style={{ textDecoration: 'none' }}>Hot Deals</a>
            </p>
            <p>
              <a href="/blog" className="text-white" style={{ textDecoration: 'none' }}>Travel Blog</a>
            </p>
            <p>
              <a href="/faq" className="text-white" style={{ textDecoration: 'none' }}>FAQ</a>
            </p>
          </div>

          <hr className="w-100 clearfix d-md-none" />

          {/* --- Section 3: Legal/Company --- */}
          <div className="col-xs-12 col-sm-6 col-md-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">
              Company
            </h6>
            <p>
              <a href="/about" className="text-white" style={{ textDecoration: 'none' }}>About Us</a>
            </p>
            <p>
              <a href="/careers" className="text-white" style={{ textDecoration: 'none' }}>Careers</a>
            </p>
            <p>
              <a href="/privacy" className="text-white" style={{ textDecoration: 'none' }}>Privacy Policy</a>
            </p>
            <p>
              <a href="/terms" className="text-white" style={{ textDecoration: 'none' }}>Terms & Conditions</a>
            </p>
          </div>

          <hr className="w-100 clearfix d-md-none" />

          {/* --- Section 4: Contact and Social Media --- */}
          <div className="col-xs-12 col-sm-6 col-md-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">
              Contact
            </h6>
            <p><i className="fas fa-home me-3"></i>Travel,Ahemedabad,380001,India</p>
            <p><i className="fas fa-envelope me-3"></i> info@travelgo.com</p>
            <p><i className="fas fa-phone me-3"></i>+91 6352949292</p>
            {/* Simple social links - Font Awesome icons are commonly used */}
            <div className="mt-3">
              <a href="#!" className="text-white me-4"><i className="fab fa-facebook-f"></i></a>
              <a href="#!" className="text-white me-4"><i className="fab fa-twitter"></i></a>
              <a href="#!" className="text-white me-4"><i className="fab fa-instagram"></i></a>
              <a href="#!" className="text-white me-4"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>

        <hr className="my-3" />

        {/* --- Copyright Section --- */}
        <div className="row d-flex justify-content-center">
          <div className="col-md-7 col-lg-8 text-center">
            <p className="text-center text-md-left">
              © 2025 Copyright:
              <a className="text-white fw-bold ms-2" href="/">TravelGo.com</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default TravelFooter;