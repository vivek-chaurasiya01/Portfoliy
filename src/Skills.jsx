function Skills() {
  const skills = [
    { name: 'HTML5', icon: '🌐', color: 'from-orange-500 to-red-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', icon: '🎨', color: 'from-blue-500 to-cyan-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', icon: '⚡', color: 'from-yellow-500 to-orange-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React.js', icon: '⚛️', color: 'from-cyan-500 to-blue-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', icon: '🟢', color: 'from-green-600 to-emerald-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', icon: '🚂', color: 'from-gray-600 to-slate-700', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB', icon: '🍃', color: 'from-green-500 to-emerald-600', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'Bootstrap', icon: '🅱️', color: 'from-purple-500 to-pink-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    { name: 'Python', icon: '🐍', color: 'from-blue-600 to-yellow-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'Django', icon: '🎯', color: 'from-green-600 to-emerald-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
    { name: 'MySQL', icon: '🗄️', color: 'from-blue-500 to-cyan-600', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'Firebase', icon: '🔥', color: 'from-yellow-500 to-orange-600', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    { name: 'API Integration', icon: '🔌', color: 'from-purple-500 to-pink-600', logo: 'https://cdn-icons-png.flaticon.com/512/2164/2164832.png' },
    { name: 'VS Code', icon: '💻', color: 'from-blue-600 to-cyan-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    { name: 'Git', icon: '📦', color: 'from-orange-600 to-red-500', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', icon: '🐙', color: 'from-gray-700 to-gray-900', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-500 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 animate-fade-in">
            Technical <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-gray-400 animate-fade-in-delayed">Technologies I work with</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="group bg-gradient-to-br from-slate-800/50 to-purple-900/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/60 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-2 cursor-pointer"
              style={{
                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="text-center space-y-3">
                <div className="mb-3 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 flex justify-center">
                  <img 
                    src={skill.logo} 
                    alt={skill.name}
                    className="w-16 h-16 object-contain filter group-hover:drop-shadow-2xl"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="text-5xl hidden">{skill.icon}</span>
                </div>
                <h3 className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors duration-300">{skill.name}</h3>
                <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-500 mx-auto`}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-900/40 to-pink-900/40 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30 animate-fade-in-up">
          <h3 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
            <span className="animate-pulse">💪</span> 
            Core Strengths
            <span className="animate-pulse" style={{animationDelay: '0.5s'}}>🚀</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: 'MERN Stack Developer', icon: '⚛️' },
              { text: 'Real-World Projects', icon: '🎯' },
              { text: 'Responsive Design', icon: '📱' },
              { text: 'Django Backend', icon: '🐍' },
              { text: 'API Development', icon: '🔌' },
              { text: 'Database Expert', icon: '🗄️' }
            ].map((strength, index) => (
              <div 
                key={index}
                className="bg-slate-800/60 rounded-xl p-5 border border-purple-500/30 text-center hover:bg-slate-800/80 hover:scale-105 hover:border-purple-500/60 transition-all duration-300 cursor-pointer group"
                style={{
                  animation: `fadeInScale 0.6s ease-out ${index * 0.15}s both`
                }}
              >
                <span className="text-3xl mb-2 inline-block group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">{strength.icon}</span>
                <p className="text-purple-400 font-bold text-lg group-hover:text-white transition-colors duration-300">{strength.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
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
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 8s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.3s both;
        }
        .animate-fade-in-up {
          animation: slideUp 1s ease-out 0.5s both;
        }
      `}</style>
    </section>
  );
}

export default Skills;
