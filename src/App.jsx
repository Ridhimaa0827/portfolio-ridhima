import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Download, Code, Globe, Zap, Award, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = {
    'Frontend': ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
    'Backend': ['Node.js', 'Express.js', 'PHP'],
    'Databases': ['MongoDB', 'Oracle SQL'],
    'Tools & Platforms': ['Git/GitHub', 'MS Office', 'Power BI', 'WordPress'],
    'Languages': ['JavaScript', 'HTML', 'CSS', 'PHP', 'SQL'],
  };

  const projects = [
    {
      title: 'Food Delivery Web Application',
      description: 'Full-stack food ordering and delivery platform with real-time tracking, secure authentication, and integrated payment systems. Developed a complete ecosystem including customer interface, admin dashboard, and backend APIs.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Cloudinary', 'Stripe'],
      features: ['User authentication', 'Menu browsing', 'Order management', 'Admin dashboard', 'Delivery tracking', 'Image optimization'],
      github: 'https://github.com/Ridhimaa0827',
      live: 'https://food-del-frontend.vercel.app/',
      impact: 'Deployed full application across frontend, backend, and admin panel with complex integrations',
      complexity: 'Advanced'
    },
    {
      title: 'Fitness Hub Platform',
      description: 'Comprehensive fitness management system featuring BMI calculator, customized gym and diet plans, and progress tracking with secure user authentication and dashboard.',
      technologies: ['HTML5', 'CSS3', 'PHP', 'MySQL'],
      features: ['BMI Calculator', 'Workout Plans', 'Diet Plans', 'Progress Tracker', 'User Authentication'],
      github: 'https://github.com/Ridhimaa0827',
      impact: 'Full-featured health and fitness management solution',
      complexity: 'Intermediate'
    },
    {
      title: 'NGO Information Website',
      description: 'Professional website for non-profit organization with donation portal, contact management system, and informational pages about the organization\'s mission and impact.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      features: ['Donation System', 'Contact Forms', 'Responsive Layout', 'Mission Information'],
      github: 'https://github.com/Ridhimaa0827',
      impact: 'Deployed live platform supporting nonprofit operations',
      complexity: 'Intermediate'
    },
    {
      title: 'Mobile Galaxy Web Pages',
      description: 'Responsive e-commerce website showcasing mobile stores in Jalandhar with product listings, store information, and contact details.',
      technologies: ['HTML5', 'CSS3'],
      features: ['Product Showcase', 'Store Locator', 'Contact Details', 'Mobile Responsive'],
      github: 'https://github.com/Ridhimaa0827',
      impact: 'Multi-store e-commerce presence',
      complexity: 'Beginner'
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'DAV Institute of Engineering and Technology',
      period: '2025 - 2027',
      details: 'Currently pursuing specialization in Full-Stack Development and Web Technologies'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Hans Raj Mahila Maha Vidyalaya, Jalandhar',
      period: '2022 - 2025',
      gpa: '73.3%',
      details: 'Strong foundation in computer science fundamentals and web development'
    },
    {
      degree: 'Intermediate (Commerce with Mathematics)',
      institution: 'MGN Public School, Jalandhar',
      period: '2020 - 2022'
    }
  ];

  const certifications = [
    {
      name: 'Deloitte Technology Job Simulation',
      issuer: 'Deloitte Australia | Forage',
      date: 'July 2025',
      description: 'Technology consulting and problem-solving simulation'
    },
    {
      name: 'Accenture Developer & Technology Job Simulation',
      issuer: 'Accenture | Forage',
      date: 'July 2025',
      description: 'Full-stack development and technology implementation'
    },
    {
      name: 'Internship Common Aptitude Test (iCAT)',
      issuer: 'Professional Assessment',
      date: 'May 2025',
      description: 'Demonstrated technical competency and professional readiness'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 overflow-x-hidden">
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(34, 211, 238, 0.8);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-down {
          animation: slideInDown 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slideInUp 0.8s ease-out;
        }

        .animate-fade {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-scale {
          animation: scaleIn 0.6s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        .animate-slide-left {
          animation: slideInLeft 0.8s ease-out;
        }

        .animate-slide-right {
          animation: slideInRight 0.8s ease-out;
        }

        .project-card {
          transition: all 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.2);
        }

        .skill-badge {
          transition: all 0.3s ease;
        }

        .skill-badge:hover {
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.4);
        }

        .nav-link {
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background-color: #06b6d4;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .icon-hover {
          transition: all 0.3s ease;
        }

        .icon-hover:hover {
          transform: scale(1.2) rotate(5deg);
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-cyan-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent animate-slide-down">RS</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['home', 'about', 'projects', 'skills', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-link capitalize text-sm font-medium hover:text-cyan-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-slide-down">
              {['home', 'about', 'projects', 'skills', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize text-sm font-medium hover:text-cyan-400 transition-colors py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full">
          {/* Animated Background Elements */}
          <div className="absolute top-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

          <div className="relative z-10 text-center">
            <div className="mb-6 inline-block animate-slide-down">
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium animate-glow">
                Full-Stack Developer & MCA Student
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight animate-slide-up">
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-float">Ridhima Sharma</span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Passionate about building scalable, responsive web applications. Specializing in React.js, Node.js, and MongoDB with a focus on creating exceptional user experiences.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all duration-300"
              >
                Get in Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 justify-center mb-12 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <a href="https://github.com/Ridhimaa0827" target="_blank" rel="noopener noreferrer" className="icon-hover p-3 rounded-full bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 transition-all">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/ridhima-sharma27" target="_blank" rel="noopener noreferrer" className="icon-hover p-3 rounded-full bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 transition-all">
                <Linkedin size={24} />
              </a>
              <a href="mailto:ridhimasharma21150@gmail.com" className="icon-hover p-3 rounded-full bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 transition-all">
                <Mail size={24} />
              </a>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
              <ChevronDown size={32} className="text-cyan-400" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-left">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm an MCA student with a strong foundation in full-stack web development. My journey in tech has been driven by a passion for creating user-centric applications and solving complex technical challenges.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                With expertise in the MERN stack, I've built and deployed multiple real-world projects ranging from fitness management platforms to food delivery ecosystems. I'm constantly learning, experimenting with new technologies, and improving my craft.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Beyond coding, I'm passionate about data analytics and visualization. I've completed job simulations with leading tech companies like Deloitte and Accenture, gaining practical insights into professional development workflows.
              </p>
              <div className="pt-4">
                <a
                  href="/resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500/20 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all"
                >
                  <Download size={20} />
                  Download Resume
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 animate-slide-right">
              <div className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all transform hover:scale-105">
                <Code className="text-cyan-400 mb-3" size={32} />
                <h3 className="font-bold mb-2">Clean Code</h3>
                <p className="text-sm text-slate-400">Writing maintainable, scalable code following industry best practices</p>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 hover:border-blue-500/50 transition-all transform hover:scale-105">
                <Globe className="text-blue-400 mb-3" size={32} />
                <h3 className="font-bold mb-2">Responsive Design</h3>
                <p className="text-sm text-slate-400">Creating pixel-perfect, responsive experiences across all devices</p>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all transform hover:scale-105">
                <Zap className="text-cyan-400 mb-3" size={32} />
                <h3 className="font-bold mb-2">Performance</h3>
                <p className="text-sm text-slate-400">Optimizing applications for speed and efficiency</p>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 hover:border-blue-500/50 transition-all transform hover:scale-105">
                <Award className="text-blue-400 mb-3" size={32} />
                <h3 className="font-bold mb-2">Growth Mindset</h3>
                <p className="text-sm text-slate-400">Continuously learning and staying updated with tech trends</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all animate-scale" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                <h3 className="text-xl font-bold mb-4 text-cyan-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <span
                      key={skill}
                      className="skill-badge px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:bg-cyan-500/20 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card p-6 rounded-lg bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    project.complexity === 'Advanced' ? 'bg-red-500/20 text-red-300' :
                    project.complexity === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-green-500/20 text-green-300'
                  }`}>
                    {project.complexity}
                  </span>
                </div>

                <p className="text-slate-300 mb-4">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-cyan-400 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 rounded bg-slate-700/50 text-xs text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-cyan-400 mb-2">Key Features:</h4>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {project.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Education & Certifications</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-cyan-400">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all animate-slide-left" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h4 className="text-lg font-bold mb-2">{edu.degree}</h4>
                    <p className="text-cyan-400 text-sm mb-2">{edu.institution}</p>
                    <p className="text-slate-400 text-sm mb-2">{edu.period}</p>
                    {edu.gpa && <p className="text-slate-300 text-sm">GPA: {edu.gpa}</p>}
                    {edu.details && <p className="text-slate-300 text-sm mt-2">{edu.details}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-cyan-400">Certifications</h3>
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all animate-slide-right" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h4 className="text-lg font-bold mb-2">{cert.name}</h4>
                    <p className="text-cyan-400 text-sm mb-2">{cert.issuer}</p>
                    <p className="text-slate-400 text-sm mb-2">{cert.date}</p>
                    <p className="text-slate-300 text-sm">{cert.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Let's Connect</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
            <p className="text-slate-300 mt-6 text-lg">I'm always open to new opportunities and collaborations. Feel free to reach out!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <a
              href="mailto:ridhimasharma21150@gmail.com"
              className="group p-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all text-center transform hover:scale-105"
            >
              <Mail className="mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-slate-300 text-sm break-all">ridhimasharma21150@gmail.com</p>
            </a>

            <a
              href="https://linkedin.com/in/ridhima-sharma27"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all text-center transform hover:scale-105"
            >
              <Linkedin className="mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-bold mb-2">LinkedIn</h3>
              <p className="text-slate-300 text-sm">Connect with me</p>
            </a>

            <a
              href="https://github.com/Ridhimaa0827"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all text-center transform hover:scale-105"
            >
              <Github className="mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-bold mb-2">GitHub</h3>
              <p className="text-slate-300 text-sm">View my code</p>
            </a>
          </div>

          {/* Contact Info */}
          <div className="mt-16 p-8 rounded-lg bg-slate-800/50 border border-slate-700 text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-xl font-bold mb-4">Quick Contact Info</h3>
            <div className="space-y-2 text-slate-300">
              <p><span className="text-cyan-400">Location:</span> Jalandhar, Punjab, India</p>
              <p><span className="text-cyan-400">Phone:</span> +91 9876710461</p>
              <p><span className="text-cyan-400">Email:</span> ridhimasharma21150@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800 animate-fade">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 md:mb-0">Ridhima Sharma</div>
            <p className="text-slate-400 text-sm text-center md:text-right">
              © 2025 Ridhima Sharma. All rights reserved. | Crafted with passion for code and design.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;