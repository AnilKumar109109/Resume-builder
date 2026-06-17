import { useState } from "react";

function Experience({
  resumeData,
  setResumeData,
}) {
  const initialState = {
    company: "",
    designation: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
    achievements: "",
  };

  const [experience, setExperience] =
    useState(initialState);

  const [editId, setEditId] =
    useState(null);

  const handleChange = (e) => {
    setExperience({
      ...experience,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !experience.company ||
      !experience.designation
    ) {
      alert(
        "Company and Designation are required"
      );
      return;
    }

    if (editId) {
      const updated =
        resumeData.experience.map(
          (item) =>
            item.id === editId
              ? {
                  ...experience,
                  id: editId,
                }
              : item
        );

      setResumeData({
        ...resumeData,
        experience: updated,
      });

      setEditId(null);
    } else {
      setResumeData({
        ...resumeData,
        experience: [
          ...resumeData.experience,
          {
            ...experience,
            id: Date.now(),
          },
        ],
      });
    }

    setExperience(initialState);
  };

  const handleEdit = (item) => {
    setExperience(item);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setResumeData({
      ...resumeData,
      experience:
        resumeData.experience.filter(
          (item) => item.id !== id
        ),
    });
  };

  return (
    <div className="card">
      <h2>Work Experience</h2>

      <input
        type="text"
        name="company"
        placeholder="Company Name"
        value={experience.company}
        onChange={handleChange}
      />

      <input
        type="text"
        name="designation"
        placeholder="Designation"
        value={experience.designation}
        onChange={handleChange}
      />

      <input
        type="date"
        name="startDate"
        value={experience.startDate}
        onChange={handleChange}
      />

      <input
        type="date"
        name="endDate"
        value={experience.endDate}
        onChange={handleChange}
      />

      <textarea
        name="responsibilities"
        placeholder="Responsibilities"
        value={experience.responsibilities}
        onChange={handleChange}
      />

      <textarea
        name="achievements"
        placeholder="Achievements"
        value={experience.achievements}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editId
          ? "Update Experience"
          : "Add Experience"}
      </button>

      <hr />

      {resumeData.experience.map(
        (item) => (
          <div
            key={item.id}
            className="list-card"
          >
            <h4>{item.company}</h4>

            <p>
              {item.designation}
            </p>

            <button
              onClick={() =>
                handleEdit(item)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(item.id)
              }
            >
              Delete
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default Experience;