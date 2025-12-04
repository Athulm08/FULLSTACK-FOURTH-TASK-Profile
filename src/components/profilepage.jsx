import React, { useState, useEffect } from "react";

const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollY, setScrollY] = useState(0);

  const profile = {
    name: "John Doe",
    title: "Full Stack Developer",
    experience: "5+ Years",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    skills: ["React", "Node.js", "Python", "TypeScript", "MongoDB", "Tailwind", "Next.js"],
    projects: [
      { name: "E-Commerce Platform", tech: "React, Node.js, MongoDB", desc: "Full stack e-commerce solution", link: "#" },
      { name: "Task Manager", tech: "React, Firebase", desc: "Collaborative task management", link: "#" },
      { name: "Analytics Dashboard", tech: "Next.js, GraphQL", desc: "Real-time analytics platform", link: "#" }
    ],
    social: [
      { name: "GitHub", icon: "🚀", link: "#" },
      { name: "LinkedIn", icon: "💼", link: "#" },
      { name: "Twitter", icon: "🐦", link: "#" }
    ]
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Multi-Color Parallax Background */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 opacity-40"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="absolute inset-0 bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 opacity-30"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        <div 
          className="absolute inset-0 bg-gradient-to-tl from-emerald-500 via-indigo-500 to-rose-500 opacity-20"
          style={{ transform: `translateY(${scrollY * 0.7}px)` }}
        />
        <div className="absolute inset-0 bg-grid-white/[0.05] [background-size:100px_100px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl px-8 py-4 shadow-2xl">
        <div className="flex items-center justify-center space-x-8">
          {["about", "work", "skills", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => document.getElementById(item)?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-500 hover:scale-110 bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg hover:shadow-2xl"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section - Single Massive Profile Picture */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative pt-32 pb-32">
        <div className="text-center max-w-6xl mx-auto px-6 z-20">
          {/* Single Dominant Profile Picture */}
          <div className="relative group mb-16 mx-auto max-w-md">
            <div className="relative">
              {/* Multi-color animated border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 p-[3px] group-hover:animate-spin-slow rounded-3xl" />
              <div className="absolute inset-2 bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-500 p-[3px] group-hover:animate-spin-reverse rounded-3xl delay-500" />
              <img 
                src={profile.avatar} 
                alt={profile.name}
                className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] object-cover rounded-3xl shadow-4xl border-8 border-white/20 group-hover:shadow-neon transition-all duration-1000 hover:scale-105"
              />
            </div>
            
            {/* Colorful status rings */}
            <div className="absolute top-8 left-8 w-24 h-24 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl blur-xl opacity-70 animate-ping" />
            <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-xl blur-lg opacity-60 animate-pulse delay-300" />
          </div>
          
          <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black mb-8 leading-none bg-gradient-to-r from-white via-cyan-200 to-pink-300 bg-clip-text text-transparent drop-shadow-4xl animate-gradient">
            {profile.name}
          </h1>
          <p className="text-3xl md:text-4xl text-white/90 font-bold mb-12 max-w-3xl mx-auto bg-gradient-to-r from-emerald-300 to-blue-300 bg-clip-text text-transparent">
            {profile.title} • {profile.experience} • {profile.location}
          </p>
          
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-center">
            <a href="#work" className="group px-12 py-6 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white font-black text-xl rounded-3xl shadow-3xl hover:shadow-neon-lg hover:-translate-y-4 transition-all duration-700 backdrop-blur-xl border border-white/20">
              View My Work
              <span className="ml-4 inline-block w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full group-hover:scale-125 transition-transform" />
            </a>
            <div className="flex space-x-6 p-4 bg-white/10 backdrop-blur-xl rounded-3xl">
              {profile.social.map(({ name, icon, link }) => (
                <a key={name} href={link} className="w-16 h-16 bg-gradient-to-r from-white/20 to-transparent backdrop-blur-sm rounded-2xl flex items-center justify-center hover:scale-125 hover:rotate-12 transition-all duration-500 shadow-xl border border-white/30">
                  <span className="text-2xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 relative bg-gradient-to-b from-transparent to-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-24">
            <h2 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 bg-clip-text text-transparent mb-8 animate-gradient-x">
              ABOUT
            </h2>
            <div className="w-40 h-2 bg-gradient-to-r from-purple-400 to-rose-500 mx-auto rounded-full shadow-lg" />
          </div>
          
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <p className="text-2xl md:text-3xl text-white/90 leading-relaxed max-w-3xl mx-auto bg-gradient-to-r from-blue-300 via-white to-orange-300 bg-clip-text text-transparent">
              Passionate developer with {profile.experience} experience building scalable web applications across multiple industries. 
              Specializing in modern JavaScript stack and pixel-perfect UI/UX design.
            </p>
            <div className="grid md:grid-cols-3 gap-8 pt-12">
              <div className="group p-8 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:border-cyan-400 transition-all duration-700 hover:scale-105">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">Frontend</h3>
                <p className="text-white/80">React, Next.js, Tailwind CSS</p>
              </div>
              <div className="group p-8 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-green-500/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:border-emerald-400 transition-all duration-700 hover:scale-105">
                <div className="text-5xl mb-4">⚙️</div>
                <h3 className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent mb-4">Backend</h3>
                <p className="text-white/80">Node.js, Python, MongoDB</p>
              </div>
              <div className="group p-8 bg-gradient-to-br from-pink-500/10 via-orange-500/10 to-yellow-500/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:border-pink-400 transition-all duration-700 hover:scale-105">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-2xl font-black bg-gradient-to-r from-pink-400 to-orange-500 bg-clip-text text-transparent mb-4">Fullstack</h3>
                <p className="text-white/80">End-to-end development</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-40 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent mb-8 animate-gradient-x">
              WORK
            </h2>
            <div className="w-40 h-2 bg-gradient-to-r from-emerald-400 to-cyan-500 mx-auto rounded-full shadow-lg" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {profile.projects.map((project, idx) => (
              <div key={project.name} className="group relative h-96 bg-gradient-to-br from-white/5 via-white/2 to-transparent backdrop-blur-xl rounded-4xl p-10 border border-white/10 hover:border-gradient-rainbow hover:shadow-neon-xl transition-all duration-1000 hover:-translate-y-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                <div className="relative z-20 h-full flex flex-col justify-end space-y-6">
                  <div className="w-full h-32 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl group-hover:scale-110 transition-all duration-700 mb-6" />
                  <h3 className="text-3xl font-black bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent group-hover:scale-105 transition-all">{project.name}</h3>
                  <p className="text-xl text-white/80">{project.tech}</p>
                  <a href={project.link} className="inline-flex items-center font-bold text-lg bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent group-hover:translate-x-4 transition-all duration-500">
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Contact - Condensed */}
      <section id="skills" className="py-40 relative bg-gradient-to-t from-white/10 to-transparent">
        <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-rose-500 bg-clip-text text-transparent mb-12 animate-gradient-x">
              SKILLS
            </h2>
            <div className="space-y-4">
              {profile.skills.map((skill) => (
                <div key={skill} className="group flex items-center p-6 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 hover:border-blue-400 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 transition-all duration-700 hover:translate-x-6 shadow-xl">
                  <div className="w-4 h-4 mr-6 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full group-hover:scale-125 transition-all" />
                  <span className="text-2xl font-bold text-white group-hover:text-cyan-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-white/5 via-white/2 to-transparent backdrop-blur-xl rounded-4xl p-12 border border-white/20 shadow-2xl">
            <h3 className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8">
              Let's Connect
            </h3>
            <form className="space-y-6">
              <input type="text" placeholder="Name" className="w-full bg-white/10 rounded-3xl p-6 border border-white/30 focus:border-gradient-cyan focus:ring-4 focus:ring-cyan-500/30 backdrop-blur-sm text-white placeholder-white/60 text-xl font-semibold transition-all duration-500" />
              <input type="email" placeholder="Email" className="w-full bg-white/10 rounded-3xl p-6 border border-white/30 focus:border-gradient-pink focus:ring-4 focus:ring-pink-500/30 backdrop-blur-sm text-white placeholder-white/60 text-xl font-semibold transition-all duration-500" />
              <textarea rows="4" placeholder="Tell me about your project" className="w-full bg-white/10 rounded-3xl p-6 border border-white/30 focus:border-gradient-emerald focus:ring-4 focus:ring-emerald-500/30 backdrop-blur-sm text-white placeholder-white/60 text-xl font-semibold resize-none transition-all duration-500" />
              <button className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white py-8 rounded-3xl font-black text-2xl shadow-3xl hover:shadow-neon-xl hover:-translate-y-3 transition-all duration-700 border border-white/30 backdrop-blur-xl">
                Start Collaboration
              </button>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
        .animate-gradient-x {
          background-size: 400% 400%;
          animation: gradient 8s ease infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .group:hover .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .delay-500 .animate-spin-reverse {
          animation-delay: 0.5s;
        }
        .group:hover .animate-spin-reverse {
          animation: spin-reverse 20s linear infinite;
        }
        .shadow-neon-xl {
          box-shadow: 0 0 60px rgba(6, 182, 212, 0.6), 0 0 120px rgba(6, 182, 212, 0.4);
        }
        .shadow-neon-lg {
          box-shadow: 0 0 40px rgba(6, 182, 212, 0.8), 0 0 80px rgba(6, 182, 212, 0.4);
        }
        .border-gradient-rainbow {
          border-image: linear-gradient(to right, #06b6d4, #3b82f6, #ec4899, #f59e0b, #10b981) 1;
        }
        .border-gradient-cyan {
          border-image: linear-gradient(to right, #06b6d4, #0ea5e9) 1;
        }
        .border-gradient-pink {
          border-image: linear-gradient(to right, #ec4899, #f472b6) 1;
        }
        .border-gradient-emerald {
          border-image: linear-gradient(to right, #10b981, #34d399) 1;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
