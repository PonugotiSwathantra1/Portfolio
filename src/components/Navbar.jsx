export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50 border-b border-gray-200">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo / Name */}
        <h1 className="text-2xl font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors duration-300 cursor-pointer">
          Nandu Vallakati
        </h1>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-gray-800 font-semibold">
          {["Home", "Experience", "About", "Projects", "Skills", "Contact"].map(
            (item) => (
              <li key={item} className="relative group">
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-emerald-600 transition-colors duration-300"
                >
                  {item}
                </a>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full rounded"></span>
              </li>
            )
          )}
        </ul>
      </div>

      {/* Smooth Scroll CSS */}
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </nav>
  );
}
