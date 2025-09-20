import React from "react";

const Stats = () => {
  const stats = [
    { number: "500+", label: "Students Trained" },
    { number: "200+", label: "Companies Partnered" },
    { number: "95%", label: "Placement Success Rate" },
    { number: "₹12 LPA", label: "Top Package" },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Success Numbers</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">These numbers reflect our commitment to student success and industry partnerships.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-blue-100 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
