// import React from "react";

// const Programs = () => {
//   const programs = [
//     { title: "Software Development", icon: "💻" },
//     { title: "Data Analytics", icon: "📊" },
//     { title: "Cloud & DevOps", icon: "☁️" },
//     { title: "Digital Marketing", icon: "📱" },
//     { title: "Business Management", icon: "📈" },
//     { title: "Communication & Soft Skills", icon: "🗣️" },
//   ];

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
//         <h2 className="text-3xl font-bold text-gray-900 mb-4">Training Programs</h2>
//         <p className="text-gray-600 max-w-2xl mx-auto">Choose from our comprehensive range of industry-focused training programs.</p>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//           {programs.map((program, index) => (
//             <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 text-center">
//               <div className="text-4xl mb-4">{program.icon}</div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-4">{program.title}</h3>
//               <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-md transition-all duration-300">
//                 Learn More
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Programs;






// import React, { useState, useEffect } from "react";

// const Programs = () => {
//   const programs = [
//     { title: "Software Development", icon: "💻", image: "./images/student-trained.png" },
//     { title: "Data Analytics", icon: "📊", image: "/images/program2.jpg" },
//     { title: "Cloud & DevOps", icon: "☁️", image: "/images/program3.jpg" },
//     { title: "Digital Marketing", icon: "📱", image: "/images/program4.jpg" },
//     { title: "Business Management", icon: "📈", image: "/images/program5.jpg" },
//     { title: "Communication & Soft Skills", icon: "🗣️", image: "/images/program6.jpg" },
//   ];

//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [itemsPerPage, setItemsPerPage] = useState(3);

//   // Responsive items per page
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 768) {
//         setItemsPerPage(1);
//       } else if (window.innerWidth < 1024) {
//         setItemsPerPage(2);
//       } else {
//         setItemsPerPage(3);
//       }
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   // Auto-slide functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % Math.ceil(programs.length / itemsPerPage));
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [programs.length, itemsPerPage]);

//   const totalSlides = Math.ceil(programs.length / itemsPerPage);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % totalSlides);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   return (
//     <section className="py-20 bg-gray-50 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-6">
//             Training Programs
//           </h2>
//           <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
//             Choose from our comprehensive range of industry-focused training programs designed to bridge the gap between education and industry requirements.
//           </p>
//         </div>

//         {/* Carousel Container */}
//         <div className="relative">
//           {/* Navigation Buttons */}
//           <button
//             onClick={prevSlide}
//             className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-14 h-14 bg-white shadow-xl rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-2xl transition-all duration-300 group"
//           >
//             <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//             </svg>
//           </button>

//           <button
//             onClick={nextSlide}
//             className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-14 h-14 bg-white shadow-xl rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-2xl transition-all duration-300 group"
//           >
//             <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           </button>

//           {/* Carousel Content */}
//           <div className="overflow-hidden rounded-2xl">
//             <div
//               className="flex transition-transform duration-700 ease-in-out"
//               style={{ transform: `translateX(-${currentSlide * 100}%)` }}
//             >
//               {Array.from({ length: totalSlides }).map((_, slideIndex) => (
//                 <div key={slideIndex} className="w-full flex-shrink-0">
//                   <div className={`grid gap-8 ${
//                     itemsPerPage === 1 ? 'grid-cols-1' :
//                     itemsPerPage === 2 ? 'grid-cols-2' : 'lg:grid-cols-3'
//                   }`}>
//                     {programs
//                       .slice(slideIndex * itemsPerPage, slideIndex * itemsPerPage + itemsPerPage)
//                       .map((program, index) => (
//                         <div key={`${slideIndex}-${index}`} className="group cursor-pointer">
//                           {/* Card Container with everything inside */}
//                           <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
//                             {/* Background with Icon */}
//                             <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 flex items-center justify-center">
//                               <div className="text-6xl opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500">
//                                 {program.icon}
//                               </div>
//                             </div>

