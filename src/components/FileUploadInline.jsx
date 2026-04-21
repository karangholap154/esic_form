import React, { useState, useRef } from 'react';
import { Upload } from 'lucide-react';

const FileUploadInline = ({ label, name, required, accept, maxSizeKB, minSizeKB }) => {
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setError('');
    if (file) {
      const sizeKB = file.size / 1024;
      if (minSizeKB && sizeKB < minSizeKB) {
        setError(`File size must be at least ${minSizeKB}KB.`);
        e.target.value = null;
        setFileName('');
      } else if (maxSizeKB && sizeKB > maxSizeKB) {
        setError(`File size must be less than ${maxSizeKB}KB.`);
        e.target.value = null;
        setFileName('');
      } else {
        setFileName(file.name);
      }
    } else {
      setFileName('');
    }
  };

  return (
    <div className="flex flex-col space-y-1.5 mb-4">
      <label className="text-sm font-medium text-gray-800">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div
        className="relative flex items-center justify-between border border-gray-200 border-dashed rounded-xl px-3 py-2 bg-white hover:border-blue-400 transition-colors"
      >
        <span className="text-sm text-gray-500 ml-1 truncate">{fileName || 'Choose JPG (50–100 KB)'}</span>
        <button type="button" title="Upload" className="bg-blue-50 text-blue-600 p-1.5 rounded-full text-xs font-medium pointer-events-none">
          <Upload className="h-4 w-4" />
        </button>
        <input
          type="file"
          name={name}
          ref={fileInputRef}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept={accept}
          required={required}
          onChange={handleFileChange}
        />
      </div>
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
};

export default FileUploadInline;
