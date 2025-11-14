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
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-lg max-w-md w-full border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-3xl font-bold mb-4 text-center text-zinc-900 dark:text-zinc-50">
          Screen Time Unlock
        </h1>
        
        <p className="text-zinc-700 dark:text-zinc-300 mb-6 text-center leading-relaxed">
          Click the button below to unlock the screen and reset screen time.
        </p>

        <button
          onClick={handleUnlock}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg disabled:bg-zinc-400 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {loading ? 'Unlocking...' : 'Unlock Screen'}
        </button>

        {status && (
          <div className="mt-4 p-3 bg-zinc-100 dark:bg-zinc-800 rounded text-center text-zinc-900 dark:text-zinc-100 font-medium">
            {status}
          </div>
        )}

        <div className="mt-6 text-sm text-zinc-600 dark:text-zinc-400 text-center">
          This will immediately allow the desktop app to unlock.
        </div>
      </div>
    </div>
  );
}