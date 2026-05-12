import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Home() {
  return (
    <>
      <Videoarea />
      <TopnTwsarea />
    </>
  );
}

function Videoarea() {
  return (
    <>
      <section
        className="video-area bg-img bg-overlay bg-fixed"
        style={{ backgroundImage: "url(img/pexels-mographe-15360540.jpg)" }}
      >
        <div className="container">
          <div className="row">
            {/* Featured Video Area */}
            <div className="col-12">
              <div className="featured-video-area d-flex align-items-center justify-content-center">
                <div className="video-content text-center">
                  <h3 className="video-title">HOME</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Video Slideshow */}
        <div className="">
          <div className="container">
            <div className="row">
              <div className="col-12">
                {/* Video Slides */}
                <div className="video-slides owl-carousel">
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/11.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Elon Musk: Tesla worker admitted to sabotage
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
                    </div>
                  </div>
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/12.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Rachel Sm ith breaks down while discussing border
                        crisis{" "}
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
                    </div>
                  </div>
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/13.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Dow falls 287 points as trade war fears escalate
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
                    </div>
                  </div>
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/11.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Elon Musk: Tesla worker admitted to sabotage
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
                    </div>
                  </div>
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/12.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Rachel Sm ith breaks down while discussing border
                        crisis{" "}
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
                    </div>
                  </div>
                  {/* Single News Area */}
                  <div className="single-blog-post style-3">
                    {/* Blog Thumbnail */}
                    <div className="blog-thumbnail">
                      <a href="#">
                        <img src="img/bg-img/13.jpg" alt />
                      </a>
                      <a href="#" className="video-btn">
                        <i className="fa fa-play" aria-hidden="true" />
                      </a>
                    </div>
                    {/* Blog Content */}
                    <div className="blog-content">
                      <span className="post-date">June 20, 2018</span>
                      <p className="post-title">
                        Dow falls 287 points as trade war fears escalate
                      </p>
                      <a href="#" className="post-author">
                        By Michael Smith
                      </a>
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
function TopnTwsarea() {
  let [topic, Settopic] = useState([]);

  const fetchhome = async () => {
    const options = {
      method: "GET",
      url: "https://real-time-news-data.p.rapidapi.com/top-headlines",
      params: {
        topic: "WORLD",
        limit: "500",
        country: "IN",
        lang: "en",
      },
      headers: {
        "x-rapidapi-key": "f52bac0a66msh94f0f4a136efd71p19d203jsna37409c4d5b6",
        "x-rapidapi-host": "real-time-news-data.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    try {
      const response = await axios.request(options);
      Settopic(response.data.data);
    } catch (error) {
      console.log("fetchhome", error);
    }
  };
  useEffect(() => {
    fetchhome();
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <>
      <div className="top-news-area section-padding-100">
        <div className="container">
          <div className="row">
            {/* Single News Area */}

            {topic.length > 0 ? (
              topic.map((value, index) => {
                return (
                  <>
                    <div
                      key={value.article_id}
                      className="col-12 col-sm-6 col-lg-4 mb-4"
                    >
                      <div
                        style={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        {/* IMAGE */}
                        <div
                          style={{
                            width: "100%",
                            height: "250px",
                            overflow: "hidden",
                            borderRadius: "10px",
                          }}
                        >
                          <Link
                            to={`/single/${value.article_id}`}
                            state={{ article: value }}
                          >
                            <img
                              src={value.photo_url}
                              alt="news"
                              style={{
                                width: "100%",
                                height: "250px",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          </Link>
                        </div>

                        {/* CONTENT */}
                        <div style={{ paddingTop: "15px" }}>
                          <Link
                            to={`/single/${value.article_id}`}
                            state={{ article: value }}
                          >
                            <p style={{ color: "#777", fontSize: "14px" }}>
                              {new Date(
                                value.published_datetime_utc,
                              ).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </Link>

                          <h6
                            style={{
                              minHeight: "50px",
                              overflow: "hidden",
                              lineHeight: "1.5",
                            }}
                          >
                            <Link
                              to={`/single/${value.article_id}`}
                              state={{ article: value }}
                            >
                              {value.title}
                            </Link>
                          </h6>

                          <p>
                            <Link
                              to={`/single/${value.article_id}`}
                              state={{ article: value }}
                            >
                           Authors :  {value.authors?.[0] ?value.authors?.[0] : "No Author Found"}
                            </Link>
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })
            ) : (
              <p>Loding ....</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
