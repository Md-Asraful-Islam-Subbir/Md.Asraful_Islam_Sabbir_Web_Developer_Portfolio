import { useState } from "react";

// Import images
import work1 from "../../assets/Images/ClinixNote.png";
import work2 from "../../assets/Images/BiteByte.png";
import work3 from "../../assets/Images/OfferShop.png";

const Portfolio = () => {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "ClinixNote",
      category: "Web",
      description:
        "ClinixNote is a doctor-focused patient management system inspired by Augmedix, featuring real-time appointment scheduling, AI-powered voice transcription, and secure clinical record management using MongoDB.",
      image: work1,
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
    {
      id: 2,
      title: "BiteByte",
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
      title: "OfferShop",
      category: "Web",
      description:
        "Built a responsive React.js e-commerce frontend with Redux Toolkit state management, Tailwind CSS styling, and advanced product filtering and sorting features.",
      image: work3,
      tech: [
        "React.js",
        "Redux Toolkit",
        "Tailwind CSS",
      ],
      client: "https://github.com/Md-Asraful-Islam-Subbir/OfferShopping",
      server: "",
      live: "https://offershopping.onrender.com/",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="bg-[#020617] text-white py-24 px-6 md:px-12 lg:px-20"
    >
      {/* SECTION HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">
          Completed <span className="text-sky-400">Projects</span>
        </h2>
        <p className="text-gray-400 mt-2">
          Some of my recent works
        </p>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {["All", "Web"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300
              ${
                filter === cat
                  ? "bg-sky-500 text-white"
                  : "bg-slate-800 text-gray-300 hover:bg-slate-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-[#0f172a] rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-[1.02] transition-all duration-300"
          >
            {/* IMAGE */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />

            {/* CONTENT */}
            <div className="p-6 flex flex-col grow">
              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((item, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 rounded-full bg-slate-800 text-sky-400"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-300 mb-6">
                {project.description}
              </p>

              {/* BUTTONS */}
              <div className="mt-auto flex gap-3">
                <a
                  href={project.client}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 transition"
                >
                  Client
                </a>
                <a
                  href={project.server}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-slate-700 transition"
                >
                  Server
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-lg bg-sky-500 hover:bg-sky-400 transition"
                >
                  Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
