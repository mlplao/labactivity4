import React, { useState } from 'react';
import axios from 'axios';

function RegisterForm() {
  const [form, setForm] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    gender: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://127.0.0.1:8000/api/users/', form)
      .then(() => alert('User Registered!'))
      .catch(() => alert('Registration Failed!'));
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="firstname" placeholder="First Name" onChange={handleChange} value={form.firstname} />
        <input name="lastname" placeholder="Last Name" onChange={handleChange} value={form.lastname} />
        <input name="email" placeholder="Email" onChange={handleChange} value={form.email} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} value={form.password} />
        <input name="gender" placeholder="Gender" onChange={handleChange} value={form.gender} />
        <button type="submit">SUBMIT</button>
      </form>
    </div>
  );
}

export default RegisterForm;