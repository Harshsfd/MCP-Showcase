import React from "react";
import { useParams } from "react-router-dom";

const BlogPost = () => {
  const { id } = useParams();

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
      <h1 className="text-2xl font-bold text-primary-600 mb-4">
        Blog Post {id}
      </h1>
      <p className="text-gray-700 leading-relaxed">
        This is a placeholder for blog post <strong>{id}</strong>. 
        You can fetch blog content dynamically here.
      </p>
    </div>
  );
};

export default BlogPost;
