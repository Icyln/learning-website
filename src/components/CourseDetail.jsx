import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CourseDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { course } = location.state || {};

  const [quantity, setQuantity] = useState(1);

  if (!course) {
    return <p className="text-center mt-10 text-gray-600">No course selected.</p>;
  }

  // Simulated syllabus and mentor details for professional feel
  const syllabus = [
    "Introduction & Overview",
    "Core Concepts",
    "Practical Exercises",
    "Project Work",
    "Final Assessment",
  ];

  const mentorBio = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. ${course.mentor} has over 10 years of experience in teaching and professional practice. Their expertise ensures you gain both theoretical knowledge and practical skills.`;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...course, quantity });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${course.name} added to cart!`);
    navigate("/cart");
  };

  const handleBuyNow = () => {
    alert(`Proceeding to buy ${course.name}...`);
    // Implement buy logic or redirect to payment page
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-50 to-gray-100 p-6 md:p-12">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Header Section */}
        <div className="md:flex">
          <img
            src={course.image}
            alt={course.name}
            className="w-full md:w-1/2 h-64 md:h-auto object-cover"
          />
          <div className="p-6 md:p-12 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.name}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <p className="text-gray-500 mb-2">
                Mentor: <span className="font-medium">{course.mentor}</span>
              </p>
              <p className="text-yellow-500 text-lg mb-4">
                {"⭐".repeat(Math.floor(course.rating))} ({course.rating})
              </p>
              <p className="text-gray-700 font-semibold text-xl mb-6">Price: $49.99</p>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="p-6 md:p-12 border-t border-gray-200">
          <h2 className="text-2xl font-semibold mb-4">Course Highlights</h2>
          <ul className="list-disc list-inside text-gray-700 mb-6">
            {syllabus.map((item, idx) => (
              <li key={idx} className="mb-1">
                {item}
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-semibold mb-4">Course Description</h2>
          <p className="text-gray-700 mb-6">
            {course.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            tristique, metus sed lobortis pretium, urna elit pulvinar lectus, a ultricies nulla
            urna nec elit. This course is designed for learners who want to gain practical skills
            and deep understanding of {course.name}.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Mentor Bio</h2>
          <p className="text-gray-700 mb-6">{mentorBio}</p>

          <h2 className="text-2xl font-semibold mb-4">Student Reviews</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-800 font-medium">John D.</p>
              <p className="text-yellow-500 mb-1">⭐⭐⭐⭐⭐</p>
              <p className="text-gray-600">Loved the course! Very practical and easy to follow.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-800 font-medium">Emily R.</p>
              <p className="text-yellow-500 mb-1">⭐⭐⭐⭐</p>
              <p className="text-gray-600">Great mentor and clear explanations. Highly recommend.</p>
            </div>
          </div>
        </div>

        {/* Additional Purchase Info */}
        <div className="p-6 md:p-12 border-t border-gray-200 flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Secure Checkout</h3>
            <p className="text-gray-600">Your payment is 100% secure and encrypted.</p>
          </div>
          <div>
            <button
              onClick={handleAddToCart}
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="ml-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
