import { getSavedNumerologyData } from '@/api/functions/savedData.function';
import { NumerologyData } from '@/typescript/dashboard.interface';
import React, { useEffect, useState } from 'react';
import lifePathData from '@/numberData/lifepath.json';

const MatchedLifePath: React.FC = () => {
    const [data, setData] = useState<NumerologyData | null>(null);

    useEffect(() => {
        const saved = getSavedNumerologyData();
        setData(saved);
    }, []);

    const lifePathArray = Object.entries(lifePathData).map(([key, value]) => ({
        lifepath: Number(key),
        ...value
    }));

    const matchedLifePathData = data?.lifePath
        ? lifePathArray.find((item) => item.lifepath === data.lifePath)
        : null;

    return (
        <section>
            {matchedLifePathData && (
                <div className="bg-white text-black p-4 rounded shadow">
                    <h3 className="text-lg font-semibold mb-2">
                        Life Path {matchedLifePathData.lifepath} Meaning
                    </h3>

                    {/* Description */}
                    <p>{matchedLifePathData.summary}</p>
                </div>
            )}
        </section>
    );
};

export default MatchedLifePath;
