export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "Elbert Technologies Pvt Ltd, Hyderabad",
      duration: "Jan 2025 - Present",
      description: [
        "Engineered 10+ reusable React components, cutting development time by approximately 20 hours per sprint.",
        "Optimized UI performance across devices, reducing page load times by 15%.",
        "Integrated RESTful APIs to enable real-time data synchronization and seamless user experiences.",
        "Delivered 3 production-ready applications (CRM, Fintech Loan, ERP) within Agile sprint cycles.",
        "Enhanced accessibility and user experience, increasing task completion rates by 25%.",
      ],
    },
    {
      role: "Frontend Developer Intern",
      company: "Elbert Technologies Pvt Ltd, Hyderabad",
      duration: "Oct 2024 - Jan 2025",
      description: [
        "Developed core modules for the FairNeFT (Financial Payment Application) project, focusing on responsive UI using ReactJS and Tailwind CSS.",
        "Collaborated with backend teams to integrate secure RESTful APIs for payment transactions.",
        "Improved form validation and error handling, reducing user input errors by 20%.",
        "Assisted in debugging, testing, and optimizing features for better performance.",
        "Gained hands-on experience in Agile sprints, Git version control, and cross-functional teamwork.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="scroll-mt-20 py-20 bg-gradient-to-br from-blue-100 via-emerald-100 to-purple-100 relative overflow-hidden"
    >
      {/* Floating background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -top-20 -left-20 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-40 animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500 mb-12">
          Experience
        </h2>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white/90 backdrop-blur-md rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {exp.role}
              </h3>
              <p className="text-gray-700 font-medium mb-3">
                {exp.company} | {exp.duration}
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
