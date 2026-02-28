function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6 text-center md:text-left order-2 md:order-1">
            <div className="space-y-2">
              <p className="text-purple-400 font-bold text-lg">Hello, I'm</p>
              <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
                Vivek{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  Chaurasiya
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-300 font-bold">
                Full Stack Developer
              </p>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed">
              Passionate about building modern web applications with clean UI
              and scalable backend. Specialized in Django, React, and creating
              real-world solutions.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-white/10 backdrop-blur-lg text-white rounded-full font-bold border border-white/20 hover:bg-white/20 transition-all"
              >
                Contact Me
              </a>
            </div>

            <div className="flex gap-6 justify-center md:justify-start pt-6">
              <a
                href="https://github.com/vivekchaurasiya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors hover:scale-110 transform"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/vivek-chaurasiya-84919029b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors hover:scale-110 transform"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="mailto:chaurasiyavivek657@gmail.com"
                className="text-gray-400 hover:text-purple-400 transition-colors hover:scale-110 transform"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="relative group">
              {/* Rotating Border Animation */}
              <div className="absolute -inset-1 rounded-full">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 blur-xl opacity-75 group-hover:opacity-100 animate-spin-slow"></div>
              </div>

              {/* Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl">
                <img
                  src="/Firefly_GeminiFlash_ bhai background Remove kar  ke de bhai  890862.png"
                  alt="Vivek Chaurasiya"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback Avatar */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-6xl md:text-8xl font-extrabold"
                  style={{ display: "none" }}
                >
                  VC
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-purple-600 text-white px-4 py-2 rounded-full font-bold shadow-lg animate-bounce">
                💻 Developer
              </div>
              <div
                className="absolute -bottom-4 -left-4 bg-pink-600 text-white px-4 py-2 rounded-full font-bold shadow-lg animate-bounce"
                style={{ animationDelay: "0.5s" }}
              >
                🚀 Creator
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </section>
  );
}

export default Hero;
