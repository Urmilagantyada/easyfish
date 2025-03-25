import React, { useState } from "react";
import "./blogs.css";

const blogPosts = [
  {
    id: 1,
    title: "Fresh Fish Delivered to Your Doorstep",
    date: "March 17, 2025",
    content: "Discover how Easy-Fish ensures fresh and high-quality seafood reaches your home with a seamless ordering experience."
  },
  {
    id: 2,
    title: "Top 5 Health Benefits of Eating Fish",
    date: "March 10, 2025",
    content: "Learn about the amazing health benefits of including fish in your diet, from boosting brain function to improving heart health."
  },
  {
    id: 3,
    title: "How to Choose the Best Fish for Your Meal",
    date: "March 5, 2025",
    content: "Find out tips on selecting the freshest fish and the best ways to prepare them for delicious meals."
  }
];

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="blog-container">
      <h2 className="blog-title">Easy-Fish Blog</h2>
      <div className="blog-list">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-card" onClick={() => setSelectedPost(post)}>
            <h3>{post.title}</h3>
            <p className="blog-date">{post.date}</p>
          </div>
        ))}
      </div>
      {selectedPost && (
        <div className="blog-details">
          <h2>{selectedPost.title}</h2>
          <p className="blog-date">{selectedPost.date}</p>
          <p>{selectedPost.content}</p>
          <button onClick={() => setSelectedPost(null)}>Back to Blogs</button>
        </div>
      )}
    </div>
  );
};

export default Blog;
