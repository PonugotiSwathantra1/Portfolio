import { FaGraduationCap, FaBriefcase, FaHeart } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-20 bg-gradient-to-br from-emerald-100 via-blue-100 to-purple-100 relative overflow-hidden"
    >
      {/* Floating background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -top-20 -left-20 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-40 animate-spin-slow"></div>
        {/* <div className="absolute w-40 h-40 bg-purple-200 rounded-full top-1/3 right-10 opacity-30 animate-spin-slow"></div> */}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500 mb-6">
          About Me
        </h2>

        {/* Intro Paragraph */}
        <p className="max-w-3xl mx-auto text-gray-800 leading-relaxed slide-up mb-10 font-bold">
          I'm a passionate Frontend Developer with experience in building responsive
          and modern web applications. I enjoy working with React, Tailwind, and Node.js
          to create user-friendly interfaces.
        </p>

        {/* Cards */}
        <div className="mt-10 grid md:grid-cols-3 gap-6 relative z-10">
          <div className="bg-gradient-to-br from-emerald-200 to-green-100 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
            <FaGraduationCap className="text-emerald-700 w-10 h-10 mb-3" />
            <h3 className="text-xl font-bold text-emerald-700 mb-2">Education</h3>
            <p className="font-semibold">B.Tech (2020-2024)</p>
          </div>
          <div className="bg-gradient-to-br from-blue-200 to-cyan-100 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
            <FaBriefcase className="text-blue-700 w-10 h-10 mb-3" />
            <h3 className="text-xl font-bold text-blue-700 mb-2">Experience</h3>
            <p className="font-semibold">1 Year Frontend Developer</p>
          </div>
          <div className="bg-gradient-to-br from-purple-200 to-pink-100 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center">
            <FaHeart className="text-purple-700 w-10 h-10 mb-3" />
            <h3 className="text-xl font-bold text-purple-700 mb-2">Passion</h3>
            <p className="font-semibold">Learning new technologies & building cool projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
