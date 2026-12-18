import  { useEffect, useState } from "react";
import "./App.css";

const skills = [
  {
    title: "Programming",
    icon: "01",
    items: ["Java", "Python", "JavaScript", "SQL", "OOP", "DSA"],
  },
  {
    title: "Frontend Development",
    icon: "02",
    items: ["React JS", "HTML5", "CSS3", "ES6+", "Responsive UI"],
  },
  {
    title: "Backend Development",
    icon: "03",
    items: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "JSON"],
  },
  {
    title: "AI & Machine Learning",
    icon: "04",
    items: ["LLM Integration", "Prompt Engineering", "XGBoost", "NLP"],
  },
  {
    title: "Database & Tools",
    icon: "05",
    items: ["MongoDB", "Git", "GitHub", "Postman", "VS Code"],
  },
  {
    title: "Core Concepts",
    icon: "06",
    items: ["Agile", "MVC", "API Integration", "CI/CD Basics"],
  },
];

const experiences = [
  {
    number: "01",
    role: "MERN Stack Developer Intern",
    company: "APSCHE",
    date: "May 2025 – July 2025",
    description:
      "Worked on full-stack web development using React.js, Node.js and Express.js. Gained experience building REST APIs, testing endpoints with Postman and collaborating through Git.",
    tags: ["React.js", "Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "02",
    role: "AI Foundations Intern",
    company: "Edunet Foundation × Microsoft",
    date: "April 2025 – May 2025",
    description:
      "Explored artificial intelligence and machine learning workflows, large language models, Python-based data processing and feature engineering.",
    tags: ["Python", "AI/ML", "LLMs", "Data Processing"],
  },
];

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING · FULL STACK",
    title: "URL Phishing Detection",
    description:
      "A phishing detection platform that analyses URLs using machine learning and NLP-based feature engineering to identify potentially malicious websites.",
    features: [
      "XGBoost prediction model",
      "Python REST API backend",
      "React frontend",
      "MongoDB integration",
    ],
    stack: ["Python", "React", "XGBoost", "MongoDB"],
    symbol: "⌁",
    style: "project-purple",
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE · LLM",
    title: "Verbo Vision AI",
    description:
      "An AI-powered multimodal application that uses LLM API integration to transform images into descriptions and provide interactive AI experiences.",
    features: [
      "Image-to-text generation",
      "Interactive chat mode",
      "AI story narration",
      "Prompt engineering",
    ],
    stack: ["React", "LLM APIs", "JavaScript", "AI"],
    symbol: "✳",
    style: "project-pink",
  },
];

const education = [
  {
    number: "01",
    degree: "B.Tech – Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    institution: "Vignan's Lara Institute of Technology and Science",
    period: "2022 – 2026",
    score: "CGPA: 7.33 / 10",
  },
  {
    number: "02",
    degree: "Diploma – Computer Science",
    specialization: "Computer Science",
    institution: "Bapatla Polytechnic College",
    period: "2019 – 2023",
    score: "70.93%",
  },
  {
    number: "03",
    degree: "Secondary School Certificate",
    specialization: "SSC",
    institution: "Teja Brilliant High School",
    period: "2019",
    score: "CGPA: 8.3",
  },
];

