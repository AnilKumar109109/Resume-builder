import { useState } from "react";

function Projects({ resumeData, setResumeData }) {
  const initialState = {
    projectName: "",
    description: "",
    technologies: "",
    githubLink: "",
    liveDemo: "",
  };

  const [project, setProject] =
    useState(initialState);

  const [editId, setEditId] =
    useState(null);

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!project.projectName) {
      alert("Project Name Required");
      return;
    }

    if (editId) {
      const updated =
        resumeData.projects.map((item) =>
          item.id === editId
            ? { ...project, id: editId }
            : item
        );

      setResumeData({
        ...resumeData,
        projects: updated,
      });

      setEditId(null);
    } else {
      setResumeData({
        ...resumeData,
        projects: [
          ...resumeData.projects,
          {
            ...project,
            id: Date.now(),
          },
        ],
      });
    }

    setProject(initialState);
  };

  const handleEdit = (item) => {
    setProject(item);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setResumeData({
      ...resumeData,
      projects: resumeData.projects.filter(
        (item) => item.id !== id
      ),
    });
  };

  return (
    <div className="card">
      <h2>Projects</h2>

      <input
        name="projectName"
        placeholder="Project Name"
        value={project.projectName}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={project.description}
        onChange={handleChange}
      />

      <input
        name="technologies"
        placeholder="Technologies Used"
        value={project.technologies}
        onChange={handleChange}
      />

      <input
        name="githubLink"
        placeholder="GitHub Link"
        value={project.githubLink}
        onChange={handleChange}
      />

      <input
        name="liveDemo"
        placeholder="Live Demo Link"
        value={project.liveDemo}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editId
          ? "Update Project"
          : "Add Project"}
      </button>

      {resumeData.projects.map((item) => (
        <div
          key={item.id}
          className="list-card"
        >
          <h4>{item.projectName}</h4>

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
      ))}
    </div>
  );
}

export default Projects;