import React, { useState } from "react";

// Mock Icon component to simulate using an icon library for a cleaner look
const MockIcon = ({ className, children }) => (
  <div className={`p-3 rounded-full bg-purple-100 text-purple-600 inline-block ${className}`}>
    {children}
  </div>
);

const BecomeInstructor = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    expertise: "",
    bio: "",
    portfolio: null,
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("Please agree to the terms and conditions.");
      return;
    }
    console.log("Instructor Application Submitted:", formData);
    alert("Your application has been submitted! We will contact you soon.");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      expertise: "",
      bio: "",
      portfolio: null,
      agree: false,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4 md:px-16 font-sans text-gray-800 dark:text-gray-200">
      
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
          Launch Your Course. <span className="text-purple-600">Inspire Millions.</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
          Join our global community of experts. Share your passion, build your brand, and earn meaningful income.
        </p>
        <a href="#application-form" className="inline-block">
          <button className="px-10 py-4 text-lg font-semibold bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 transition transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50">
            Start Teaching Today 
          </button>
        </a>
      </section>

      <hr className="my-16 border-gray-200 dark:border-gray-700" />
      
      {/* NEW Section 1: So many reasons to start */}
      <section className="mb-20 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-16">
          So many reasons to start
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Reason 1: Teach your way */}
          <div className="p-6">
            {/* Using a mock icon that visually suggests creation/control */}
            <MockIcon className="text-5xl mx-auto mb-4">🎨</MockIcon>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Teach your way</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Publish the course you want, in the way you want, and always have control of your own content.
            </p>
          </div>
          
          {/* Reason 2: Inspire learners */}
          <div className="p-6">
            {/* Using a mock icon that visually suggests inspiration/learning */}
            <MockIcon className="text-5xl mx-auto mb-4">💡</MockIcon>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Inspire learners</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Teach what you know and help learners explore their interests, gain new skills, and advance their careers.
            </p>
          </div>
          
          {/* Reason 3: Get rewarded */}
          <div className="p-6">
            {/* Using a mock icon that visually suggests reward/success */}
            <MockIcon className="text-5xl mx-auto mb-4">🏆</MockIcon>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Get rewarded</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Expand your professional network, build your expertise, and earn money on each paid enrollment.
            </p>
          </div>
        </div>
      </section>

      <hr className="my-16 border-gray-200 dark:border-gray-700" />

      {/* NEW Section 2: Teaching Tools & Student Engagement */}
      <section className="mb-20 max-w-7xl mx-auto">
        
        {/* Row 1: Innovative Teaching Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="lg:order-1 order-2">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">
              Teach confidently with <span className="text-purple-600">innovative teaching tools</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
              Our intuitive teaching platform allows you to provide adaptive and gamified learning experiences. Educators also have access to additional teaching resources, support, and training to stay current as industries evolve.
            </p>
            <div className="flex space-x-4">
              <button className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900 transition">
                Preview the experience
              </button>
              <button className="px-6 py-3 border border-gray-400 text-gray-600 dark:text-gray-400 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                View sample materials
              </button>
            </div>
          </div>
          <div className="lg:order-2 order-1 shadow-2xl rounded-2xl overflow-hidden">
            {/* Placeholder image for teaching tools/happy instructor */}
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
              alt="Happy instructor giving a presentation" 
              className="w-full h-80 object-cover"
            />
          </div>
        </div>

        {/* Row 2: Student Engagement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="shadow-2xl rounded-2xl overflow-hidden">
            {/* Placeholder image for student engagement/real-world practice */}
            <img 
              src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80" 
              alt="Students collaborating on a coding project" 
              className="w-full h-80 object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">
              Engage students with <span className="text-purple-600">real-world practice</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Engage your students with proven, practice-oriented courses designed with the end in mind: the skills required for a job. Learners build confidence and proficiency through interactive, hands-on learning experiences.
            </p>
          </div>
        </div>
      </section>

      <hr className="my-16 border-gray-200 dark:border-gray-700" />

      {/* Application Form */}
      <section id="application-form" className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8 text-center">
            Instructor Application Form
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            
            {/* Form Inputs (remain the same for professional look) */}
            <div className="md:col-span-1">
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150"
                required
              />
            </div>
            <div className="md:col-span-1">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150"
                required
              />
            </div>
            <div className="md:col-span-1">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+1 555-555-5555"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150"
              />
            </div>
            <div className="md:col-span-1">
              <label htmlFor="expertise" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Primary Expertise</label>
              <input
                type="text"
                id="expertise"
                name="expertise"
                placeholder="e.g., Full-Stack Development, Digital Marketing"
                value={formData.expertise}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Short Bio / Teaching Experience Summary</label>
              <textarea
                id="bio"
                name="bio"
                placeholder="Tell us about your background and why you want to teach."
                value={formData.bio}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150"
                rows="4"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="portfolio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Portfolio/Resume (PDF/Link)</label>
              <input
                type="file"
                id="portfolio"
                name="portfolio"
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 transition duration-150"
              />
            </div>
            <div className="md:col-span-2 flex items-start mt-4">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-purple-600 dark:ring-offset-gray-800"
                required
              />
              <label htmlFor="agree" className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                I agree to the <a href="#" className="text-purple-600 hover:underline">Instructor Terms and Conditions</a>.
              </label>
            </div>
            
            {/* Submit Button */}
            <div className="md:col-span-2 mt-6">
              <button
                type="submit"
                className="w-full px-6 py-3 text-lg font-semibold bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 transition transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default BecomeInstructor;