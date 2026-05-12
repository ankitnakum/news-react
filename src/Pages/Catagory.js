import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import News from "./News";

function Catagory() {
  let [catagory, Setcatagory] = useState([]);
  const {type} = useParams();

  const fetchcatagory = async () => {

    let url = "https://real-time-news-data.p.rapidapi.com/search"
    
    const options = {
  method: 'GET',
  url: url,
   params: {
        query: type || "News", 
        limit: '5',
        country: 'IN', 
        lang: 'en'
      },
  headers: {
    'x-rapidapi-key': 'f52bac0a66msh94f0f4a136efd71p19d203jsna37409c4d5b6',
    'x-rapidapi-host': 'real-time-news-data.p.rapidapi.com',
    'Content-Type': 'application/json'
  }
};


    try {

      const response = await axios.request(options);
      Setcatagory(response.data.data)
    } catch (error) {
      console.log("fetchcatagory", error);
    }
  };
  useEffect(() => {
    fetchcatagory();
      window.scrollTo({
      top:0,
      left:0,
      behavior:"smooth"
    })
  }, [type]);
  return (
    <>
      <div className="top-news-area section-padding-100">
        <div className="container">
          <div className="row">
          
          {catagory.length>0? (catagory.map((value,index)=>{
            return(
              <>
            <div className="col-12 col-sm-6 col-lg-4 mb-4">

  <div
    style={{
      height: "100%",
      display: "flex",
      flexDirection: "column"
    }}
  >

    {/* IMAGE */}
    <div
      style={{
        width: "100%",
        height: "250px",
        overflow: "hidden",
        borderRadius: "10px"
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
            display: "block"
          }}
        />

      </Link>

    </div>

    {/* CONTENT */}
    <div style={{ paddingTop: "1px" }}>

      <span className="post-date">

        <Link
          to={`/single/${value.article_id}`}
          state={{ article: value }}
        >
         <p style={{color:"#777",fontSize:"14px", marginBottom:"5px"}}>
  {new Date(value.published_datetime_utc).toLocaleString("en-IN",{
    day:"2-digit",
    month:"short",
    year:"numeric",
    hour:"2-digit",
    minute:"2-digit"
  })}
</p>
        </Link>

      </span>

      
        <Link
          to={`/single/${value.article_id}`}
          state={{ article: value }}
        >
          <h6>{value.title}</h6>
          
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
            )
           })):(<p>Loding ....</p>)}
           
           
          </div>
        </div>
      </div>
    </>
  );
}

export default Catagory;
