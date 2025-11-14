'use client';

import { useState } from 'react';

export default function UnlockPage() {
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/unlock', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'request',
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setStatus('✅ Screen unlocked successfully!');
      } else {
        setStatus('❌ Failed to unlock screen');
      }
    } catch (error) {
      setStatus('❌ Error: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Screen Time Unlock
        </h1>
        
        <p className="text-gray-600 mb-6 text-center">
          Click the button below to unlock the screen and reset screen time.
        </p>

        <button
          onClick={handleUnlock}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition"
        >
          {loading ? 'Unlocking...' : 'Unlock Screen'}
        </button>

        {status && (
          <div className="mt-4 p-3 bg-gray-50 rounded text-center">
            {status}
          </div>
        )}

        <div className="mt-6 text-sm text-gray-500 text-center">
          This will immediately allow the desktop app to unlock.
        </div>
      </div>
    </div>
  );
}