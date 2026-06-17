function Template3({ data }) {
  const info = data.personalInfo;

  return (
    <div
      style={{
        padding: "25px",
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
      display: "block",
      marginBottom: "15px",
      border: "3px solid #2563eb",
    }}
  />
)}

<h1>{info.fullName}</h1>

      <p>
        {info.email} |{" "}
        {info.phone}
      </p>

      <p>{info.address}</p>

      <hr />

      <h2>Summary</h2>

      <p>{info.summary}</p>

      <hr />

      <h2>Education</h2>

      {data.education.map((edu) => (
        <div key={edu.id}>
          <strong>
            {edu.degree}
          </strong>

          <p>
            {edu.institution}
          </p>

          <p>{edu.branch}</p>

          <br />
        </div>
      ))}

      <hr />

      <h2>Experience</h2>

      {data.experience.map((exp) => (
        <div key={exp.id}>
          <strong>
            {exp.designation}
          </strong>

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

      <h2>Skills</h2>

      <ul>
        {Object.values(data.skills)
          .flat()
          .map(
            (skill, index) => (
              <li key={index}>
                {skill}
              </li>
            )
          )}
      </ul>

      <hr />

      <h2>Projects</h2>

      {data.projects.map(
        (project) => (
          <div key={project.id}>
            <strong>
              {
                project.projectName
              }
            </strong>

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

      <hr />

      <h2>Certifications</h2>

      {data.certifications.map(
        (cert) => (
          <div key={cert.id}>
            <strong>
              {
                cert.certificationName
              }
            </strong>

            <p>
              {cert.organization}
            </p>

            <p>
              {cert.issueDate}
            </p>

            <br />
          </div>
        )
      )}
    </div>
  );
}

export default Template3;