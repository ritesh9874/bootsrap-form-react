import React, { useState } from 'react';
import '../styles/form.css';

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };


  return (
    <form onSubmit={handleSubmit} className="form-card p-4 shadow bg-light rounded">
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter your name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Message</label>
        <textarea
          name="message"
          className="form-control"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Type your message"
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary w-100">Submit</button>

      {submitted && (
        <div className="alert alert-success mt-3 fade show" role="alert">
          Thank you for contacting us!
        </div>
      )}
    </form>
  );
};

export default Form;