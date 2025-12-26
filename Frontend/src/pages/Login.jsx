import { useState } from "react";
import { fetchAPI } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const fillDemoCredentials = () => {
    setEmail("anu@gmail.com");
    setPassword("123456");
  };

  const login = async () => {
    const res = await fetchAPI("/users/login", "POST", { email, password });

    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    localStorage.setItem("userRole", res.user.role);

    if (res.user.role === "USER") {
      navigate("/user");
    } else if (res.user.role === "TECHNICIAN") {
      navigate("/technician");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          <div className="mb-6 text-center">
            <button
              onClick={fillDemoCredentials}
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition duration-200 text-sm font-medium cursor-pointer"
            >
              Fill Demo Credentials
            </button>
            <p className="text-xs text-gray-500 mt-2">
              Email: anu@gmail.com | Password: 123456
            </p>
          </div>

          <div className="space-y-6">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition duration-200"
                placeholder="Enter your email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition duration-200"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              onClick={login}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold py-3.5 px-4 rounded-lg hover:from-green-700 hover:to-green-800 transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
            >
              Sign In
            </button>

            <div className="relative my-6">
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">New to our platform?</span>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => navigate("/register")}
                className="w-full border-2 border-green-600 text-green-600 font-semibold py-3 px-4 rounded-lg hover:bg-green-50 transition duration-200 cursor-pointer"
              >
                Create New Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}