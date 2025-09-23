// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-4 gap-8">
//           <div className="md:col-span-2">
//             <h3 className="text-2xl font-bold mb-4">SuhTech Training & Placement</h3>
//             <p className="text-gray-400 mb-4">
//               Empowering careers through industry-focused training and guaranteed placement assistance.
//             </p>
//             <div className="flex space-x-4">
//               <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">📘</a>
//               <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">🐦</a>
//               <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">💼</a>
//               <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">📷</a>
//             </div>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
//             <ul className="space-y-2">
//               {["Home", "About", "Courses", "Placements", "Contact"].map((link, index) => (
//                 <li key={index}>
//                   <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">{link}</a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
//             <div className="space-y-2 text-gray-400">
//               <p>📧 info@suhtech.com</p>
//               <p>📞 +91 9876543210</p>
//               <p>📍 Bangalore, India</p>
//             </div>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
//           <p>&copy; 2025 SuhTech Training & Placement. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// import React from "react";
// import { motion } from "framer-motion";

// const Footer = () => {
//   const linkHover = {
//     hover: { scale: 1.1, color: "#22c55e", transition: { duration: 0.3 } },
//   };

//   const iconHover = {
//     hover: { scale: 1.2, rotate: 10, transition: { duration: 0.3 } },
//   };

//   return (
//     <footer className="bg-white text-gray-800 py-16 relative overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//         <div className="absolute top-0 right-0 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//         <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="grid md:grid-cols-3 gap-12">
//           {/* Brand Section */}
//           <motion.div
//             className="md:col-span-1"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <h3 className="text-3xl font-bold text-green-600 mb-4">SuhTech Training</h3>
//             <p className="text-gray-600 mb-6">
//               Transforming futures with cutting-edge training and internship opportunities in technology.
//             </p>
//             <div className="flex space-x-6">
//               {[
//                 { icon: "📘", href: "#" },
//                 { icon: "🐦", href: "#" },
//                 { icon: "💼", href: "#" },
//                 { icon: "📷", href: "#" },
//               ].map((social, index) => (
//                 <motion.a
//                   key={index}
//                   href={social.href}
//                   className="text-green-500 text-2xl"
//                   variants={iconHover}
//                   whileHover="hover"
//                 >
//                   {social.icon}
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             <h4 className="text-xl font-semibold text-gray-800 mb-4">Explore</h4>
//             <ul className="space-y-3">
//               {["Home", "Courses", "Internships", "Placements", "Blog"].map((link, index) => (
//                 <motion.li
//                   key={index}
//                   variants={linkHover}
//                   whileHover="hover"
//                 >
//                   <a href="#" className="text-gray-600 hover:text-green-500 transition-colors duration-300">
//                     {link}
//                   </a>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Contact Info */}
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//           >
//             <h4 className="text-xl font-semibold text-gray-800 mb-4">Get in Touch</h4>
//             <div className="space-y-3 text-gray-600">
//               <p className="flex items-center">
//                 <span className="text-green-500 mr-2">📧</span> info@suhtech.com
//               </p>
//               <p className="flex items-center">
//                 <span className="text-green-500 mr-2">📞</span> +91 9876543210
//               </p>
//               <p className="flex items-center">
//                 <span className="text-green-500 mr-2">📍</span> Bangalore, India
//               </p>
//             </div>
//           </motion.div>
//         </div>

//         {/* Newsletter Signup */}
//         <motion.div
//           className="mt-12 text-center"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.6 }}
//         >
//           <h4 className="text-xl font-semibold text-gray-800 mb-4">Stay Updated</h4>
//           <div className="flex justify-center">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="px-4 py-2 rounded-l-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <button className="px-4 py-2 bg-green-500 text-white rounded-r-md hover:bg-green-600 transition-colors duration-300">
//               Subscribe
//             </button>
//           </div>
//         </motion.div>

//         {/* Copyright */}
//         <div className="border-t border-green-200 mt-12 pt-8 text-center text-gray-600">
//           <p>&copy; 2025 SuhTech Training & Placement. All rights reserved.</p>
//         </div>
//       </div>

//       {/* Custom CSS for animations */}
//       <style>{`
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
//         @keyframes blob {
//           0% { transform: translate(0px, 0px) scale(1); }
//           33% { transform: translate(30px, -50px) scale(1.1); }
//           66% { transform: translate(-20px, 20px) scale(0.9); }
//           100% { transform: translate(0px, 0px) scale(1); }
//         }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;



import React, { useState, useEffect } from "react";

