import React from 'react';
import mulankDataJson from '@/numberData/mulank.json';
import { MulankType } from '@/typescript/jsonData.interface';

const mulankJsonData = mulankDataJson as MulankType;

const LearnMulank = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      {Object.entries(mulankDataJson).map(([key, value]) => (
        <div key={key} className="p-6 bg-white shadow-md rounded-xl border">
          <h2 className="text-2xl font-bold text-purple-800 mb-2">{value.title}</h2>
          <p className="text-gray-700 mb-4">{value.description}</p>

          <div>
            <h3 className="font-semibold text-gray-900">Traits:</h3>
            <ul className="list-disc list-inside text-gray-600">
              {value.traits.map((trait: string, index: number) => (
                <li key={index}>{trait}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold text-gray-900">Strengths:</h3>
            <ul className="list-disc list-inside text-green-600">
              {value.strengths.map((strength: string, index: number) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold text-gray-900">Challenges:</h3>
            <ul className="list-disc list-inside text-red-600">
              {value.challenges.map((challenge: string, index: number) => (
                <li key={index}>{challenge}</li>
              ))}
            </ul>
          </div>

          <p className="mt-4 italic text-indigo-700">{value.lifePurpose}</p>
        </div>
      ))}
    </div>
  );
};

export default LearnMulank;
