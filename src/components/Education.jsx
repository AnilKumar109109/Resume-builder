import { useState } from "react";

function Education({
  resumeData,
  setResumeData,
}) {
  const initialState = {
    institution: "",
    degree: "",
    branch: "",
    startDate: "",
    endDate: "",
    cgpa: "",
  };

  const [education, setEducation] =
    useState(initialState);

  const [editId, setEditId] =
    useState(null);

  const handleChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !education.institution ||
      !education.degree
    ) {
      alert(
        "Institution and Degree are required"
      );
      return;
    }

    if (editId) {
      const updated =
        resumeData.education.map(
          (item) =>
            item.id === editId
              ? {
                  ...education,
                  id: editId,
                }
              : item
        );

      setResumeData({
        ...resumeData,
        education: updated,
      });

      setEditId(null);
    } else {
      setResumeData({
        ...resumeData,
        education: [
          ...resumeData.education,
          {
            ...education,
            id: Date.now(),
          },
        ],
      });
    }

    setEducation(initialState);
  };

  const handleEdit = (item) => {
    setEducation(item);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setResumeData({
      ...resumeData,
      education:
        resumeData.education.filter(
          (item) => item.id !== id
        ),
    });
  };

  return (
    <div className="card">
      <h2>Education</h2>
      

      <input
        type="text"
        name="institution"
        placeholder="Institution Name"
        value={education.institution}
        onChange={handleChange}
      />

      <input
        type="text"
        name="degree"
        placeholder="Degree"
        value={education.degree}
        onChange={handleChange}
      />

      <input
        type="text"
        name="branch"
        placeholder="Branch / Specialization"
        value={education.branch}
        onChange={handleChange}
      />

      <input
        type="date"
        name="startDate"
        value={education.startDate}
        onChange={handleChange}
      />

      <input
        type="date"
        name="endDate"
        value={education.endDate}
        onChange={handleChange}
      />

      <input
        type="text"
        name="cgpa"
        placeholder="CGPA / Percentage"
        value={education.cgpa}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editId
          ? "Update Education"
          : "Add Education"}
      </button>

      <hr />

      {resumeData.education.map(
        (item) => (
          <div
            key={item.id}
            className="list-card"
          >
            <h4>
              {item.institution}
            </h4>

            <p>
              {item.degree}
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

export default Education;