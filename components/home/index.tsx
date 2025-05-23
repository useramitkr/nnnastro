import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router';

const Homepage: React.FC = () => {

    const router = useRouter();

    const [position, setPosition] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e: any) => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth) * 100;
        const y = (e.clientY / innerHeight) * 100;
        setPosition({ x, y });
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            <section
                className="text-center min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-no-repeat"
                style={{
                    backgroundImage: "url('/images/homeBG.webp')",
                    backgroundPosition: `${position.x}% ${position.y}%`,
                    transition: 'background-position 5s ease-out'
                }}
            >

                {/* Site Title  */}
                <div>
                    <h1 className="text-white font-extrabold mt-0 leading-none 
                       text-[60px] sm:text-[100px] md:text-[160px] lg:text-[180px]">
                        NNN ASTRO
                    </h1>
                </div>

                {/* Hero Image with Animation  */}
                <div className='py-10 md:py-5 flex items-center justify-center'>
                    <div className='flex items-center justify-center'>
                        <img src="/images/guru1.webp"
                            alt=""
                            className="w-[100px] md:w-[200px] h-[100px] md:h-[200px] rounded-2xl translate-x-12 transition-transform duration-300 ease-in-out hover:-translate-x-7 hidden md:block"
                        />

                        <img src="/images/guru2.webp"
                            alt=""
                            className="w-[150px] md:w-[200px] h-[150px] md:h-[200px] rounded-2xl translate-x-5 -translate-y-5 rotate-6 transition-transform duration-300 ease-in-out hover:-translate-x-3"
                        />

                        <img src="/images/guru3.webp"
                            alt=""
                            className="w-[150px] md:w-[200px] h-[150px] md:h-[200px] rounded-2xl -translate-x-2 md:-translate-x-10 -rotate-2  transition-transform duration-300 ease-in-out hover:-translate-x-3"
                        />

                        <img src="/images/guru4.webp"
                            alt=""
                            className="w-[150px] md:w-[200px] h-[150px] md:h-[200px] rounded-2xl -translate-x-10 md:-translate-x-15 rotate-6 -translate-y-5  transition-transform duration-300 ease-in-out hover:-translate-x-3"
                        />

                        <img src="/images/guru5.webp"
                            alt=""
                            className="w-[100px] md:w-[200px] h-[100px] md:h-[200px] rounded-2xl -translate-x-20 -rotate-2 translate-y-3 transition-transform duration-300 ease-in-out hover:-translate-x-3 hidden md:block"
                        />
                    </div>
                </div>

                <div className='mt-10 text-xl px-2 md:px-[300px]'>
                    <p>Trusted by ancient wisdom, guided by modern gurus. NNN ASTRO delivers insights you can believe in.</p>
                </div>

                {/* dashboard buttons for navigation */}
                <div className='flex flex-col sm:flex-row items-center justify-center gap-2 md:gap-8 m-8'>
                    <div>
                        <button
                            onClick={() => router.push('/dashboard')}
                            className="px-10 py-3 rounded-xl border border-[#f0aa1f] text-white bg-black
                                hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-500 hover:text-black
                                shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 ease-in-out font-semibold tracking-wide cursor-pointer uppercase">
                            Dashboard
                        </button>
                    </div>
                    <div>
                        <button
                            onClick={() => router.push('/dashboard/mulankUpdate')}
                            className="px-10 py-3 rounded-xl border border-black text-black bg-[#f0aa1fd0]
                                hover:bg-black hover:text-white shadow-lg hover:shadow-2xl
                                transform hover:scale-105 transition duration-300 ease-in-out font-semibold tracking-wide cursor-pointer hover:border-[#f0aa1f] uppercase">
                            NNN Data
                        </button>
                    </div>
                </div>


            </section>

        </>
    )
}

export default Homepage;