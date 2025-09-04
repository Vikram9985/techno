import React from 'react';

const Button = ({ children, ...props }) => (
  <button
    className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 transition"
    {...props}
  >
    {children}
  </button>
);

export default Button;