//                             {/* Title positioned inside the image area */}
//                             <div className="absolute text-center bottom-6 left-6 right-6">
//                               <div className="bg-white rounded-lg p-4 shadow-md">
//                                 <h3 className="text-lg font-semibold text-gray-900 mb-3">
//                                   {program.title}
//                                 </h3>
//                                 {/* Read More Button inside the card */}
//                                 <button className="inline-flex items-center text-green-600 font-medium hover:text-green-700 transition-all duration-300">
//                                   <span>Readmore</span>
//                                   <svg 
//                                     className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
//                                     fill="none" 
//                                     stroke="currentColor" 
//                                     viewBox="0 0 24 24"
//                                   >
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                                   </svg>
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Dot Indicators */}
//           <div className="flex justify-center mt-12 space-x-3">
//             {Array.from({ length: totalSlides }).map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => goToSlide(index)}
//                 className={`transition-all duration-300 ${
//                   currentSlide === index
//                     ? 'w-8 h-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-full'
//                     : 'w-3 h-3 bg-gray-300 hover:bg-gray-400 rounded-full'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Programs;



















import React, { useState, useEffect } from "react";

const Programs = () => {
  const programs = [
    { title: "Software Development", icon: "💻", image: "./images/student-trained.png" },
    { title: "Data Analytics", icon: "📊", image: "/images/program2.jpg" },
    { title: "Cloud & DevOps", icon: "☁️", image: "/images/program3.jpg" },
    { title: "Digital Marketing", icon: "📱", image: "/images/program4.jpg" },
    { title: "Business Management", icon: "📈", image: "/images/program5.jpg" },
    { title: "Communication & Soft Skills", icon: "🗣️", image: "/images/program6.jpg" },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <circle cx="200" cy="200" r="150" fill="url(#gradient1)" opacity="0.3" />
          <circle cx="1000" cy="150" r="100" fill="url(#gradient2)" opacity="0.4" />
          <circle cx="800" cy="600" r="120" fill="url(#gradient3)" opacity="0.3" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Content Grid - Left Text, Right Cards */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            {/* Top Section - Student Images */}
            <div className="flex items-center mb-8">
              <div className="flex -space-x-2 mr-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm border-2 border-white">
                  A
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white font-semibold text-sm border-2 border-white">
                  B
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center text-white font-semibold text-sm border-2 border-white">
                  C
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white font-semibold text-sm border-2 border-white">
                  D
                </div>
              </div>
              <span className="text-gray-600 font-medium">35k+ Happy Students</span>
            </div>

            {/* Main Title */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Choose from our{" "}
                <span className="bg-gradient-to-r from-gray-400 to-green-600 bg-clip-text text-transparent">
                  Training
                </span>{" "}
                programs for your{" "}
                <span className="bg-gradient-to-r from-gray-400 to-green-600 bg-clip-text text-transparent">
                  career
                </span>
              </h1>
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                Choose from our comprehensive range of industry-focused training programs designed to bridge the gap between education and industry requirements.
              </p>
            </div>

            {/* Recognition Icons */}
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right Side - Program Cards in 2 Rows */}
          <div className="space-y-8">
            
            {/* First Row - Training Programs Card */}
            <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 group">
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-60"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 rounded-full opacity-40"></div>
              
              {/* Card Content */}
              <div className="relative z-10 p-8">
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">PROGRAMS</h2>
                  <p className="text-gray-600 text-lg">
                    Industry Ready Training to get you placed!
                  </p>
                </div>
                
                <button className="inline-flex items-center bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  View Programs
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10v10M7 17L17 7" />
                  </svg>
                </button>
              </div>
              
              {/* Program Icons Display */}
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                <div className="grid grid-cols-2 gap-3">
                  {programs.slice(0, 4).map((program, index) => (
                    <div 
                      key={index}
                      className="w-12 h-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center shadow-md transform hover:scale-110 transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="text-lg">{program.icon}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Second Row - Explore Card */}
            <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 group">
              {/* Decorative Elements */}
              <div className="absolute top-4 left-4 w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 rounded-full opacity-60"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-gradient-to-br from-yellow-100 to-red-100 rounded-full opacity-40"></div>
              
              {/* Card Content */}
              <div className="relative z-10 p-8">
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">EXPLORE</h2>
                  <p className="text-gray-600 text-lg">
                    Browse through our comprehensive training programs!
                  </p>
                </div>
                
                <button className="inline-flex items-center bg-gradient-to-r  from-green-400 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  Browse Programs
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10v10M7 17L17 7" />
                  </svg>
                </button>
              </div>
              
              {/* Remaining Program Icons */}
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                <div className="grid grid-cols-1 gap-3">
                  {programs.slice(4, 6).map((program, index) => (
                    <div 
                      key={index}
                      className="w-12 h-12 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl flex items-center justify-center shadow-md transform hover:scale-110 transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="text-lg">{program.icon}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Text Icon */}
              <div className="absolute bottom-8 left-8 text-4xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                📚
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
