import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <header cla
      sName="header-area">
        {/* Navbar Area */}
        <div className="newsbox-main-menu">
          <div className="classy-nav-container breakpoint-off">
            <div className="container-fluid">
              {/* Menu */}
              <nav
                className="classy-navbar justify-content-between"
                id="newsboxNav"
              >
                {/* Nav brand */}
                <Link to="/" className="nav-brand">
                  <img src="/img/core-img/logo.png" alt />
                </Link>
                {/* Navbar Toggler */}
                <div className="classy-navbar-toggler">
                  <span className="navbarToggler">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
                {/* Menu */}
                <div className="classy-menu">
                  {/* Close Button */}
                  <div className="classycloseIcon">
                    <div className="cross-wrap">
                      <span className="top" />
                      <span className="bottom" />
                    </div>
                  </div>
                  {/* Nav Start */}
                  <div className="classynav">
                    <ul>
                      <li>
                        <Link to="/">HOME</Link>
                        <div className="megamenu">
                         
                        </div>
                      </li>
                      <li>
                        <Link to="/news">NEWS</Link>
                      </li>
                      <li>
                        <Link to="/about">ABOUT</Link>
                        
                      </li>
                      <li>
                        <Link to="/catagory">CATEGORY</Link>
                        <ul className="dropdown">
                          <li>
                            <Link to="/catagory/sports">Sports</Link>
                          </li>
                          <li>
                            <Link to="/catagory/technology">Technology</Link>
                          </li>
                          <li>
                            <Link to="/catagory/business">Business</Link>
                          </li>
                          <li>
                            <Link to="/catagory/entertainment">Entertainment</Link>
                          </li>
                          <li>
                            <Link to="/catagory/health">Health</Link>
                          </li>
                           <li>
                            <Link to="/catagory/science">Science</Link>
                          </li>
                           <li>
                            <Link to="/catagory/politics">Politics</Link>
                          </li>
                           <li>
                            <Link to="/catagory/world">World</Link>
                          </li>
                         
                        </ul>
                      </li>
                      <li>
                        <Link to="/contact">CONTACT US</Link>
                      </li>
                    </ul>
                   
                   
                  </div>
                 
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
