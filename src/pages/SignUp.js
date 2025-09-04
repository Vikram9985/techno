import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';

const validateName = value => /^[A-Za-z\s]+$/.test(value);
const validateUsername = value => /^[A-Za-z0-9@._-]+$/.test(value);
const validateEmail = value => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value);
const validatePhone = value => /^\+\d{1,3}\d{10}$/.test(value);
const validatePassword = value => /^[A-Za-z0-9@._-]+$/.test(value);

const SignUp = () => {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirm: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    let newErrors = {};
    if (!form.name || !validateName(form.name)) {
      newErrors.name = 'Name must contain only alphabets.';
    }
    if (!form.username || !validateUsername(form.username)) {
      newErrors.username = 'Username must be alphanumeric or special characters.';
    }
    if (!form.email || !validateEmail(form.email)) {
      newErrors.email = 'Email must be a valid Gmail address.';
    }
    if (!form.phone || !validatePhone(form.phone)) {
      newErrors.phone = 'Phone must include country code and 10 digits.';
    }
    if (!form.password || !validatePassword(form.password)) {
      newErrors.password = 'Password must be alphanumeric or special characters.';
    }
    if (form.username === form.password) {
      newErrors.password = 'Username and password cannot be the same.';
    }
    if (form.confirm !== form.password) {
      newErrors.confirm = 'Passwords do not match.';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      // Simulate sign up
      alert('Sign up successful!');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-100">
      <div className="bg-white w-full max-w-xl rounded shadow-lg">
        <div className="bg-teal-700 text-white py-8 px-4 text-center rounded-t">
          <h2 className="text-2xl font-mono mb-2">Create new Account</h2>
        </div>
        <form className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <InputField
            label="NAME"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Enter your name"
          />
          <InputField
            label="USERNAME"
            name="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
            placeholder="Enter your username"
          />
          <InputField
            label="EMAIL"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="Enter your Gmail address"
          />
          <InputField
            label="PHONE NO."
            name="phone"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="e.g. +911234567890"
          />
          <PasswordField
            label="NEW PASSWORD"
            name="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Enter your password"
          />
          <PasswordField
            label="CONFIRM NEW PASSWORD"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
            placeholder="Confirm your password"
          />
          <div className="md:col-span-2 mt-4">
            <Button type="submit">SIGN UP</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
