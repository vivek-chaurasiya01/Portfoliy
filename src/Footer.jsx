function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: '💻', url: 'https://github.com/vivekchaurasiya' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/in/vivek-chaurasiya-84919029b' },
    { name: 'Email', icon: '📧', url: 'mailto:chaurasiyavivek657@gmail.com' }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 border-t border-purple-500/20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-extrabold text-white mb-4">
              Vivek <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Chaurasiya</span>
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Full Stack Developer specializing in MERN stack and Django. Building modern web applications with passion and precision.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-3xl hover:scale-125 transition-transform duration-300"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="text-purple-500 group-hover:translate-x-1 transition-transform duration-300">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-purple-400">📧</span>
                <a href="mailto:chaurasiyavivek657@gmail.com" className="hover:text-purple-400 transition-colors">
                  chaurasiyavivek657@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">📱</span>
                <a href="tel:+917068767516" className="hover:text-purple-400 transition-colors">
                  +91 7068767516
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">📍</span>
                <span>Ghazipur, UP, India</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">💼</span>
                <span>Digicoder Pvt Ltd, Lucknow</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © {currentYear} Vivek Chaurasiya. All rights reserved.
            </p>
            <p className="text-gray-400 text-center md:text-right">
              Made with <span className="text-red-500 animate-pulse">❤️</span> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
