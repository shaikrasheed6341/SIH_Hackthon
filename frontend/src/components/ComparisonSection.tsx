import React from 'react';

const ComparisonSection = () => {
  return (
    <section className="py-4 sm:py-6 md:py-8 lg:py-10 bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6">
          {/* Aadhaar Linked Account Card - Light Gray Background */}
          <div className="flex-1 max-w-sm sm:max-w-md w-full bg-gray-100 rounded-xl p-8 sm:p-10 lg:p-12 shadow-lg border border-gray-200 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px] flex items-center">
            <div className="flex flex-col items-center text-center w-full">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center mb-6 sm:mb-8 shadow-lg border-2 border-gray-200">
                <img 
                  src="/image.png" 
                  alt="Aadhaar Logo" 
                  className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
                Aadhaar Linked Account
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Basic Aadhaar-linked account provides secure identity verification and enhanced protection for your banking needs.
              </p>
            </div>
          </div>

          {/* VS Divider */}
          <div className="flex items-center justify-center my-3 lg:my-0">
            <div className="bg-white rounded-full p-3 sm:p-4 shadow-medium border-4 border-gray-200">
              <span className="text-lg sm:text-2xl font-bold text-gray-700">VS</span>
            </div>
          </div>

          {/* DBT Enabled Account Card - White Background */}
          <div className="flex-1 max-w-sm sm:max-w-md w-full bg-white rounded-xl p-8 sm:p-10 lg:p-12 shadow-lg border border-gray-200 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px] flex items-center">
            <div className="flex flex-col items-center text-center w-full">
              <div className="w-26   h-26 sm:w-20 sm:h-20 bg-gray-100 rounded-lg flex items-center justify-center mb-6 sm:mb-8 shadow-lg border-2 border-gray-200">
                <img 
                  src="/adharimage.png" 
                  alt="DBT Logo" 
                  className="w-12  h-12 sm:w-16 sm:h-16 object-contain"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
                DBT-Enabled Aadhaar Seeded Account
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Direct Benefit Transfer enabled account offers seamless government benefit transfers and advanced financial advantages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
