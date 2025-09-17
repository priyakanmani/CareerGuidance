import React from "react";

// Sample career data
const careerData = [
  {
    stream: "Science",
    careers: [
      "Engineering (B.Tech)",
      "Medical (MBBS, BDS, Nursing)",
      "Research & Development",
      "Data Science / AI",
    ],
    color: "bg-blue-500",
  },
  {
    stream: "Arts",
    careers: [
      "Journalism / Mass Communication",
      "Literature / Writing",
      "Design / Fine Arts",
      "Teaching / Social Work",
    ],
    color: "bg-purple-500",
  },
  {
    stream: "Commerce",
    careers: [
      "Accounting / Finance",
      "Business Administration (BBA, MBA)",
      "Economics / Analytics",
      "Banking / Insurance",
    ],
    color: "bg-green-500",
  },
  {
    stream: "Vocational",
    careers: [
      "IT & Software Development",
      "Hospitality / Tourism",
      "Skill-based Certifications",
      "Entrepreneurship",
    ],
    color: "bg-yellow-500",
  },
];

function CareerPaths() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Career Paths by Stream</h1>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {careerData.map((stream, idx) => (
          <div
            key={idx}
            className={`rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition`}
          >
            <div className={`${stream.color} text-white px-6 py-4`}>
              <h2 className="text-2xl font-semibold">{stream.stream}</h2>
            </div>
            <div className="p-6 bg-white">
              <ul className="list-disc list-inside space-y-2">
                {stream.careers.map((career, i) => (
                  <li key={i} className="text-gray-700">
                    {career}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CareerPaths;
