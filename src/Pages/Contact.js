  import axios from "axios";
  import React, { useEffect, useState } from "react";
  import { Link } from "react-router-dom";

  function Contact() {
    return (
      <>
        <Hero />
        <Contactarea />
      </>
    );
  }

  function Hero() {
    return (
      <>
        <div
          className="hero-contact-area bg-overlay clearfix"
          style={{ backgroundImage: "url(img/bg-img/34.jpg)" }}
        >
          <div className="container-fluid h-100">
            <div className="row h-100 align-items-center">
              <div className="col-12 col-lg-7">
                {/* Post Content */}
                <div className="post-content">
                 
                  <p className="post-title">CONTACT</p>
                
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  function Contactarea() {
    let [news, setnews] = useState([]);

    const fetchnews = async () => {
      const options = {
        method: "GET",
        url: "https://real-time-news-data.p.rapidapi.com/full-story-coverage",
        params: {
          story:
            "CAAqNggKIjBDQklTSGpvSmMzUnZjbmt0TXpZd1NoRUtEd2pibk5UN0VCSDVpWndxM3pJc0hDZ0FQAQ",
          sort: "RELEVANCE",
          country: "IN",
          lang: "en",
        },
        headers: {
          "x-rapidapi-key": "0c09de93b8msh7b5f267951e67a7p18b762jsn994b7f03d1bc",
          "x-rapidapi-host": "real-time-news-data.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      };

      try {
        const response = await axios.request(options);
        setnews(response.data.data);
      } catch (error) {
        console.log("fetchnews", error);
      }
    };
    useEffect(() => {
      fetchnews();
      window.scrollTo({
        top:0,
        left:0,
        behavior:"smooth"
      })
    }, []);
    return (
      <>
        <section className="contact-area section-padding-100">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-12">
                <div className="contact-content mb-100">
                  {/* Logo */}
                  <a href="#" className="d-block mb-50">
                    <img src="img/core-img/logo.png" alt />
                  </a>
                  {/* Single Contact Info */}
                  <div className="single-contact-info d-flex align-items-center">
                    <div className="icon mr-15">
                      <img src="img/core-img/map-pin.png" alt />
                    </div>
                    <p>
                      Behind Sanjivani Hospital, Bhimjipura, Juna Wadaj, Wadaj,
                      Ahmedabad-380013, Gujarat
                    </p>
                  </div>
                  {/* Single Contact Info */}
                  <div className="single-contact-info d-flex align-items-center">
                    <div className="icon mr-15">
                      <img src="img/core-img/smartphone.png" alt />
                    </div>
                    <p>+91 7383654418</p>
                  </div>
                  {/* Single Contact Info */}
                  <div className="single-contact-info d-flex align-items-center">
                    <div className="icon mr-15">
                      <img src="img/core-img/paper-plane.png" alt />
                    </div>
                    <p>nakumankit999@gmail.com</p>
                  </div>
                  {/* Contact Social Info */}
                  <div className="contact-social-info mt-50 mb-70">
                   
                    <Link
                      to="https://www.facebook.com/"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Facebook"
                    >
                      <i className="fa fa-facebook" aria-hidden="true" />
                    </Link>
                    <Link
                      to="https://twitter.com/"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Twitter"
                    >
                      <i className="fa fa-twitter" aria-hidden="true" />
                    </Link>
                   
                    <Link
                      to="https://linkedin.com/"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Linkedin"
                    >
                      <i className="fa fa-linkedin" aria-hidden="true" />
                    </Link>
                  </div>
                  {/* Contact Form Area */}
                  <div className="contact-form-area mb-70">
                    <h4 className="mb-50">Get In Touch</h4>
                    <form action="#" method="post">
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              id="name"
                              placeholder="Name"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              type="email"
                              className="form-control"
                              id="email"
                              placeholder="E-mail"
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              id="subject"
                              placeholder="Subject"
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="form-group">
                            <textarea
                              name="message"
                              className="form-control"
                              id="message"
                              cols={30}
                              rows={10}
                              placeholder="Message"
                              defaultValue={""}
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <button className="btn newsbox-btn mt-30" type="submit">
                            Send
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                  {/* ##### Google Maps ##### */}
                  <div className="map-area mb-100">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22236.40558254599!2d-118.25292394686001!3d34.057682914027104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2z4Kay4Ka4IOCmj-CmnuCnjeCmnOCnh-CmsuCnh-CmuCwg4KaV4KeN4Kav4Ka-4Kay4Ka_4Kar4KeL4Kaw4KeN4Kao4Ka_4Kav4Ka84Ka-LCDgpq7gpr7gprDgp43gppXgpr_gpqgg4Kav4KeB4KaV4KeN4Kak4Kaw4Ka-4Ka34KeN4Kaf4KeN4Kaw!5e0!3m2!1sbn!2sbd!4v1532328708137"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            
            </div>
          </div>
        </section>
      </>
    );
  }

  export default Contact;