const certifications = [
  "Java Programmer – NPTEL",
  "Basics of Cloud Computing – NPTEL",
  "Python Programming – Infosys Springboard",
  "Cyber Security – CISCO",
  "Foundations of AI – Microsoft",
  "Ethical Hacking – One Community",
];

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            if (entry.target.id) {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal, section[id]").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Y<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </header>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-bg">
          <div className="hero-grid"></div>
          <div className="blob blob-one"></div>
          <div className="blob blob-two"></div>
          <div className="blob blob-three"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot"></span>
            SOFTWARE ENGINEERING INTERN
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-name">
            <span>Ande</span>
            <span className="gradient-name">Yagnesh.</span>
          </h1>

          <h2 className="hero-heading">
            I build digital experiences
            <br />
            with <span>code & creativity.</span>
          </h2>

          <p className="hero-description">
            Computer Science student passionate about full-stack
            development, artificial intelligence and building
            meaningful technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a
              href="/Yagnesh__SE.pdf"
              className="secondary-btn"
              download
            >
              Download Resume ↓
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/yagneshande"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a href="mailto:yagneshande@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        {/* PHOTO INTEGRATED INTO BACKGROUND */}

        <div className="hero-visual">
          <div className="photo-ring ring-one"></div>
          <div className="photo-ring ring-two"></div>
          <div className="photo-light"></div>

          <div className="photo-container">
            <img
              src="/IMG-20261216-WA0022.jpg"
              alt="Ande Yagnesh"
              className="profile-image"
            />

            <div className="photo-bottom-gradient"></div>

            <div className="photo-name">
              <div className="photo-line"></div>
              <h2>Ande Yagnesh</h2>
              <p>Software Engineering Intern</p>
            </div>
          </div>
{/* 
          <div className="photo-decoration decoration-top">
            <span>✦</span> Full Stack Developer
          </div>

          <div className="photo-decoration decoration-bottom">
            <span>⌘</span> AI & Technology
          </div> */}
        </div>

        <a href="#about" className="scroll-indicator">
          <span className="scroll-circle">↓</span>
          SCROLL TO EXPLORE
        </a>
      </section>

      {/* ABOUT */}

      <section className="section about-section" id="about">
        <div className="section-heading reveal">
          <span className="section-label">01 / ABOUT ME</span>
          <h2>
            More than just
            <br />
            <span>writing code.</span>
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-text reveal">
            <p className="about-lead">
              I'm a Computer Science student who enjoys turning
              ideas into useful digital experiences.
            </p>

            <p>
              My interests include full-stack development,
              artificial intelligence and building practical
              software solutions. I enjoy learning new
              technologies, solving problems and continuously
              improving my development skills.
            </p>

            <p>
              Through internships and personal projects, I have
              gained hands-on experience with modern web
              technologies and AI-powered applications.
            </p>

            <a href="#contact" className="text-link">
              Let's build something together <span>↗</span>
            </a>
          </div>

          <div className="about-stats reveal">
            <div className="stat-card">
              <span className="stat-number">02+</span>
              <span className="stat-title">Internship Experiences</span>
            </div>

            <div className="stat-card">
              <span className="stat-number">02</span>
              <span className="stat-title">Featured Projects</span>
            </div>

            <div className="stat-card">
              <span className="stat-number">06+</span>
              <span className="stat-title">Certifications</span>
            </div>

            <div className="stat-card">
              <span className="stat-number">∞</span>
              <span className="stat-title">Learning Mindset</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="section skills-section" id="skills">
        <div className="section-heading reveal">
          <span className="section-label">02 / MY TOOLKIT</span>
          <h2>
            Skills & <span>technologies.</span>
          </h2>
          <p>Tools and technologies I use to turn ideas into reality.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card reveal" key={skill.title}>
              <div className="skill-card-top">
                <span className="skill-number">{skill.icon}</span>
                <span className="skill-arrow">↗</span>
              </div>

              <h3>{skill.title}</h3>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="section experience-section" id="experience">
        <div className="section-heading reveal">
          <span className="section-label">03 / EXPERIENCE</span>
          <h2>
            Where I've <span>worked.</span>
          </h2>
          <p>Learning through real-world projects and collaboration.</p>
        </div>

        <div className="experience-list">
          {experiences.map((item) => (
            <article className="experience-item reveal" key={item.number}>
              <div className="experience-number">{item.number}</div>

              <div className="experience-content">
                <div className="experience-top">
                  <div>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                  </div>

                  <span className="experience-date">{item.date}</span>
                </div>

                <p>{item.description}</p>

                <div className="skill-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}

      <section className="section projects-section" id="projects">
        <div className="section-heading reveal">
          <span className="section-label">04 / SELECTED WORK</span>
          <h2>
            Things I've <span>created.</span>
          </h2>
          <p>A selection of projects built with curiosity and creativity.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card ${project.style} reveal`}
              key={project.number}
            >
              <div className="project-visual">
                <span className="project-symbol">{project.symbol}</span>
                <span className="project-number">{project.number}</span>
                <div className="project-orb"></div>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <span key={feature}>✦ {feature}</span>
                  ))}
                </div>

                <div className="skill-tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}

      <section className="section education-section" id="education">
        <div className="section-heading reveal">
          <span className="section-label">05 / EDUCATION</span>
          <h2>
            My learning <span>journey.</span>
          </h2>
        </div>

        <div className="education-list">
          {education.map((item) => (
            <article className="education-item reveal" key={item.number}>
              <span className="education-number">{item.number}</span>

              <div className="education-details">
                <h3>{item.degree}</h3>
                <p>{item.specialization}</p>
                <span>{item.institution}</span>
              </div>

              <div className="education-score">
                <span>{item.period}</span>
                <strong>{item.score}</strong>
              </div>
            </article>
          ))}
        </div>

        <div className="certifications reveal">
          <span className="section-label">CERTIFICATIONS</span>

          <div className="certification-grid">
            {certifications.map((certificate) => (
              <div className="certification-item" key={certificate}>
                <span>✦</span>
                {certificate}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="section contact-section" id="contact">
        <div className="contact-card reveal">
          <div className="contact-decoration"></div>

          <span className="section-label">06 / GET IN TOUCH</span>

          <h2>
            Have an idea?
            <br />
            <span>Let's create it.</span>
          </h2>

          <p>
            I'm always interested in learning, collaborating and
            exploring new opportunities in software development
            and technology.
          </p>

          <a
            href="mailto:yagneshande@gmail.com"
            className="contact-button"
          >
            Say Hello <span>↗</span>
          </a>

          <div className="contact-details">
            <a href="mailto:yagneshande@gmail.com">
              yagneshande@gmail.com
            </a>

            <a href="tel:+919848157309">
              +91 9848157309
            </a>

            <a
              href="https://github.com/yagneshande"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          Y<span>.</span>
        </a>

        <p>Designed & developed by Ande Yagnesh.</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;