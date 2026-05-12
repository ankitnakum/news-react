import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="footer-area">
        {/* Footer Logo */}
        <div className="footer-logo mb-100">
          <Link to="/">
            <img src="/img/core-img/logo.png" alt />
          </Link>
        </div>
        {/* Footer Content */}
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="footer-content text-center">
                {/* Footer Nav */}
                <div className="footer-nav">
                  <ul>
                    <li>
                      <Link to="/">HOME</Link>
                    </li>
                    <li>
                      <Link to="/news">NEWS</Link>
                    </li>
                    <li>
                      <Link to="/about">ABOUT US</Link>
                    </li>

                    <li>
                      <Link to="/contact">CONTACT US</Link>
                    </li>
                    <li>
                      <Link to="/catagory">CATEGORY</Link>
                    </li>
                   
                  </ul>
                </div>
                {/* Social Info */}
                <div className="footer-social-info">
                 
                  <Link
                    to="https://www.facebook.com/"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="facebook"
                    target="_blank"
                    
                  >
                    <i className="fa fa-facebook" aria-hidden="true"  />
                  </Link>
                  <Link
                    to="https://twitter.com/"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="twitter"
                      target="_blank"
                  >
                    <i className="fa fa-twitter" aria-hidden="true" />
                  </Link>
                 
                
                  <Link
                    to="https://linkedin.com/"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="linkedin"
                      target="_blank"
                  >
                    <i className="fa fa-linkedin" aria-hidden="true" />
                  </Link>
                </div>
                <p className="mb-15">
                 It highlights important developments in technology, business, politics, and entertainment as they happen.
With instant access through digital platforms, people can stay informed anytime and anywhere.
These updates not only keep audiences aware but also help them understand the impact of current events.
Staying updated with the latest news is essential in today’s fast-moving world.
                </p>
                {/* Copywrite Text */}
                <h6 className="copywrite-text">
                  <Link to="/">
                   <h6>
                     © All rights reserved  &nbsp;  | Developed By  Nakum Ankit  With   &nbsp;
                     
                    <h6 className=  "fa  fa-heart-o "  aria-hidden=" true" />   
                    </h6>
                  </Link>
                  <Link to="/" >
               
                   
                  </Link>
                 
                </h6>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
