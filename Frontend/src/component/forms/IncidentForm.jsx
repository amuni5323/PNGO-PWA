import React, { useState } from 'react';

const IncidentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    incidentDetails: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Form submitted!');
  };

  return (
    <form className="max-w-xl mx-auto mt-8 p-6 border rounded shadow-md bg-white" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-4">Incident and Casualties Form</h2>

      <label className="block mb-2">Name</label>
      <input 
        type="text" 
        name="name" 
        value={formData.name} 
        onChange={handleChange} 
        className="w-full border rounded p-2 mb-4" 
        required 
      />

      <label className="block mb-2">Email</label>
      <input 
        type="email" 
        name="email" 
        value={formData.email} 
        onChange={handleChange} 
        className="w-full border rounded p-2 mb-4" 
        required 
      />

      <label className="block mb-2">Incident Details</label>
      <textarea 
        name="incidentDetails" 
        value={formData.incidentDetails} 
        onChange={handleChange} 
        className="w-full border rounded p-2 mb-4" 
        rows="5"
        required 
      />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Submit
      </button>
    </form>
  );
};

export default IncidentForm;
