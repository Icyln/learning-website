import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [billingInfo, setBillingInfo] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const totalAmount = cart.reduce((sum, course) => sum + (course.price || 49.99), 0);

  const handleBillingChange = (e) => {
    setBillingInfo({ ...billingInfo, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    // Basic validation
    for (let key in billingInfo) {
      if (!billingInfo[key]) return alert("Please fill all billing fields.");
    }
    for (let key in paymentInfo) {
      if (!paymentInfo[key]) return alert("Please fill all payment fields.");
    }

    // Simulate payment processing
    setIsProcessing(true);
    setTimeout(() => {
      alert("Payment Successful! Thank you for your purchase.");
      localStorage.removeItem("cart"); // Clear cart after purchase
      navigate("/"); // Redirect to homepage or order confirmation page
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden md:flex">
        {/* Order Summary */}
        <div className="md:w-1/3 bg-gray-50 p-6 md:p-12 flex flex-col gap-6">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          {cart.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            cart.map((course, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span>{course.name}</span>
                <span>${course.price || 49.99}</span>
              </div>
            ))
          )}
          <div className="border-t border-gray-300 mt-4 pt-4 flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Billing & Payment Form */}
        <div className="md:w-2/3 p-6 md:p-12">
          <h2 className="text-2xl font-bold mb-6">Billing & Payment Details</h2>
          <form onSubmit={handlePayment} className="space-y-6">
            {/* Billing Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                className="w-full p-3 border rounded-lg"
                value={billingInfo.fullName}
                onChange={handleBillingChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full p-3 border rounded-lg"
                value={billingInfo.email}
                onChange={handleBillingChange}
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                className="w-full p-3 border rounded-lg md:col-span-2"
                value={billingInfo.address}
                onChange={handleBillingChange}
                required
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                className="w-full p-3 border rounded-lg"
                value={billingInfo.city}
                onChange={handleBillingChange}
                required
              />
              <input
                type="text"
                name="zip"
                placeholder="ZIP / Postal Code"
                className="w-full p-3 border rounded-lg"
                value={billingInfo.zip}
                onChange={handleBillingChange}
                required
              />
            </div>

            {/* Payment Info */}
            <h3 className="text-xl font-semibold mt-6">Payment Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                className="w-full p-3 border rounded-lg md:col-span-3"
                value={paymentInfo.cardNumber}
                onChange={handlePaymentChange}
                required
              />
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                className="w-full p-3 border rounded-lg"
                value={paymentInfo.expiry}
                onChange={handlePaymentChange}
                required
              />
              <input
                type="text"
                name="cvc"
                placeholder="CVC"
                className="w-full p-3 border rounded-lg"
                value={paymentInfo.cvc}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full py-4 text-white font-semibold rounded-xl transition ${
                isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isProcessing ? "Processing Payment..." : `Pay $${totalAmount.toFixed(2)}`}
            </button>
          </form>

          {/* Secure Payment Info */}
          <div className="mt-6 text-gray-600 text-sm">
            <p>🔒 Your payment is 100% secure and encrypted.</p>
            <p>We accept Visa, MasterCard, and American Express.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
