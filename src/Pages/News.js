import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

function News() {
  let [news, Setnews] = useState([]);

  const fetchnews = async () => {
    const options = {
      method: "GET",
      url: "https://real-time-news-data.p.rapidapi.com/top-headlines",
      params: {
        limit: "500",
        country: "US",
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
      Setnews(response.data.data);
    } catch (error) {
      console.log("fetchnews", error);
    }
  };
  useEffect(() => {
    fetchnews();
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
            {news.length > 0 ? (
              news.map((value, index) => {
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
                              objectFit: "cover",
                              display: "block",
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
              <p>Loding .....</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default News;
