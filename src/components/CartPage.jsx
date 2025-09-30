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
    return <p className="text-center mt-10 text-gray-600">Your cart is empty.</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-8 text-center">My Cart</h1>
      <div className="max-w-4xl mx-auto space-y-6">
        {cart.map((course, index) => (
          <div key={index} className="flex justify-between items-center bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <img src={course.image} alt={course.name} className="w-28 h-20 object-cover rounded-lg"/>
              <div>
                <h2 className="text-xl font-semibold">{course.name}</h2>
                <p className="text-gray-500">Mentor: {course.mentor}</p>
                <p className="text-yellow-500">{"⭐".repeat(Math.floor(course.rating))}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="font-semibold text-lg">$49.99</p>
              <button
                onClick={() => handleRemove(index)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-between items-center bg-white rounded-xl p-6 shadow-md">
          <p className="text-xl font-semibold">Total: ${cart.length * 49.99}</p>
          <button
            onClick={handleCheckout}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
