import { useState } from "react";

function Certifications({
  resumeData,
  setResumeData,
}) {
  const initialState = {
    certificationName: "",
    organization: "",
    issueDate: "",
    credentialUrl: "",
  };

  const [certification, setCertification] =
    useState(initialState);

  const [editId, setEditId] =
    useState(null);

  const handleChange = (e) => {
    setCertification({
      ...certification,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!certification.certificationName)
      return;

    if (editId) {
      const updated =
        resumeData.certifications.map(
          (item) =>
            item.id === editId
              ? {
                  ...certification,
                  id: editId,
                }
              : item
        );

      setResumeData({
        ...resumeData,
        certifications: updated,
      });

      setEditId(null);
    } else {
      setResumeData({
        ...resumeData,
        certifications: [
          ...resumeData.certifications,
          {
            ...certification,
            id: Date.now(),
          },
        ],
      });
    }

    setCertification(initialState);
  };

  return (
    <div className="card">
      <h2>Certifications</h2>

      <input
        name="certificationName"
        placeholder="Certification Name"
        value={
          certification.certificationName
        }
        onChange={handleChange}
      />

      <input
        name="organization"
        placeholder="Organization"
        value={certification.organization}
        onChange={handleChange}
      />

      <input
        type="date"
        name="issueDate"
        value={certification.issueDate}
        onChange={handleChange}
      />

      <input
        name="credentialUrl"
        placeholder="Credential URL"
        value={certification.credentialUrl}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editId
          ? "Update Certification"
          : "Add Certification"}
      </button>
    </div>
  );
}

export default Certifications;