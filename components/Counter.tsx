'use client';

import { useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Counter() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const counterDocRef = doc(db, 'counters', 'main');

    const initializeCounter = async () => {
      const docSnap = await getDoc(counterDocRef);
      if (!docSnap.exists()) {
        await setDoc(counterDocRef, { count: 0 });
      }
    };

    initializeCounter();

    const unsubscribe = onSnapshot(counterDocRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setCount(data.count || 0);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const incrementCounter = async () => {
    const counterDocRef = doc(db, 'counters', 'main');
    const newCount = count + 1;
    await setDoc(counterDocRef, { count: newCount });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">載入中...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8">
      <h1 className="text-4xl font-bold">Firebase 計數器</h1>
      <div className="text-6xl font-bold text-blue-600">{count}</div>
      <button
        onClick={incrementCounter}
        className="px-8 py-4 text-xl font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
      >
        點擊增加
      </button>
      <p className="text-gray-600 text-center max-w-md">
        這個計數器存儲在 Firebase Firestore 資料庫中，不會因為重新載入或不同裝置而消失
      </p>
    </div>
  );
}