const Footer = () => {
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    companies: 0,
    success: 0
  });

  const [currentTip, setCurrentTip] = useState(0);

  const careerTips = [
    "💡 Master in-demand skills to boost your career prospects",
    "🚀 Build a strong portfolio to showcase your abilities",
    "🤝 Network with industry professionals for better opportunities",
    "📈 Stay updated with latest industry trends and technologies"
  ];

  // Animate stats on mount
  useEffect(() => {
    const animateStats = () => {
      let studentsCount = 0;
      let companiesCount = 0;
      let successCount = 0;

      const interval = setInterval(() => {
        if (studentsCount < 500) studentsCount += 10;
        if (companiesCount < 200) companiesCount += 5;
        if (successCount < 95) successCount += 2;

        setAnimatedStats({
          students: studentsCount,
          companies: companiesCount,
          success: successCount
        });

        if (studentsCount >= 500 && companiesCount >= 200 && successCount >= 95) {
          clearInterval(interval);
        }
      }, 50);
    };

    animateStats();
  }, []);

  // Rotate career tips
  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % careerTips.length);
    }, 3000);

    return () => clearInterval(tipInterval);
  }, []);

  return (
    <footer className="bg-white relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-green-500 rounded-full animate-bounce"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-green-100 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-green-400 animate-spin"></div>
        <div className="absolute bottom-32 right-1/3 w-8 h-8 bg-green-200 rounded-full animate-ping"></div>
      </div>

      {/* Career Tips Banner */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center space-x-4">
            <span className="text-lg font-semibold">Career Tip:</span>
            <div className="relative h-6 overflow-hidden">
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{ transform: `translateY(-${currentTip * 24}px)` }}
              >
                {careerTips.map((tip, index) => (
                  <div key={index} className="h-6 flex items-center">
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mr-4 transform hover:rotate-12 transition-transform duration-300">
                <span className="text-white text-xl font-bold">ST</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">SuhTech</h3>
                <p className="text-green-600 font-medium">Training & Placement</p>
              </div>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Empowering careers through industry-focused training and guaranteed placement assistance. 
              Join thousands of successful professionals who transformed their careers with us.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-300">
                <div className="text-2xl font-bold text-green-600">{animatedStats.students}+</div>
                <div className="text-sm text-gray-600">Students Trained</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-300">
                <div className="text-2xl font-bold text-green-600">{animatedStats.companies}+</div>
                <div className="text-sm text-gray-600">Partner Companies</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-300">
                <div className="text-2xl font-bold text-green-600">{animatedStats.success}%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {[
                { icon: "📘", label: "Facebook", color: "hover:bg-blue-100" },
                { icon: "🐦", label: "Twitter", color: "hover:bg-blue-50" },
                { icon: "💼", label: "LinkedIn", color: "hover:bg-blue-100" },
                { icon: "📷", label: "Instagram", color: "hover:bg-pink-50" }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-12 h-12 rounded-full border-2 border-green-200 flex items-center justify-center text-green-600 hover:border-green-400 hover:scale-110 transition-all duration-300 ${social.color}`}
                  title={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6 relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-green-500 rounded-full"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", icon: "🏠" },
                { name: "Training Programs", icon: "📚" },
                { name: "Placement Services", icon: "🎯" },
                { name: "Success Stories", icon: "⭐" },
                { name: "Contact Us", icon: "📞" }
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex items-center space-x-3 text-gray-600 hover:text-green-600 hover:translate-x-2 transition-all duration-300 group"
                  >
                    <span className="group-hover:scale-110 transition-transform duration-300">
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6 relative">
              Stay Connected
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-green-500 rounded-full"></div>
            </h4>
            
            <div className="space-y-4 mb-6">
              {[
                { icon: "📧", text: "info@suhtech.com", type: "email" },
                { icon: "📞", text: "+91 9876543210", type: "phone" },
                { icon: "📍", text: "Bangalore, India", type: "location" }
              ].map((contact, index) => (
                <div key={index} className="flex items-center space-x-3 text-gray-600 hover:text-green-600 transition-colors duration-300">
                  <span className="text-green-500">{contact.icon}</span>
                  <span>{contact.text}</span>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-900 mb-3">📬 Career Updates</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email..."
                  className="flex-1 px-3 py-2 border border-green-200 rounded-l-lg focus:outline-none focus:border-green-400 text-sm"
                />
                <button className="px-4 py-2 bg-green-500 text-white rounded-r-lg hover:bg-green-600 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-green-100 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 mb-4 md:mb-0">
              &copy; 2025 SuhTech Training & Placement. All rights reserved.
            </p>
            
            {/* Achievement Badges */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
                <span className="text-green-600">🏆</span>
                <span className="text-sm font-medium text-green-800">Top Rated</span>
              </div>
              <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
                <span className="text-green-600">✅</span>
                <span className="text-sm font-medium text-green-800">Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-bounce">
          <span className="text-xl">💬</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
