import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-4 text-sm">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Ready to watch */}
        <div className="text-center text-white text-lg md:text-xl">
          Ready to watch? Enter your email to create or restart your membership.
        </div>

        {/* Questions */}
        <div className="text-center">
          Questions? Call <a href="tel:800035702473" className="hover:underline">800 035 702473</a>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <a href="#" className="hover:underline">FAQ</a>
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Account</a>
          <a href="#" className="hover:underline">Media Center</a>
          <a href="#" className="hover:underline">Investor Relations</a>
          <a href="#" className="hover:underline">Jobs</a>
          <a href="#" className="hover:underline">Redeem Gift Cards</a>
          <a href="#" className="hover:underline">Buy Gift Cards</a>
          <a href="#" className="hover:underline">Ways to Watch</a>
          <a href="#" className="hover:underline">Terms of Use</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Cookie Preferences</a>
          <a href="#" className="hover:underline">Corporate Information</a>
          <a href="#" className="hover:underline">Contact Us</a>
          <a href="#" className="hover:underline">Speed Test</a>
          <a href="#" className="hover:underline">Legal Notices</a>
          <a href="#" className="hover:underline">Only on Netflix</a>
        </div>

        {/* Language selector */}
        <div className="mt-6">
          <label className="block mb-2">Select Language:</label>
          <select className="bg-black border border-gray-600 text-white p-2 rounded">
            <option>English</option>
            <option>Arabic</option>
            <option>French</option>
          </select>
        </div>

        {/* Footer bottom */}
        <div className="mt-6 text-center text-gray-500">
          Netflix United Arab Emirates
        </div>

        <div className="mt-2 text-center text-gray-500 text-xs">
          This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.
        </div>

      </div>
    </footer>
  );
}
