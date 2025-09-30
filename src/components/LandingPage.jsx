import React, { useState } from 'react';
import Navbar from './Navbar';
import { Link} from 'react-router-dom';

// --- SVG ICON COMPONENTS ---
// Using inline SVG components to keep everything in one file.

const SearchIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const StarIcon = ({ className = "w-5 h-5", isFilled = true }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFilled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);

const ArtDesignIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>;
const ScienceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 12a5 5 0 100-10 5 5 0 000 10z"/><path d="M12 12v10"/></svg>;
const ProgrammingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
const BusinessIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="16" y2="12"/><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 8V6"/><path d="M16 12h-4"/></svg>;
const MarketingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-6M6 20v-4M18 20v-2"/><path d="M12 14a4 4 0 100-8 4 4 0 000 8z"/></svg>;
const MusicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
const EngineeringIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l4 4-4 4-4-4 4-4z"/><path d="M2 12l4 4-4 4-4-4 4-4zM18 12l4 4-4 4-4-4 4-4z"/></svg>;
const HealthIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l.7.7-1.4 1.4L12 2zM12 22l-.7-.7 1.4-1.4L12 22zM4.9 4.9l.7.7-1.4 1.4L4.9 4.9zM19.1 19.1l-.7-.7 1.4-1.4.7.7zM2 12l.7-.7-1.4-1.4L2 12zM22 12l-.7.7 1.4 1.4.7-.7zM4.9 19.1l-.7-.7 1.4-1.4.7.7zM19.1 4.9l.7.7-1.4 1.4-.7-.7z"/><circle cx="12" cy="12" r="3"/><path d="M12 6V3M6 12H3M12 18v3M18 12h3"/></svg>;

const CourseCategories = [
    "Art & Design", "Science", "Geography", "Programming", "Mathematics",
    "Engineering", "Health & Medicine", "Business & Fitness", "History",
    "Marketing", "Psychology", "Cyber Security", "Law",
    "AI & Machine Learning", "Data Science", "Music & Audio Production"
];


const topCategories = [
    { name: "Art & Design", icon: <ArtDesignIcon/>, courses: "35 Courses" },
    { name: "Science", icon: <ScienceIcon/>, courses: "50 Courses" },
    { name: "Programming", icon: <ProgrammingIcon/>, courses: "90 Courses" },
    { name: "Business", icon: <BusinessIcon/>, courses: "62 Courses" },
    { name: "Marketing", icon: <MarketingIcon/>, courses: "45 Courses" },
    { name: "Music", icon: <MusicIcon/>, courses: "20 Courses" },
    { name: "Engineering", icon: <EngineeringIcon/>, courses: "75 Courses" },
    { name: "Health", icon: <HealthIcon/>, courses: "48 Courses" },
];

const courses = [
    {
        title: "Complete Web Development Bootcamp",
        category: "Programming",
        instructor: "Angela Yu",
        rating: 4.8,
        reviews: 18532,
        price: "$84.99",
        image: "https://www.simplilearn.com/ice9/free_resources_article_thumb/is_web_development_good_career.jpg",
        tag: "popular"
    },
    {
        title: "UI/UX Design Essentials in Figma",
        category: "Art & Design",
        instructor: "Daniel Scott",
        rating: 4.9,
        reviews: 12500,
        price: "$49.99",
        image: "https://www.figma.com/community/resource/a100386f-f28e-4731-95c0-3eb379f763a4/thumbnail",
        tag: "trending"
    },
    {
        title: "Data Science & Machine Learning A-Z",
        category: "Data Science",
        instructor: "Kirill Eremenko",
        rating: 4.7,
        reviews: 25042,
        price: "$99.99",
        image: "https://www.udacity.com/blog/wp-content/uploads/2021/03/Data-Science-and-ML-Careers_Blog.jpeg",
        tag: "featured"
    },
    {
        title: "Digital Marketing Masterclass",
        category: "Marketing",
        instructor: "Phil Ebiner",
        rating: 4.6,
        reviews: 9870,
        price: "$79.99",
        image: "https://www.ied.edu/_default_upload_bucket/25285/image-thumb__25285__scaleByWidth1000/Profession-Marketing-Specialist-header.png",
        tag: "popular"
    },
     {
        title: "The Complete Guide to React Native",
        category: "Programming",
        instructor: "Maximilian Schwarzmüller",
        rating: 4.8,
        reviews: 21012,
        price: "$89.99",
        image: "https://miro.medium.com/v2/resize:fit:1400/1*O867aLPdhwUyX-RKBSiNiQ.jpeg",
        tag: "trending"
    },
    {
        title: "Ethical Hacking: From Scratch",
        category: "Cyber Security",
        instructor: "Zaid Sabih",
        rating: 4.7,
        reviews: 15432,
        price: "$109.99",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvkIU6hPuk6R096uDf6Rnwo4PwucBVelbFg&s",
        tag: "featured"
    },
    {
        title: "Music Production in Ableton Live",
        category: "Music",
        instructor: "Jason Allen",
        rating: 4.9,
        reviews: 8345,
        price: "$69.99",
        image: "https://irp.cdn-website.com/5f19ea75/dms3rep/multi/Top+Strategies+to+Enhance+Your+Music+Production+Skills+in+2024.jpg",
        tag: "popular"
    },
    {
        title: "Business Fundamentals for Startups",
        category: "Business",
        instructor: "Evan Kimbrell",
        rating: 4.5,
        reviews: 7890,
        price: "$59.99",
        image: "https://online.hbs.edu/Style%20Library/api/resize.aspx?imgpath=/PublishingImages/Business%20Fundamentals.jpg&w=1200&h=630",
        tag: "trending"
    }
];

