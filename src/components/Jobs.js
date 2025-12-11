// src/components/JobApplication.js
import React, { useState } from "react";
import "../App.css";

export default function JobApplication() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    job: "",
    qualification: "",
    university: "",
    graduationYear: "",
    dob: "",
    department: "",
    grade: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Job Application submitted:", formData);
    alert("Your application has been submitted!");
    setFormData({
      name: "", email: "", phone: "", address: "", job: "",
      qualification: "", university: "", graduationYear: "",
      dob: "", department: "", grade: "", message: ""
    });
  };

  return (
    <div className="job-container">
      <h1 className="job-title">Apply for the job</h1>
      <form onSubmit={handleSubmit} className="job-form">
        <label>
          Name *
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Your Name"
          />
        </label>

        <label>
          Email *
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
          />
        </label>

        <label>
          Phone Number *
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Your Phone"
          />
        </label>

        <label>
          Address *
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter Your Address"
          />
        </label>

        <label>
          Select a job *
          <select name="job" value={formData.job} onChange={handleChange}>
            <option value="">Select a job</option>
            <option value="frontend">Front-End Developer</option>
            <option value="backend">Back-End Developer</option>
            <option value="designer">UI/UX Designer</option>
          </select>
        </label>

        <label>
          Qualification
          <input
            type="text"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            placeholder="Enter Your Qualification"
          />
        </label>

        <label>
          University *
          <input
            type="text"
            name="university"
            value={formData.university}
            onChange={handleChange}
            placeholder="Enter Your University"
          />
        </label>

        <label>
          Graduation Year *
          <input
            type="text"
            name="graduationYear"
            value={formData.graduationYear}
            onChange={handleChange}
            placeholder="Enter Your Graduation Year"
          />
        </label>

        <label>
          Date of Birth
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
          />
        </label>

        <label>
          Department *
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter Your Department"
          />
        </label>

        <label>
          Grade *
          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            placeholder="Enter Your Grade"
          />
        </label>

        <label>
          Comment or Message *
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows={4}
          />
        </label>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
