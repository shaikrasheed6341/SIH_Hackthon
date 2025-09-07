import React, { useState } from 'react';

interface AadhaarDetails {
  aadhaarNumber: string;
  name: string;
  dateOfBirth: string;
  mobileNumber: string;
  bankAccount: string;
  bankName: string;
  accountType: string;
  isDBTEnabled: boolean;
  seedingDate: string | null;
  status: string;
}

const AadhaarChecker = () => {
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AadhaarDetails | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!aadhaarNumber || aadhaarNumber.length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log('Checking Aadhaar number:', aadhaarNumber);
      const response = await fetch('http://localhost:5000/api/aadhaar/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ aadhaarNumber }),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.message || 'Failed to check Aadhaar details');
      }
    } catch (err) {
      console.error('Error checking Aadhaar:', err);
      setError('Failed to connect to server. Please make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setAadhaarNumber('');
    setError(null);
    setResult(null);
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 border border-purple-200">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          Aadhaar DBT Checker
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Enter your Aadhaar number to check if your account is DBT-enabled
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
            </div>
          </div>
        </div>
      )}

      {/* Input Form */}
      {!result && (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="mb-6">
            <label htmlFor="aadhaarNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Aadhaar Number
            </label>
            <input
              type="text"
              id="aadhaarNumber"
              value={aadhaarNumber}
              onChange={(e) => setAadhaarNumber(e.target.value.replace(/\D/g, '').slice(0, 12))}
              placeholder="Enter 12-digit Aadhaar number"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-center text-lg font-mono"
              maxLength={12}
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1 text-center">
              Enter only numbers (12 digits)
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || aadhaarNumber.length !== 12}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-purple-400 disabled:to-pink-400 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:transform-none disabled:shadow-none"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Checking...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Check DBT Status</span>
              </div>
            )}
          </button>
        </form>
      )}

      {/* Result Card */}
      {result && (
        <div className={`rounded-2xl p-6 sm:p-8 mb-6 ${
          result.isDBTEnabled 
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200' 
            : 'bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200'
        }`}>
          <div className="text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg ${
              result.isDBTEnabled 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                : 'bg-gradient-to-r from-orange-500 to-red-500'
            }`}>
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {result.isDBTEnabled ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                )}
              </svg>
            </div>
            
            <h2 className={`text-2xl sm:text-3xl font-bold mb-4 ${
              result.isDBTEnabled ? 'text-green-800' : 'text-orange-800'
            }`}>
              {result.isDBTEnabled ? 'DBT Enabled' : 'DBT Not Enabled'}
            </h2>
            
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold text-gray-900">{result.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Aadhaar Number</p>
                  <p className="font-semibold text-gray-900 font-mono">{result.aadhaarNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-semibold text-gray-900">{result.dateOfBirth}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Mobile Number</p>
                  <p className="font-semibold text-gray-900">{result.mobileNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Bank Name</p>
                  <p className="font-semibold text-gray-900">{result.bankName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Account Type</p>
                  <p className="font-semibold text-gray-900">{result.accountType}</p>
                </div>
                {result.seedingDate && (
                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500">DBT Seeding Date</p>
                    <p className="font-semibold text-gray-900">{new Date(result.seedingDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>
            </div>

            <div className={`p-4 rounded-lg mb-6 ${
              result.isDBTEnabled 
                ? 'bg-green-100 text-green-800' 
                : 'bg-orange-100 text-orange-800'
            }`}>
              <p className="font-medium">
                {result.isDBTEnabled 
                  ? '✅ Your account is DBT-enabled. You can receive government benefits and scholarships directly.'
                  : '⚠️ Your account is not DBT-enabled. Please visit your bank to enable DBT features.'
                }
              </p>
            </div>

            <button
              onClick={resetForm}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Check Another Aadhaar</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Sample Data Info */}
      <div className="text-center mt-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Sample Aadhaar Numbers for Testing:</h3>
          <div className="text-xs text-blue-700 space-y-1">
            <p>123456789012 - Rajesh Kumar (DBT Enabled)</p>
            <p>234567890123 - Priya Sharma (DBT Enabled)</p>
            <p>345678901234 - Amit Singh (DBT Disabled)</p>
            <p>456789012345 - Sunita Patel (DBT Enabled)</p>
            <p>567890123456 - Vikram Reddy (DBT Disabled)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AadhaarChecker;
