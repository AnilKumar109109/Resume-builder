function Template1({ data }) {
  const info = data.personalInfo;

  return (
    <div className="resume-template">
      {/* Header */}
      <div className="resume-header">
        {info.photo && (
          <img
            src={info.photo}
            alt="Profile"
            className="profile-pic"
          />
        )}

        <h1>{info.fullName}</h1>

        <p>{info.email}</p>
        <p>{info.phone}</p>
        <p>{info.address}</p>

        {info.linkedin && (
          <p>{info.linkedin}</p>
        )}

        {info.github && (
          <p>{info.github}</p>
        )}
      </div>

      {/* Summary */}
      <section>
        <h2>Professional Summary</h2>
        <p>{info.summary}</p>
      </section>

      {/* Education */}
      <section>
        <h2>Education</h2>

        {data.education.map((edu) => (
          <div
            key={edu.id}
            className="resume-card"
          >
            <h4>{edu.degree}</h4>

            <p>{edu.institution}</p>

            <p>{edu.branch}</p>

            <p>
              {edu.startDate} -{" "}
              {edu.endDate}
            </p>

            <p>
              CGPA/Percentage:{" "}
              {edu.cgpa}
            </p>
          </div>
        ))}
      </section>

      {/* Experience */}
      <section>
        <h2>Work Experience</h2>

        {data.experience.map((exp) => (
          <div
            key={exp.id}
            className="resume-card"
          >
            <h4>
              {exp.designation}
            </h4>

            <p>{exp.company}</p>

            <p>
              {exp.startDate} -{" "}
              {exp.endDate}
            </p>

            <p>
              <strong>
                Responsibilities:
              </strong>{" "}
              {exp.responsibilities}
            </p>

            <p>
              <strong>
                Achievements:
              </strong>{" "}
              {exp.achievements}
            </p>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <h2>Skills</h2>

        <h4>Frontend Skills</h4>
        <ul>
          {data.skills.frontend.map(
            (skill, index) => (
              <li key={index}>
                {skill}
              </li>
            )
          )}
        </ul>

        <h4>Backend Skills</h4>
        <ul>
          {data.skills.backend.map(
            (skill, index) => (
              <li key={index}>
                {skill}
              </li>
            )
          )}
        </ul>

        <h4>Database Skills</h4>
        <ul>
          {data.skills.database.map(
            (skill, index) => (
              <li key={index}>
                {skill}
              </li>
            )
          )}
        </ul>

        <h4>
          Tools & Technologies
        </h4>

        <ul>
          {data.skills.tools.map(
            (skill, index) => (
              <li key={index}>
                {skill}
              </li>
            )
          )}
        </ul>
      </section>

      {/* Projects */}
      <section>
        <h2>Projects</h2>

        {data.projects.map(
          (project) => (
            <div
              key={project.id}
              className="resume-card"
            >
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
                <strong>
                  Technologies:
                </strong>{" "}
                {
                  project.technologies
                }
              </p>

              {project.githubLink && (
                <p>
                  GitHub:{" "}
                  {
                    project.githubLink
                  }
                </p>
              )}

              {project.liveDemo && (
                <p>
                  Live Demo:{" "}
                  {
                    project.liveDemo
                  }
                </p>
              )}
            </div>
          )
        )}
      </section>

      {/* Certifications */}
      <section>
        <h2>Certifications</h2>

        {data.certifications.map(
          (cert) => (
            <div
              key={cert.id}
              className="resume-card"
            >
              <h4>
                {
                  cert.certificationName
                }
              </h4>

              <p>
                {
                  cert.organization
                }
              </p>

              <p>
                {
                  cert.issueDate
                }
              </p>

              {cert.credentialUrl && (
                <p>
                  Credential:{" "}
                  {
                    cert.credentialUrl
                  }
                </p>
              )}
            </div>
          )
        )}
      </section>
    </div>
  );
}

export default Template1;