const testimonials = [
    {
        quote: "This platform has completely transformed my career path. The instructors are top-notch and the community is incredibly supportive.",
        name: "Sarah Johnson",
        course: "Web Development Bootcamp",
        image: "https://i.pravatar.cc/150?img=1"
    },
    {
        quote: "I was a complete beginner, but the UI/UX course was so well-structured that I now feel confident designing my own apps. Highly recommended!",
        name: "Michael Chen",
        course: "UI/UX Design Essentials",
        image: "https://i.pravatar.cc/150?img=2"
    },
    {
        quote: "The quality of the content is amazing for the price. I've learned more here than in some of my university classes.",
        name: "Emily Rodriguez",
        course: "Data Science A-Z",
        image: "https://i.pravatar.cc/150?img=3"
    }
];

const Hero = () => {

    return (
    
           <section className="relative bg-gray-900 text-white overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
                </div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div className="grid md:grid-cols-2 gap-8 items-center min-h-[60vh] md:min-h-[70vh] py-16 sm:py-24">
                        <div className="text-center md:text-left">
                           
                             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4" style={{textShadow: '0 2px 4px rgba(0,0,0,0.3)'}}>
                                Unlock Your Potential with <span className="text-purple-400">SKILLMINE</span>
                            </h1>
                            
                            <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto md:mx-0">
                                Explore thousands of hands-on courses from expert instructors. Learn new skills, advance your career, and achieve your goals.
                            </p>
                            
                            <form className="flex w-full max-w-lg mx-auto md:mx-0 relative shadow-lg rounded-full">
                                 <input 
                                     type="text" 
                                     placeholder="What do you want to learn?"                                   
                                     className="w-full py-3 sm:py-4 pl-6 pr-20 rounded-full border-2 border-transparent focus:outline-none focus:ring-4 focus:ring-purple-500/50 text-white bg-white/10 placeholder-gray-400" 
                                 />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 text-white rounded-full p-3 hover:bg-purple-700 transition-colors focus:outline-none focus:ring-4 focus:ring-purple-500/50">
                                    <SearchIcon className="w-6 h-6"/>
                                </button>
                            </form>

                        </div>
                        <div className="hidden md:block">
                            <img 
                                src="https://www.universitiesuk.ac.uk/sites/default/files/styles/content_banner_on_desktop/public/image-upload/getti/students-AdobeStock_428930939.jpeg?h=5cce16ed&itok=7d4tL_Af" 
                                alt="Abstract representation of learning success"
                                className="rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-500 w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
                 
                <style jsx global>{`
                    @keyframes blob {
                        0% { transform: translate(0px, 0px) scale(1); }
                        33% { transform: translate(30px, -50px) scale(1.1); }
                        66% { transform: translate(-20px, 20px) scale(0.9); }
                        100% { transform: translate(0px, 0px) scale(1); }
                    }
                    .animate-blob {
                        animation: blob 7s infinite;
                    }
                    .animation-delay-2000 {
                        animation-delay: 2s;
                    }
                    .animation-delay-4000 {
                        animation-delay: 4s;
                    }
                `}</style>
            </section>

    );
};

