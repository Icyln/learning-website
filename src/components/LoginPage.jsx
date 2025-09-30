import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = ({ onLoginSuccess }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    const user = JSON.parse(storedUser);

    // Trim and lowercase emails for safer comparison
    const inputEmail = form.email.trim().toLowerCase();
    const savedEmail = user.email.trim().toLowerCase();

    if (inputEmail === savedEmail && form.password === user.password) {
      localStorage.setItem("isLoggedIn", "true");

      if (onLoginSuccess) onLoginSuccess();

      alert("Login successful! Welcome back.");
      navigate("/");
    } else {
      alert("Login failed: Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-purple-600 to-indigo-600">
      <div className="flex flex-grow items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Log in to your Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition"
            >
              Log In
            </button>
          </form>
          <p className="text-center text-gray-600 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-purple-600 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
