import React, { useEffect } from 'react';
import { introAnimation, fadeOutIntro } from '../animations/gsapAnimations';

const Hero = ({ onEnter }) => {
    useEffect(() => {
        introAnimation();
    }, []);

    const handleStart = () => {
        fadeOutIntro(onEnter);
    };

    return (
        <div className="intro-screen fixed inset-0 bg-[#000000] z-[100] flex flex-col items-center justify-center p-4">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxwYXRoIGQ9Ik0wLDBMMjAsMEMyMCw1IDE1LDEwIDEwLDEwQzUsMTAgMCw1IDAsMENaIiBmaWxsPSIjMTZDRkZGIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 bg-repeat" />

            <div className="text-center relative z-10 flex flex-col items-center">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="intro-logo w-24 h-24 md:w-32 md:h-32 fill-[#E7E9EA] mb-6 drop-shadow-2xl">
                    <g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g>
                </svg>

                <h1 className="intro-title text-4xl md:text-6xl font-extrabold text-[#E7E9EA] tracking-tight mb-4 shadow-black shadow-lg">
                    <span className="text-[#1DA1F2]">X-COVID</span> Insight
                </h1>

                <p className="intro-sub text-[#71767B] text-lg md:text-xl font-medium mb-12 max-w-lg">
                    AI Monitoring Public Health Conversations
                </p>

                <button
                    onClick={handleStart}
                    className="intro-btn group relative px-8 py-4 bg-[#16181C] border-2 border-[#1DA1F2]/50 text-[#1DA1F2] rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:border-[#1DA1F2] hover:shadow-[0_0_20px_rgba(29,161,242,0.4)]"
                >
                    <div className="absolute inset-0 bg-[#1DA1F2] w-0 group-hover:w-full transition-all duration-500 ease-out z-0" />
                    <span className="relative z-10 group-hover:text-black transition-colors duration-300 flex items-center gap-2">
                        Get Started
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </span>
                </button>
            </div>
        </div>
    );
};

export default Hero;
