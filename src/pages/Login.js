import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';

const validateUsername = value => /^[A-Za-z0-9@._-]+$/.test(value);
const validatePassword = value => /^[A-Za-z0-9@._-]+$/.test(value);

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    let newErrors = {};
    if (!form.username || !validateUsername(form.username)) {
      newErrors.username = 'Username must be alphanumeric or special characters.';
    }
    if (!form.password || !validatePassword(form.password)) {
      newErrors.password = 'Password must be alphanumeric or special characters.';
    }
    if (form.username === form.password) {
      newErrors.password = 'Username and password cannot be the same.';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      // Simulate login
      alert('Login successful!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-100">
      <div className="bg-white w-full max-w-md rounded shadow-lg">
        <div className="bg-teal-700 text-white py-8 px-4 text-center rounded-t">
          <h2 className="text-3xl font-mono mb-2">Login</h2>
          <p className="font-mono">Sign in to continue</p>
        </div>
        <form className="px-8 py-6" onSubmit={handleSubmit}>
          <InputField
            label="USERNAME"
            name="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
            placeholder="Enter your username"
          />
          <PasswordField
            label="NEW PASSWORD"
            name="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Enter your password"
          />
          <Button type="submit">LOGIN</Button>
        </form>
        <div className="text-center pb-6">
          <span>Don’t have Account? </span>
          <button
            className="text-teal-700 underline"
            onClick={() => navigate('/signup')}
          >
            SignUp
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
