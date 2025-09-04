import React from 'react';

const InputField = ({ label, type = 'text', value, onChange, error, name, placeholder }) => (
  <div className="mb-4 w-full">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-3 py-2 border-b-2 border-teal-700 focus:outline-none focus:border-teal-500 bg-transparent`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default InputField;
