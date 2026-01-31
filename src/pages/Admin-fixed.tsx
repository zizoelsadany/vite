import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Save, X, Edit2, Trash2, Plus, LogOut, Upload } from 'lucide-react';
import { Project, Course, VetInfo } from '../types';

const Admin: React.FC = () => {
  const { logout } = useAuth();
  const { state, dispatch } = useApp();
  const { projects, courses, vetInfo } = state;
  
  const [activeTab, setActiveTab] = useState('vetInfo');
  const [editingVetInfo, setEditingVetInfo] = useState<VetInfo>(vetInfo);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const handleVetInfoUpdate = () => {
    dispatch({ type: 'UPDATE_VET_INFO', payload: editingVetInfo });
  };

  const handleProjectSave = () => {
    if (editingProject) {
      if (projects.find(p => p.id === editingProject.id)) {
        dispatch({ type: 'UPDATE_PROJECT', payload: editingProject });
      } else {
        dispatch({ type: 'ADD_PROJECT', payload: { ...editingProject, id: Date.now().toString() } });
      }
      setEditingProject(null);
    }
  };

  const handleProjectImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingProject) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditingProject({ ...editingProject, imageUrl: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCourseSave = () => {
    if (editingCourse) {
      if (courses.find(c => c.id === editingCourse.id)) {
        dispatch({ type: 'UPDATE_COURSE', payload: editingCourse });
      } else {
        dispatch({ type: 'ADD_COURSE', payload: { ...editingCourse, id: Date.now().toString() } });
      }
      setEditingCourse(null);
    }
  };

  const handleCourseImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingCourse) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditingCourse({ ...editingCourse, imageUrl: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVetInfoImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditingVetInfo({ ...editingVetInfo, imageUrl: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch({ type: 'DELETE_PROJECT', payload: id });
    }
  };

  const handleDeleteCourse = (id: string) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      dispatch({ type: 'DELETE_COURSE', payload: id });
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">Admin Panel</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-300">Manage your veterinary website content</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-300 transform hover:scale-105 shadow-medium"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </button>
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('vetInfo')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'vetInfo'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            Veterinary Info
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'projects'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'courses'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            Courses
          </button>
        </nav>
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h2>
            <button
              onClick={() => setEditingProject({
                id: '',
                title: '',
                description: '',
                imageUrl: 'https://via.placeholder.com/400x300',
                date: new Date().toISOString().split('T')[0]
              })}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </button>
          </div>

          {editingProject && (
            <div className="mb-8 p-6 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">
                {editingProject.id ? 'Edit Project' : 'Add New Project'}
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={editingProject.date}
                      onChange={(e) => setEditingProject({ ...editingProject, date: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Image</label>
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={editingProject.imageUrl}
                        alt={editingProject.title}
                        className="w-full h-48 object-cover rounded-lg border-2 border-gray-300"
                      />
                      <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProjectImageChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          aria-label="Upload image"
                        />
                        <div className="bg-white/90 rounded-full p-2">
                          <Upload className="h-6 w-6 text-gray-600" />
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload project image</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">JPG, PNG, GIF (Max 5MB)</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    onClick={handleProjectSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </button>
                  <button
                    onClick={() => setEditingProject(null)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 flex items-center"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <p className="text-sm text-gray-500 mb-4">{project.date}</p>
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setEditingProject(project)}
                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 flex items-center"
                  >
                    <Edit2 className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProject(project.id)}
                    className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 flex items-center"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
