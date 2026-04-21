import React from 'react';

const SelectField = ({ label, name, options, required, onChange, value }) => (
  <div className="flex flex-col space-y-1.5 mb-4">
    <label className="text-sm font-medium text-gray-800">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <select
      name={name}
      required={required}
      onChange={onChange}
      {...(value !== undefined ? { value } : { defaultValue: "" })}
      className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-shadow text-gray-800 bg-white"
    >
      <option value="" disabled>Select an option</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

export default SelectField;
