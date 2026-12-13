import "./Skills.css";
function Skills() {
  const skills = [
    { name: "HTML", icon: "devicon-html5-plain colored" },
    { name: "CSS", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "React", icon: "devicon-react-original colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    { name: "Firebase", icon: "devicon-firebase-plain colored" },
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "GitHub", icon: "devicon-github-original" },
  ];
  return (
    <>
      <section className="skills" id="skills">
        <div className="skills-heading">
          <h2>My Skills</h2>
          <span></span>
        </div>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <i className={skill.icon}></i>
              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export default Skills;
