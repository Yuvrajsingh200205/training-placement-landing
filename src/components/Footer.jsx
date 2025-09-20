import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">SuhTech Training & Placement</h3>
            <p className="text-gray-400 mb-4">
              Empowering careers through industry-focused training and guaranteed placement assistance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">📘</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">🐦</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">💼</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">📷</a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Courses", "Placements", "Contact"].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-400">
              <p>📧 info@suhtech.com</p>
              <p>📞 +91 9876543210</p>
              <p>📍 Bangalore, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 SuhTech Training & Placement. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
