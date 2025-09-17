import React from "react";

function Footer() {
  return (
    <footer className="bg-indigo-900 text-white py-10 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h2 className="text-xl font-bold mb-4">Digital Guidance Platform</h2>
          <p className="text-gray-200">
            A one-stop personalized career and education advisor helping students choose the right stream, degree, and career path.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-emerald-400 transition">Home</a></li>
            <li><a href="/quiz" className="hover:text-emerald-400 transition">Aptitude Quiz</a></li>
            <li><a href="/careers" className="hover:text-emerald-400 transition">Career Paths</a></li>
            <li><a href="/colleges" className="hover:text-emerald-400 transition">Colleges</a></li>
            <li><a href="/timeline" className="hover:text-emerald-400 transition">Timeline</a></li>
            <li><a href="/profile" className="hover:text-emerald-400 transition">Profile</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p>Email: support@digitalguidance.com</p>
          <p>Phone: +91 98765 43210</p>
          <p className="mt-4">Follow us:</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-emerald-400 transition">Facebook</a>
            <a href="#" className="hover:text-emerald-400 transition">Twitter</a>
            <a href="#" className="hover:text-emerald-400 transition">Instagram</a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-300 mt-10">
        &copy; {new Date().getFullYear()} Digital Guidance Platform. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
