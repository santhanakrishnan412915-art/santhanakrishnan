import './home.css';

function Projects() {
    return (
        <section id="projects">
            <h2>My Projects</h2>
            <div className="project-list">
                <div className="project-item">
                    <h3>Medicinal Plant Recognition and Knowledge Extraction</h3>
                    <p>
                        A deep learning-based project for plant recognition using Convolutional Neural Networks (CNNs). 
                        The system classifies medicinal plants and provides information about their benefits, 
                        consumption methods, and medicinal properties. 
                        This project integrates TensorFlow for machine learning and React.js with Spring Boot for a full-stack web-based application.
                    </p>
                    <div className="project-links">
                        <a href="https://github.com/Santhanakrishnan-Shanmugam/Medicinal_Plant_Recognition_and_Knowledge_Extraction_Using_Convolutional_Neural_Networks" target="_blank" rel="noopener noreferrer" className="github-link">
                            View on GitHub
                        </a>
                    </div>
                </div>
                <div className="project-item">
                        <h3>NeuraSearch – AI-Powered Semantic Search Engine</h3>
                        <p>
                        <strong>NeuraSearch</strong> is an advanced <strong>AI-powered semantic search engine</strong> that uses state-of-the-art natural language processing (NLP) and machine learning techniques to provide highly relevant search results. 
                        Built using <strong>Python</strong>, <strong>FastAPI</strong>, <strong>React.js</strong>, and deployed on <strong>AWS</strong> with Docker, the system ensures <strong>scalability</strong> and <strong>fault tolerance</strong> for large-scale search queries. 
                        The search engine utilizes <strong>LangChain</strong> for seamless <strong>RAG (retrieval-augmented generation)</strong> pipeline management to efficiently handle distributed queries.
                        Whether it's for documents, websites, or custom data, NeuraSearch's AI embeddings enhance search accuracy and allow semantic searches that understand user intent, providing more meaningful results.
                        </p>
                        <div className="project-links">
                        <a 
                            href="https://github.com/yourusername/neurasearch" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="github-link"
                            title="NeuraSearch GitHub Repository"
                        >
                            View on GitHub
                        </a>
                        </div>
                    </div>

                <div className="project-item">
                    <h3>ATS Resume Self-Evaluation BOT</h3>
                    <p>
                        A tool designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS). 
                        This bot scans resumes and compares them with job descriptions, evaluating the use of relevant keywords, 
                        proper formatting, and overall ATS-friendliness. It offers suggestions for improving the resume to increase the chances of passing ATS filters.
                    </p>
                    <div className="project-links">
                        <a href="https://github.com/Santhanakrishnan-Shanmugam/resume-evaluation-bot" target="_blank" rel="noopener noreferrer" className="github-link">
                        View on GitHub
                        </a>
                    </div>
                    </div>

                <div className="project-item">
                        <h3>Parallel Attention GAN for Cloud Removal</h3>
                        <p>
                            As a <strong>Research Intern at NIT Karaikal</strong>, I designed an innovative <strong>Generative Adversarial Network (GAN)</strong> architecture with <strong>CBAM</strong> and <strong>CAM</strong> attention modules specifically for <strong>thin cloud removal</strong> from satellite imagery.
                            This approach significantly enhances the quality of satellite images affected by thin clouds, improving the accuracy of subsequent image analysis tasks.
                        </p>
                        <p>
                            The project was <strong>published as a book chapter 1</strong> in a <strong>Scopus-indexed Springer volume</strong>, showcasing its contribution to cloud removal techniques in satellite imagery.
                        </p>
                        <div className="project-links">
                            <a 
                            href="https://www.igi-global.com/book/generative-adversarial-networks-remote-sensing/346229" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="github-link"
                            >
                            View on Springer
                            </a>
                        </div>
                        </div>


            </div>
        </section>
    );
}

export default Projects;
