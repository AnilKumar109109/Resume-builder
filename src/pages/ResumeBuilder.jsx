import { useState, useEffect } from "react";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import PersonalInfo from "../components/PersonalInfo";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";

import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
import Template3 from "../templates/Template3";

import { downloadPDF } from "../utils/pdfExport";

function ResumeBuilder() {
  const [selectedTemplate, setSelectedTemplate] =
    useState(1);

  const [resumeData, setResumeData] =
    useState({
      personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        address: "",
        linkedin: "",
        github: "",
        summary: "",
        photo: "",
      },

      education: [],
      experience: [],
      projects: [],
      certifications: [],

      skills: {
        frontend: [],
        backend: [],
        database: [],
        tools: [],
      },
    });

  // Load from localStorage
  useEffect(() => {
    const savedData =
      localStorage.getItem("resumeData");

    if (savedData) {
      setResumeData(JSON.parse(savedData));
    }
  }, []);

  // Auto Save
  useEffect(() => {
    localStorage.setItem(
      "resumeData",
      JSON.stringify(resumeData)
    );
  }, [resumeData]);

  return (
    <div className="container">
      {/* LEFT PANEL */}
      <div className="form-section">
<h1 className="title">
  📄 Resume Builder Pro
</h1>

        {/* TEMPLATE BUTTONS */}
        <div className="template-buttons">
          <button
  onClick={() => {
    localStorage.removeItem(
      "isLoggedIn"
    );
    window.location.reload();
  }}
>
  Logout
</button>
          <button
            onClick={() =>
              setSelectedTemplate(1)
            }
          >
            Template 1
          </button>

          <button
            onClick={() =>
              setSelectedTemplate(2)
            }
          >
            Template 2
          </button>

          <button
            onClick={() =>
              setSelectedTemplate(3)
            }
          >
            Template 3
          </button>

          <button
            onClick={downloadPDF}
          >
            Download PDF
          </button>
        </div>

        {/* FORM COMPONENTS */}
        <PersonalInfo
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <Education
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <Experience
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <Skills
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <Projects
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <Certifications
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      </div>

      {/* RIGHT PANEL */}
      <div
        id="resume-preview"
        className="preview-section"
      >
        {selectedTemplate === 1 && (
          <Template1
            data={resumeData}
          />
        )}

        {selectedTemplate === 2 && (
          <Template2
            data={resumeData}
          />
        )}

        {selectedTemplate === 3 && (
          <Template3
            data={resumeData}
          />
        )}
      </div>
    </div>
  );
}

export default ResumeBuilder;