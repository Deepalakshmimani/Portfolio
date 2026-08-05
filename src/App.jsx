import React, { useState } from 'react';
import './Portfolio.css';

const portfolioData = {
  name: "Deepalakshmi M",
  role: "Software Developer",
  location: "Chennai, India",
  email: "deepalakshmimani46@gmail.com",
  localResumePath: "/Deepalakshmi_Resume.pdf",
  driveResumeUrl: "https://drive.google.com/file/d/1o51HMM6SftX7QyC0OpafwyPwC4b5UkTn/view?usp=sharing",
  cgpa: "8.51",
  hscPercentage: "89.8%",
  socials: {
    linkedin: "https://www.linkedin.com/in/deepalakshmi-mani-93b5262b8/",
    github: "https://github.com/Deepalakshmimani",
    leetcode: "https://leetcode.com/u/kamala_deepa"
  },
  skills: {
    languages: [
      { name: "Java", level: "93%" },
      { name: "Python", level: "85%" },
      { name: "JavaScript", level: "85%" },
      { name: "SQL", level: "88%" }
    ],
    frontend: ["HTML", "CSS", "React.js"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Spring Boot (Basic)"],
    databases: ["MySQL", "MongoDB"],
    csCore: ["Data Structures & Algorithms", "DBMS", "OOP", "Operating Systems", "Computer Networks"],
    cloudDevOps: ["Git", "GitHub", "Docker (Basic)", "AWS (Basic)"],
    devTools: ["Postman", "VS Code", "Eclipse"]
  },
  experience: [
    {
      role: "Data Science Intern",
      company: "Industrial Analytics & Factory Automation",
      period: "Recent Internship (1 Month)",
      highlights: [
        "Engineered a CCTV-based automated computer vision solution to monitor factory floor efficiency & worker cluttering.",
        "Partitioned spatial video zones into dynamic grid layouts to compute real-time human density.",
        "Designed instant alert triggers when high-density human clustering (>2 people) occurs in restricted zones.",
        "Curated & annotated a custom industrial dataset to fine-tune a YOLO (You Only Look Once) object detection model."
      ]
    }
  ],
  projects: [
    {
      title: "1. Smart Railway Ticket Booking System",
      category: "Full-Stack & Intelligent Systems",
      githubUrl: "https://github.com/Deepalakshmimani/Smart-Railway-Reservation-System",
      description: "An end-to-end intelligent railway reservation ecosystem featuring real-time seat allocation, automated notifications, cancellation workflows, and AI assistance.",
      tags: ["Node.js", "Express.js", "React.js", "MySQL", "JWT Auth", "REST APIs", "Nodemailer"],
      highlights: "Integrated a recommendation engine for travel routes, an interactive AI chatbot for passenger assistance, dynamic concurrency-safe seat booking, instant cancellation refund logic, and automated email/mail ticket confirmations."
    },
    {
      title: "2. CCTV Factory Worker Clutter Detection & Alert System",
      category: "Computer Vision & Industrial IoT",
      githubUrl: "https://github.com/Deepalakshmimani/Factory-Worker-Clustering-Detection",
      description: "Automated computer vision surveillance pipeline monitoring factory floor spatial layout and worker safety.",
      tags: ["Python", "YOLO", "OpenCV", "Custom Dataset", "Computer Vision"],
      highlights: "Extracted live CCTV feeds, implemented grid-based spatial partitioning to compute human density, and triggered automated cluttering alerts when crowd thresholds were exceeded."
    },
    {
      title: "3. Full-Stack E-Commerce Platform",
      category: "Full-Stack Web Development",
      githubUrl: "https://github.com/Deepalakshmimani/mern-grocery-app",
      description: "A scalable online retail platform with complete user authentication, cart management, and payment processing UI.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
      highlights: "Designed modular REST APIs for inventory management, persistent shopping carts, and secure user sessions."
    },
    {
      title: "4. AI Text-to-Image Generator",
      category: "Generative AI & Deep Learning",
      githubUrl: "https://github.com/Deepalakshmimani/Text-to-Image",
      description: "Generative AI web platform that synthesizes high-quality visual artwork directly from natural language prompts.",
      tags: ["Python", "Generative AI", "React.js", "REST APIs", "Deep Learning"],
      highlights: "Optimized prompt processing pipelines and integrated deep learning model APIs for rapid image generation."
    },
    {
      title: "5. Customer Churn Prediction System",
      category: "Machine Learning & Data Analytics",
      githubUrl: "https://github.com/Deepalakshmimani/customer-churn-prediction",
      description: "Predictive machine learning pipeline designed to identify high-risk customer attrition for business retention.",
      tags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Data Science"],
      highlights: "Preprocessed complex customer behavioral data, performed feature engineering, and trained classification models with high accuracy."
    },
    {
      title: "6. Real-Time Violence & Non-Violence Detection",
      category: "Computer Vision & Deep Learning",
      githubUrl: "https://github.com/Deepalakshmimani/violence-nonviolence-detection",
      description: "Security surveillance system classifying violent and non-violent physical interactions from live camera feeds.",
      tags: ["Python", "OpenCV", "TensorFlow", "CNN", "Deep Learning"],
      highlights: "Optimized frame-by-frame video analytical models to achieve real-time response times for public safety monitoring."
    },

    {
    title: "7. AI-Powered Outlook Email Automation",
    category: "Generative AI & Intelligent Automation",
    description: "Built an intelligent email automation system that retrieves Outlook emails, generates personalized replies using Dify AI, and sends responses automatically through Microsoft Graph API.",
    tags: ["Dify AI", "Microsoft Graph API", "FastAPI", "Python", "REST API", "LLM"],
    highlights: "Automated end-to-end email processing with AI-generated contextual replies, significantly improving productivity and reducing response turnaround time."
  }
  ],
  education: [
    {
      degree: "B.E / B.Tech in Artificial Intelligence and Data Science",
      institution: "Shiv Nadar University, Chennai",
      score: "8.51 CGPA",
      badge: "First Class Distinction"
    },
    {
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Government Higher Secondary School, Chennapanayakka Palayam, Cuddalore",
      score: "89.8%",
      badge: "State Board Top Performer"
    },
    {
      degree: "Secondary School (10th Grade)",
      institution: "St.Peter's High School, Sathipattu, Cuddalore",
      score: "100% Result",
      badge: "COVID-19 Pandemic Session"
    },
    {
      degree: "Primary Education",
      institution: "Government Primary School",
      badge: "Resilience Roots"
    }
  ],
  achievements: [
    { title: "Java Programming Certification", score: "93%", detail: "High proficiency score in core & object-oriented Java." },
    { title: "Ethical Hacking Certification", score: "73%", detail: "Certified in cybersecurity fundamentals and ethical hacking." },
    { title: "State Merit Scholarship Winner", score: "Top 25", detail: "Awarded 1st year college scholarship among 200+ top candidates." },
    { title: "NMMS / State Scholarship Exam", score: "Qualified", detail: "Cleared 8th standard competitive merit exam." }
  ],
  hobbies: [
    { icon: "🚲", name: "Bike Riding", desc: "Riding bikes since 7th grade — courageous, adventurous spirit." },
    { icon: "🏃‍♀️", name: "Kho-Kho Player", desc: "Active sports player emphasizing agility, strategy, & teamwork." },
    { icon: "🎵", name: "Music Enthusiast", desc: "Listening to songs for creative focus and fresh design ideas." },
    { icon: "🌱", name: "Gardening & Cleanliness", desc: "Loves maintaining organized, green, and structured environments." }
  ]
};

export default function Portfolio() {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResumeClick = (e) => {
    if (e.metaKey || e.ctrlKey) return;
    
    fetch(portfolioData.localResumePath, { method: 'HEAD' })
      .then((res) => {
        if (!res.ok) {
          e.preventDefault();
          window.open(portfolioData.driveResumeUrl, '_blank', 'noopener,noreferrer');
        }
      })
      .catch(() => {
        e.preventDefault();
        window.open(portfolioData.driveResumeUrl, '_blank', 'noopener,noreferrer');
      });
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="portfolio-container">
      {/* Enhanced Navbar */}
      <nav className="navbar">
        <div className="nav-content max-width">
          <div className="logo">
            <span className="logo-badge">D</span>
            <span className="logo-text">Deepalakshmi M.</span>
          </div>

          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a>
          </div>

          <div className="nav-actions">
            <a 
              href={portfolioData.localResumePath}
              download="Deepalakshmi_Resume.pdf"
              onClick={handleResumeClick}
              className="btn btn-secondary btn-sm"
            >
              📄 Resume
            </a>
            <a href="#contact" className="btn btn-primary btn-sm">Contact Me</a>
            
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Navigation">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="hero-section max-width">
        <div className="hero-text">
          <div className="status-badge">
            <span className="status-dot"></span> Available for Software Engineering Roles with AI Integration 
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Deepalakshmi</span>
          </h1>
          <p className="hero-subtitle">
            Software Developer | Full-Stack & AI Enthusiast | Problem Solver
          </p>
          <p className="hero-description">
            I specialize in building scalable software systems, backend architectures with concurrency control, full-stack applications, and computer vision models. Driven by resilience, I transform complex technical challenges into intuitive digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a 
              href={portfolioData.localResumePath} 
              download="Deepalakshmi_Resume.pdf"
              onClick={handleResumeClick}
              className="btn btn-secondary"
            >
              📄 Download Resume
            </a>
            <button onClick={copyEmail} className="btn btn-secondary">
              {copied ? "✓ Email Copied!" : "📋 Copy Email"}
            </button>
          </div>

          <div className="social-links">
            <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="social-btn">GitHub</a>
            <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>
            <a href={portfolioData.socials.leetcode} target="_blank" rel="noreferrer" className="social-btn">LeetCode</a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="image-card">
            <img 
              src="WhatsApp Image 2026-07-26 at 11.17.59 AM.jpeg" 
              alt="Deepalakshmi M" 
              className="profile-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800";
              }}
            />
            <div className="card-badge-overlay">
              <div className="badge-stat">
                <p className="stat-label">Academic Merit</p>
                <p className="stat-value highlight">{portfolioData.cgpa} CGPA</p>
              </div>
              <div className="badge-stat text-right">
                <p className="stat-label">12th Grade</p>
                <p className="stat-value">{portfolioData.hscPercentage}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story / Journey */}
      <section id="journey" className="journey-section">
        <div className="max-width">
          <div className="section-header">
            <h2>My Journey of Resilience</h2>
            <p>From a Tamil medium government school to holding an 8.51 CGPA in engineering.</p>
          </div>
          <div className="journey-card">
            <p className="quote-text">
              "I started my education in a local Tamil medium government school Cuddalore. When I moved to Chennai for higher education, everything felt overwhelming—the language, the culture, and the fast-paced environment. At first, I underestimated myself."
            </p>
            <p>
              Instead of backing down, I decided to work twice as hard. I immersed myself in computer science projects, solved continuous programming challenges, and embraced every opportunity to learn. Crossing the gap from Tamil medium to an English academic curriculum was not easy, but today I hold an <strong>8.51 CGPA</strong> in Computer Science.
            </p>
            <p className="highlight-text">
              This experience built my strong-minded nature and independent work ethic. I am proud of how far I have come, and I bring this exact perseverance to every software engineering team I join.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section max-width">
        <div className="section-header">
          <h2>Technical Expertise</h2>
          <p>Comprehensive overview of my programming stack, developer tools, and core fundamentals.</p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>💻 Languages & Core CS</h3>
            <div className="progress-list">
              {portfolioData.skills.languages.map((lang, idx) => (
                <div key={idx} className="progress-item">
                  <div className="progress-label">
                    <span>{lang.name}</span>
                    <span className="progress-val">{lang.level}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: lang.level }}></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="group-title">Core CS Fundamentals</p>
            <div className="tag-group">
              {portfolioData.skills.csCore.map((item, i) => (
                <span key={i} className="tag tag-green">{item}</span>
              ))}
            </div>
          </div>

          <div className="skill-card">
            <h3>🌐 Web Stack & Databases</h3>
            <p className="group-title">Frontend</p>
            <div className="tag-group">
              {portfolioData.skills.frontend.map((item, i) => (
                <span key={i} className="tag tag-blue">{item}</span>
              ))}
            </div>
            <p className="group-title">Backend</p>
            <div className="tag-group">
              {portfolioData.skills.backend.map((item, i) => (
                <span key={i} className="tag tag-purple">{item}</span>
              ))}
            </div>
            <p className="group-title">Databases</p>
            <div className="tag-group">
              {portfolioData.skills.databases.map((item, i) => (
                <span key={i} className="tag tag-amber">{item}</span>
              ))}
            </div>
          </div>

          <div className="skill-card">
            <h3>⚙️ Cloud, DevOps & Tools</h3>
            <p className="group-title">Cloud & DevOps</p>
            <div className="tag-group">
              {portfolioData.skills.cloudDevOps.map((item, i) => (
                <span key={i} className="tag tag-blue">{item}</span>
              ))}
            </div>
            <p className="group-title">Developer Tools</p>
            <div className="tag-group">
              {portfolioData.skills.devTools.map((item, i) => (
                <span key={i} className="tag tag-gray">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Internship Section */}
      <section id="experience" className="experience-section">
        <div className="max-width">
          <div className="section-header">
            <h2>Internship Experience</h2>
            <p>Real-world computer vision and industrial analytics application.</p>
          </div>

          {portfolioData.experience.map((exp, idx) => (
            <div key={idx} className="experience-card">
              <div className="exp-header">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-badge">{exp.period}</span>
              </div>
              <ul className="exp-list">
                {exp.highlights.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section max-width">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>Full-stack backend applications, machine learning predictive models, and computer vision systems.</p>
        </div>

        <div className="projects-grid">
          {portfolioData.projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              <div>
                <span className="proj-category">{proj.category}</span>
                <h3>{proj.title}</h3>
                <p className="proj-desc">{proj.description}</p>
                <div className="proj-feature">
                  <strong>Key Features & Architecture: </strong> {proj.highlights}
                </div>
                <div className="tag-group">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tag tag-gray">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-card-footer">
                <a 
                  href={proj.githubUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="github-pill-btn"
                >
                  GitHub 
                  <svg className="github-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="achievements" className="achievements-section">
        <div className="max-width grid-two">
          <div>
            <h2 className="sub-header">🎓 Education</h2>
            <div className="card-stack">
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="info-card">
                  <div className="card-top">
                    <h4>{edu.degree}</h4>
                    <span className="score-badge">{edu.score}</span>
                  </div>
                  <p>{edu.institution}</p>
                  <small>{edu.badge}</small>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="sub-header">🏆 Certifications & Awards</h2>
            <div className="card-stack">
              {portfolioData.achievements.map((ach, idx) => (
                <div key={idx} className="info-card">
                  <div className="card-top">
                    <h4>{ach.title}</h4>
                    <span className="score-badge amber">{ach.score}</span>
                  </div>
                  <p>{ach.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="hobbies-section max-width">
        <div className="section-header">
          <h2>Beyond Coding</h2>
          <p>Personal strengths, sports, and hobbies that keep me energized.</p>
        </div>

        <div className="hobbies-grid">
          {portfolioData.hobbies.map((hob, idx) => (
            <div key={idx} className="hobby-card">
              <div className="hobby-icon">{hob.icon}</div>
              <h4>{hob.name}</h4>
              <p>{hob.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="max-width footer-content">
          <h2>Let's Connect & Build Together</h2>
          <p>I am actively seeking Software Engineering opportunities.</p>
          <a href={`mailto:${portfolioData.email}`} className="btn btn-primary btn-lg">
            ✉️ {portfolioData.email}
          </a>
          <div className="footer-bottom">
            © 2026 Deepalakshmi M. Built with React & Custom CSS.
          </div>
        </div>
      </footer>
    </div>
  );
}