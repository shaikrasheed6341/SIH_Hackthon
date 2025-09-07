import React from 'react';
import AadhaarChecker from '../components/AadhaarChecker';

const DBTPage = () => {
  const benefits = [
    {
      icon: "🚀",
      title: "Instant Transfers",
      description: "Government benefits are transferred directly to your account without any delays"
    },
    {
      icon: "🔒", 
      title: "Secure Process",
      description: "Aadhaar-based authentication ensures secure and verified transactions"
    },
    {
      icon: "💰",
      title: "No Middleman",
      description: "Eliminates intermediaries, ensuring full benefit amount reaches beneficiaries"
    },
    {
      icon: "📱",
      title: "Digital Tracking",
      description: "Track all your DBT transactions through online banking and SMS alerts"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Aadhaar Checker Section */}
        <AadhaarChecker />

        {/* DBT Information Section */}
        <div className="mt-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Direct Benefit Transfer (DBT)
            </h1>
            <p className="text-lg text-gray-600">
              Understanding how DBT revolutionizes government benefit distribution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-200">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                How DBT Works
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">1</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Account Linking</h3>
                    <p className="text-gray-600 text-sm">Link your Aadhaar with your bank account</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">2</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">DBT Registration</h3>
                    <p className="text-gray-600 text-sm">Register for DBT-enabled schemes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">3</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Direct Transfer</h3>
                    <p className="text-gray-600 text-sm">Benefits are transferred directly to your account</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Popular DBT Schemes
              </h2>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold text-gray-900">PM-KISAN</h3>
                  <p className="text-gray-600 text-sm">₹6,000 per year for farmers</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-gray-900">Scholarships</h3>
                  <p className="text-gray-600 text-sm">Educational support for students</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="font-semibold text-gray-900">Pension Schemes</h3>
                  <p className="text-gray-600 text-sm">Monthly pension for elderly</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-semibold text-gray-900">LPG Subsidy</h3>
                  <p className="text-gray-600 text-sm">Direct subsidy for cooking gas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DBTPage;
