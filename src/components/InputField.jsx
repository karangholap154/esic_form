import React from 'react';

const InputField = ({ label, type = 'text', name, placeholder, required, pattern, maxLength, minLength, title, onChange, value }) => (
  <div className="flex flex-col space-y-1.5 mb-4">
    <label className="text-sm font-medium text-gray-800">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      pattern={pattern}
      maxLength={maxLength}
      minLength={minLength}
      title={title}
      onChange={onChange}
      value={value}
      className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-shadow text-gray-800 placeholder-gray-400 bg-white"
    />
  </div>
);

export default InputField;
