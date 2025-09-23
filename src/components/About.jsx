// import React from "react";

// const About = () => {
//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-2 lg:gap-12 items-center">
//         <div>
//           <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose SuhTech Training & Placement?</h2>
//           <p className="text-gray-600 text-lg leading-relaxed mb-6">
//             SuhTech Training & Placement stands out with its commitment to delivering high-quality, industry-focused training programs.
//           </p>
//           <p className="text-gray-600 text-lg leading-relaxed mb-8">
//             With dedicated career mentorship, personalized guidance, and continuous support throughout your journey, we ensure every student develops both technical expertise and soft skills.
//           </p>
//           <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
//             Learn More About Us
//           </button>
//         </div>
//         <div className="mt-8 lg:mt-0">
//           <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-8 rounded-xl text-center">
//             <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
//               ST
//             </div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Training Team</h3>
//             <p className="text-gray-600">Industry professionals with 10+ years of experience</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;





import React from "react";

const About = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Side - SVG Illustration */}
          <div className="relative lg:mb-0 flex justify-center lg:justify-start">
            <div className="relative max-w-xl w-full">
              <img
                src="/images/rafiki.svg"
                alt="Training & Placement Illustration"
                className="w-full h-auto object-contain object-left"
                style={{ maxHeight: '400px' }}
              />
              
              {/* Optional: Add some decorative elements around the SVG */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-200 rounded-full opacity-40 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-300 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-center mx-w-xl lg:text-left ">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Why Choose SuhTech Training & Placement?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              SuhTech Training & Placement stands out with its commitment to delivering high-quality, industry-focused training programs.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              With dedicated career mentorship, personalized guidance, and continuous support throughout your journey, we ensure every student develops both technical expertise and soft skills.
            </p>
            <button className="relative group overflow-hidden bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-700 ease-in-out cursor-pointer flex items-center justify-center gap-2 transform hover:scale-105 shadow-lg hover:shadow-xl">
  Learn More
</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
