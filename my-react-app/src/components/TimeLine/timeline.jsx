import React from "react";

// Sample timeline data
const events = [
  {
    date: "2025-06-01",
    title: "Class 12 Board Results",
    description: "Official announcement of Class 12 board examination results.",
  },
  {
    date: "2025-06-10",
    title: "Government College Admission Opens",
    description: "Start applying for government degree colleges nearby.",
  },
  {
    date: "2025-07-01",
    title: "Scholarship Applications Start",
    description: "Apply for state and central scholarships for eligible students.",
  },
  {
    date: "2025-07-15",
    title: "Entrance Exam Dates",
    description: "Check schedules for various entrance exams (Engineering, Medical, etc.).",
  },
  {
    date: "2025-08-01",
    title: "Counseling & Seat Allotment",
    description: "Participate in counseling and get your allotted seat.",
  },
];

function Timeline() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Important Timeline</h1>
      <div className="max-w-4xl mx-auto relative border-l-4 border-indigo-900">
        {events.map((event, idx) => (
          <div key={idx} className="mb-10 ml-6">
            <span className="absolute -left-3 w-6 h-6 bg-indigo-900 rounded-full border-4 border-white"></span>
            <p className="text-gray-600 text-sm">{event.date}</p>
            <h2 className="text-xl font-semibold text-gray-900">{event.title}</h2>
            <p className="text-gray-700">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
