import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function BlogList() {
  return (
    <div className="blog-list">
      <header className="blog-header">
        <h1>The Dev Blog</h1>
        <p>Thoughts on web development, React, and modern tooling.</p>
      </header>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <article key={blog.id} className="blog-card">
            <img src={blog.coverImage} alt={blog.title} className="blog-card-image" />
            <div className="blog-card-body">
              <div className="blog-card-tags">
                {blog.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <h2 className="blog-card-title">
                <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
              </h2>
              <p className="blog-card-excerpt">{blog.excerpt}</p>
              <div className="blog-card-meta">
                <span>{blog.author}</span>
                <span>{new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
