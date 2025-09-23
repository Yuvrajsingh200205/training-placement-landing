
import React, { useState, useEffect, useRef } from "react";

const Stats = () => {
  const stats = [
    { number: "500+",
      label: "Students Trained",
      icon:  "👨🏼‍🎓",
      animationTarget: 500 },

    { number: "200+",
      label: "Companies Partnered",
      icon: "🏢",
      animationTarget: 200 },
    { number: "95%",
      label: "Placement Success Rate",
      icon: "🎯",
      animationTarget: 95 },
    { number: "₹12 LPA",
      label: "Top Package", 
      icon: "💰", animationTarget: 12 },
  ];

  const [animatedNumbers, setAnimatedNumbers] = useState(stats.map(() => 0));
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat, index) => {
        let start = 0;
        const end = stat.animationTarget;
        const duration = 2000;
        const increment = end / (duration / 50);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }

          setAnimatedNumbers(prev => {
            const newNumbers = [...prev];
            newNumbers[index] = Math.floor(start);
            return newNumbers;
          });
        }, 50);
      });
    }
  }, [isVisible]);

  const formatNumber = (num, index) => {
    if (index === 2) return `${num}%`; // Placement Success Rate
    if (index === 3) return `₹${num} LPA`; // Top Package
    return `${num}+`; // Students and Companies
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Side - Text Content */}
          <div className="mb-12 lg:mb-0">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
             Our Success{" "}
              <span className="text-green-500">Numbers</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
             These numbers reflect our commitment to student success and industry partnerships.
            </p>
          </div>

          {/* Right Side - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-start space-x-4">
                {/* Icon on the left */}
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lg text-green-600">{stat.icon}</span>
                </div>
                
                {/* Content on the right */}
                <div className="flex-1">
                  {/* Number */}
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {formatNumber(animatedNumbers[index], index)}
                  </div>
                  
                  {/* Label below number */}
                  <div className="text-gray-600 text-sm leading-snug">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;




// import React from "react";

// const Stats = () => {
//   const stats = [
//     { number: "500+", label: "Students Trained" },
//     { number: "200+", label: "Companies Partnered" },
//     { number: "95%", label: "Placement Success Rate" },
//     { number: "₹12 LPA", label: "Top Package" },
//   ];

//   return (
//     <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold mb-4">Our Success Numbers</h2>
//           <p className="text-blue-100 max-w-2xl mx-auto">These numbers reflect our commitment to student success and industry partnerships.</p>
//         </div>

//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
//           {stats.map((stat, index) => (
//             <div key={index}>
//               <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.number}</div>
//               <div className="text-blue-100 text-lg">{stat.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Stats;

