function About() {
  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16">
          About <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Me</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Left Side - Main Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30 hover:border-purple-500/50 transition-all">
              <h3 className="text-3xl font-extrabold text-white mb-4">Full Stack Developer 💻</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a passionate Full Stack Developer from <span className="text-purple-400 font-bold">Ghazipur, Uttar Pradesh</span>, 
                currently pursuing <span className="text-purple-400 font-bold">B.Tech in Information Technology (2nd Year)</span> from 
                ITM College, Lucknow.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Strong in building modern web applications with focus on clean UI and scalable backend. 
                I combine academic knowledge with practical implementation to solve real-world problems.
              </p>
            </div>

            {/* Current Work */}
            <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">💼</span>
                <div>
                  <h4 className="text-xl font-bold text-white">Currently Working</h4>
                  <p className="text-purple-400 font-semibold">Full Stack Developer Intern</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Doing internship at <span className="text-purple-400 font-bold">Digicoder Private Limited, Lucknow</span> as a 
                Full Stack Developer, building scalable web applications and implementing modern solutions.
              </p>
            </div>

            {/* Experience Stats */}
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
              <h4 className="text-lg font-bold text-white mb-4">🚀 What I Do</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <p className="text-gray-300">Build responsive web applications with React & Django</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <p className="text-gray-300">Design clean UI/UX with modern frameworks</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <p className="text-gray-300">Develop scalable backend systems</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <p className="text-gray-300">Create real-world management systems</p>
                </div>
              </div>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-purple-600/20 backdrop-blur-lg rounded-xl p-4 border border-purple-500/30 text-center hover:scale-105 transition-all">
                <div className="text-3xl mb-2">🎓</div>
                <p className="text-white font-bold">2nd Year</p>
                <p className="text-gray-400 text-sm">IT Student</p>
              </div>
              <div className="bg-pink-600/20 backdrop-blur-lg rounded-xl p-4 border border-pink-500/30 text-center hover:scale-105 transition-all">
                <div className="text-3xl mb-2">📍</div>
                <p className="text-white font-bold">Lucknow</p>
                <p className="text-gray-400 text-sm">Working</p>
              </div>
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="space-y-6">
            
            {/* Contact Info */}
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span>📞</span> Contact Information
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 group">
                  <span className="text-2xl group-hover:scale-125 transition-transform">📧</span>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:chaurasiyavivek657@gmail.com" className="text-purple-400 hover:text-purple-300 font-semibold">
                      chaurasiyavivek657@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <span className="text-2xl group-hover:scale-125 transition-transform">📱</span>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a href="tel:+917068767516" className="text-purple-400 hover:text-purple-300 font-semibold">
                      +91 7068767516
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <span className="text-2xl group-hover:scale-125 transition-transform">📍</span>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-semibold">Ghazipur, UP, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span>🎓</span> Education
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="text-lg font-bold text-purple-400">B.Tech in Information Technology</h5>
                  <p className="text-white font-semibold">ITM College, Lucknow</p>
                  <p className="text-gray-400 text-sm">Currently in 2nd Year (Final)</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-4">
                  <h5 className="text-lg font-bold text-pink-400">Diploma in Information Technology</h5>
                  <p className="text-white font-semibold">CSM Government Polytechnic, Akbarpur</p>
                  <p className="text-gray-400 text-sm">2022 - 2025</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span>🏆</span> Certifications
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">MERN Stack Developer</span> - Full Stack Certification</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">Python Full Stack Developer</span> - Digicoder, Lucknow</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">Frontend Development</span> - HTML, CSS & JavaScript</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">Django Backend Development</span> - Project Based</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">PHP & Laravel</span> - Web Development</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">✅</span>
                  <p className="text-gray-300 text-sm"><span className="font-bold text-white">AI/ML Awareness Workshop</span></p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
