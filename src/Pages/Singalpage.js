import { wait } from "@testing-library/user-event/dist/utils";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useLocation } from "react-router-dom";

function Singalpage() {
  return (
    <>
      <Post />
      <Postnews />
    </>
  );
}

function Post() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
  return (
    <>
      <div
        className="post-details-title-area bg-overlay clearfix"
        style={{ backgroundImage: "url(../img/bg-img/22.jpg)" }}
      >
        <div className="container-fluid h-100">
          <div className="row h-100 align-items-center">
            <div className="col-12 col-lg-8">
              {/* Post Content */}
              <div className="post-content">
                <p className="post-title">NEWS</p>
                <div className="d-flex align-items-center"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Postnews() {
  const [data, setData] = useState([]);
  const location = useLocation();
  const selectedNews = location.state?.article;
  console.log(selectedNews.sub_articles);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);

  if (!selectedNews) {
    return <h2 style={{ textAlign: "center" }}>No Data Found</h2>;
  }
  window.scrollTo({
    top: 800,
    left: 0,
    behavior: "smooth",
  });
  return (
    <>
      <section className="post-news-area section-padding-100-0 mb-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-12">
              <img className="mb-30" src={selectedNews.photo_url} alt="" />
              <p>
                {new Date(selectedNews.published_datetime_utc).toLocaleString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  },
                )}
              </p>

              <h6>{selectedNews.title}</h6>

              <p>{selectedNews.snippet}</p>

              <span>{selectedNews.source_name}</span> |  <span>
                {new Date(selectedNews.published_datetime_utc).toLocaleString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  },
                )}
              </span>   


             

              <div className="top-news-area section-padding-100">
                <div className="container">
                  <div className="row">
                    {/* Single News Area */}
                    {
                    selectedNews?.sub_articles?.length>0 ?
                    selectedNews.sub_articles?.map((value, index) => {
                      return (
                        <>
                          <div className="col-lg-4 mb-4" key={index}>
                            <div className="single-post-wrap">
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
                                    alt=""
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                        objectFit: "cover"
                                
                                    }}
                                  />
                                </Link>
                              </div>

                              {/* CONTENT */}
                              <div className="details">
                                <p style={{ fontSize: "14px" }}>
                                  <Link
                                    to={`/single/${value.article_id}`}
                                    state={{ article: value }}
                                  >
                                    <p>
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
                                </p>
                                <Link
                                  to={`/single/${value.article_id}`}
                                  state={{ article: value }}
                                >
                                  <h6>{value.title}</h6>
                                </Link>

                                <Link
                                  to={`/single/${value.article_id}`}
                                  state={{ article: value }}
                                >
                                  <p>{value.creator}</p>
                                </Link>


                          <p>
                            <Link
                              to={`/single/${value.article_id}`}
                              state={{ article: value }}
                            >
                              {value.authors?.[0]}
                            </Link>
                          </p>

                              </div>
                            </div>
                          </div>
                        </>
                      );
                    }) : <p>NO DATA FOUND ....</p>}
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

export default Singalpage;
