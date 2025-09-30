import React from "react";
import { useNavigate } from "react-router-dom";

const CoursePage = ({ onAddToCart, courseSections, selectedCategory }) => {
  const navigate = useNavigate();

  const handleViewDetails = (course) => {
    navigate("/course-detail", { state: { course } });
  };

  const handleAddToCart = (course) => {
    if(onAddToCart) onAddToCart(course);
    alert(`${course.name} added to cart!`);
    navigate("/cart");
  };

  const filteredSections = selectedCategory
  ? courseSections.filter(section => section.title === selectedCategory)
  : courseSections;


  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-50 to-indigo-50 py-10 px-4 md:px-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800 animate-pulse">
        Explore Our Courses
      </h1>

      {filteredSections.map((section) => (
        <div key={section.title} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-700 border-b-2 border-gray-300 pb-2">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {section.courses.map((course) => (
              <div
                key={course.name}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col hover:scale-105 transform"
              >
                <img
                  src={course.image}
                  alt={course.name}
                  className="h-36 w-full object-cover"
                />
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold mb-1 truncate">{course.name}</h3>
                  <p className="text-gray-600 text-sm mb-1 line-clamp-3">{course.description}</p>
                  <p className="text-gray-500 text-sm mb-1">
                    Mentor: <span className="font-medium">{course.mentor}</span>
                  </p>
                  <p className="text-yellow-500 text-sm mb-3">
                    {"⭐".repeat(Math.floor(course.rating))} ({course.rating})
                  </p>
                  <div className="mt-auto flex gap-2">
                    <button
                      onClick={() => handleViewDetails(course)}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleAddToCart(course)}
                      className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CoursePage;
