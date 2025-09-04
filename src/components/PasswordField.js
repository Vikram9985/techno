import React, { useState } from 'react';

const PasswordField = ({ label, value, onChange, error, name, placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-4 w-full relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={show ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border-b-2 border-teal-700 focus:outline-none focus:border-teal-500 bg-transparent`}
      />
      <span
        className="absolute right-3 top-8 cursor-pointer text-gray-500"
        onClick={() => setShow(!show)}
        aria-label="Toggle password visibility"
      >
        {show ? '🙈' : '👁️'}
      </span>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default PasswordField;
