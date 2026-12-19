import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL, SITE_URL } from "../../config";
import { applySeo } from "./seo";
import "./blog.css";

const TITLE = "Latest Insights on Fashion, Jewellery & Lifestyle Trends | Blog";
const DESCRIPTION =
  "Explore our blogs for the latest updates, fashion inspiration, trends, styling tips & lifestyle insights.";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function resolveImage(img) {
  if (!img) return "/placeholder.png";
  return img.startsWith("http") ? img : `${API_URL}${img}`;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    return applySeo({
      title: TITLE,
      description: DESCRIPTION,
      canonical: `${SITE_URL}/blogs/`,
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_URL}/api/blogs/category/Blog`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setBlogs(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Blog fetch error:", err);
        if (!cancelled) setError("Blogs load nahi ho paye. Backend chal raha hai?");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="blog-container">
        <h1 className="blog-main-title">Blog</h1>
        <div className="blog-loading">
          <div className="loading-spinner"></div>
          <p>Loading blogs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-container">
        <h1 className="blog-main-title">Blog</h1>
        <div className="blog-empty">{error}</div>
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="blog-container">
        <h1 className="blog-main-title">Blog</h1>
        <div className="blog-empty">No blogs published yet.</div>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <h1 className="blog-main-title">Blogs</h1>

      <div className="blog-list">
        {blogs.map((blog) => {
          const blogLink = `/blogs/${blog.urlHandle || blog.slug || blog._id}`;

          return (
            <div className="blog-card" key={blog._id}>
              <div className="blog-image-wrapper">
                <Link to={blogLink} className="blog-image-link">
                  <img
                    src={resolveImage(blog.image)}
                    alt={blog.altTag || blog.title}
                    width={1200}
                    height={600}
                    className="blog-image"
                    loading="lazy"
                  />
                </Link>

                <Link to={blogLink} className="blog-badge">
                  Blog
                </Link>
              </div>

              <div className="blog-content">
                <h2 className="blog-title">
                  <Link to={blogLink} style={{ textDecoration: "none", color: "inherit" }}>
                    {blog.title}
                  </Link>
                </h2>

                <p className="blog-description">{blog.metaDescription}</p>

                <div className="blog-meta">
                  <span className="blog-author">By {blog.author || "Admin"}</span>
                  <span className="blog-date">{formatDate(blog.createdAt)}</span>
                </div>

                <Link to={blogLink}>
                  <button className="blog-readmore-btn">
                    Read More
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}