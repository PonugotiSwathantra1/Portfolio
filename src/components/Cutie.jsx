import { FaReact, FaNode, FaDatabase, FaJsSquare } from "react-icons/fa";
import Resume from "../assets/resume/Swathantra_resume.pdf";
import { FaHtml5, FaCss3Alt, FaGit, FaBootstrap } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiMysql, SiExpress } from "react-icons/si";
import ProfilePic from "../assets/Images/swa.jpg"; // <-- Add your profile photo

export default function Cutie() {
  const techIcons = [
    FaReact,
    FaNode,
    FaDatabase,
    FaJsSquare,
    FaHtml5,

    FaCss3Alt,
    FaGit,
    FaBootstrap,
    SiTailwindcss,
    SiMongodb,
    SiMysql,
    SiExpress,
  ];

  return (
    <section
      id="hero"
      className="scroll-mt-20 h-screen flex flex-col justify-center items-center text-center text-gray-800 relative overflow-hidden 
             bg-gradient-to-br from-emerald-100 via-blue-100 to-gray-50"
    >
      {/* Floating background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -to
        p-20 -left-20 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-40 animate-spin-slow"></div>
      </div>

      {/* Profile Photo */}
      <img
        src={ProfilePic}
        alt="Nandu"
        className="w-40 h-40 rounded-full border-4 border-white shadow-lg mb-6 object-cover hover:scale-105 transition-transform duration-300"
      />

      {/* Heading */}
      <h1 className="text-5xl font-bold mb-4 slide-up">Hi, I'm Swathantra Rao Ponugoti 👋</h1>

      {/* Subheading */}
      <p className="text-xl text-gray-700 mb-6 fade-in">
        Frontend Developer | React | Node.js | MySQL | JavaScript (ES6+) | HTML5
        | CSS3 | TailwindCSS | RESTful APIs  | Git & GitHub
      </p>

      {/* Short intro */}
      <p className=" text-gray-700 mb-4 fade-in">
        I am a Frontend Developer with 1 year of hands-on experience building
        modern, responsive web applications that are fast, accessible, and
        visually appealing. With expertise in React, Node.js, and MySQL, I
        create dynamic and user-friendly solutions that solve real-world
        problems. I enjoy transforming complex requirements into clean,
        maintainable code while ensuring optimal performance and intuitive user
        experiences.
      </p>

      <p className=" text-gray-700 mb-8 fade-in">
        My passion lies in continuously learning new technologies, collaborating
        in Agile teams, and contributing to projects that make a positive
        impact. Whether it's building scalable frontends, integrating RESTful
        APIs, or optimizing database queries, I strive for excellence in every
        aspect of web development.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 fade-in">
        <a
          href={Resume}
          download="src\assets\resume\Swathantra_resume.pdf"
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
        >
          Download Resume
        </a>
        <a
          href="#contact"
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
        >
          Hire Me
        </a>
      </div>

      {/* Floating tech icons */}
      <div className="mt-8 flex justify-center items-center gap-6">
        {techIcons.map((Icon, idx) => (
          <Icon
            key={idx}
            className="text-emerald-500 w-12 h-12 hover:text-blue-500 transition-colors duration-300"
          />
        ))}
      </div>
    </section>
  );
}
