import './home.css';
import profile from "../Assert/profile.jpeg";

function Home() {
  return (
    <div className="page">
      <section id="home" className="header">
        <div className="home-content">
          <img src={profile} alt="Profile" className="profile-img" />
          <h1>Hi, I'm Santhanakrishnan 👋</h1>
          <p className="para">
            I'm a passionate <b>software engineer</b> skilled in <b>Generative AI</b>, <b>Machine Learning</b>, and <b>Deep Learning</b>,
            with experience in <b>Backend, Full-Stack, and AI-driven applications</b>
            <br />
            <br />
            I design and deploy <b>scalable, low-latency systems</b> that integrate <b>LLMs</b>, <b>RAG pipelines</b>, and <b>React.js with FastAPIs</b>
            and <b>TensorFlow / PyTorch</b> to bridge AI and full-stack development.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
