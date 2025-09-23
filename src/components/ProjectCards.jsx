import React from "react";

export default function ProjectCard({ title, description, github, demo, image, colorFrom, colorTo }) {
  return (
    <div
      className={`bg-gradient-to-br from-${colorFrom}-200 to-${colorTo}-100 p-6 rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className={`text-xl font-bold text-${colorFrom}-700 mb-2`}>{title}</h3>
      <p className="text-gray-700 font-semibold">{description}</p>
      <div className="mt-4 flex gap-4 justify-center">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-600 hover:underline font-medium"
        >
          GitHub
        </a>
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
}
