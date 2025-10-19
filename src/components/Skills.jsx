import './home.css';

function Skills() {
  return (
    <section id="skills">
      <h2>My Skills</h2>
      <div className="skills-container">
        <div className="skill-category">
          <h3>Frontend Development</h3>
          <ul>
            <li>React.js</li>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>JavaScript</li>
            
          </ul>
        </div>

        <div className="skill-category">
          <h3>Backend Development</h3>
          <ul>
            <li>Java</li>
            <li>Python</li>
            <li>FastAPI</li>
            <li>MySQL</li>
            <li>Flask</li>
            
          </ul>
        </div>

        <div className="skill-category">
          <h3>Machine Learning</h3>
          <ul>
            <li>TensorFlow</li>
            <li>PyTorch</li>
            <li>Scikit-learn</li>
            <li>Natural Language Processing (NLP)</li>
            <li>Computer Vision</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Tools & Technologies</h3>
          <ul>
            <li>Docker</li>
            <li>Git & GitHub</li>
            <li>AWS</li>
           
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
