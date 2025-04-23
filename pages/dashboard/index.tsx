import { getSavedNumerologyData } from '@/api/functions/savedData.function';
import Mulank from '@/components/mulankAndLifePath/mulankData';
import MatchedMulank from '@/components/mulankAndLifePath/matchedMulank';
import { NumerologyData } from '@/typescript/dashboard.interface';
import React, { useEffect, useState } from 'react'
import MatchedLifePath from '@/components/mulankAndLifePath/matchedLifePath';
// import mulankData from '@/numberData/mulank.json';

const Dashboard: React.FC = () => {


  // These few lines are necessary for all the pages
  const [data, setData] = useState<NumerologyData | null>(null);

  useEffect(() => {
    const saved = getSavedNumerologyData();
    setData(saved);
  }, []);
  // from the above lines, we are getting the saved data from local storage and setting it to the state.

  //Checke for the matched mulank in the JSON
  // const mulankArray = Object.entries(mulankData).map(([key, value]) => ({
  //   mulank: Number(key),
  //   ...value
  // }));

  // const matchedMulank = data?.mulank
  //   ? mulankArray.find((item) => item.mulank === data.mulank)
  //   : null;


  return (
    <>
      <div><Mulank /></div>
      <div className='flex items-center justify-center w-[80%] my-3 mx-auto'><MatchedMulank /></div>
      <div className='flex items-center justify-center w-[80%] my-3 mx-auto'><MatchedLifePath /></div>


    </>
  )
}

export default Dashboard;