import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Loader = () => {
    const loaderRef = useRef(null);

    useEffect(() => {
        gsap.to(loaderRef.current, { rotation: 360, repeat: -1, ease: 'linear', duration: 1 });
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-4">
            <div ref={loaderRef} className="w-10 h-10 border-4 border-[#1DA1F2]/30 border-t-[#1DA1F2] rounded-full" />
            <span className="text-[#71767B] text-sm font-medium animate-pulse">Running AI Models...</span>
        </div>
    );
};

export default Loader;
