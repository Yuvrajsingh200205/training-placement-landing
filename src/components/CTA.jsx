// import React from "react";

// const CTA = () => {
//   return (
//     <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
//       <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
//           Start Your Training & Placement Journey Today
//         </h2>
//         <p className="text-xl text-blue-100 mb-8">
//           Take the first step towards your dream career with our comprehensive training programs.
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
//             Apply Now
//           </button>
//           <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
//             Book Free Counseling
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CTA;



import React from "react";

const CTA = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-green-400 to-green-600">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Start Your Training & Placement Journey Today
        </h2>
        <p className="text-xl text-green-100 mb-8">
          Take the first step towards your dream career with our comprehensive training programs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Primary Button - White background */}
          <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            Apply Now
          </button>

          {/* Secondary Button - Transparent with white border */}
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition-all duration-300">
            Book Free Counseling
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
