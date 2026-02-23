import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="not-found">
        <h1>Blog Not Found</h1>
        <p>The blog post you're looking for doesn't exist.</p>
        <Link to="/" className="back-link">&larr; Back to all posts</Link>
      </div>
    );
  }

  return (
    <div className="blog-detail">
      <Link to="/" className="back-link">&larr; Back to all posts</Link>

      <article className="blog-article">
        <img src={blog.coverImage} alt={blog.title} className="blog-article-image" />

        <div className="blog-article-tags">
          {blog.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <h1 className="blog-article-title">{blog.title}</h1>

        <div className="blog-article-meta">
          <span>By {blog.author}</span>
          <span className="meta-separator">|</span>
          <span>{new Date(blog.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}</span>
        </div>

        <div className="blog-article-content">
          {blog.content.split("\n\n").map((paragraph, i) => {
            if (paragraph.startsWith("## ")) {
              return <h2 key={i}>{paragraph.replace("## ", "")}</h2>;
            }
            if (paragraph.startsWith("```")) {
              const lines = paragraph.split("\n");
              const code = lines.slice(1, -1).join("\n");
              return (
                <pre key={i}>
                  <code>{code}</code>
                </pre>
              );
            }
            if (paragraph.startsWith("| ")) {
              const rows = paragraph.split("\n").filter((r) => !r.startsWith("|-"));
              const headers = rows[0]?.split("|").filter(Boolean).map((h) => h.trim());
              const body = rows.slice(1);
              return (
                <table key={i}>
                  <thead>
                    <tr>
                      {headers?.map((h, j) => <th key={j}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {body.map((row, ri) => (
                      <tr key={ri}>
                        {row.split("|").filter(Boolean).map((cell, ci) => (
                          <td key={ci}>{cell.trim()}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            }
            if (paragraph.startsWith("- ")) {
              const items = paragraph.split("\n").map((item) => item.replace(/^- /, ""));
              return (
                <ul key={i}>
                  {items.map((item, j) => (
                    <li key={j} dangerouslySetInnerHTML={{
                      __html: item
                        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                        .replace(/`(.+?)`/g, "<code>$1</code>"),
                    }} />
                  ))}
                </ul>
              );
            }
            if (paragraph.match(/^\d+\. /)) {
              const items = paragraph.split("\n").map((item) => item.replace(/^\d+\.\s/, ""));
              return (
                <ol key={i}>
                  {items.map((item, j) => (
                    <li key={j} dangerouslySetInnerHTML={{
                      __html: item
                        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                        .replace(/`(.+?)`/g, "<code>$1</code>"),
                    }} />
                  ))}
                </ol>
              );
            }
            return (
              <p key={i} dangerouslySetInnerHTML={{
                __html: paragraph
                  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                  .replace(/`(.+?)`/g, "<code>$1</code>"),
              }} />
            );
          })}
        </div>
      </article>
    </div>
  );
}
