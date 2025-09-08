import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import axios from 'axios';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/projects/${id}`);
        setProject(response.data.data);
      } catch (err) {
        setError('Failed to load project');
        console.error('Error fetching project:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleDownload = () => {
    if (project.file_url) {
      window.open(project.file_url, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="h-64 bg-gray-200 rounded mb-6"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 text-center">
        <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Project Not Found</h2>
        <p className="text-gray-600 mb-4">{error || 'The requested project could not be found.'}</p>
        <Link to="/projects" className="text-primary-600 hover:text-primary-700 font-semibold">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/projects" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Projects
      </Link>

      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        {project.image_url && (
          <img 
            src={project.image_url} 
            alt={project.title}
            className="w-full h-64 object-cover"
          />
        )}
        
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              project.level === 'Basic' ? 'bg-green-100 text-green-800' :
              project.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {project.level}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(project.created_at).toLocaleDateString()}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">{project.title}</h1>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags && project.tags.split(',').map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                {tag.trim()}
              </span>
            ))}
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed">{project.description}</p>
          </div>

          {project.code_snippet && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Code Snippet</h3>
              <SyntaxHighlighter 
                language="python" 
                style={tomorrow}
                className="rounded-lg"
                showLineNumbers
              >
                {project.code_snippet}
              </SyntaxHighlighter>
            </div>
          )}

          {project.file_url && (
            <div className="border-t pt-6">
              <button
                onClick={handleDownload}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Project Files
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default ProjectDetail;