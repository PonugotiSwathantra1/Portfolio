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
      // github: "https://github.com/vallakatinandu/Portfolio",
      // demo: "https://portfolio-beige-alpha-4r2tewns3f.vercel.app/",
      image: Portfolio,
      colorFrom: "emerald",
      colorTo: "green",
    },
    {
      title: "FairNeft–Fintech Application",
      description:
        "• Built scalable Angular components to support core features of the loan application system.\n" +
        "• Applied Boot strap and Material UI to ensure a responsive and consisten design across devices.\n" +
        "• Integrated APIs for dynamic loan data rendering and user interaction.\n" +
        "• Worked closely with backend developers to ensure API compatibility and data accuracy. \n" ,
      // github: "https://github.com/vallakatinandu/Login",
      // demo: "https://login-orpin-three.vercel.app",
      image: Student,
      colorFrom: "blue",
      colorTo: "cyan",
    },
    {
      title: "Ifin Global",
      description:
        "• Developed responsive and interactive web pages to display real-time information about doctors and hospital departments.\n" +
        "• Designed reusable React components to ensure a consistent UIacross different sections of the application.\n" +
        "• Integrated RESTful APIs for candidate-job mapping and application workflows.\n" +
        "• Integrated RESTful API and display dynamic content such as doctor availability, specialization, and department details..",
      // github: "https://github.com/elberttech/IFIN-Global-App",
      // demo: "https://ifinglobalapp.mpkun.com/",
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
