import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen ">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About Our Mission
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Empowering students with knowledge about Aadhaar-linked and DBT-enabled banking
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card card-hover text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To create awareness among students about the crucial differences between Aadhaar-linked and DBT-enabled accounts.
            </p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Educational Focus</h3>
            <p className="text-gray-600">
              We provide comprehensive information about banking security, direct benefit transfers, and Aadhaar integration.
            </p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Security First</h3>
            <p className="text-gray-600">
              Understanding security features helps students protect their financial interests and access government benefits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="card card-hover text-center">
            <div className="text-3xl mb-3">🔐</div>
            <h4 className="font-semibold text-gray-900 mb-2">Secure Banking</h4>
            <p className="text-sm text-gray-600">Enhanced security features</p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-3xl mb-3">💰</div>
            <h4 className="font-semibold text-gray-900 mb-2">Direct Transfers</h4>
            <p className="text-sm text-gray-600">DBT mechanisms</p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-3xl mb-3">📱</div>
            <h4 className="font-semibold text-gray-900 mb-2">Digital Access</h4>
            <p className="text-sm text-gray-600">Mobile banking convenience</p>
          </div>
          
          <div className="card card-hover text-center">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-gray-900 mb-2">Transparency</h4>
            <p className="text-sm text-gray-600">Track all transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
