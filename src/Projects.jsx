function Projects() {
  const projects = [
    {
      title: 'WorkNext',
      description: 'Modern job portal platform with real-time job listings, application tracking, and employer dashboard. Built with MERN stack for seamless user experience.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '💼'
    },
    {
      title: 'Al Sahwdi',
      description: 'E-commerce platform with advanced product management, shopping cart, payment integration, and order tracking system.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '🛒'
    },
    {
      title: 'Hawdi Website',
      description: 'Modern business website with responsive design, dynamic content management, and interactive user interface.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '🌐'
    },
    {
      title: 'NFT Trading Platform',
      description: 'Decentralized NFT marketplace for buying, selling, and trading digital assets with secure blockchain integration.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '🎨'
    },
    {
      title: 'HRMS (Human Resource Management)',
      description: 'Complete HR management system with employee records, attendance tracking, payroll management, and performance evaluation.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '👥'
    },
    {
      title: 'TV App',
      description: 'Streaming application with live TV channels, video on demand, user profiles, and personalized recommendations.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: '📺'
    },
    {
      title: 'Hostel Management System',
      description: 'Complete hostel management with room allocation, fee management, admin dashboard, and student accommodation system.',
      tech: ['Django', 'Bootstrap', 'MySQL'],
      icon: '🏨'
    },
    {
      title: 'Library Management System',
      description: 'Book tracking, issue/return system, user roles, reports & inventory management.',
      tech: ['Django', 'JavaScript', 'Bootstrap'],
      icon: '📚'
    },
    {
      title: 'Smart City Portal',
      description: 'Multi-featured portal with digital library, booking system, and navigation services.',
      tech: ['Django', 'HTML/CSS', 'JavaScript'],
      icon: '🏙️'
    },
    {
      title: 'Gym Management System',
      description: 'Member data handling, payment tracking, trainer scheduling, and workout plans.',
      tech: ['PHP', 'MySQL', 'Bootstrap'],
      icon: '💪'
    },
    {
      title: 'Attendance System',
      description: 'Real-time attendance tracking with reports, analytics, and notifications.',
      tech: ['Django', 'AJAX', 'JavaScript'],
      icon: '✅'
    },
    {
      title: 'Learning Management System',
      description: 'Course management, assignments, quizzes, and results system.',
      tech: ['Django', 'React', 'MySQL'],
      icon: '🎓'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-4">
          My <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Projects</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">Real-world applications built with modern technologies</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 hover:scale-105 transition-all group">
              <div className="text-5xl mb-4">{project.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{project.title}</h3>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-purple-600/30 text-purple-300 rounded-full text-xs font-semibold border border-purple-500/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
