import { getSavedNumerologyData } from '@/api/functions/savedData.function';
import Mulank from '@/components/mulankAndLifePath/mulankData'
import { NumerologyData } from '@/typescript/dashboard.interface';
import React, { useEffect, useState } from 'react'
import mulankData from '@/numberData/mulank.json';

const MatchedMulank: React.FC = () => {


    // These few lines are necessary for all the pages
    // to use the local storage data. It is used to fetch the saved data from local storage.
    const [data, setData] = useState<NumerologyData | null>(null);

    useEffect(() => {
        const saved = getSavedNumerologyData();
        setData(saved);
    }, []);
    // from the above lines, we are getting the saved data from local storage and setting it to the state.

    //Checke for the matched mulank in the JSON
    const mulankArray = Object.entries(mulankData).map(([key, value]) => ({
        mulank: Number(key),
        ...value
    }));

    const matchedMulank = data?.mulank
        ? mulankArray.find((item) => item.mulank === data.mulank)
        : null;


    return (
        <>
            <section>
                {matchedMulank && (
                    <div className="bg-white text-black p-4 rounded shadow">
                        <h3 className="text-lg font-semibold mb-2">Mulank {matchedMulank.mulank} Meaning</h3>

                        {/* User description */}
                        <p>{matchedMulank.description}</p>

                        {/* User Elements */}
                        <div>
                            <p><span className='bg-amber-400 rounded-2xl px-3 py-1 inline-block my-2'>Elemnet: </span> {matchedMulank.element}</p>
                        </div>

                        {/* User Traits */}
                        <div className="flex flex-wrap gap-2 mt-2 my-5">Traits:
                            {matchedMulank.traits.map((trait, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full"
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>

                        {/* User Strengths*/}
                        <div className="flex flex-wrap gap-2 mt-2 my-5">Strengths:
                            {matchedMulank.strengths.map((trait, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full"
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>

                        {/* User Chalanges */}
                        <div className="flex flex-wrap gap-2 mt-2 my-5">Challenges:
                            {matchedMulank.challenges.map((trait, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full"
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>

                        {/* Life Purpose */}
                        <div>
                            <p><span className='bg-amber-600 text-amber-50 rounded-2xl px-3 py-1 inline-block my-2'>Life Purpose: </span> {matchedMulank.lifePurpose}</p>
                        </div>
                    </div>
                )}
            </section>


        </>
    )
}

export default MatchedMulank;