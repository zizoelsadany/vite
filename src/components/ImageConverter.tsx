import React, { useState } from 'react';
import { Upload, Copy, Check, Image, Code } from 'lucide-react';
import { addBuiltinImage } from '../data/builtinImages';

const ImageConverter: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [base64Output, setBase64Output] = useState('');
  const [imageKey, setImageKey] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImageKey(file.name.split('.')[0].toLowerCase().replace(/[^a-z0-9]/g, '-'));
      convertToBase64(file);
    }
  };

  const convertToBase64 = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setBase64Output(result);
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = () => {
    const codeToAdd = `  '${imageKey}': '${base64Output}',`;
    navigator.clipboard.writeText(codeToAdd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addToBuiltin = () => {
    if (base64Output && imageKey) {
      addBuiltinImage(imageKey, base64Output);
      alert(`Image "${imageKey}" added to console! Copy the code and add it to builtinImages.ts`);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-8 border border-neutral-200 dark:border-neutral-700">
      <div className="flex items-center mb-6">
        <div className="bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-3 mr-4">
          <Image className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Image to Base64 Converter</h2>
      </div>

      <div className="space-y-6">
        {/* Upload Section */}
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-6 border border-primary-100 dark:border-primary-800">
          <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100 mb-3">
            Upload Image
          </h3>
          <div className="space-y-4">
            <label className="flex items-center px-4 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-all duration-300 cursor-pointer">
              <Upload className="h-4 w-4 mr-2" />
              Choose Image
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
            
            {selectedFile && (
              <div className="text-sm text-primary-700 dark:text-primary-300">
                <p><strong>Selected:</strong> {selectedFile.name}</p>
                <p><strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB</p>
                <p><strong>Key:</strong> {imageKey}</p>
              </div>
            )}
          </div>
        </div>

        {/* Output Section */}
        {base64Output && (
          <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6 border border-accent-100 dark:border-accent-800">
            <h3 className="text-lg font-semibold text-accent-900 dark:text-accent-100 mb-3">
              Base64 Output
            </h3>
            <div className="space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-lg p-4 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono text-neutral-600 dark:text-neutral-400">Code to add:</span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center px-3 py-1 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors text-sm"
                  >
                    {copied ? <Check className="h-3 w-3 mr-1" /> : <Copy className="h-3 w-3 mr-1" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <code className="text-xs text-neutral-700 dark:text-neutral-300 break-all">
                  '{imageKey}': '{base64Output.substring(0, 50)}...',
                </code>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={addToBuiltin}
                  className="flex items-center px-4 py-2 bg-accent-500 text-white rounded-xl hover:bg-accent-600 transition-all duration-300"
                >
                  <Code className="h-4 w-4 mr-2" />
                  Add to Built-in
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-neutral-50 dark:bg-neutral-900/20 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
            How to Make Images Permanent
          </h3>
          <ol className="space-y-2 text-neutral-700 dark:text-neutral-300">
            <li className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>Upload an image using the button above</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>Copy the generated code</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>Open <code className="bg-neutral-200 dark:bg-neutral-700 px-2 py-1 rounded">src/data/builtinImages.ts</code></span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">4.</span>
              <span>Add the code to the <code className="bg-neutral-200 dark:bg-neutral-700 px-2 py-1 rounded">BUILTIN_IMAGES</code> object</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">5.</span>
              <span>Deploy your website - images will work automatically!</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ImageConverter;
