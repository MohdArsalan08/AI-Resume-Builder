import React, { useState } from 'react';
import './ResumeBuilder.css';
import Swal from 'sweetalert2';

const ResumeBuilder = ({ onPreview }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    experience: [{ company: '', position: '', duration: '', description: '' }],
    education: [{ school: '', degree: '', field: '', year: '' }],
    skills: '',
    certifications: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleExperienceChange = (index, field, value) => {
    const newExperience = [...formData.experience];
    newExperience[index][field] = value;
    setFormData({ ...formData, experience: newExperience });
  };

  const handleEducationChange = (index, field, value) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    setFormData({ ...formData, education: newEducation });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [...formData.experience, { company: '', position: '', duration: '', description: '' }],
    });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { school: '', degree: '', field: '', year: '' }],
    });
  };

  const removeExperience = (index) => {
    setFormData({
      ...formData,
      experience: formData.experience.filter((_, i) => i !== index),
    });
  };

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index),
    });
  };

  const handlePreview = () => {
    if (!formData.fullName || !formData.email) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill in at least your name and email address',
        confirmButtonColor: '#667eea'
      });
      return;
    }
    Swal.fire({
      icon: 'success',
      title: 'Ready to Preview!',
      text: 'Your resume is ready for ATS analysis',
      confirmButtonColor: '#667eea',
      timer: 2000
    });
    onPreview(formData);
  };

  return (
    <div className="resume-builder">
      <div className="form-section">
        <h2>📋 Professional Information</h2>
        <div className="form-group">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleInputChange}
            className="input-field"
          />
        </div>
        <div className="form-row">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            className="input-field"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="input-field"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleInputChange}
            className="input-field"
          />
        </div>
        <div className="form-group">
          <textarea
            name="summary"
            placeholder="Professional Summary (2-3 sentences)"
            value={formData.summary}
            onChange={handleInputChange}
            className="textarea-field"
            rows="3"
          ></textarea>
        </div>
      </div>

      <div className="form-section">
        <h2>💼 Work Experience</h2>
        {formData.experience.map((exp, index) => (
          <div key={index} className="form-block">
            <div className="form-row">
              <input
                type="text"
                placeholder="Company"
                value={exp.company}
                onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Position"
                value={exp.position}
                onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                className="input-field"
              />
            </div>
            <input
              type="text"
              placeholder="Duration (e.g., Jan 2020 - Dec 2022)"
              value={exp.duration}
              onChange={(e) => handleExperienceChange(index, 'duration', e.target.value)}
              className="input-field full"
            />
            <textarea
              placeholder="Job Description & Achievements"
              value={exp.description}
              onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
              className="textarea-field"
              rows="3"
            ></textarea>
            {formData.experience.length > 1 && (
              <button onClick={() => removeExperience(index)} className="btn-remove">
                Remove
              </button>
            )}
          </div>
        ))}
        <button onClick={addExperience} className="btn-add">
          + Add Experience
        </button>
      </div>

      <div className="form-section">
        <h2>🎓 Education</h2>
        {formData.education.map((edu, index) => (
          <div key={index} className="form-block">
            <div className="form-row">
              <input
                type="text"
                placeholder="School/University"
                value={edu.school}
                onChange={(e) => handleEducationChange(index, 'school', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                className="input-field"
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                placeholder="Field of Study"
                value={edu.field}
                onChange={(e) => handleEducationChange(index, 'field', e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Year (e.g., 2020)"
                value={edu.year}
                onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                className="input-field"
              />
            </div>
            {formData.education.length > 1 && (
              <button onClick={() => removeEducation(index)} className="btn-remove">
                Remove
              </button>
            )}
          </div>
        ))}
        <button onClick={addEducation} className="btn-add">
          + Add Education
        </button>
      </div>

      <div className="form-section">
        <h2>🛠️ Skills</h2>
        <textarea
          name="skills"
          placeholder="Enter skills (comma-separated: e.g., Python, React, MongoDB)"
          value={formData.skills}
          onChange={handleInputChange}
          className="textarea-field"
          rows="3"
        ></textarea>
      </div>

      <div className="form-section">
        <h2>🏆 Certifications</h2>
        <textarea
          name="certifications"
          placeholder="Enter certifications (comma-separated)"
          value={formData.certifications}
          onChange={handleInputChange}
          className="textarea-field"
          rows="2"
        ></textarea>
      </div>

      <button onClick={handlePreview} className="btn-preview">
        👁️ Preview & Check ATS Score
      </button>
    </div>
  );
};

export default ResumeBuilder;
