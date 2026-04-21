import React from 'react';

const TextareaField = ({ label, name, placeholder, required }) => (
  <div className="flex flex-col space-y-1.5 mb-4">
    <label className="text-sm font-medium text-gray-800">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <textarea
      name={name}
      placeholder={placeholder}
      required={required}
      rows="3"
      className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-shadow text-gray-800 placeholder-gray-400 resize-none bg-white"
    ></textarea>
  </div>
);

export default TextareaField;
