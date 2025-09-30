import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./App.css";
import {LandingPage} from './components';
import {SignupPage} from './components';
import {LoginPage} from './components';
import {CoursePage} from './components';
import {Navbar} from './components';
import {CourseDetail} from './components';
import {CartPage} from './components';
import {PaymentPage} from './components';
import {BecomeInstructor} from './components';
import { courseSections } from './data/courseData';

import "@fontsource/jost"
import "@fontsource/jost/700.css"

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

   const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); 
    localStorage.removeItem("user");
    localStorage.removeItem("cart"); 
    setIsLoggedIn(false);
     setCart([]); 
    alert("You have been logged out.");
  };

  const handleAddToCart = (course) => {
    const updatedCart = [...cart, course];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const [selectedCategory, setSelectedCategory] = useState(null);


  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} 
      onLogout={handleLogout} 
      cartCount={cart.length} 
      courseData={courseSections}
       onSelectCategory={setSelectedCategory}/> 
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage onLoginSuccess={handleLogin} />} /> 
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/course" element={<CoursePage 
        onAddToCart={handleAddToCart} 
        courseSections={courseSections}
        selectedCategory={selectedCategory} />} />
        <Route path="/course-detail" element={<CourseDetail />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/instructor" element={<BecomeInstructor />} />
      </Routes>
    </Router>
  );
}

export default App;