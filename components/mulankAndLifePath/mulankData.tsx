'use client';

import { getSavedNumerologyData } from '@/api/functions/savedData.function.';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Mulank() {
    const router = useRouter();

    const [data, setData] = useState<null | {
        name: string;
        dob: string;
        mulank: number;
        lifePath: number;
    }>(null);

    useEffect(() => {
        const saved = getSavedNumerologyData();
        setData(saved);
    }, []);

    return (
        <div className="flex items-center justify-between w-[80%] mx-auto mt-10 p-6 bg-[#35275c] shadow rounded-xl space-y-2 text-white">
            {data ? (
                <>
                    <p><strong>Name:</strong> {data.name}</p>
                    <p><strong>DOB:</strong> {data.dob}</p>
                    <p><strong>Mulank:</strong> {data.mulank}</p>
                    <p><strong>Life Path:</strong> {data.lifePath}</p>
                </>
            ) : (
                <p>No saved numerology data found.{' '} <span className="bg-white text-black px-3 py-1.5 rounded-xs hover:bg-[#2f2647] hover:text-white cursor-pointer" onClick={() => router.push('/dashboard/mulankUpdate')}>Add Data</span></p>
            )}
        </div>
    );
}
