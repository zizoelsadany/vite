import React, { useState } from 'react';
import { Download, Upload, AlertCircle, CheckCircle, Image } from 'lucide-react';

const ImageBackup: React.FC = () => {
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const exportImages = () => {
    try {
      // Get all images from localStorage
      const images = localStorage.getItem('vet-publicImages') || localStorage.getItem('publicImages');
      if (!images) {
        setMessage('No images found to export');
        setImportStatus('error');
        return;
      }

      const imagesData = JSON.parse(images);
      
      // Create a JSON file with the images
      const dataStr = JSON.stringify(imagesData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      // Create download link
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `vet-website-images-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setMessage('Images exported successfully! Save this file and upload it when deploying.');
      setImportStatus('success');
    } catch (error) {
      setMessage('Error exporting images');
      setImportStatus('error');
    }
  };

  const importImages = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imagesData = JSON.parse(e.target?.result as string);
          
          // Save to localStorage
          const serialized = JSON.stringify(imagesData);
          localStorage.setItem('vet-publicImages', serialized);
          localStorage.setItem('publicImages', serialized);
          
          // Also save to a global variable for deployment
          window.__VET_WEBSITE_IMAGES__ = imagesData;
          
          setMessage('Images imported successfully! Refresh the page to see them.');
          setImportStatus('success');
          
          // Refresh after 2 seconds
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        } catch (error) {
          setMessage('Error: Invalid image file format');
          setImportStatus('error');
        }
      };
      reader.readAsText(file);
    } catch (error) {
      setMessage('Error reading file');
      setImportStatus('error');
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-8 border border-neutral-200 dark:border-neutral-700">
      <div className="flex items-center mb-6">
        <div className="bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-3 mr-4">
          <Image className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Image Backup & Restore</h2>
      </div>

      <div className="space-y-6">
        {/* Export Section */}
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-6 border border-primary-100 dark:border-primary-800">
          <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100 mb-3">
            Export Images (For Deployment)
          </h3>
          <p className="text-primary-700 dark:text-primary-300 mb-4">
            Download your images to include them in the deployed website. This creates a backup file with all your uploaded images.
          </p>
          <button
            onClick={exportImages}
            className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-all duration-300 transform hover:scale-105"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Images
          </button>
        </div>

        {/* Import Section */}
        <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6 border border-accent-100 dark:border-accent-800">
          <h3 className="text-lg font-semibold text-accent-900 dark:text-accent-100 mb-3">
            Import Images (After Deployment)
          </h3>
          <p className="text-accent-700 dark:text-accent-300 mb-4">
            Upload your images backup file to restore images on the deployed website.
          </p>
          <label className="flex items-center px-4 py-2 bg-accent-500 text-white rounded-xl hover:bg-accent-600 transition-all duration-300 transform hover:scale-105 cursor-pointer">
            <Upload className="h-4 w-4 mr-2" />
            Import Images
            <input
              type="file"
              accept=".json"
              onChange={importImages}
              className="hidden"
            />
          </label>
        </div>

        {/* Status Message */}
        {message && (
          <div className={`rounded-xl p-4 flex items-center ${
            importStatus === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            {importStatus === 'success' ? (
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-3" />
            )}
            <p className={`${
              importStatus === 'success' 
                ? 'text-green-700 dark:text-green-300' 
                : 'text-red-700 dark:text-red-300'
            }`}>
              {message}
            </p>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-neutral-50 dark:bg-neutral-900/20 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
            How to Make Images Work on GitHub Pages
          </h3>
          <ol className="space-y-2 text-neutral-700 dark:text-neutral-300">
            <li className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>Click "Export Images" to download your images backup file</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>Deploy your website to GitHub Pages</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>Visit your deployed website</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">4.</span>
              <span>Click "Import Images" and upload the backup file</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">5.</span>
              <span>Refresh the page - your images will appear!</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

// Add type declaration for global variable
declare global {
  interface Window {
    __VET_WEBSITE_IMAGES__?: any;
  }
}

export default ImageBackup;
