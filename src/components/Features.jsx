import React from "react";

const Features = () => {
  const features = [
    { icon: "🎥", title: "Live Demo Classes", description: "Interactive sessions with mentors and industry experts." },
    { icon: "💼", title: "Job-Oriented Training", description: "Courses designed as per latest market demand (Tech, IT, Management, etc.)." },
    { icon: "🎯", title: "Placement Assistance", description: "Resume building, mock interviews, and direct job connections." },
    { icon: "🏆", title: "Skill Certifications", description: "Industry-recognized certificates to boost your career profile." },
    { icon: "🤝", title: "Career Support", description: "Dedicated career counselors to guide you throughout the journey." },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Students Choose Our Platform</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive training programs designed to bridge the gap between education and industry requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
