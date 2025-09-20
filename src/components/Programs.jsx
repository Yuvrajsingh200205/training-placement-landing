import React from "react";

const Programs = () => {
  const programs = [
    { title: "Software Development", icon: "💻" },
    { title: "Data Analytics", icon: "📊" },
    { title: "Cloud & DevOps", icon: "☁️" },
    { title: "Digital Marketing", icon: "📱" },
    { title: "Business Management", icon: "📈" },
    { title: "Communication & Soft Skills", icon: "🗣️" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Training Programs</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Choose from our comprehensive range of industry-focused training programs.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 text-center">
              <div className="text-4xl mb-4">{program.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{program.title}</h3>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-md transition-all duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
