import React from 'react';
import DBTDiagnostic from '../components/DBTDiagnostic';

const AadhaarSeedingPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">


        {/* DBT Diagnostic Section */}
        <DBTDiagnostic />
      </div>
    </div>
  );
};

export default AadhaarSeedingPage;
