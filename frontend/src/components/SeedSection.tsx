import React from 'react';

const SeedSection = () => {
  const steps = [
    {
      number: "01",
      title: "Link Your Aadhaar",
      description: "Visit your bank branch or use online banking to link your Aadhaar number with your bank account for secure transactions."
    },
    {
      number: "02", 
      title: "Enable DBT Features",
      description: "Enable Direct Benefit Transfer features to receive government scholarships and benefits directly into your account."
    },
    {
      number: "03",
      title: "Complete Verification",
      description: "Complete verification process and start receiving seamless government benefits and scholarship payments."
    }
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 p-4 sm:p-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-0 text-center sm:text-left">
              How to Seed Your Aadhaar
            </h2>
            <button className="bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 flex items-center space-x-2 transition-colors duration-200 text-sm sm:text-base">
              <span className="font-medium text-gray-700">STEP X</span>
              <span className="text-gray-500 text-lg sm:text-xl">×</span>
            </button>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 p-4 sm:p-6">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-full flex items-center justify-center text-sm sm:text-lg font-bold mx-auto mb-3 sm:mb-4">
                  {step.number}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeedSection;
