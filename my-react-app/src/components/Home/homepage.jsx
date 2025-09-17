import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-indigo-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to Digital Guidance Platform
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Personalized career and education advisor to help students choose the right stream, degree, and career path.
        </p>
        <Link
          to="/quiz"
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-md transition"
        >
          Take Aptitude Quiz
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">Aptitude & Interest Quiz</h3>
            <p>Discover your strengths and interests, and get personalized course suggestions.</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">Course-to-Career Mapping</h3>
            <p>Visual charts to understand what each degree leads to in terms of careers and higher studies.</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">Nearby Government Colleges</h3>
            <p>Find government colleges near you, check courses, cut-offs, facilities, and more.</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">Timeline Tracker</h3>
            <p>Stay updated on admission dates, scholarship windows, and entrance exams with notifications.</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3">Personalized Recommendations</h3>
            <p>Create a profile and get AI-driven course, college, and career suggestions based on your interests.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-900 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Start Your Career Journey Today!</h2>
        <p className="mb-8">Take the first step towards choosing the right path for your future.</p>
        <Link
          to="/quiz"
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-md transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
}

export default Home;
