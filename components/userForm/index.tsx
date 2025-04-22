'use client';

import { getLifePath, getMulank } from '@/api/functions/reduce.function';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface FormData {
    name: string;
    dob: string;
}

export default function UserForm() {
    const router = useRouter();
    const [formData, setFormData] = useState<FormData>({
        name: '',
        dob: '',
    });
    const [isSubmit, setIsSubmit] = useState(false);
    const [mulank, setMulank] = useState<number | null>(null);
    const [lifePath, setLifePath] = useState<number | null>(null);

    //Load data from localStorage on component mount
    useEffect(() => {
        const savedData = localStorage.getItem('numerologyData');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            setFormData({ name: parsed.name, dob: parsed.dob });
            setMulank(parsed.mulank);
            setLifePath(parsed.lifePath);
            setIsSubmit(true);
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const mulankResult = getMulank(formData.dob);
        const lifePathResult = getLifePath(formData.dob);

        // 🗂️ Save to localStorage
        const dataToStore = {
            name: formData.name,
            dob: formData.dob,
            mulank: mulankResult,
            lifePath: lifePathResult,
        };
        localStorage.setItem('numerologyData', JSON.stringify(dataToStore));

        setMulank(mulankResult);
        setLifePath(lifePathResult);
        setIsSubmit(true);
    };

    return (
        <>
            <div>
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full mx-auto mt-20 space-y-6"
                >
                    <h1 className="text-3xl font-semibold text-center text-indigo-600">Numerology Form</h1>

                    <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder='Full Name'
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-medium text-gray-700">Date of Birth</label>
                        <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition"
                        onClick={() => router.push('/dashboard')}
                    >
                        Submit
                    </button>
                </form>
            </div>

            {isSubmit && (
                <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-xl space-y-2 text-gray-800">
                    <p><strong>Name:</strong> {formData.name}</p>
                    <p><strong>DOB:</strong> {formData.dob}</p>
                    <p><strong>Mulank (Root Number):</strong> {mulank}</p>
                    <p><strong>Life Path Number:</strong> {lifePath}</p>
                </div>
            )}
        </>
    );
}
