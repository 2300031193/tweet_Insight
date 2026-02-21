import React, { useState } from 'react';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Analyzer from '../components/Analyzer';

const Home = () => {
    const [introDone, setIntroDone] = useState(false);

    return (
        <div className="min-h-screen bg-[#000000] text-[#E7E9EA] font-sans selection:bg-[#1DA1F2]/30 selection:text-white">
            {!introDone && <Hero onEnter={() => setIntroDone(true)} />}

            <div className={`transition-opacity duration-1000 ${introDone ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
                <Navbar />
                <main className="w-full relative">
                    <Analyzer />
                </main>
            </div>
        </div>
    );
};

export default Home;
