import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Project, Course, VetInfo } from '../types';
import { Plus, Edit2, Trash2, Save, X, Upload, User, Briefcase, BookOpen, LogOut, Lock, Eye, EyeOff } from 'lucide-react';
import DataBackup from '../components/DataBackup';
import ImageBackup from '../components/ImageBackup';
import ImageConverter from '../components/ImageConverter';
import { publicImagesService } from '../services/PublicImagesService';
import PublicImage from '../components/PublicImage';

const Admin: React.FC = () => {
  const { state, dispatch } = useApp();
  const { isAuthenticated, login, logout } = useAuth();
  const { vetInfo, projects, courses } = state;
  const [activeTab, setActiveTab] = useState<'vetInfo' | 'projects' | 'courses' | 'backup' | 'images' | 'converter'>('vetInfo');
  const [editingVetInfo, setEditingVetInfo] = useState<VetInfo>(vetInfo);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    logout();
    setLoginError('');
  };

  const handleVetInfoUpdate = () => {
    dispatch({ type: 'UPDATE_VET_INFO', payload: editingVetInfo });
    alert('Veterinary information updated successfully!');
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

  const handleProjectImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingProject) {
      try {
        const projectId = editingProject.id || Date.now().toString();
        const publicUrl = await publicImagesService.convertToPublicUrl(file, 'project', projectId);
        setEditingProject({ ...editingProject, imageUrl: publicUrl, id: projectId });
      } catch (error) {
        alert('Failed to upload image. Please try again.');
        console.error('Upload error:', error);
      }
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

  const handleCourseImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingCourse) {
      try {
        const courseId = editingCourse.id || Date.now().toString();
        const publicUrl = await publicImagesService.convertToPublicUrl(file, 'course', courseId);
        setEditingCourse({ ...editingCourse, imageUrl: publicUrl, id: courseId });
      } catch (error) {
        alert('Failed to upload image. Please try again.');
        console.error('Upload error:', error);
      }
    }
  };

  const handleVetInfoImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const publicUrl = await publicImagesService.convertToPublicUrl(file, 'vet', 'main');
        setEditingVetInfo({ ...editingVetInfo, imageUrl: publicUrl });
      } catch (error) {
        alert('Failed to upload image. Please try again.');
        console.error('Upload error:', error);
      }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
      {!isAuthenticated ? (
        // Login Form
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-md">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl p-8 border border-neutral-200 dark:border-neutral-700">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-full p-4 w-20 h-20 mx-auto mb-6">
                  <Lock className="h-12 w-12 text-white mx-auto" />
                </div>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Admin Login</h1>
                <p className="text-neutral-600 dark:text-neutral-300">Enter your password to access the admin panel</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full px-4 py-3 pr-12 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-neutral-700 dark:text-white transition-all duration-300"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                    <p className="text-red-600 dark:text-red-400 text-sm font-medium">{loginError}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 transform hover:scale-105 shadow-medium hover:shadow-large"
                >
                  Login to Admin Panel
                </button>
              </form>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Protected area • Authorized access only
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Admin Panel
        <div className="space-y-8 p-8">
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
            <User className="h-4 w-4 mr-2" />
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
            <Briefcase className="h-4 w-4 mr-2" />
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
            <BookOpen className="h-4 w-4 mr-2" />
            Courses
          </button>
          <button
            onClick={() => setActiveTab('converter')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'converter'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <Upload className="h-4 w-4 mr-2" />
            Converter
          </button>
          <button
            onClick={() => setActiveTab('images')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'images'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <Upload className="h-4 w-4 mr-2" />
            Images
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'backup'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <Save className="h-4 w-4 mr-2" />
            Backup
          </button>
        </nav>
      </div>

      {/* Veterinary Info Tab */}
      {activeTab === 'vetInfo' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Veterinary Information</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  value={editingVetInfo.name}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editingVetInfo.title}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
              <textarea
                value={editingVetInfo.bio}
                onChange={(e) => setEditingVetInfo({ ...editingVetInfo, bio: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                <input
                  type="text"
                  value={editingVetInfo.experience}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, experience: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
                <input
                  type="text"
                  value={editingVetInfo.education}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, education: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editingVetInfo.email}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  value={editingVetInfo.phone}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Profile Image</label>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <PublicImage
                      src={editingVetInfo.imageUrl}
                      alt={vetInfo.name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
                      fallback="https://images.unsplash.com/photo-1601758345942-3d0e2b7b7c5b?w=400&h=400&fit=crop"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white rounded-full p-1 cursor-pointer hover:bg-blue-600">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleVetInfoImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        aria-label="Upload image"
                      />
                      <Upload className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Click the upload icon to add a new profile image</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Supported: JPG, PNG, GIF (Max 5MB)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={editingVetInfo.email}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  value={editingVetInfo.phone}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <input
                  type="text"
                  value={editingVetInfo.address}
                  onChange={(e) => setEditingVetInfo({ ...editingVetInfo, address: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-neutral-700 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleVetInfoUpdate}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    )}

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
                    <PublicImage
                      src={editingProject.imageUrl}
                      alt={editingProject.title}
                      className="w-full h-48 object-cover rounded-lg border-2 border-gray-300"
                      fallback="https://via.placeholder.com/400x300"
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

    {/* Courses Tab */}
    {activeTab === 'courses' && (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Courses</h2>
          <button
            onClick={() => setEditingCourse({
              id: '',
              title: '',
              description: '',
              imageUrl: 'https://via.placeholder.com/400x300',
              duration: '',
              price: 0
            })}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Course
          </button>
        </div>

        {editingCourse && (
          <div className="mb-8 p-6 border border-gray-200 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">
              {editingCourse.id ? 'Edit Course' : 'Add New Course'}
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={editingCourse.title}
                    onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <input
                    type="text"
                    value={editingCourse.duration}
                    onChange={(e) => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                  <input
                    type="number"
                    value={editingCourse.price}
                    onChange={(e) => setEditingCourse({ ...editingCourse, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course Image</label>
                  <div className="relative">
                    <PublicImage
                      src={editingCourse.imageUrl}
                      alt={editingCourse.title}
                      className="w-full h-32 object-cover rounded-lg border-2 border-gray-300"
                      fallback="https://via.placeholder.com/400x300"
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCourseImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        aria-label="Upload image"
                      />
                      <div className="bg-white/90 rounded-full p-2">
                        <Upload className="h-6 w-6 text-gray-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  onClick={handleCourseSave}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </button>
                <button
                  onClick={() => setEditingCourse(null)}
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
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">{course.duration}</span>
                <span className="text-lg font-bold text-blue-600">${course.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setEditingCourse(course)}
                  className="bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 flex items-center"
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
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

    {/* Converter Tab */}
    {activeTab === 'converter' && (
      <ImageConverter />
    )}

    {/* Images Tab */}
    {activeTab === 'images' && (
      <ImageBackup />
    )}

    {/* Backup Tab */}
    {activeTab === 'backup' && (
      <DataBackup />
    )}
        </div>
      )}
    </div>
  );
};

export default Admin;
