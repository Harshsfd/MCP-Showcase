import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const getLevelColor = (level) => {
    switch (level) {
      case 'Basic':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {project.image_url && (
        <img 
          src={project.image_url} 
          alt={project.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(project.level)}`}>
            {project.level}
          </span>
          <span className="text-sm text-gray-500">
            {new Date(project.created_at).toLocaleDateString()}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags && project.tags.split(',').map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              {tag.trim()}
            </span>
          ))}
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="inline-block bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition-colors"
        >
          View Project
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;