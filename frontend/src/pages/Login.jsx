import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      return setError("Email and password are required");
    }

    try {
      // ✅ Use relative URL for Vercel serverless function
      const res = await axios.post("/api/login",{ email, password });

      alert(res.data.message);
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="bg-black h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-black bg-opacity-80 p-10 rounded-lg w-96"
      >
        <h1 className="text-white text-3xl font-bold mb-6">Sign In</h1>
        {error && (
          <p className="bg-red-600 text-white p-2 rounded mb-4">{error}</p>
        )}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-red-600 text-white p-3 rounded font-bold"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
