import { useState } from "react";
import { fetchAPI } from "../api/api";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["Cat 1", "Cat 2", "Cat 3"];

export default function Register() {
  const navigate = useNavigate();
  const initialState = {
    name: "",
    email: "",
    password: "",
    role: "USER",
    preferredCategories: [],
  };

  const [form, setForm] = useState(initialState);

  const toggleCategory = (category) => {
    setForm((prev) => {
      const exists = prev.preferredCategories.includes(category);

      return {
        ...prev,
        preferredCategories: exists
          ? prev.preferredCategories.filter((c) => c !== category)
          : [...prev.preferredCategories, category],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetchAPI("/users", "POST", form);
    alert(res.msg);
    setForm(initialState);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Create Account</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 outline-none transition duration-200"
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 outline-none transition duration-200"
              placeholder="Enter your email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 outline-none transition duration-200"
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Type
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition duration-200 bg-green"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value, preferredCategories: [] })
              }
            >
              <option value="USER">User</option>
              <option value="TECHNICIAN">Technician</option>
            </select>
          </div>

          {form.role === "USER" && (
            <div className="pt-2">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Preferred Service Categories
              </label>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <div key={cat} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`cat-${cat}`}
                      checked={form.preferredCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="h-4 w-4 text-green-600 rounded focus:ring-green-500 border-gray-300"
                    />
                    <label
                      htmlFor={`cat-${cat}`}
                      className="ml-3 text-sm text-gray-700 cursor-pointer"
                    >
                      {cat}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold py-3.5 px-4 rounded-lg hover:from-green-700 hover:to-green-800 focus:ring-4 transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
          >
            Create Account
          </button>

          <div className="text-center pt-4">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-green-600 font-medium hover:text-green-800 hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}