import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './Pages/Home';
import Projects from './Pages/Projects';
import ProjectDetail from './Pages/ProjectDetail';
import Blog from './Pages/Blog';
import BlogPost from './Pages/BlogPost';
import About from './Pages/About';
import Admin from './Pages/Admin';
import Login from './Pages/Login';
import { ProjectProvider } from './context/ProjectContext';
import './App.css';

function App() {
  return (
    <ProjectProvider>
      <Router>
        <div className="App min-h-screen bg-gray-50">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ProjectProvider>
  );
}

export default App;