import React, { useState } from "react";

// Sample user data
const sampleUser = {
  name: "Kanmanipriya S",
  email: "kanmanipriya@example.com",
  age: 18,
  class: "12th",
  stream: "Science",
  suggestedCourses: ["B.Sc Computer Science", "B.Tech Mechanical", "B.Tech CSE"],
  nearbyColleges: ["Kongu Engineering College", "PSG College of Technology"],
  profilePic: "",
};

function Profile() {
  const [user, setUser] = useState(sampleUser);
  const [image, setImage] = useState(sampleUser.profilePic);

  // Handle profile picture upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">My Profile</h1>
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8 flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
        {/* Profile Picture */}
        <div className="flex flex-col items-center">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-indigo-900 mb-4">
            {image ? (
              <img src={image} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gray-200 text-gray-500">
                Upload
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="text-sm"
          />
        </div>

        {/* User Details */}
        <div className="flex-1">
          <p className="text-lg"><span className="font-semibold">Name:</span> {user.name}</p>
          <p className="text-lg"><span className="font-semibold">Email:</span> {user.email}</p>
          <p className="text-lg"><span className="font-semibold">Age:</span> {user.age}</p>
          <p className="text-lg"><span className="font-semibold">Class:</span> {user.class}</p>
          <p className="text-lg"><span className="font-semibold">Stream:</span> {user.stream}</p>

          {/* Suggested Courses */}
          <div className="mt-4">
            <h3 className="font-semibold text-lg mb-2">Suggested Courses:</h3>
            <ul className="list-disc list-inside text-gray-700">
              {user.suggestedCourses.map((course, idx) => (
                <li key={idx}>{course}</li>
              ))}
            </ul>
          </div>

          {/* Nearby Colleges */}
          <div className="mt-4">
            <h3 className="font-semibold text-lg mb-2">Nearby Colleges:</h3>
            <ul className="list-disc list-inside text-gray-700">
              {user.nearbyColleges.map((college, idx) => (
                <li key={idx}>{college}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
