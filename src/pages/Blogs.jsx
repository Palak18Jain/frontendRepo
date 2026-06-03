import React from "react";
import "../styleCss/Blogs.css";
import {blogsData} from "../data/blogsData";

function Blogs() {


  return (
    <div className="blogs-page">

      {/* HERO */}
      <div className="blogs-hero">
        <div className="blogs-overlay"></div>

        <div className="blogs-hero-content">
          <h1>Travel Blogs</h1>
          <p>
            Explore travel stories, guides, tips and destination inspiration.
          </p>
        </div>
      </div>

      {/* BLOGS */}
      <div className="blogs-container">

        <div className="blogs-grid">
          {blogsData.map((blog) => (
            <div className="blog-card" key={blog.id}>

              <div className="blog-image-box">
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className="blog-content">

                <div className="blog-meta">
                  <span>{blog.date}</span>
                  <span>{blog.author}</span>
                </div>

                <h2>{blog.title}</h2>

                <p>{blog.description}</p>

                <button className="read-btn">
                  Read More
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Blogs;