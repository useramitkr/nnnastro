import React, { useState } from 'react'
import UserForm from '../userForm';
import { useRouter } from 'next/router';

const Homepage: React.FC = () => {

    const router = useRouter();

    return (
        <>
            <section className="bg-[url('/images/homeBG.jpeg')] bg-cover bg-center h-screen flex flex-col justify-center items-center text-white px-4 py-5 sm:px-6 md:px-12 lg:px-20 text-center">
                <div className="flex items-end justify-center mt-10 h-[150px] sm:h-[200px] md:h-[250px] lg:h-[300px]">
                    <div className="text-center px-4">
                        <p className="text-right font-bold text-sm mb-[-20px] sm:text-base md:text-lg lg:text-xl">
                            Discover Your Path To The Universe
                        </p>
                        <h1 className="font-extrabold mt-0 leading-none 
                       text-[60px] sm:text-[100px] md:text-[160px] lg:text-[180px]">
                            NNN ASTRO
                        </h1>
                    </div>
                </div>


                <div className='flex items-center justify-center h-[400px]'>
                    <img src="./images/nnnChakra.png" alt="" />
                </div>

                <div>
                    <div className='flex items-center justify-center gap-6 p-7 mb-10'>
                        <button
                            className='bg-[#AF8C52] hover:bg-[#FDF2C3] hover:text-black p-3 rounded-2xl cursor-pointer'
                            onClick={() => router.push('/dashboard/mulankUpdate')}>
                            Chart Prediction</button>

                        <button className='bg-[#FDF2C3] hover:bg-[#AF8C52] text-black hover:text-white p-3 rounded-2xl cursor-pointer'
                            onClick={() => router.push("/dashboard")}>
                            Know More Numerology</button>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Homepage;