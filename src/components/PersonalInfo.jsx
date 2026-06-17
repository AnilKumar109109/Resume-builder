import { useState } from "react";

function PersonalInfo({
  resumeData,
  setResumeData,
}) {
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";

    if (
      name === "email" &&
      value &&
      !/^\S+@\S+\.\S+$/.test(value)
    ) {
      error = "Invalid email format";
    }

    if (
      name === "phone" &&
      value &&
      !/^[0-9]{10}$/.test(value)
    ) {
      error = "Phone number must be 10 digits";
    }

    if (
      (name === "linkedin" ||
        name === "github") &&
      value &&
      !/^https?:\/\/.+/.test(value)
    ) {
      error = "Enter a valid URL";
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [name]: value,
      },
    });

    validateField(name, value);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setResumeData({
        ...resumeData,
        personalInfo: {
          ...resumeData.personalInfo,
          photo: reader.result,
        },
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="card">
      <h2>Personal Information</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={resumeData.personalInfo.fullName}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={resumeData.personalInfo.email}
        onChange={handleChange}
      />

      {errors.email && (
        <p className="error">
          {errors.email}
        </p>
      )}

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={resumeData.personalInfo.phone}
        onChange={handleChange}
      />

      {errors.phone && (
        <p className="error">
          {errors.phone}
        </p>
      )}

      <input
        type="text"
        name="address"
        placeholder="Address"
        value={resumeData.personalInfo.address}
        onChange={handleChange}
      />

      <input
        type="text"
        name="linkedin"
        placeholder="LinkedIn URL"
        value={resumeData.personalInfo.linkedin}
        onChange={handleChange}
      />

      {errors.linkedin && (
        <p className="error">
          {errors.linkedin}
        </p>
      )}

      <input
        type="text"
        name="github"
        placeholder="GitHub URL"
        value={resumeData.personalInfo.github}
        onChange={handleChange}
      />

      {errors.github && (
        <p className="error">
          {errors.github}
        </p>
      )}

      <textarea
        name="summary"
        placeholder="Professional Summary"
        rows="5"
        value={resumeData.personalInfo.summary}
        onChange={handleChange}
      />

      <label>
        Upload Profile Photo
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
      />
    </div>
  );
}

export default PersonalInfo;