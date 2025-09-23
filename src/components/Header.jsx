// import React, { useState, useEffect } from 'react';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Navigation links
//   const navigationLinks = [
//     { name: 'Home', href: '#home' },
//     { name: 'About', href: '#about' },
//     { name: 'Programs', href: '#programs' },
//     { name: 'Placements', href: '#placements' },
//     { name: 'Success Stories', href: '#testimonials' },
//     { name: 'Contact', href: '#contact' }
//   ];

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Toggle mobile menu
//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   // Close menu when clicking on a link
//   const handleLinkClick = () => {
//     setIsMenuOpen(false);
//   };

//   return (
//     <header 
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         isScrolled 
//           ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
//           : 'bg-white/90 backdrop-blur-sm'
//       }`}
//     >
//       <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16 lg:h-20">
          
//           {/* Logo Section */}
//           <div className="flex items-center">
//             <div className="flex-shrink-0">
//               <a href="#home" className="flex items-center space-x-2">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
//                   <span className="text-white font-bold text-lg">ST</span>
//                 </div>
//                 <div className="hidden sm:block">
//                   <h1 className="text-xl font-bold text-gray-900">
//                     SuhTech
//                   </h1>
//                   <p className="text-xs text-gray-600 -mt-1">Training & Placement</p>
//                 </div>
//               </a>
//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden lg:block">
//             <div className="ml-10 flex items-baseline space-x-8">
//               {navigationLinks.map((link) => (
//                 <a
//                   key={link.name}
//                   href={link.href}
//                   className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-300 relative group"
//                 >
//                   {link.name}
//                   <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* CTA Buttons - Desktop */}
//           <div className="hidden lg:flex items-center space-x-4">
//             <button className="text-blue-600 hover:text-blue-700 px-4 py-2 text-sm font-medium transition-colors duration-300">
//               Login
//             </button>
//             <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300">
//               Get Started
//             </button>
//           </div>

//           {/* Mobile menu button */}
//           <div className="lg:hidden">
//             <button
//               onClick={toggleMenu}
//               className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors duration-300"
//               aria-expanded="false"
//             >
//               <span className="sr-only">Open main menu</span>
//               {/* Hamburger icon */}
//               <div className="w-6 h-6 relative">
//                 <span 
//                   className={`absolute left-0 top-1 w-6 h-0.5 bg-current transform transition-all duration-300 ${
//                     isMenuOpen ? 'rotate-45 top-3' : ''
//                   }`}
//                 />
//                 <span 
//                   className={`absolute left-0 top-3 w-6 h-0.5 bg-current transition-all duration-300 ${
//                     isMenuOpen ? 'opacity-0' : ''
//                   }`}
//                 />
//                 <span 
//                   className={`absolute left-0 top-5 w-6 h-0.5 bg-current transform transition-all duration-300 ${
//                     isMenuOpen ? '-rotate-45 top-3' : ''
//                   }`}
//                 />
//               </div>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation Menu */}
//         <div 
//           className={`lg:hidden transition-all duration-300 ease-in-out ${
//             isMenuOpen 
//               ? 'max-h-96 opacity-100' 
//               : 'max-h-0 opacity-0 overflow-hidden'
//           }`}
//         >
//           <div className="px-2 pt-2 pb-6 space-y-1 bg-white/95 backdrop-blur-sm border-t border-gray-200">
//             {navigationLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 onClick={handleLinkClick}
//                 className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-3 text-base font-medium rounded-lg transition-colors duration-300"
//               >
//                 {link.name}
//               </a>
//             ))}
            
//             {/* Mobile CTA Buttons */}
//             <div className="pt-4 space-y-3">
//               <button 
//                 className="w-full text-blue-600 hover:text-blue-700 px-3 py-2 text-base font-medium text-center border border-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-300"
//                 onClick={handleLinkClick}
//               >
//                 Login
//               </button>
//               <button 
//                 className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-2 text-base font-medium rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
//                 onClick={handleLinkClick}
//               >
//                 Get Started
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;




import React, { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigationLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Placements", href: "#placements" },
    { name: "Success Stories", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "backdrop-blur-xl bg-white/80 shadow-lg h-16"
          : "backdrop-blur-md bg-white/50 h-20"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md animate-pulse">
              <span className="text-white font-extrabold text-lg">ST</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                SuhTech
              </h1>
              <p className="text-xs text-gray-500 -mt-1">
                Training & Placement
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-8">
            {navigationLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="relative text-gray-700 hover:text-blue-600 font-medium text-sm transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-blue-600 hover:text-purple-600 font-medium transition-transform duration-300 hover:scale-110">
              Login
            </button>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl text-sm font-semibold shadow-md hover:shadow-xl hover:scale-110 transition-transform duration-300">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="relative w-8 h-8 flex flex-col justify-between items-center group"
            >
              <span
                className={`block h-0.5 w-7 bg-gray-800 rounded transition-all duration-500 ${
                  isMenuOpen ? "rotate-45 translate-y-3" : ""
                }`}
              ></span>
              <span
                className={`block h-0.5 w-7 bg-gray-800 rounded transition-all duration-500 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block h-0.5 w-7 bg-gray-800 rounded transition-all duration-500 ${
                  isMenuOpen ? "-rotate-45 -translate-y-3" : ""
                }`}
              ></span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-700 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 py-6 px-4 bg-white/90 backdrop-blur-lg rounded-lg shadow-md animate-fadeIn">
            {navigationLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                onClick={handleLinkClick}
                className="text-gray-800 font-medium text-base py-2 px-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}

            <div className="flex flex-col gap-3 mt-4">
              <button className="w-full border border-blue-600 text-blue-600 px-3 py-2 rounded-lg font-medium hover:bg-blue-50 hover:text-blue-700 transition-all duration-300">
                Login
              </button>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-2 rounded-lg font-semibold shadow hover:shadow-lg hover:scale-105 transition-all duration-300">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
