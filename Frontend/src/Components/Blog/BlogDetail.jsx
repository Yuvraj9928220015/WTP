import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { API_URL, SITE_URL } from "../../config";
import { applySeo } from "./seo";
import "./blog-detail.css";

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

function stripUnderlineTags(text) {
  if (!text) return "";
  return text.replace(/<\/?u[^>]*>/gi, "");
}

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | done | notfound

  // Blog fetch
  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setBlog(null);

    fetch(`${API_URL}/api/blogs/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Blog not found");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setBlog(data);
        setStatus("done");
      })
      .catch((err) => {
        console.error("Blog fetch error:", err);
        if (!cancelled) setStatus("notfound");
      });

    window.scrollTo(0, 0);

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Title / meta / canonical
  useEffect(() => {
    if (!blog) return;
    return applySeo({
      title: blog.pageTitle || blog.title,
      description: blog.metaDescription || "",
      canonical: `${SITE_URL}/blogs/${blog.urlHandle || blog.slug}/`,
      image: blog.image ? resolveImage(blog.image) : undefined,
    });
  }, [blog]);

  // Admin ka custom script / JSON-LD ko <head> me inject karo
  // (dangerouslySetInnerHTML se <script> execute nahi hota)
  useEffect(() => {
    if (!blog?.script) return;

    const tmp = document.createElement("div");
    tmp.innerHTML = blog.script;

    const added = [];
    tmp.querySelectorAll("script").forEach((old) => {
      const s = document.createElement("script");
      Array.from(old.attributes).forEach((a) => s.setAttribute(a.name, a.value));
      s.text = old.textContent;
      s.setAttribute("data-blog-script", "true");
      document.head.appendChild(s);
      added.push(s);
    });

    return () => added.forEach((s) => s.remove());
  }, [blog]);

  if (status === "loading") {
    return (
      <div className="blog-detail-container">
        <p className="loading-text">Loading...</p>
      </div>
    );
  }

  if (status === "notfound" || !blog) {
    return (
      <div className="blog-detail-container">
        <p className="error-text">Blog not found.</p>
        <Link to="/blogs" className="blog-back-btn">
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  const cleanedBody = stripUnderlineTags(blog.content || "");

  return (
    <div className="blog-detail-container">
      <Link to="/blogs" className="blog-back-btn">
        ← Back to Blogs
      </Link>

      <h1 className="blog-title">{blog.title}</h1>

      <div className="blog-meta">
        <span>By {blog.author || "Admin"}</span>
        {"  •  "}
        <span>{formatDate(blog.createdAt)}</span>
      </div>

      <div className="blog-cover-wrapper">
        <img
          src={resolveImage(blog.image)}
          alt={blog.altTag || blog.title}
          className="blog-cover-image"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div className="blog-detail-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{cleanedBody}</ReactMarkdown>
      </div>
    </div>
  );
}