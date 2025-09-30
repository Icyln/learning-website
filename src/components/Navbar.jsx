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
            <nav className='flex items-center w-full max-w-[1400px] mx-auto justify-between gap-3 md:px-10 px-4 py-4'>
                <span className='flex items-center lg:border-r border-gray-300 min-h-[40px] pr-7'>
                    <Link to="/">
                        <h1 className='font-bold text-xl'>
                            SKILL<span className='text-purple-500'>MINE</span>
                        </h1>
                    </Link>
                </span>

                {/* Desktop Category Dropdown */}
                <div className='relative hidden lg:block'
                    onMouseEnter={() => setIsCategoryOpen(true)}
                    onMouseLeave={() => setIsCategoryOpen(false)}>

                    <button className='flex items-center gap-2 text-[1em] cursor-pointer'>
                        <Menu size={20} /> {/* RiMenu3Line replaced with Menu */}
                        Category
                    </button>

                    <div className={`absolute z-20 left-0 w-[250px] mt-3 bg-[#fff] shadow-xl rounded-xl p-3 transition-all duration-300 ease-in-out
                      ${isCategoryOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"
                        }`}>
                        <ul className='flex flex-col gap-3 pl-4 mt-2 max-h-[300px] overflow-y-auto'>
                            {CourseCategories.map((category, index) => (
                                <li key={index}>
                                    <span 
                      className='hover:text-purple-500 text-gray-600 cursor-pointer transition'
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

                {/* Desktop Search Bar */}
                <form action="submit" className='hidden lg:flex w-[500px] relative'>
                    <input 
                    type='text' 
                    className='border border-gray-300 text-gray-700 outline-none w-full p-3 pr-10 rounded-lg focus:border-purple-500'
                    placeholder="Search Courses..."
                    value={query}
                    onChange={handleSearchChange} />
                    <button className='absolute right-2 top-1/2 -translate-y-1/2 transition-ease-in-out cursor-pointer'>
                        <Search color='#7d0ed2' size={22} /> {/* RiSearch2Line replaced with Search */}
                    </button>
                </form>

                {results.length > 0 && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-lg mt-1 max-h-64 overflow-y-auto z-50">
            {results.map((course, idx) => (
              <div
                key={idx}
                onClick={() => handleResultClick(course)}
                className="p-3 cursor-pointer hover:bg-purple-100"
              >
                {course.name}
              </div>
            ))}
          </div>
        )}

                <Link className='hidden lg:block whitespace-nowrap hover:text-purple-500 transition'
                    to="/instructor">
                    Become an Instructor
                </Link>

                <div className='flex items-center gap-4 min-h-[40px]'>
                    {/* Shopping Cart Icon */}
                  <Link to="/cart" className='cursor-pointer relative p-2'>
                    <ShoppingCart color='#000' size={25} />
                    <span className='flex items-center justify-center absolute top-[-2px] right-[-5px] bg-purple-600 text-white text-xs font-medium px-2 rounded-full h-[20px]'>
                    {cartCount || 0}
                    </span>
                 </Link>


                    {/* Mobile Menu Button */}
                    <button className='lg:hidden cursor-pointer'
                        onClick={() => setIsSidebarOpen(true)}>
                        <Menu color='#000' size={25} /> {/* RiMenu3Line replaced with Menu */}
                    </button>

                    {/* Desktop Authentication Buttons (Conditional Rendering) */}
                    <span className='hidden lg:flex items-center gap-5 pl-5 ml-5 whitespace-nowrap'>
                        {isLoggedIn ? (
                            <button
                                onClick={onLogout}
                                className='text-lg font-medium bg-red-600 text-white px-6 py-2 rounded-lg text-center hover:bg-red-700 transition shadow-md'
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className='text-lg font-medium hover:text-purple-500 transition'>
                                    Log in
                                </Link>
                                <Link to="/signup">
                                    <button className='text-lg font-medium bg-purple-600 text-white px-6 py-2 rounded-lg text-center hover:bg-purple-700 transition shadow-md'>
                                        Sign Up
                                    </button>
                                </Link>
                            </>
                        )}
                    </span>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay (Backdrop) */}
            <div className={`fixed inset-0 backdrop-blur-sm top-0 left-0 h-full w-full bg-[#0000001b] bg-opacity-50 p-5 transition-opacity duration-400
              ${isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onClick={() => setIsSidebarOpen(false)}
            >
            </div>

            {/* Mobile Sidebar Content */}
            <div className={`fixed top-0 left-0 h-full w-[80%] sm:w-[50%] max-w-[350px] bg-gray-900 p-5 transition-transform duration-300 ease-in-out
              ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}>

                {/* Sidebar Header */}
                <Link to="/" onClick={() => setIsSidebarOpen(false)}>
                    <h1 className='font-bold text-xl text-white'>
                        SKILL<span className='text-purple-500'>MINE</span>
                    </h1>
                </Link>
                <button className='absolute top-6 right-4 cursor-pointer'
                    onClick={() => setIsSidebarOpen(false)}>
                    <X size={25} color="#fff" /> {/* FaTimes replaced with X */}
                </button>

                <nav className='relative h-full mt-10 flex flex-col gap-3 text-white'>
                    <form action="submit" className='flex w-full relative'>
                        <input
                            type='text'
                            className='border border-gray-300 text-gray-700 outline-none w-full p-3 pr-16 rounded-lg'
                            placeholder='Search Courses...' />
                        <button className='absolute right-0 text-[1em] bg-purple-500 px-5 rounded-tr-lg rounded-br-lg h-full transition-ease-in-out cursor-pointer'>
                            <Search color="#fff" size={22} /> {/* RiSearch2Line replaced with Search */}
                        </button>
                    </form>

                    <div className='flex flex-col gap-2 mt-10'>
                        <button
                            onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                            className='flex justify-between items-center text-lg font-medium w-full text-left hover:text-purple-500 transition'>
                            Category
                            <ChevronDown
                                color='#fff'
                                className={`transition-transform duration-300 ${isCategoryDropdownOpen ? "rotate-180" : ""}`}
                            /> {/* FaChevronDown replaced with ChevronDown */}
                        </button>

                        <div
                            className={`overflow-hidden transition-[max-height] duration-500 ease-in-out bg-gray-800 rounded-lg`}
                            style={{ maxHeight: isCategoryDropdownOpen ? '250px' : '0px' }}
                        >
                            <ul className='flex flex-col gap-3 p-4 max-h-[200px] overflow-y-auto'>
                                {CourseCategories.map((category, index) => (
                                    <li key={index}>
                                        <Link className='hover:text-purple-500 text-gray-300 cursor-pointer transition' to="#" onClick={() => setIsSidebarOpen(false)}>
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

                    {/* Mobile Authentication Buttons (Conditional Rendering) */}
                    <div className='absolute bottom-5 left-0 right-0 px-5 flex flex-col items-center gap-4 w-full'>
                        {isLoggedIn ? (
                            // Logged In: Show Logout
                            <button
                                onClick={handleLogoutAndClose}
                                className='w-full text-lg font-medium bg-red-600 text-white px-6 py-3 rounded-md text-center hover:bg-red-700 transition shadow-lg'
                            >
                                Logout
                            </button>
                        ) : (
                            // Logged Out: Show Login and Sign Up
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
