import { useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { TbBracketsAngle } from "react-icons/tb";
// Import images
import work1 from "../../assets/Images/BookChain.png";
import work2 from "../../assets/Images/BiteByte.png";
import work3 from "../../assets/Images/ClinixNote.png";

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const projects = [
    {
      id: 1,
      title: "BookChain – Peer-to-Peer Book Buying & Selling",
      category: "Web",
      description:
        "BookChain is a peer-to-peer book marketplace that enables users to buy and sell new or used books. It features secure authentication, advanced filtering, cart and wishlist functionality, and a seamless checkout system with order tracking.",
      image: work1,
      tech: [
        "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "RTK Query", "Gmail API", "Stripe"
      ],
      client: "https://github.com/Md-Asraful-Islam-Subbir/BookChain_frontend",
      server: "https://github.com/Md-Asraful-Islam-Subbir/BookChain_backend",
      live: "https://bookchain-2p4g.onrender.com/",
    },
    {
      id: 2,
      title: "ByteBite-Restaurant POS System",
      category: "Web",
      description:
        "Built a full-stack restaurant management system with real-time order tracking, secure payments via SSLCommerz, role-based access control, and a responsive dashboard for kitchen and admin operations.",
      image: work2,
      tech: [
        "React.js",
        "MongoDB",
        "Tailwind CSS",
        "Redux Toolkit",
        "Express.js",
        "Axios"
      ],
      client: "https://github.com/Md-Asraful-Islam-Subbir/resto-pos-frontend",
      server: "https://github.com/Md-Asraful-Islam-Subbir/resto-pos-backend",
      live: "https://resto-pos-frontend.onrender.com",
    },
    {
      id: 3,
      title: "ClinixNote – AI-Enhanced Doctor & Patient Management System",
      category: "Web",
      description:
        "ClinixNote is a doctor-focused patient management system inspired by Augmedix, featuring real-time appointment scheduling, AI-powered voice transcription, and secure clinical record management using MongoDB.",
      image: work3,
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Microsoft Sql Server",
        "RDLC crystal report",
        "JWT",
      ],
      client: "https://github.com/Md-Asraful-Islam-Subbir/ClinixNote_Frontend",
      server: "https://github.com/Md-Asraful-Islam-Subbir/CLinixNote_Backend.git",
      live: "https://augmedix.onrender.com/",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="bg-[#020617] text-white py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-linear-to-br from-sky-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      
      {/* SECTION HEADER */}
      <div className="text-center mb-14 relative">
        <h2 className="text-3xl md:text-4xl font-bold animate-fade-in">
          Completed <span className="text-sky-400 relative inline-block">
            Projects
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-sky-400 to-purple-400 rounded-full transform scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></span>
          </span>
        </h2>
        <p className="text-gray-400 mt-2 animate-fade-in-up">
          A showcase of my recent work, demonstrating expertise in full-stack development, modern frameworks, and scalable architecture solutions.
        </p>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap relative">
        {["All", "Web"].map((cat, index) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105
              ${
                filter === cat
                  ? "bg-linear-to-r from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30"
                  : "bg-slate-800 text-gray-300 hover:bg-slate-700 hover:shadow-md"
              }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto relative">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="group bg-[#0f172a] rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 animate-fade-in-up"
            style={{ animationDelay: `${index * 150}ms` }}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* IMAGE CONTAINER WITH ZOOM EFFECT */}
            <div className="relative overflow-hidden h-56">
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  hoveredId === project.id ? "scale-110" : "scale-100"
                }`}
              />
              {/* OVERLAY WITH GITHUB AND LIVE ICONS */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                <a 
                  href={project.client} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300 hover:bg-sky-500 hover:text-white"
                  title="Client Code"
                >
                  <TbBracketsAngle size={20} />
                </a>
                <a 
                  href={project.server} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300 hover:bg-sky-500 hover:text-white"
                  title="Server Code"
                >
                  <FiGithub size={20} />
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3 bg-sky-500 text-white rounded-full hover:scale-110 transition-transform duration-300 hover:bg-white hover:text-sky-500"
                  title="Live Demo"
                >
                  <FiExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-6 flex flex-col grow">
              {/* TECH STACK WITH HOVER ANIMATIONS */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 5).map((item, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-full bg-slate-800 text-sky-400 transition-all duration-300 hover:bg-sky-500 hover:text-white hover:scale-105 cursor-default"
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    {item}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-gray-400">
                    +{project.tech.length - 5}
                  </span>
                )}
              </div>

              {/* TITLE WITH UNDERLINE ANIMATION */}
              <h3 className="text-xl font-semibold mb-2 relative inline-block group/title">
                {project.title}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-sky-400 to-purple-400 group-hover/title:w-full transition-all duration-300"></span>
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-300 mb-6 line-clamp-3 group-hover:text-gray-200 transition-colors duration-300">
                {project.description}
              </p>

              {/* BUTTONS WITH HOVER ANIMATIONS */}
              <div className="mt-auto flex gap-3">
                <a
                  href={project.client}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-1 group/btn"
                >
                  <span>Client</span>
                  <svg className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href={project.server}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-1 group/btn"
                >
                  <span>Server</span>
                  <svg className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-linear-to-r from-sky-500 to-sky-400 hover:from-sky-400 hover:to-sky-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-sky-500/30 flex items-center gap-1 group/btn flex-1 justify-center"
                >
                  <span>Live Demo</span>
                  <svg className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-up {
          opacity: 0;
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Portfolio;