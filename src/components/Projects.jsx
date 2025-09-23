import React from "react";
import ProjectCard from "./ProjectCards";
import Portfolio from "../assets/Images/portfolio.png";
import Student from "../assets/Images/Student.png";
import Ifin from "../assets/Images/Ifin.png";

export default function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description:
        "• Developed a personal portfolio website using React and TailwindCSS for modern, responsive UI design.\n" +
        "• Implemented smooth scrolling, animated components, and responsive layouts for desktop and mobile devices.\n" +
        "• Designed reusable React components for sections like About, Projects, Skills, and Contact.\n" +
        "• Integrated a contact form with email functionality using Formik and Yup for validation.\n" +
        "• Applied gradient text, hover effects, and floating background animations for an engaging user experience.\n" +
        "• Optimized website performance and accessibility for faster load times and better SEO.\n" +
        "• Deployed the website live using Vercel for easy sharing and portfolio showcasing.",
      github: "https://github.com/vallakatinandu/Portfolio",
      demo: "https://portfolio-beige-alpha-4r2tewns3f.vercel.app/",
      image: Portfolio,
      colorFrom: "emerald",
      colorTo: "green",
    },
    {
      title: "Student Authentication System",
      description:
        "• Developed a secure login, logout, and registration system for students using Node.js, Express.js, and MongoDB.\n" +
        "• Implemented authentication and authorization using JWT and cookies.\n" +
        "• Built RESTful APIs for user management and session handling.\n" +
        "• Strengthened backend security with password hashing and token validation.",
      github: "https://github.com/vallakatinandu/Login",
      demo: "https://login-orpin-three.vercel.app",
      image: Student,
      colorFrom: "blue",
      colorTo: "cyan",
    },
    {
      title: "IFIN - Global Recruitment Management Platform",
      description:
        "• Developed modules for job posting, job template creation, candidate onboarding, and interview process management.\n" +
        "• Implemented reusable UI components to improve consistency and reduce development time.\n" +
        "• Integrated RESTful APIs for candidate-job mapping and application workflows.\n" +
        "• Optimized UI for recruiters and candidates, improving usability and efficiency.",
      github: "https://github.com/elberttech/IFIN-Global-App",
      demo: "https://ifinglobalapp.mpkun.com/",
      image: Ifin,
      colorFrom: "purple",
      colorTo: "pink",
    },
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20 bg-gradient-to-br from-emerald-100 via-blue-100 to-purple-100 relative overflow-hidden"
    >
      {/* Floating background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -top-20 -left-20 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-40 h-40 bg-purple-200 rounded-full top-1/3 right-10 opacity-30 animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500 mb-10">
          Projects
        </h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {projectList.map((project, idx) => (
            <ProjectCard
              key={idx}
              title={project.title}
              description={project.description}
              github={project.github}
              demo={project.demo}
              image={project.image}
              colorFrom={project.colorFrom}
              colorTo={project.colorTo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
