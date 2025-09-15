import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("home");
  const [showForm, setShowForm] = useState(false);

  // Initialize blogs from localStorage
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem("blogs");
    return savedBlogs ? JSON.parse(savedBlogs) : [];
  });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: ""
  });
  const [activeBlog, setActiveBlog] = useState(null);

  // Save blogs to localStorage whenever blogs state changes
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  const handleScroll = (id) => {
    setActive(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.image) {
      setBlogs([...blogs, formData]);
      setFormData({ title: "", description: "", image: "" });
      setShowForm(false);
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MyBlog</div>
        <ul className="nav-links">
          <li onClick={() => handleScroll("home")} className={active === "home" ? "active" : ""}>Home</li>
          <li onClick={() => handleScroll("about")} className={active === "about" ? "active" : ""}>About</li>
          <li onClick={() => handleScroll("blogs")} className={active === "blogs" ? "active" : ""}>Blogs</li>
          <li onClick={() => handleScroll("contact")} className={active === "contact" ? "active" : ""}>Contact</li>
        </ul>
        <button className="blog-btn" onClick={() => setShowForm(true)}>Create My Blog</button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>Share Your Stories With the World</h1>
        <p>A simple platform for writers and creators to publish their ideas beautifully.</p>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          MyBlog is a simple blogging platform where you can create, publish,
          and share your ideas instantly. Whether you are a writer, a creator,
          or just love journaling, this is your space.
        </p>
      </section>

      {/* Blogs */}
      <section id="blogs" className="blogs">
        <h2>Latest Blogs</h2>
        <div className="blog-grid">
          {blogs.length === 0 ? (
            <p className="no-blogs">No blogs yet. Click "Create My Blog" to add one!</p>
          ) : (
            blogs.map((blog, index) => (
              <div
                key={index}
                className="blog-card"
                onClick={() => setActiveBlog(blog)}
              >
                <img src={blog.image} alt={blog.title} />
                <div className="blog-card-content">
                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>Email: follow@myblog.com</p>
        <p>Phone: +91 7899992451</p>
      </section>

      {/* Footer */}
      <footer className="footer">© 2025 MyBlog. All rights reserved.</footer>

      {/* Create Blog Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create a Blog</h2>
            <form onSubmit={handleFormSubmit}>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                required
              />
              <div className="modal-buttons">
                <button type="submit">Add Blog</button>
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Blog Detail Modal */}
      {activeBlog && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{activeBlog.title}</h2>
            <img src={activeBlog.image} alt={activeBlog.title} style={{ width: "100%", borderRadius: "8px", marginBottom: "15px" }} />
            <p>{activeBlog.description}</p>
            <div className="modal-buttons">
              <button onClick={() => setActiveBlog(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;