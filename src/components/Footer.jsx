export default function Footer() {
  return (
    <footer className="relative overflow-hidden py-12">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #E0F2FE 0%, #D1FAE5 50%, #F5D0FE 100%)",
          zIndex: -1,
        }}
      ></div>

      {/* Floating circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-48 h-48 bg-emerald-300 rounded-full -top-16 -left-16 opacity-30 animate-spin-slow"></div>
        <div className="absolute w-36 h-36 bg-blue-300 rounded-full -bottom-10 -right-10 opacity-30 animate-spin-slow"></div>
        <div className="absolute w-24 h-24 bg-purple-300 rounded-full top-1/3 right-10 opacity-20 animate-spin-slow"></div>
      </div>

      {/* Footer content */}
      <div className="relative z-10 text-center text-gray-700">
        <p>© {new Date().getFullYear()} Swathantra. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
