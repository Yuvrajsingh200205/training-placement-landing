import React, { useState } from "react";

const TestimonialSection = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      before: "Mechanical Engineer",
      after: "Software Developer",
      company: "TechCorp Solutions",
      companyLogo: "🏢",
      quote: "The Software Development program completely transformed my career. From mechanical engineering to coding, the transition was seamless with their excellent training methodology.",
      linkedin: "https://www.linkedin.com/in/rajeshkumar"
    },
    {
      name: "Priya Sharma",
      before: "Fresh Graduate",
      after: "Data Analyst",
      company: "DataViz Inc",
      companyLogo: "📊",
      quote: "The Data Analytics program gave me practical skills that employers actually need. Within 3 months of completion, I landed my dream job in data science.",
      linkedin: "https://www.linkedin.com/in/priyasharma"
    },
    {
      name: "Mohammed Ali",
      before: "IT Support",
      after: "Cloud Engineer",
      company: "CloudTech Systems",
      companyLogo: "☁️",
      quote: "The Cloud & DevOps training was comprehensive and hands-on. I went from basic IT support to becoming a certified cloud engineer with a 70% salary increase.",
      linkedin: "https://www.linkedin.com/in/mohammedali"
    },
    {
      name: "Sneha Patel",
      before: "Marketing Assistant",
      after: "Digital Marketing Manager",
      company: "Growth Digital",
      companyLogo: "📱",
      quote: "The Digital Marketing program taught me everything from SEO to social media strategy. I'm now leading digital campaigns for major brands.",
      linkedin: "https://www.linkedin.com/in/snehapatel"
    },
    {
      name: "Vikram Singh",
      before: "Operations Executive",
      after: "Business Manager",
      company: "Enterprise Solutions",
      companyLogo: "📈",
      quote: "The Business Management program enhanced my leadership skills and strategic thinking. I got promoted to management level within 6 months.",
      linkedin: "https://www.linkedin.com/in/vikramsingh"
    },
    {
      name: "Anita Desai",
      before: "Technical Writer",
      after: "Communications Lead",
      company: "Global Communications",
      companyLogo: "🗣️",
      quote: "The Communication & Soft Skills program boosted my confidence tremendously. I now lead presentations to C-level executives with ease.",
      linkedin: "https://www.linkedin.com/in/anitadesai"
    }
  ];

  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 overflow-hidden relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="text-green-600">Success Stories</span> From Our Students
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
            See how our training programs have transformed careers and created new opportunities for professionals across various industries.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative">
          <div className="overflow-hidden">
            {/* First Row - Moving Right */}
            <div className="flex animate-marquee-right mb-8">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div
                  key={`row1-${index}`}
                  className="flex-shrink-0 w-80 mx-4"
                  onMouseEnter={() => setHoveredCard(`row1-${index}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden h-64 relative group cursor-pointer">
                    {/* Default Content */}
                    <div className={`absolute inset-0 p-6 transition-all duration-300 ${
                      hoveredCard === `row1-${index}` ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}>
                      {/* User Info */}
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                        </div>
                      </div>

                      {/* Company Logo */}
                      <div className="flex items-center justify-center mb-4">
                        <div className="text-4xl">{testimonial.companyLogo}</div>
                      </div>

                      {/* Transformation */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-center">
                          <span className="text-gray-500 block">Before</span>
                          <p className="font-medium text-gray-800">{testimonial.before}</p>
                        </div>
                        <div className="mx-4">
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                        <div className="text-center">
                          <span className="text-gray-500 block">After</span>
                          <p className="font-medium text-gray-800">{testimonial.after}</p>
                        </div>
                      </div>
                    </div>

                    {/* Hover Content */}
                    <div className={`absolute inset-0 p-6 bg-gradient-to-br from-green-50 to-blue-50 transition-all duration-300 ${
                      hoveredCard === `row1-${index}` ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}>
                      <div className="h-full flex flex-col justify-between">
                        {/* Quote Icon */}
                        <div className="text-right">
                          <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 448 512">
                            <path d="M448 296c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72zm-256 0c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72z"></path>
                          </svg>
                        </div>

                        {/* Quote */}
                        <p className="text-gray-700 text-sm leading-relaxed flex-1 flex items-center">
                          "{testimonial.quote}"
                        </p>

                        {/* Bottom Actions */}
                        <div className="flex items-center justify-between">
                          <a 
                            href={testimonial.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-700 transition-colors"
                          >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 448 512">
                              <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                            </svg>
                          </a>
                          <div className="text-xs text-gray-500 text-center">
                            <div className="font-medium">{testimonial.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Second Row - Moving Left */}
            <div className="flex animate-marquee-left">
              {[...testimonials.reverse(), ...testimonials].map((testimonial, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex-shrink-0 w-80 mx-4"
                  onMouseEnter={() => setHoveredCard(`row2-${index}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden h-64 relative group cursor-pointer">
                    {/* Default Content */}
                    <div className={`absolute inset-0 p-6 transition-all duration-300 ${
                      hoveredCard === `row2-${index}` ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}>
                      {/* User Info */}
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                        </div>
                      </div>

                      {/* Company Logo */}
                      <div className="flex items-center justify-center mb-4">
                        <div className="text-4xl">{testimonial.companyLogo}</div>
                      </div>

                      {/* Transformation */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-center">
                          <span className="text-gray-500 block">Before</span>
                          <p className="font-medium text-gray-800">{testimonial.before}</p>
                        </div>
                        <div className="mx-4">
                          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                        <div className="text-center">
                          <span className="text-gray-500 block">After</span>
                          <p className="font-medium text-gray-800">{testimonial.after}</p>
                        </div>
                      </div>
                    </div>

                    {/* Hover Content */}
                    <div className={`absolute inset-0 p-6 bg-gradient-to-br from-purple-50 to-green-50 transition-all duration-300 ${
                      hoveredCard === `row2-${index}` ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}>
                      <div className="h-full flex flex-col justify-between">
                        {/* Quote Icon */}
                        <div className="text-right">
                          <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 448 512">
                            <path d="M448 296c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72zm-256 0c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72z"></path>
                          </svg>
                        </div>

                        {/* Quote */}
                        <p className="text-gray-700 text-sm leading-relaxed flex-1 flex items-center">
                          "{testimonial.quote}"
                        </p>

                        {/* Bottom Actions */}
                        <div className="flex items-center justify-between">
                          <a 
                            href={testimonial.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-700 transition-colors"
                          >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 448 512">
                              <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                            </svg>
                          </a>
                          <div className="text-xs text-gray-500 text-center">
                            <div className="font-medium">{testimonial.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            Download Success Stories Report
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        
        @keyframes marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        
        .animate-marquee-right {
          animation: marquee-right 60s linear infinite;
        }
        
        .animate-marquee-left {
          animation: marquee-left 60s linear infinite;
        }
        
        .animate-marquee-right:hover,
        .animate-marquee-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TestimonialSection;



// import React from "react";

// const Testimonials = () => {
//   const testimonials = [
//     { name: "Priya Sharma", company: "TCS", package: "₹8 LPA", quote: "SuhTech's training program was comprehensive and industry-focused. The placement assistance helped me secure my dream job." },
//     { name: "Rahul Kumar", company: "Infosys", package: "₹7.5 LPA", quote: "The mentorship and practical training approach made all the difference in my career journey." },
//     { name: "Anjali Patel", company: "Wipro", package: "₹9 LPA", quote: "From skill development to interview preparation, SuhTech supported me throughout my placement journey." },
//   ];

//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">Hear from our students who have successfully transitioned into their dream careers.</p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="bg-gray-50 p-6 rounded-xl">
//               <div className="mb-4">
//                 <div className="flex text-yellow-400 mb-2">
//                   {[...Array(5)].map((_, i) => (
//                     <span key={i}>⭐</span>
//                   ))}
//                 </div>
//                 <p className="text-gray-600 italic">"{testimonial.quote}"</p>
//               </div>
//               <div className="border-t pt-4">
//                 <div className="font-semibold text-gray-900">{testimonial.name}</div>
//                 <div className="text-sm text-gray-600">{testimonial.company} • {testimonial.package}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;






