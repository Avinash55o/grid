'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function generateId(length = 8): string {
  const safeLength = Math.max(length, 6);
  return crypto.randomUUID().replace(/-/g, '').slice(0, safeLength);
}

export default function HomePage() {
  const router = useRouter();
  const [code, setCode] = useState('');

  return (
    <div className="h-screen flex items-center justify-center bg-neutral-900 text-white">
      <div className="w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center">
          Grid🍱
        </h1>

        <button
          onClick={() => router.push(`/canvas/${generateId()}`)}
          className="w-full bg-indigo-600 py-2 rounded"
        >
          Create New Session
        </button>

        <input
          placeholder="Enter session code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full px-3 py-2 bg-neutral-800 rounded"
        />

        <button
          onClick={() => code && router.push(`/canvas/${code}`)}
          className="w-full bg-neutral-700 py-2 rounded"
        >
          Join Session
        </button>
      </div>
    </div>
  );
}

