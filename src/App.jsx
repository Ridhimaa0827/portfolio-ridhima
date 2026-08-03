import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Download, Code, Globe, Zap, Award, ChevronDown, ArrowRight, Sparkles, Briefcase, MapPin, Phone } from 'lucide-react';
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
    'Frontend': ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
    'Backend': ['Node.js', 'Express.js', 'REST API Design', 'JWT Authentication', 'PHP'],
    'Databases': ['MongoDB', 'Oracle SQL', 'Data Structures', 'OOP'],
    'Tools & Platforms': ['Git/GitHub', 'Vercel', 'Render', 'Cloudinary', 'WordPress', 'VS Code'],
    'Other': ['Power BI', 'Data Visualization', 'MS Office', 'DBMS', 'Bootstrap'],
  };
  const projects = [
    {
  title: 'AI-CREATOR HUB',
  description: 'Full-stack MERN AI platform with secure JWT authentication, email OTP verification, password reset, and multiple AI-powered tools including Chat, Image Generator, Code Generator, Resume Builder, and Translator.',
  technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT', 'AI APIs'],
  features: ['JWT Authentication', 'Email OTP Verification', 'Password Reset', 'AI Chat', 'Image Generation', 'Code Generation', 'Resume Builder', 'Translator'],
  github: 'https://github.com/Ridhimaa0827/ai-creator-hub-client',
  live: 'https://ai-creator-hub-client.vercel.app',
  impact: 'Multiple AI tools integrated | Secure authentication | Full-stack MERN deployment',
  complexity: 'Advanced',
  color: 'from-purple-500 to-blue-500'
},
    {
      title: 'Food Delivery Web App',
      description: 'Full-stack MERN application with JWT authentication, Stripe payment integration, and real-time admin dashboard. Deployed across 3 services (frontend, admin, backend) on Vercel & Render with Cloudinary image hosting.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Stripe', 'Cloudinary'],
      features: ['JWT Authentication', 'Menu Management', 'Real-time Orders', 'Admin Dashboard', 'Payment Integration', 'Image Optimization'],
      github: 'https://github.com/Ridhimaa0827/food-del',
      live: 'https://food-del-frontend.vercel.app/',
      impact: '3 services deployed | Stripe integration | Cloudinary hosting',
      complexity: 'Advanced',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Fitness Hub Platform',
      description: 'Currently Working on: Comprehensive fitness management MERN application with BMI calculator, personalized workout/diet plans, progress tracking, and secure JWT authentication. Features golden/premium theme UI with smooth login/registration swap animation.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
      features: ['BMI Calculator', 'Personalized Workouts', 'Diet Plans', 'Progress Tracker', 'Secure Auth', 'Golden Theme UI'],
      github: 'https://github.com/Ridhimaa0827/fitness-hub',
      live: 'https://fitness-hub-delta.vercel.app/',
      impact: 'Premium UI design | Multiple user roles',
      complexity: 'Intermediate',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Personal Portfolio Website',
      description: 'Responsive dark-themed portfolio built with React featuring dynamic GitHub API integration. Displays live repositories and project statistics. Optimized for recruiter engagement with smooth animations and dark cyan color scheme.',
      technologies: ['React.js', 'Tailwind CSS', 'GitHub API', 'Vercel'],
      features: ['GitHub API Integration', 'Dynamic Projects', 'Responsive Design', 'Dark Theme', 'Smooth Animations', 'Live Stats'],
      github: 'https://github.com/Ridhimaa0827/portfolio',
      live: 'https://portfolio-ridhima.vercel.app/',
      impact: 'GitHub integrated | Recruiter optimized',
      complexity: 'Intermediate',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'NGO Information Website',
      description: 'Professional static website for non-profit organization with volunteer registration system and donation portal. Features informational pages about the organization\'s mission and social impact.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      features: ['Donation Portal', 'Volunteer Registration', 'Contact Forms', 'Responsive Layout', 'Mission Pages'],
      github: 'https://github.com/Ridhimaa0827/ngo-website',
      live: 'https://ngo-website-two-rust.vercel.app/',
      impact: 'Live nonprofit operations',
      complexity: 'Intermediate',
      color: 'from-green-500 to-emerald-500'
    }
  ];
  const experience = [];
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'DAV Institute of Engineering and Technology, Jalandhar',
      period: '2025 - 2027',
      details: 'Specializing in Full-Stack Development & Web Technologies',
      icon: '🎓'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Hans Raj Mahila Maha Vidyalaya, Jalandhar',
      period: '2022 - 2025',
      gpa: '73.3%',
      details: 'Strong foundation in computer science & web development',
      icon: '📚'
    },
    {
      degree: 'Intermediate (Commerce with Mathematics)',
      institution: 'MGN Public School, Jalandhar',
      period: '2020 - 2022',
      icon: '📖'
    }
  ];
  const certifications = [
    {
      name: 'Deloitte Technology Job Simulation',
      issuer: 'Deloitte Australia | Forage',
      date: 'July 2025',
      description: 'Technology consulting & problem-solving expertise',
      icon: '🚀'
    },
    {
      name: 'Accenture Developer & Technology Simulation',
      issuer: 'Accenture | Forage',
      date: 'July 2025',
      description: 'Full-stack development & implementation',
      icon: '⚡'
    },
    {
      name: 'Internship Common Aptitude Test (iCAT)',
      issuer: 'Professional Assessment',
      date: 'May 2025',
      description: 'Technical competency validation',
      icon: '✨'
    }
  ];
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * {
          font-family: 'Space Grotesk', sans-serif;
        }
        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.5), 0 0 40px rgba(6, 182, 212, 0.2); }
          50% { box-shadow: 0 0 30px rgba(34, 211, 238, 0.8), 0 0 60px rgba(6, 182, 212, 0.3); }
        }
        @keyframes bounce-smooth {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-slide-down { animation: slideInDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-slide-up { animation: slideInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-slide-left { animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-slide-right { animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-fade { animation: fadeIn 0.8s ease-out; }
        .animate-scale { animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-glow { animation: glow 3s ease-in-out infinite; }
        .animate-bounce-smooth { animation: bounce-smooth 2s ease-in-out infinite; }
        .glass {
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }
        .glass-hover {
          transition: all 0.3s ease;
        }
        .glass-hover:hover {
          background: rgba(15, 23, 42, 0.9);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 8px 32px rgba(6, 182, 212, 0.15);
        }
        .project-card {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }
        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.1), transparent);
          transition: left 0.5s ease;
        }
        .project-card:hover::before {
          left: 100%;
        }
        .project-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 50px rgba(6, 182, 212, 0.25);
        }
        .skill-badge {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .skill-badge:hover {
          transform: scale(1.15) translateY(-5px);
          box-shadow: 0 10px 25px rgba(6, 182, 212, 0.4);
        }
        .nav-link {
          position: relative;
          transition: all 0.3s ease;
          font-weight: 500;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background: linear-gradient(90deg, #06b6d4, #0ea5e9);
          transition: width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .icon-hover {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .icon-hover:hover {
          transform: scale(1.25) rotate(10deg);
          background: rgba(6, 182, 212, 0.2);
          border-color: #06b6d4;
        }
        .btn-gradient {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .btn-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.1);
          transition: left 0.5s ease;
        }
        .btn-gradient:hover::before {
          left: 100%;
        }
        .btn-gradient:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(6, 182, 212, 0.4);
        }
        .text-gradient {
          background: linear-gradient(135deg, #06b6d4, #0ea5e9, #06b6d4);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 4s ease infinite;
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #0f172a;
        }
        ::-webkit-scrollbar-thumb {
          background: #06b6d4;
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #0ea5e9;
        }
        @media (max-width: 768px) {
          .animate-slide-down,
          .animate-slide-up,
          .animate-slide-left,
          .animate-slide-right {
            animation-duration: 0.6s;
          }
        }
      `}</style>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-gradient flex items-center gap-2 animate-slide-down">
              <Sparkles size={24} />
              RS
            </div>
            <div className="hidden md:flex gap-8">
              {['home', 'about', 'projects', 'skills', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-link capitalize text-sm font-medium text-slate-300 hover:text-cyan-400"
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="md:hidden text-slate-300 hover:text-cyan-400 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-slide-down">
              {['home', 'about', 'projects', 'skills', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl w-full">
          <div className="relative z-10 text-center">
            <div className="mb-8 inline-block animate-slide-down">
              <span className="px-4 py-2 rounded-full glass animate-glow text-cyan-400 text-sm font-semibold flex items-center gap-2 mx-auto">
                <Sparkles size={16} />
                Frontend & Full Stack Developer
              </span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="text-gradient animate-float">Ridhima Sharma</span>
            </h1>
            <p className="text-lg sm:text-2xl text-slate-300 mb-2 max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Building beautiful, scalable web applications with React.js, Node.js & MongoDB
            </p>
            <div className="flex items-center justify-center gap-2 text-slate-400 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <MapPin size={18} />
              <span>Jalandhar, Punjab, India</span>
              <span className="text-2xl ml-2">🇮🇳</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-gradient px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-2xl hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                View My Work <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="glass-hover px-8 py-4 border border-cyan-500 text-cyan-400 rounded-lg font-bold transition-all"
              >
                Let's Connect
              </button>
            </div>
            <div className="flex gap-6 justify-center mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <a href="https://github.com/Ridhimaa0827" target="_blank" rel="noopener noreferrer" className="icon-hover p-3 rounded-full glass border border-slate-700">
                <Github size={24} className="text-cyan-400" />
              </a>
              <a href="https://linkedin.com/in/ridhima-sharma27" target="_blank" rel="noopener noreferrer" className="icon-hover p-3 rounded-full glass border border-slate-700">
                <Linkedin size={24} className="text-cyan-400" />
              </a>
              <a href="mailto:ridhimasharma21150@gmail.com" className="icon-hover p-3 rounded-full glass border border-slate-700">
                <Mail size={24} className="text-cyan-400" />
              </a>
            </div>
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-smooth">
              <ChevronDown size={32} className="text-cyan-400" />
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-left">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm an <span className="text-cyan-400 font-bold">MCA 1st Year student</span> at DAV Institute of Engineering and Technology with a strong passion for building user-centric web applications. My technical foundation comes from a BCA degree combined with hands-on project experience.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                I've built and deployed 4+ production applications using the <span className="text-cyan-400 font-bold">MERN stack</span>. From pixel-perfect UI to scalable backend APIs, I love solving real-world problems through code. My expertise spans frontend frameworks, backend development, database design, and cloud deployment.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                I believe in writing clean, maintainable code and creating interfaces that delight users. I'm passionate about optimization, performance, and continuously learning new technologies. 🚀
              </p>
              <div className="pt-4">
                <a
                  href="https://drive.google.com/file/d/1YourResumeIDHere/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 glass-hover border border-cyan-500 text-cyan-400 rounded-lg font-semibold"
                >
                  <Download size={20} />
                  Download Resume
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 animate-slide-right">
              {[
                { icon: Code, title: 'Clean Code', desc: 'Maintainable & scalable', color: 'from-cyan-500/10' },
                { icon: Globe, title: 'Responsive', desc: 'All screen sizes', color: 'from-blue-500/10' },
                { icon: Zap, title: 'Performance', desc: 'Optimized apps', color: 'from-cyan-500/10' },
                { icon: Award, title: 'Growth', desc: 'Always learning', color: 'from-blue-500/10' }
              ].map((item, i) => (
                <div key={i} className={`p-6 rounded-lg glass-hover glass border border-cyan-500/20 transition-all`} style={{ animationDelay: `${i * 0.1}s` }}>
                  <item.icon className="text-cyan-400 mb-3" size={32} />
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
            <p className="text-slate-300 mt-6">4+ production-ready applications deployed on Vercel & Render</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card p-6 rounded-lg glass glass-hover border border-cyan-500/20 animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="mb-4 flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${project.color} text-white`}>
                      {project.complexity}
                    </span>
                  </div>
                </div>
                <p className="text-slate-300 mb-4 leading-relaxed text-sm">{project.description}</p>
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-cyan-400 mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-full bg-slate-800/80 text-xs text-slate-300 border border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mb-4 p-3 rounded bg-cyan-500/10 border border-cyan-500/20">
                  <p className="text-cyan-300 text-xs font-semibold">{project.impact}</p>
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold"
                  >
                    <Github size={18} />
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="p-6 rounded-lg glass glass-hover border border-cyan-500/20 animate-scale transition-all" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                <h3 className="text-xl font-bold mb-4 text-cyan-400 flex items-center gap-2">
                  <Sparkles size={20} />
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, idx) => (
                    <span
                      key={skill}
                      className="skill-badge px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium"
                      style={{ animationDelay: `${idx * 0.05}s` }}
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
      {/* Education & Certifications */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Education & Certifications</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 text-cyan-400 flex items-center gap-2">
                <Award size={28} /> Education
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="p-6 rounded-lg glass glass-hover border border-cyan-500/20 animate-slide-left transition-all" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="text-3xl mb-3">{edu.icon}</div>
                    <h4 className="text-lg font-bold mb-2">{edu.degree}</h4>
                    <p className="text-cyan-400 text-sm font-semibold mb-1">{edu.institution}</p>
                    <p className="text-slate-400 text-sm mb-2">{edu.period}</p>
                    {edu.gpa && <p className="text-slate-300 text-sm font-semibold">GPA: {edu.gpa}</p>}
                    {edu.details && <p className="text-slate-300 text-sm mt-2">{edu.details}</p>}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-8 text-cyan-400 flex items-center gap-2">
                <Sparkles size={28} /> Certifications
              </h3>
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="p-6 rounded-lg glass glass-hover border border-cyan-500/20 animate-slide-right transition-all" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="text-3xl mb-3">{cert.icon}</div>
                    <h4 className="text-lg font-bold mb-2">{cert.name}</h4>
                    <p className="text-cyan-400 text-sm font-semibold mb-1">{cert.issuer}</p>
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
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Let's Work Together</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
            <p className="text-slate-300 mt-6 text-lg">Open to opportunities, freelance projects & interesting collaborations</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {[
              { icon: Mail, label: 'Email', value: 'ridhimasharma21150@gmail.com', link: 'mailto:ridhimasharma21150@gmail.com' },
              { icon: Linkedin, label: 'LinkedIn', value: '@ridhima-sharma27', link: 'https://linkedin.com/in/ridhima-sharma27' },
              { icon: Github, label: 'GitHub', value: '@Ridhimaa0827', link: 'https://github.com/Ridhimaa0827' }
            ].map((contact, idx) => (
              <a
                key={idx}
                href={contact.link}
                target={contact.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group p-8 rounded-lg glass glass-hover border border-cyan-500/20 text-center transition-all"
              >
                <contact.icon className="mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform" size={36} />
                <h3 className="font-bold mb-2 text-lg">{contact.label}</h3>
                <p className="text-slate-300 text-sm break-all hover:text-cyan-400">{contact.value}</p>
              </a>
            ))}
          </div>
          <div className="p-8 rounded-lg glass glass-hover border border-cyan-500/20 text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-3 text-slate-300">
              <p className="text-lg flex items-center justify-center gap-2">
                <MapPin size={20} className="text-cyan-400" />
                <span>Jalandhar, Punjab, India</span>
              </p>
              <p className="text-lg flex items-center justify-center gap-2">
                <Phone size={20} className="text-cyan-400" />
                <span className="text-cyan-400 font-semibold">+91 9876710461</span>
              </p>
              <p className="text-lg flex items-center justify-center gap-2">
                <Mail size={20} className="text-cyan-400" />
                <span className="text-cyan-400 font-semibold">ridhimasharma21150@gmail.com</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800 animate-fade">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold text-gradient flex items-center gap-2">
              <Sparkles size={24} />
              Ridhima Sharma
            </div>
            <p className="text-slate-400 text-sm text-center md:text-right">
              © 2025 Ridhima Sharma. Crafted with passion for code & design. ✨
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Portfolio;
