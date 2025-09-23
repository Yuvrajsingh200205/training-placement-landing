// import React from "react";

// const Features = () => {
//   const features = [
//     { icon: "🎥", title: "Live Demo Classes", description: "Interactive sessions with mentors and industry experts." },
//     { icon: "💼", title: "Job-Oriented Training", description: "Courses designed as per latest market demand (Tech, IT, Management, etc.)." },
//     { icon: "🎯", title: "Placement Assistance", description: "Resume building, mock interviews, and direct job connections." },
//     { icon: "🏆", title: "Skill Certifications", description: "Industry-recognized certificates to boost your career profile." },
//     { icon: "🤝", title: "Career Support", description: "Dedicated career counselors to guide you throughout the journey." },
//   ];

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Students Choose Our Platform</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Comprehensive training programs designed to bridge the gap between education and industry requirements.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
//               <div className="text-4xl mb-4">{feature.icon}</div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
//               <p className="text-gray-600">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;



// import React from "react";

// const Features = () => {
//   const features = [
//     { 
//       icon: "👥", 
//       title: "Live Demo Classes", 
//       description: "Interactive sessions with mentors and industry experts." 
//     },
//     { 
//       icon: "🏢", 
//       title: "Job-Oriented Training", 
//       description: "Courses designed as per latest market demand (Tech, IT, Management, etc.)." 
//     },
//     { 
//       icon: "🌱", 
//       title: "Placement Assistance", 
//       description: "Resume building, mock interviews, and direct job connections." 
//     },
//   ];

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-3 gap-12 items-start">
//           {features.map((feature, index) => (
//             <div key={index} className="text-center">
//               {/* Icon Container */}
//               <div className="mx-auto mb-6 w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
//                 <span className="text-3xl text-green-600">{feature.icon}</span>
//               </div>
              
//               {/* Title */}
//               <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
//                 {feature.title}
//               </h3>
              
//               {/* Description */}
//               <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
//                 {feature.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;



import React, { useState } from "react";

const Features = () => {
  const features = [
    { 
      icon: "🎥", 
      title: "Live Demo Classes", 
      description: "Interactive sessions with mentors and industry experts." 
    },
    { 
      icon: "💼", 
      title: "Job-Oriented Training", 
      description: "Courses designed as per latest market demand (Tech, IT, Management, etc.)." 
    },
    { 
      icon: "🎯", 
      title: "Placement Assistance", 
      description: "Resume building, mock interviews, and direct job connections." 
    },
    { 
      icon: "🏆", 
      title: "Skill Certifications", 
      description: "Industry-recognized certificates to boost your career profile." 
    },
    { 
      icon: "🤝", 
      title: "Career Support", 
      description: "Dedicated career counselors to guide you throughout the journey." 
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const isCarousel = features.length > 3;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(features.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(features.length / 3)) % Math.ceil(features.length / 3));
  };

  const getVisibleFeatures = () => {
    if (!isCarousel) return features;
    const start = currentSlide * 3;
    return features.slice(start, start + 3);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Students Choose Our Platform</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive training programs designed to bridge the gap between education and industry requirements.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          {isCarousel && (
            <>
              <button 
                onClick={prevSlide}
                className="absolute left-0 top-1/3 transform -translate-y-1/2 -translate-x-4 bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900"
              >
                &#8249;
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-0 top-1/3 transform -translate-y-1/2 translate-x-6 bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900"
              >
                &#8250;
              </button>
            </>
          )}

          {/* Features Grid */}
          <div className="grid lg:grid-cols-3 gap-1.5 items-start ">
            {getVisibleFeatures().map((feature, index) => (
              <div key={index} className="text-center">
                {/* Icon Container */}
                <div className="mx-auto mb-6 w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                  <span className="text-3xl text-green-600">{feature.icon}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
                  {feature.title}
                </h3>
                
                {/* Description */}
               <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
  {feature.description}
</p>

              </div>
            ))}
          </div>

          {/* Carousel Dots */}
          {isCarousel && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: Math.ceil(features.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full ${
                    currentSlide === index ? 'bg-green-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Features;
