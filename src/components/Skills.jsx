export default function Skills() {
  const skillCategories = {
    Languages: ["JavaScript (ES6+)", "HTML5", "CSS3", "SQL", "Node.js"],
    Frontend: ["ReactJS", "React Hooks", "Tailwind CSS", "Bootstrap", "Reactstrap"],
    Backend: ["Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    APIs: ["RESTful APIs", "Asynchronous Data Handling"],
    UIUX: ["Responsive Design", "Accessibility", "Cross-Browser Compatibility"],
    Tools: ["Git", "GitHub", "VS Code", "Chrome DevTools", "Agile/Scrum"],
    Database: ["MySQL (Basics)", "MongoDB"],
    SoftSkills: ["Communication", "Team Collaboration", "Problem-Solving", "Time Management"]
  };

  // Decent pastel gradient colors that harmonize with the background
  const categoryColors = {
    Languages: "from-emerald-100 to-emerald-300",
    Frontend: "from-blue-100 to-blue-300",
    Backend: "from-green-100 to-green-300",
    APIs: "from-indigo-100 to-indigo-300",
    UIUX: "from-pink-100 to-pink-300",
    Tools: "from-purple-100 to-purple-300",
    Database: "from-yellow-100 to-yellow-300",
    SoftSkills: "from-teal-100 to-teal-300"
  };

  return (
    <section
      id="skills"
      className="scroll-mt-20 py-20 bg-gradient-to-br from-emerald-100 via-blue-100 to-purple-100 relative overflow-hidden"
    >
      {/* Floating background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -top-20 -left-20 opacity-30 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-30 animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500 mb-12">
          Skills
        </h2>

        {/* Grid layout with pastel gradient cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skillCategories).map(([category, skills], idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br ${categoryColors[category]} rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300`}
            >
              <h3 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-1">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 bg-white/80 text-gray-800 rounded-full shadow-sm hover:scale-105 transform transition-transform duration-200 font-medium"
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
  );
}
