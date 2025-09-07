import React from 'react';

const ScholarshipsPage = () => {
  const scholarships = [
    {
      name: "Merit Scholarship",
      description: "For students with outstanding academic performance",
      amount: "₹50,000",
      eligibility: "90%+ marks in previous year"
    },
    {
      name: "Need-Based Scholarship", 
      description: "For economically disadvantaged students",
      amount: "₹25,000",
      eligibility: "Family income < ₹2.5L"
    },
    {
      name: "Sports Scholarship",
      description: "For students excelling in sports",
      amount: "₹30,000", 
      eligibility: "State/National level participation"
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Available Scholarships
          </h1>
          <p className="text-xl text-gray-600">
            Discover various scholarship opportunities available through DBT-enabled accounts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {scholarships.map((scholarship, index) => (
            <div key={index} className="card card-hover">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {scholarship.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {scholarship.description}
                </p>
                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="text-2xl font-bold text-blue-600">
                    {scholarship.amount}
                  </div>
                  <div className="text-sm text-blue-700">per year</div>
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Eligibility:</strong> {scholarship.eligibility}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="card max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              How to Apply
            </h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">1</div>
                <p className="text-gray-600">Ensure your bank account is DBT-enabled</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">2</div>
                <p className="text-gray-600">Submit required documents online</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">3</div>
                <p className="text-gray-600">Receive scholarship directly in your account</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipsPage;
