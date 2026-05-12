import React from "react";

function About() {
    window.scrollTo({
        top:0,
        left:0,
        behavior:"smooth"
      })
  return (
    <>
      <Hero />
      <Elements />
    </>
  );
}

function Hero() {
  return (
    <>
      <div
        className="hero-contact-area bg-overlay clearfix"
        style={{ backgroundImage: "url(img/bg-img/35.jpg)" }}
      >
        <div className="container-fluid h-100">
          <div className="row h-100 align-items-center">
            <div className="col-12 col-lg-7">
              {/* Post Content */}
              <div className="post-content">
               
                <p className="post-title">ABOUT US</p>
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Elements() {
  return (
    <>
      <section className="elements-area section-padding-100-0">
        <div className="container">
          <div className="row">
            {/* ========== Buttons ========== */}

            {/* ========== Progress Bars & Accordions ========== */}
            <div className="col-12">
              <div className="elements-title mb-30">
                <h2>Accordians &amp; Tabs</h2>
              </div>
            </div>
            {/* ##### Accordians ##### */}
            <div className="col-12 col-lg-6">
              <div
                className="accordions mb-100"
                id="accordion"
                role="tablist"
                aria-multiselectable="true"
              >
                {/* single accordian area */}
                <div className="panel single-accordion">
                  <h6>
                    <a
                      role="button"
                      className
                      aria-expanded="true"
                      aria-controls="collapseOne"
                      data-toggle="collapse"
                      data-parent="#accordion"
                      href="#collapseOne"
                    >
                    The Best Reporters
                      <span className="accor-open">
                        <i className="fa fa-plus" aria-hidden="true" />
                      </span>
                      <span className="accor-close">
                        <i className="fa fa-minus" aria-hidden="true" />
                      </span>
                    </a>
                  </h6>
                  <div
                    id="collapseOne"
                    className="accordion-content collapse show"
                  >
                    <p>
                           The best reporters are fearless, curious, and passionate about storytelling.
They ask tough questions and seek answers that others may overlook.
Their work not only informs but also inspires change in society.
                       </p>
                  </div>
                </div>
                {/* single accordian area */}
                <div className="panel single-accordion">
                  <h6>
                    <a
                      role="button"
                      className="collapsed"
                      aria-expanded="true"
                      aria-controls="collapseTwo"
                      data-parent="#accordion"
                      data-toggle="collapse"
                      href="#collapseTwo"
                    >
                     Latest News
                      <span className="accor-open">
                        <i className="fa fa-plus" aria-hidden="true" />
                      </span>
                      <span className="accor-close">
                        <i className="fa fa-minus" aria-hidden="true" />
                      </span>
                    </a>
                  </h6>
                  <div id="collapseTwo" className="accordion-content collapse">
                    <p>
                     
                      Great reporters play a crucial role in shaping public awareness.
They bring real stories from the ground, highlighting issues that matter most.
Through their efforts, people stay connected to events happening around the world.
                        </p>
                  </div>
                </div>
                {/* single accordian area */}
                <div className="panel single-accordion">
                  <h6>
                    <a
                      role="button"
                      aria-expanded="true"
                      aria-controls="collapseThree"
                      className="collapsed"
                      data-parent="#accordion"
                      data-toggle="collapse"
                      href="#collapseThree"
                    >
                    Awarded Stories
                      <span className="accor-open">
                        <i className="fa fa-plus" aria-hidden="true" />
                      </span>
                      <span className="accor-close">
                        <i className="fa fa-minus" aria-hidden="true" />
                      </span>
                    </a>
                  </h6>
                  <div
                    id="collapseThree"
                    className="accordion-content collapse"
                  >
                    <p>
                     
                          The best reporters are dedicated to uncovering the truth and delivering accurate information to the public.
They work tirelessly to investigate stories, verify facts, and present news in a clear and unbiased manner.
Their commitment to journalism helps build trust and keeps society informed.
                            </p>
                  </div>
                </div>
              </div>
            </div>
            {/* ##### Tabs ##### */}
            <div className="col-12 col-lg-6">
              <div className="newsbox-tabs-content">
                <ul className="nav nav-tabs" id="myTab" role="tablist">
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      id="tab--1"
                      data-toggle="tab"
                      href="#tab1"
                      role="tab"
                      aria-controls="tab1"
                      aria-selected="false"
                    >
                    The Best Reporters
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      id="tab--2"
                      data-toggle="tab"
                      href="#tab2"
                      role="tab"
                      aria-controls="tab2"
                      aria-selected="false"
                    >
                      Latest News
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link active"
                      id="tab--3"
                      data-toggle="tab"
                      href="#tab3"
                      role="tab"
                      aria-controls="tab3"
                      aria-selected="true"
                    >
                     Awarded Stories
                    </a>
                  </li>
                </ul>
                <div className="tab-content mb-100" id="myTabContent">
                  <div
                    className="tab-pane fade"
                    id="tab1"
                    role="tabpanel"
                    aria-labelledby="tab--1"
                  >
                    <div className="newsbox-tab-content">
                      {/* Tab Text */}
                      <div className="newsbox-tab-text">
                        <p>
                             The best reporters are fearless, curious, and passionate about storytelling.
They ask tough questions and seek answers that others may overlook.
Their work not only informs but also inspires change in society.
                        </p>{" "}
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-pane fade"
                    id="tab2"
                    role="tabpanel"
                    aria-labelledby="tab--2"
                  >
                    <div className="newsbox-tab-content">
                      {/* Tab Text */}
                      <div className="newsbox-tab-text">
                        <p>
                            Great reporters play a crucial role in shaping public awareness.
They bring real stories from the ground, highlighting issues that matter most.
Through their efforts, people stay connected to events happening around the world.
                        </p>{" "}
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-pane fade show active"
                    id="tab3"
                    role="tabpanel"
                    aria-labelledby="tab--3"
                  >
                    <div className="newsbox-tab-content">
                      {/* Tab Text */}
                      <div className="newsbox-tab-text">
                        <p>
                          {" "}
                                     The best reporters are dedicated to uncovering the truth and delivering accurate information to the public.
They work tirelessly to investigate stories, verify facts, and present news in a clear and unbiased manner.
Their commitment to journalism helps build trust and keeps society informed.
                        </p>{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ========== Loaders ========== */}

            <div className="col-12">
              <div className="row">
                {/* Single Service Area */}
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="single-service-area mb-100">
                    <div className="icon mb-30">
                      <img src="img/core-img/id-card2.png" alt />
                    </div>
                    <div className="text">
                      <h5>The Best Reporters</h5>
                      <p>
                       The best reporters are dedicated to uncovering the truth and delivering accurate information to the public.
They work tirelessly to investigate stories, verify facts, and present news in a clear and unbiased manner.
Their commitment to journalism helps build trust and keeps society informed.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Single Service Area */}
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="single-service-area mb-100">
                    <div className="icon mb-30">
                      <img src="img/core-img/file.png" alt />
                    </div>
                    <div className="text">
                      <h5>Latest News</h5>
                      <p>
                        Great reporters play a crucial role in shaping public awareness.
They bring real stories from the ground, highlighting issues that matter most.
Through their efforts, people stay connected to events happening around the world.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Single Service Area */}
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="single-service-area mb-100">
                    <div className="icon mb-30">
                      <img src="img/core-img/archive.png" alt />
                    </div>
                    <div className="text">
                      <h5>Awarded Stories</h5>
                      <p>
                       The best reporters are fearless, curious, and passionate about storytelling.
They ask tough questions and seek answers that others may overlook.
Their work not only informs but also inspires change in society.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
