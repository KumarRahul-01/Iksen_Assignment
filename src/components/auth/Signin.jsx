// Log In Page
import React, { useState } from "react";
import { useLoginQuery } from "../../hooks/react-query/auth-query";
import { Link, useNavigate } from "react-router-dom";

export default function Signin() {
  const navigate = useNavigate();
  const { mutate, isLoading, isError, error } = useLoginQuery();
  const [user, setUser] = useState({
    user_name: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.user_name || !user.password) {
      alert("Please fill out all fields");
      return;
    }
    mutate(user);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex flex-col md:flex-row w-full max-w-screen-lg p-8 bg-white rounded shadow-lg">
        <div className="flex-1 flex flex-col justify-center space-y-4">
          <h1 className="mb-6 text-3xl font-bold text-center">Log In</h1>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="user_name" className="block text-sm font-medium">
                Username
              </label>
              <input
                type="text"
                id="user_name"
                name="user_name"
                placeholder="Enter your username"
                onChange={handleChange}
                value={user.user_name}
                className="w-full mt-1 border-b border-gray-300 focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  value={user.password}
                  className="w-full mt-1 border-b border-gray-300 focus:outline-none focus:border-black"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825a10.05 10.05 0 01-1.875.175c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064-7 9.542-7 1.083 0 2.123.174 3.104.5m3.118 1.643a9.996 9.996 0 013.32 4.857c-1.274 4.057-5.064 7-9.542 7a9.975 9.975 0 01-4.878-1.294m3.928-3.928a3 3 0 104.242-4.242"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  )}
                </svg>
              </div>
            </div>
            {isError && <p className="text-red-500 text-sm">{error.message}</p>}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded mt-4"
              disabled={isLoading}
            >
              {isLoading ? "Loading..." : "Log In"}
            </button>
          </form>
          <p className="text-center mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-500">
              Sign Up
            </Link>
          </p>
        </div>
        <div className="flex-1 hidden md:block">
          <img
            src="./Login_Image.png"
            alt="Image description"
            className="w-full h-full object-cover"
            style={{ paddingLeft: "10px" }}
          />
        </div>
      </div>
    </div>
  );
}
