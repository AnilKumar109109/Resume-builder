import { useState } from "react";

function Skills({
  resumeData,
  setResumeData,
}) {
  const [skill, setSkill] =
    useState("");

  const [category, setCategory] =
    useState("frontend");

  const addSkill = () => {
    if (!skill.trim()) return;

    setResumeData({
      ...resumeData,

      skills: {
        ...resumeData.skills,

        [category]: [
          ...resumeData.skills[
            category
          ],
          skill,
        ],
      },
    });

    setSkill("");
  };

  const removeSkill = (
    categoryName,
    index
  ) => {
    const updatedSkills = [
      ...resumeData.skills[
        categoryName
      ],
    ];

    updatedSkills.splice(index, 1);

    setResumeData({
      ...resumeData,

      skills: {
        ...resumeData.skills,

        [categoryName]:
          updatedSkills,
      },
    });
  };

  return (
    <div className="card">
      <h2>Skills</h2>

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      >
        <option value="frontend">
          Frontend Skills
        </option>

        <option value="backend">
          Backend Skills
        </option>

        <option value="database">
          Database Skills
        </option>

        <option value="tools">
          Tools & Technologies
        </option>
      </select>

      <input
        type="text"
        placeholder="Enter Skill"
        value={skill}
        onChange={(e) =>
          setSkill(
            e.target.value
          )
        }
      />

      <button onClick={addSkill}>
        Add Skill
      </button>

      <hr />

      {Object.keys(
        resumeData.skills
      ).map((categoryName) => (
        <div key={categoryName}>
          <h4>
            {categoryName
              .charAt(0)
              .toUpperCase() +
              categoryName.slice(1)}
          </h4>

          {resumeData.skills[
            categoryName
          ].map(
            (
              skill,
              index
            ) => (
              <div
                key={index}
                className="skill-item"
              >
                <span>
                  {skill}
                </span>

                <button
                  onClick={() =>
                    removeSkill(
                      categoryName,
                      index
                    )
                  }
                >
                  Remove
                </button>
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}

export default Skills;