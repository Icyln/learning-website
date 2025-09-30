import React from "react";
import { useNavigate } from "react-router-dom";

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const handleRemove = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleCheckout = () => {
    alert("Proceeding to checkout...");
    navigate("/payment")
  };

  if (!cart || cart.length === 0)
    return <p className="text-center mt-10 text-gray-600 text-lg">Your cart is empty.</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">My Cart</h1>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {cart.map((course, index) => (
          <div 
            key={index} 
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white rounded-xl p-4 sm:p-6 shadow-md"
          >
            <div className="flex items-start gap-4 w-full sm:w-auto">
              <img 
                src={course.image} 
                alt={course.name} 
                className="w-24 h-16 sm:w-28 sm:h-20 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-grow">
                <h2 className="text-base sm:text-xl font-semibold mb-1">{course.name}</h2>
                <p className="text-gray-500 text-sm">Mentor: {course.mentor}</p>
                <p className="text-yellow-500 text-sm">{"⭐".repeat(Math.floor(course.rating))}</p>
              </div>
            </div>
            
            <div className="flex justify-between items-center w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-200">
              <p className="font-semibold text-lg sm:mr-6">$49.99</p>
              <button
                onClick={() => handleRemove(index)}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition flex-shrink-0"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center bg-white rounded-xl p-4 sm:p-6 shadow-lg border-t-4 border-blue-600">
          <p className="text-lg sm:text-xl font-bold mb-4 sm:mb-0">
            Total: <span className="text-blue-600">${(cart.length * 49.99).toFixed(2)}</span>
          </p>
          <button
            onClick={handleCheckout}
            className="px-6 py-3 bg-blue-600 text-white text-base font-semibold rounded-xl hover:bg-blue-700 transition w-full sm:w-auto"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;