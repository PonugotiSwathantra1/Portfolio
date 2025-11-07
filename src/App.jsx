import Navbar from "./components/Navbar";
import Hero from "./components/Cutie";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experince";

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-800 p-6 space-y-10">
      <Navbar />

      {/* Hero Section */}
      <div className="mt-20 rounded-2xl shadow-lg overflow-hidden bg-gradient-to-br from-emerald-100 via-blue-100 to-purple-100">
        <Hero />
      </div>

      {/* About Section */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-white">
        <Experience />
      </div>

      {/* About Section */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-white">
        <About />
      </div>

      {/* Projects Section */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-gray-50">
        <Projects />
      </div>

      {/* Skills Section */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-gradient-to-r from-emerald-100 via-blue-100 to-purple-100">
        <Skills />
      </div>

      {/* Contact Section */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-white">
        <Contact />
      </div>

      {/* Footer full width */}
      <div className="rounded-2xl shadow-lg overflow-hidden bg-white">
        <Footer />
      </div>
    </div>
  );
}
