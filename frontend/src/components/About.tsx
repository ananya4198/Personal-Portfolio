const coursework = [
    "Object-Oriented Programming",
    "Discrete Structures",
    "Linear Algebra",
    "Calculus I & II",
    "Statistics",
  ];
  const languages = ["Java", "JavaScript", "TypeScript", "Python", "C++", "HTML/CSS"];
  const frameworks = ["React", "Tailwind CSS", "pandas", "NumPy"];
  const tools = ["Git", "GitHub", "VS Code", "Netlify", "Claude Code", "Unity", "Godot", "Android Studio", "Eclipse"];
  
  export default function About() {
    return (
      <section id="about" className="about">
        <div className="info-card">
          <h2>Education</h2>
          <div>
            <h3>University of Maryland, College Park</h3>
            <p className="info-sub">Bachelor of Science in Computer Science · Expected May 2029</p>
          </div>
          <div className="tags">
            {coursework.map((course) => (
              <span key={course} className="tag">{course}</span>
            ))}
          </div>
        </div>
  
        <div className="info-card">
          <h2>Toolkit</h2>
          <div className="skill-group">
            <p className="label">Languages</p>
            <div className="pills">
              {languages.map((lang) => (
                <span key={lang} className="pill pill-filled">{lang}</span>
              ))}
            </div>
          </div>
          <div className="skill-group">
            <p className="label">Frameworks & libraries</p>
            <div className="pills">
              {frameworks.map((framework) => (
                <span key={framework} className="pill pill-outline">{framework}</span>
              ))}
            </div>
          </div>
          <div className="skill-group">
            <p className="label">Developer tools</p>
            <div className="pills">
              {tools.map((tool) => (
                <span key={tool} className="pill pill-outline">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }