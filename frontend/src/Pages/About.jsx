import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">About MCP Showcase</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">What is MCP?</h2>
        <p className="text-gray-700 mb-4">
          The Model Context Protocol (MCP) is a standard for connecting AI models to external data sources and tools.
          It enables developers to create servers that provide context to AI models, enhancing their capabilities
          with real-time data, specialized tools, and custom functionality.
        </p>
        <p className="text-gray-700">
          This showcase demonstrates various MCP server implementations, from basic examples to advanced
          real-world applications.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Project Levels</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 border border-green-200 rounded-lg bg-green-50">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Basic</h3>
            <p className="text-green-700">
              Simple MCP servers demonstrating core concepts and basic functionality.
            </p>
          </div>
          <div className="text-center p-4 border border-yellow-200 rounded-lg bg-yellow-50">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Intermediate</h3>
            <p className="text-yellow-700">
              More complex implementations with multiple tools and data sources.
            </p>
          </div>
          <div className="text-center p-4 border border-red-200 rounded-lg bg-red-50">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Advanced</h3>
            <p className="text-red-700">
              Production-ready MCP servers with authentication, caching, and advanced features.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
        <p className="text-gray-700 mb-4">
          To explore the MCP projects showcased here:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Browse the projects page to see all available implementations</li>
          <li>Filter by level or tags to find projects that match your interests</li>
          <li>Click on any project to view detailed explanations and code snippets</li>
          <li>Download the project files to experiment with the code yourself</li>
          <li>Check out the blog for tutorials and in-depth MCP concepts</li>
        </ol>
      </div>
    </div>
  );
};

export default About;