const Categories = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Explore Our Top Categories</h2>
                    <p className="mt-4 text-base sm:text-lg text-gray-600">Find the right course for you from our most popular subjects.</p>
                </div>
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
                    {topCategories.map(category => (
                        <Link to="/course" key={category.name} className="group p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 transform border border-gray-100">
                           <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                {category.icon}
                           </div>
                            <div className="mt-5">
                                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700">{category.name}</h3>
                                <p className="mt-2 text-sm text-gray-500">{category.courses}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

const PopularCourses = () => {
    const [activeTab, setActiveTab] = useState('all');
    const tabs = ['all', 'trending', 'popular', 'featured'];

    const filteredCourses = courses.filter(course => activeTab === 'all' || course.tag === activeTab);
    
    return (
        <section className="py-16 sm:py-24 bg-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Most Popular Courses</h2>
                    <p className="mt-4 text-base sm:text-lg text-gray-600">Hand-picked courses by our team to help you on your learning journey.</p>
                </div>
                <div className="flex justify-center mb-10 overflow-x-auto"> 
                    <div className="flex space-x-2 bg-white p-2 rounded-lg shadow-md flex-shrink-0">
                        {tabs.map(tab => (
                             <button
                                 key={tab}
                                 onClick={() => setActiveTab(tab)}
                                 className={`px-3 sm:px-6 py-2 text-sm font-medium rounded-lg transition-colors capitalize whitespace-nowrap ${
                                     activeTab === tab ? 'bg-purple-600 text-white shadow' : 'text-gray-600 hover:bg-purple-100'
                                 }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
               
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredCourses.map((course, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-xl overflow-hidden group flex flex-col transform hover:scale-[1.02] transition-transform duration-300">
                            <div className="relative">
                                <img src={course.image} alt={course.title} className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity duration-300"/>
                                <div className="absolute top-3 right-3 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">{course.category}</div>
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors flex-grow">{course.title}</h3>
                                <p className="text-sm text-gray-500 mb-3">By {course.instructor}</p>
                                <div className="flex items-center mb-4">
                                    <span className="text-yellow-500 font-bold text-base mr-1">{course.rating}</span>
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <StarIcon key={i} className="w-4 h-4" isFilled={i < Math.round(course.rating)}/>
                                        ))}
                                    </div>
                                    <span className="text-xs text-gray-500 ml-2">({course.reviews.toLocaleString()})</span>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <p className="text-xl font-bold text-purple-600">{course.price}</p>
                                    <Link to="/course" className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition">Enroll Now</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <Link to="/course" className="inline-block bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-purple-700 transition-transform hover:scale-[1.02]">
                        View All Courses
                    </Link>
                </div>
            </div>
        </section>
    );
};

const Instructor = () => {
    return (
        <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="bg-purple-600 rounded-xl shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
                    
                    <div className="pt-10 pb-12 px-6 sm:px-12 lg:py-16 lg:pr-0 xl:py-20 xl:px-20 text-center lg:text-left">
                        <div className="lg:self-center">
                            
                            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                                <span className="block">Become an Instructor Today</span>
                            </h2>
                            <p className="mt-4 text-base sm:text-lg leading-6 text-purple-200">
                                Join our community of expert instructors and share your knowledge with millions of students around the world. Earn money and make a real impact.
                            </p>
                            <Link to="/instructor" className="mt-8 bg-white border border-transparent rounded-lg shadow px-6 py-3 inline-flex items-center text-base font-medium text-purple-600 hover:bg-purple-50 transition">
                                Start Teaching
                            </Link>
                        </div>
                    </div>
                    
                    <div className="hidden lg:block relative">
                        
                        <div className="absolute inset-0 overflow-hidden rounded-r-xl">
                            <img className="w-full h-full object-cover transform translate-x-6 translate-y-6 lg:translate-y-12 lg:translate-x-12" src="https://observatory.tec.mx/wp-content/uploads/2020/09/maestroprofesorinstructor.jpg" alt="Instructor teaching"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


const Memo = () => {
    return (       
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="shadow-2xl rounded-2xl overflow-hidden order-1 lg:order-2"> 
            <img 
              src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80" 
              alt="Students collaborating on a coding project" 
              className="w-full h-64 sm:h-80 object-cover" 
            />
          </div>
          <div className="order-2 lg:order-1 text-center lg:text-left">
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
              Engage students with <span className="text-purple-600">real-world practice</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Engage your students with proven, practice-oriented courses designed with the end in mind: the skills required for a job. Learners build confidence and proficiency through interactive, hands-on learning experiences.
            </p>
          </div>
        </div>
      </section>
    );
};

const Testimonials = () => {
    return (
        <section className="bg-purple-50 py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">What Our Students Say</h2>
                    <p className="mt-4 text-base sm:text-lg text-gray-600">Real stories from students who've achieved their goals with SKILLMINE.</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map(testimonial => (
                        <div key={testimonial.name} className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <p className="text-gray-600 italic text-base sm:text-lg">"{testimonial.quote}"</p>
                            <div className="mt-6 flex items-center">
                                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover"/>
                                <div className="ml-4">
                                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.course}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
              
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
                    <div>
                        <h3 className='font-bold text-xl mb-4'>SKILL<span className='text-purple-500'>MINE</span></h3>
                        <p className="text-gray-400 text-sm">Learn, grow, and achieve your goals with our expert-led online courses.</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Courses</h3>
                        <ul className="space-y-2 text-sm"> 
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Programming</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Design</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Business</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Marketing</a></li>
                        </ul>
                    </div>
                    <div>
                         <h3 className="text-lg font-semibold mb-4">Company</h3>
                         <ul className="space-y-2 text-sm">
                            <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Careers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Press</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Blog</a></li>
                        </ul>
                    </div>
                    <div>
                         <h3 className="text-lg font-semibold mb-4">Support</h3>
                         <ul className="space-y-2 text-sm">
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Contact</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Help Center</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    <p>&copy; 2024 SKILLMINE. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const LandingPage = () => {
    return (
        <div className="bg-white">
            <main>
                <Hero/>
                <Categories />
                <PopularCourses />
                <Instructor />
                <Memo/>
                <Testimonials />
            </main>
            <Footer />
        </div>
    )
};

export default function App() {
    return <LandingPage />;
}