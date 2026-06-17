function Template2({ data }) {
  const info = data.personalInfo;

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "30%",
          background: "#1e293b",
          color: "white",
          padding: "20px",
        }}
      >
{info.photo && (
  <img
    src={info.photo}
    alt="Profile"
    style={{
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      border: "3px solid white",
    }}
  />
)}

<h2>{info.fullName}</h2>

        <h3>Skills</h3>

        <ul>
          {Object.values(data.skills)
            .flat()
            .map((skill, index) => (
              <li key={index}>
                {skill}
              </li>
            ))}
        </ul>

        <hr />

        <h3>Certifications</h3>

        {data.certifications.map(
          (cert) => (
            <div key={cert.id}>
              <p>
                <strong>
                  {
                    cert.certificationName
                  }
                </strong>
              </p>

              <p>
                {cert.organization}
              </p>

              <br />
            </div>
          )
        )}
      </div>

      {/* Main Content */}
      <div
        style={{
          width: "70%",
          padding: "20px",
        }}
      >
        <h2>Professional Summary</h2>

        <p>{info.summary}</p>

        <hr />

        <h2>Education</h2>

        {data.education.map((edu) => (
          <div key={edu.id}>
            <h4>{edu.degree}</h4>

            <p>{edu.institution}</p>

            <p>{edu.branch}</p>

            <br />
          </div>
        ))}

        <hr />

        <h2>Work Experience</h2>

        {data.experience.map((exp) => (
          <div key={exp.id}>
            <h4>
              {exp.designation}
            </h4>

            <p>{exp.company}</p>

            <p>
              {
                exp.responsibilities
              }
            </p>

            <br />
          </div>
        ))}

        <hr />

        <h2>Projects</h2>

        {data.projects.map(
          (project) => (
            <div key={project.id}>
              <h4>
                {
                  project.projectName
                }
              </h4>

              <p>
                {
                  project.description
                }
              </p>

              <p>
                {
                  project.technologies
                }
              </p>

              <br />
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default Template2;