// import React from "react";

// // Sample dynamic colleges data
// const colleges = [
//   {
//     name: "Kongu Engineering College",
//     location: "Erode, Tamil Nadu",
//     courses: ["B.Tech", "M.Tech", "Ph.D."],
//     cutOff: "80% in +2 Science",
//     facilities: ["Hostel", "Library", "Lab", "Internet"],
//     website: "https://kongu.ac.in",
//   },
//   {
//     name: "Government Arts College",
//     location: "Salem, Tamil Nadu",
//     courses: ["B.A.", "B.Sc.", "B.Com."],
//     cutOff: "75% in +2 Arts/Science/Commerce",
//     facilities: ["Library", "Canteen", "Sports"],
//     website: "http://www.gacsalem.edu.in",
//   },
//   {
//     name: "PSG College of Technology",
//     location: "Coimbatore, Tamil Nadu",
//     courses: ["B.Tech", "M.Tech", "MBA"],
//     cutOff: "85% in +2 Science",
//     facilities: ["Hostel", "Lab", "Library", "Internet", "Sports"],
//     website: "https://www.psgtech.ac.in",
//   },
// ];

// function Colleges() {
//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-6">
//       <h1 className="text-4xl font-bold text-center mb-12">Nearby Government Colleges</h1>
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {colleges.map((college, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-lg shadow-lg p-6 hover:shadow-2xl transition"
//           >
//             <h2 className="text-2xl font-semibold mb-2">{college.name}</h2>
//             <p className="text-gray-600 mb-2">{college.location}</p>
//             <p className="text-gray-700 mb-2">
//               <span className="font-semibold">Courses:</span> {college.courses.join(", ")}
//             </p>
//             <p className="text-gray-700 mb-2">
//               <span className="font-semibold">Cut-Off:</span> {college.cutOff}
//             </p>
//             <p className="text-gray-700 mb-4">
//               <span className="font-semibold">Facilities:</span> {college.facilities.join(", ")}
//             </p>
//             <a
//               href={college.website}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-block bg-indigo-900 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
//             >
//               Visit Website
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Colleges;


import React, { useState } from 'react';
import collegesData from "./colleges";
// College data (would typically come from an API or separate file)


const CollegeDirectory = () => {
  const [colleges, setColleges] = useState(collegesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // Get unique locations for filter dropdown
  const locations = ['All', ...new Set(collegesData.map(college => college.location))];

  // Filter and sort colleges based on user selection
  const filteredColleges = colleges
    .filter(college => {
      const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           college.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === 'All' || college.location === locationFilter;
      const matchesRating = ratingFilter === 'All' || college.rating >= parseFloat(ratingFilter);
      
      return matchesSearch && matchesLocation && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (sortBy === 'ctc') {
        // Extract numeric value from CTC string for sorting
        const getCtcValue = (ctcString) => {
          const match = ctcString.match(/(\d+\.?\d*)/);
          return match ? parseFloat(match[0]) : 0;
        };
        return getCtcValue(b.ctc) - getCtcValue(a.ctc);
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">College Directory</h1>
          <p className="text-gray-600 mt-2">
            Discover the best government and private colleges across India with detailed information
          </p>
        </div>
      </header>

      {/* Filters and Search */}
      <div className="bg-white shadow-sm py-6 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Search by college name or description..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Location Filter */}
            <div className="w-full md:w-auto">
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            
            {/* Rating Filter */}
            <div className="w-full md:w-auto">
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
              >
                <option value="All">All Ratings</option>
                <option value="9">9+ Stars</option>
                <option value="8">8+ Stars</option>
                <option value="7">7+ Stars</option>
                <option value="6">6+ Stars</option>
              </select>
            </div>
            
            {/* Sort By */}
            <div className="w-full md:w-auto">
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="rating">Sort by Rating</option>
                <option value="ctc">Sort by CTC</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* College Cards */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.map(college => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
        
        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-600">No colleges match your search criteria</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search term</p>
          </div>
        )}
      </main>
    </div>
  );
};

// College Card Component
const CollegeCard = ({ college }) => {
  const [imageError, setImageError] = useState(false);
  
  // Fallback image in case the college image fails to load
  const fallbackImage = "https://via.placeholder.com/300x200/3B82F6/FFFFFF?text=College+Image";
  
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* College Image */}
      <div className="h-48 overflow-hidden">
        <img 
          src={imageError ? fallbackImage : college.imageURL} 
          alt={college.name}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      </div>
      
      {/* College Info */}
      <div className="p-6">
        {/* Name and Rating */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-800">{college.name}</h2>
          <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-semibold">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {college.rating}
          </div>
        </div>
        
        {/* Location */}
        <div className="flex items-center text-gray-600 mb-3">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{college.location} • {college['exact-location']}</span>
        </div>
        
        {/* CTC */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-green-700">{college.ctc}</span>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-gray-600 mb-6 line-clamp-3">{college.description}</p>
        
        {/* Actions */}
        <div className="flex justify-between items-center">
          <a 
            href={college.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            Visit Website
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollegeDirectory;