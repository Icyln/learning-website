import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';

const CourseCategories = [
    "Art & Design",
    "Science",
    "Geography",
    "Programming",
    "Mathematics",
    "Engineering",
    "Health & Medicine",
    "Business & Fitness",
    "History",
    "Marketing",
    "Psychology",
    "Cyber Security",
    "Law",
    "AI & Machine Learning",
    "Data Science",
    "Music & Audio Production",
]

const Navbar = ({ isLoggedIn, onLogout, cartCount, courseData, onSelectCategory}) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const navigate = useNavigate();

    const handleLogoutAndClose = () => {
        onLogout();
        setIsSidebarOpen(false);
    };

    const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = courseData
        .flatMap((section) => section.courses)
        .filter((course) =>
          course.name.toLowerCase().includes(value.toLowerCase())
        );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  const handleResultClick = (course) => {
    setQuery("");
    setResults([]);
    navigate("/course-detail", { state: { course } });
  };


    return (
        <div className='flex items-center sticky top-0 z-50 bg-white shadow-md w-full'>
            <nav className='flex items-center w-full max-w-[1400px] mx-auto justify-between gap-3 px-4 sm:px-6 md:px-8 lg:px-10 py-4'>
                <span className='flex items-center lg:border-r border-gray-300 min-h-[40px] pr-4 sm:pr-7'>
                    <Link to="/">
                        <h1 className='font-bold text-lg sm:text-xl whitespace-nowrap'>
                            SKILL<span className='text-purple-500'>MINE</span>
                        </h1>
                    </Link>
                </span>

                
                <div className='relative hidden md:block'
                    onMouseEnter={() => setIsCategoryOpen(true)}
                    onMouseLeave={() => setIsCategoryOpen(false)}>

                    <button className='flex items-center gap-2 text-sm sm:text-[1em] cursor-pointer'>
                        <Menu size={20} /> 
                        Category
                    </button>

                    <div className={`absolute z-20 left-0 w-[250px] mt-3 bg-[#fff] shadow-xl rounded-xl p-3 transition-all duration-300 ease-in-out
                      ${isCategoryOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"
                        }`}>
                        <ul className='flex flex-col gap-3 pl-4 mt-2 max-h-[300px] overflow-y-auto'>
                            {CourseCategories.map((category, index) => (
                                <li key={index}>
                                    <span 
                      className='hover:text-purple-500 text-gray-600 cursor-pointer transition text-sm'
                      onClick={() => {
                        onSelectCategory(category);  
                        navigate("/course");         
                      }}>
                      {category}
                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <form action="submit" className='hidden md:flex w-full max-w-xs lg:max-w-md relative'>
                    <input 
                    type='text' 
                    className='border border-gray-300 text-gray-700 outline-none w-full p-2 lg:p-3 pr-10 rounded-lg focus:border-purple-500 text-sm'
                    placeholder="Search Courses..."
                    value={query}
                    onChange={handleSearchChange} />
                    <button type="submit" className='absolute right-2 top-1/2 -translate-y-1/2 transition-ease-in-out cursor-pointer p-1'>
                        <Search color='#7d0ed2' size={20} /> </button>
                </form>

                {results.length > 0 && (
          <div className="absolute top-full md:left-1/2 md:-translate-x-1/2 w-[90%] md:w-[400px] lg:w-[500px] bg-white shadow-xl rounded-lg mt-1 max-h-64 overflow-y-auto z-50">
            {results.map((course, idx) => (
              <div
                key={idx}
                onClick={() => handleResultClick(course)}
                className="p-3 cursor-pointer hover:bg-purple-100 text-sm"
              >
                {course.name}
              </div>
            ))}
          </div>
        )}

                <Link className='hidden xl:block whitespace-nowrap text-sm hover:text-purple-500 transition'
                    to="/instructor">
                    Become an Instructor
                </Link>

                <div className='flex items-center gap-2 sm:gap-4 min-h-[40px]'>
                    
                    <Link to="/cart" className='cursor-pointer relative p-1'>
                        <ShoppingCart color='#000' size={22} sm:size={25} />
                        <span className='flex items-center justify-center absolute top-[-5px] right-[-5px] bg-purple-600 text-white text-xs font-medium w-5 h-5 rounded-full'>
                        {cartCount || 0}
                        </span>
                    </Link>


                    
                    <button className='md:hidden cursor-pointer'
                        onClick={() => setIsSidebarOpen(true)}>
                        <Menu color='#000' size={25} /> 
                    </button>

                    <span className='hidden md:flex items-center gap-3 lg:gap-5 pl-3 lg:pl-5 ml-3 lg:ml-5 whitespace-nowrap'>
                        {isLoggedIn ? (
                            <button
                                onClick={onLogout}
                                className='text-sm lg:text-base font-medium bg-red-600 text-white px-4 py-2 rounded-lg text-center hover:bg-red-700 transition shadow-md'
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className='text-sm lg:text-base font-medium hover:text-purple-500 transition'>
                                    Log in
                                </Link>
                                <Link to="/signup">
                                    <button className='text-sm lg:text-base font-medium bg-purple-600 text-white px-4 py-2 rounded-lg text-center hover:bg-purple-700 transition shadow-md'>
                                        Sign Up
                                    </button>
                                </Link>
                            </>
                        )}
                    </span>
                </div>
            </nav>

            <div className={`fixed inset-0 backdrop-blur-sm top-0 left-0 h-full w-full bg-[#0000001b] bg-opacity-50 p-5 transition-opacity duration-400
              ${isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onClick={() => setIsSidebarOpen(false)}
            >
            </div>

            <div className={`fixed top-0 left-0 h-full w-[85%] sm:w-[60%] max-w-[350px] bg-gray-900 p-5 transition-transform duration-300 ease-in-out
              ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}>

                
                <Link to="/" onClick={() => setIsSidebarOpen(false)}>
                    <h1 className='font-bold text-xl text-white'>
                        SKILL<span className='text-purple-500'>MINE</span>
                    </h1>
                </Link>
                <button className='absolute top-6 right-4 cursor-pointer p-1'
                    onClick={() => setIsSidebarOpen(false)}>
                    <X size={25} color="#fff" /> 
                </button>

                <nav className='relative h-full mt-10 flex flex-col gap-3 text-white'>
                    <form action="submit" className='flex w-full relative'>
                        <input
                            type='text'
                            className='border border-gray-300 text-gray-700 outline-none w-full p-3 pr-16 rounded-lg text-sm'
                            placeholder='Search Courses...' />
                        <button type="submit" className='absolute right-0 text-[1em] bg-purple-500 px-5 rounded-tr-lg rounded-br-lg h-full transition-ease-in-out cursor-pointer'>
                            <Search color="#fff" size={20} /> 
                        </button>
                    </form>

                    <div className='flex flex-col gap-2 mt-10'>
                        <button
                            onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                            className='flex justify-between items-center text-lg font-medium w-full text-left hover:text-purple-500 transition'>
                            Category
                            <ChevronDown
                                color='#fff'
                                size={20}
                                className={`transition-transform duration-300 ${isCategoryDropdownOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        <div
                            className={`overflow-hidden transition-[max-height] duration-500 ease-in-out bg-gray-800 rounded-lg`}
                            style={{ maxHeight: isCategoryDropdownOpen ? '250px' : '0px' }}
                        >
                            <ul className='flex flex-col gap-3 p-4 max-h-[200px] overflow-y-auto'>
                                {CourseCategories.map((category, index) => (
                                    <li key={index}>
                                        <Link className='hover:text-purple-500 text-gray-300 cursor-pointer transition text-sm' to="#" onClick={() => setIsSidebarOpen(false)}>
                                            {category}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link to="#" className='text-lg font-medium hover:text-purple-500 transition' onClick={() => setIsSidebarOpen(false)}>
                            Become an Instructor
                        </Link>
                    </div>

                    
                    <div className='absolute bottom-5 left-0 right-0 px-5 flex flex-col items-center gap-4 w-full'>
                        {isLoggedIn ? (
                            
                            <button
                                onClick={handleLogoutAndClose}
                                className='w-full text-lg font-medium bg-red-600 text-white px-6 py-3 rounded-md text-center hover:bg-red-700 transition shadow-lg'
                            >
                                Logout
                            </button>
                        ) : (
                            
                            <>
                                <Link
                                    to='/login'
                                    onClick={() => setIsSidebarOpen(false)}
                                    className='w-full text-lg font-medium bg-purple-600 text-white px-6 py-3 rounded-md text-center hover:bg-purple-700 transition shadow-lg'
                                >
                                    Login
                                </Link>

                                <Link
                                    to='/signup'
                                    onClick={() => setIsSidebarOpen(false)}
                                    className='w-full text-lg font-medium bg-purple-600 text-white px-6 py-3 rounded-md text-center hover:bg-purple-700 transition shadow-lg'
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </div>
    );
}

export default Navbar;